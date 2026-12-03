import { createContext, useContext } from 'react';

export type OpenInquiryFn = (serviceName?: string, requirements?: string) => void;

export const InquiryContext = createContext<OpenInquiryFn>(() => {});

export function useInquiry(): OpenInquiryFn {
  return useContext(InquiryContext);
}
