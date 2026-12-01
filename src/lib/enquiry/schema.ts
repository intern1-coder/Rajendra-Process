import { z } from "zod";
import { siteConfig } from "@/lib/site-config";

// Indian mobile numbers: optional +91 or 0 prefix, then 10 digits starting 6-9.
const indianPhone = /^(\+91[\s-]?|0)?[6-9]\d{9}$/;

export const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your name").max(100),
  companyName: z.string().trim().max(150).optional().default(""),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s-]/g, ""))
    .pipe(z.string().regex(indianPhone, "Please enter a valid 10-digit mobile number")),
  email: z.string().trim().toLowerCase().email("Please enter a valid email").max(254),
  projectLocation: z.string().trim().max(150).optional().default(""),
  enquiryType: z.enum(siteConfig.enquiryTypes, {
    message: "Please choose an enquiry type",
  }),
  message: z.string().trim().max(2000).optional().default(""),
  // Honeypot: real users leave this empty. The route silently drops submissions where it is filled.
  website: z.string().max(500).optional().default(""),
});

export type Enquiry = z.infer<typeof enquirySchema>;
