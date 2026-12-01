import { prisma } from "../prisma.js";
import type { Enquiry } from "./schema.js";

export type SavedEnquiry = Omit<Enquiry, "website"> & {
  id: string;
  receivedAt: string;
  ip: string | null;
};

export async function saveEnquiry(
  enquiry: Omit<Enquiry, "website">,
  ip: string | null,
): Promise<SavedEnquiry> {
  const created = await prisma.enquiry.create({
    data: {
      fullName: enquiry.fullName,
      companyName: enquiry.companyName,
      phone: enquiry.phone,
      email: enquiry.email,
      projectLocation: enquiry.projectLocation,
      enquiryType: enquiry.enquiryType,
      message: enquiry.message,
      ip,
    },
  });

  return {
    id: created.id,
    fullName: created.fullName,
    companyName: created.companyName,
    phone: created.phone,
    email: created.email,
    projectLocation: created.projectLocation,
    enquiryType: created.enquiryType as Enquiry["enquiryType"],
    message: created.message,
    receivedAt: created.receivedAt.toISOString(),
    ip: created.ip,
  };
}
