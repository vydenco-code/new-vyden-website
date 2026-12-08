import { hasEmailCredentials, isAllowedOrigin, sendInquiryEmail, validateInquiry } from "../lib/mailer.js";
import { ZodError } from "zod";
import type { InquiryData } from "../lib/mailer.js";

const MAX_BODY_BYTES = 10 * 1024;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 20;
const ipHits = new Map<string, { count: number; resetAt: number }>();

interface ApiRequest {
  method?: string;
  headers?: Record<string, string | string[] | undefined>;
  body: (InquiryData & { website?: string }) | string | undefined;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  json: (body: unknown) => void;
  setHeader?: (name: string, value: string) => void;
}

function getHeader(headers: ApiRequest["headers"], key: string): string | undefined {
  const val = headers?.[key];
  return Array.isArray(val) ? val[0] : val;
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  if (ipHits.size > 1000) {
    for (const [k, entry] of ipHits) {
      if (entry.resetAt <= now) ipHits.delete(k);
    }
  }
  const current = ipHits.get(ip);
  if (!current || current.resetAt <= now) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true, retryAfterSec: 0 };
  }
  if (current.count >= RATE_LIMIT_MAX) {
    return { allowed: false, retryAfterSec: Math.max(1, Math.ceil((current.resetAt - now) / 1000)) };
  }
  current.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const isProd = process.env.NODE_ENV === "production" || process.env.VERCEL_ENV === "production";
  if (
    isProd &&
    !isAllowedOrigin({
      origin: getHeader(req.headers, "origin"),
      referer: getHeader(req.headers, "referer"),
      host: getHeader(req.headers, "x-forwarded-host") || getHeader(req.headers, "host"),
    })
  ) {
    return res.status(403).json({ message: "Forbidden origin" });
  }

  const forwarded = getHeader(req.headers, "x-forwarded-for");
  const clientIp = (forwarded ? forwarded.split(",")[0].trim() : "") || "unknown";
  const rate = checkRateLimit(clientIp);
  if (!rate.allowed) {
    res.setHeader?.("Retry-After", String(rate.retryAfterSec));
    return res.status(429).json({ message: "Too many requests, please try again later." });
  }

  const contentLength = Number(getHeader(req.headers, "content-length") || 0);
  if (contentLength > MAX_BODY_BYTES) {
    return res.status(413).json({ message: "Payload too large" });
  }

  let parsedBody: unknown = req.body;
  let bodyBytes = 0;
  try {
    if (typeof req.body === "string") {
      bodyBytes = Buffer.byteLength(req.body, "utf8");
      if (bodyBytes > MAX_BODY_BYTES) {
        return res.status(413).json({ message: "Payload too large" });
      }
      parsedBody = req.body.trim() ? JSON.parse(req.body) : {};
    } else {
      bodyBytes = Buffer.byteLength(JSON.stringify(req.body ?? {}), "utf8");
    }
  } catch {
    return res.status(400).json({ message: "Invalid request body" });
  }
  if (bodyBytes > MAX_BODY_BYTES) {
    return res.status(413).json({ message: "Payload too large" });
  }

  try {
    const data = validateInquiry(parsedBody);
    if (data.website) {
      return res.status(200).json({ success: true });
    }

    if (!hasEmailCredentials()) {
      console.warn("Email credentials missing. Inquiry received without sending.");
      return res.status(200).json({ success: true, warning: "Credentials missing" });
    }

    await sendInquiryEmail(data);
    return res.status(200).json({ success: true });
  } catch (error) {
    if (error instanceof ZodError) {
      return res.status(400).json({ message: "Invalid inquiry data", issues: error.issues });
    }
    console.error("Error sending inquiry email:", error instanceof Error ? error.message : "Unknown error");
    return res.status(500).json({ error: "Email failed" });
  }
}
