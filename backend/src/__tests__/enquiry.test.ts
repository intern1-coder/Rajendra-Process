import { describe, expect, it } from "vitest";
import { enquirySchema } from "../lib/enquiry/schema.js";

const valid = {
  fullName: "Ravi Kumar",
  companyName: "Sample Pvt Ltd",
  phone: "+91 98765-43210",
  email: "Ravi@Example.com",
  projectLocation: "Bengaluru",
  enquiryType: "Get a quote",
  message: "Need 5000 labels.",
  website: "",
};

describe("enquirySchema", () => {
  it("accepts a valid enquiry and normalises phone and email", () => {
    const result = enquirySchema.safeParse(valid);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.phone).toBe("+919876543210");
      expect(result.data.email).toBe("ravi@example.com");
    }
  });

  it("rejects an invalid phone number", () => {
    const result = enquirySchema.safeParse({ ...valid, phone: "12345" });
    expect(result.success).toBe(false);
  });

  it("rejects an unknown enquiry type", () => {
    const result = enquirySchema.safeParse({ ...valid, enquiryType: "Something else" });
    expect(result.success).toBe(false);
  });

  it("accepts a filled honeypot field so the route can drop it silently", () => {
    const result = enquirySchema.safeParse({ ...valid, website: "http://spam.example" });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.website).toBe("http://spam.example");
  });

  it("requires a name and a valid email", () => {
    expect(enquirySchema.safeParse({ ...valid, fullName: "A" }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });
});
