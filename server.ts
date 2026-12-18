import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import helmet from "helmet";
import compression from "compression";
import rateLimit from "express-rate-limit";
import { hasEmailCredentials, isAllowedOrigin, sendInquiryEmail, validateInquiry } from "./lib/mailer";
import { ZodError } from "zod";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === "production";

  if (isProd) {
    app.set("trust proxy", 1);
  }

  app.use(compression());

  app.use(helmet({
    crossOriginEmbedderPolicy: false,
    contentSecurityPolicy: isProd ? {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "https://www.googletagmanager.com"],
        styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
        fontSrc: ["'self'", "https://fonts.gstatic.com", "data:"],
        imgSrc: ["'self'", "data:", "https:", "blob:"],
        connectSrc: [
          "'self'",
          "https://www.google-analytics.com",
          "https://*.google-analytics.com",
          "https://*.analytics.google.com",
          "https://www.googletagmanager.com",
        ],
        frameSrc: ["'self'", "https://www.google.com", "https://maps.google.com"],
        frameAncestors: ["'none'"],
        formAction: ["'self'"],
        objectSrc: ["'none'"],
        baseUri: ["'self'"],
      },
    } : false,
  }));

  app.use((_req, res, next) => {
    res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
    next();
  });

  // Limit body size — inquiry payloads are tiny.
  app.use(express.json({ limit: "10kb" }));

  // Health check — no rate limit, no auth.
  app.get("/healthz", (_req, res) => {
    res.status(200).json({ status: "ok", uptime: process.uptime() });
  });

  const inquiryLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 20,
    standardHeaders: true,
    legacyHeaders: false,
    message: { message: "Too many requests, please try again later." },
  });

  // API Routes
  app.post("/api/inquiry", inquiryLimiter, async (req, res) => {
    if (
      isProd &&
      !isAllowedOrigin({
        origin: typeof req.headers.origin === "string" ? req.headers.origin : undefined,
        referer: typeof req.headers.referer === "string" ? req.headers.referer : undefined,
        host: req.get("host") || undefined,
      })
    ) {
      return res.status(403).json({ message: "Forbidden origin" });
    }

    let data;
    try {
      data = validateInquiry(req.body);
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json({ message: "Invalid inquiry data", issues: error.issues });
      }
      return res.status(400).json({ message: "Invalid inquiry data" });
    }

    if (data.website) {
      return res.status(200).json({ message: "Inquiry received" });
    }

    // Avoid logging raw PII in server logs.
    console.log("Received inquiry", { service: data.service });

    if (!hasEmailCredentials()) {
      console.warn("Email credentials missing. Inquiry logged without sending.");
      return res.status(200).json({ message: "Inquiry received (Email not sent - credentials missing)" });
    }

    try {
      await sendInquiryEmail(data);
      console.log("Email sent successfully");
      res.status(200).json({ message: "Inquiry sent successfully" });
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json({ message: "Invalid inquiry data", issues: error.issues });
      }
      console.error("Error sending email:", error instanceof Error ? error.message : "Unknown error");
      res.status(500).json({ message: "Failed to send inquiry email" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    // Assets (hashed filenames) — cache for a year; static HTML resolves extensionless clean URLs
    app.use(express.static(distPath, {
      maxAge: "1y",
      immutable: true,
      index: false,
      extensions: ["html"],
      setHeaders(res, filePath) {
        if (filePath.endsWith(".html")) {
          res.setHeader("Cache-Control", "no-cache");
        }
      },
    }));
    app.get("*", (_req, res) => {
      res.setHeader("Cache-Control", "no-cache");
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  // Dual-stack bind (IPv4 + IPv6) so both `localhost` and `127.0.0.1` resolve.
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT} and http://127.0.0.1:${PORT}`);
  });
}

startServer();
