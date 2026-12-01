// Central site configuration. Values marked TODO are placeholders to be confirmed by the client.

export const siteConfig = {
  name: "Rajendra Process",
  legalName: "Rajendra Process",
  tagline: "Self-adhesive labels and speciality stickers",
  foundedYear: 1996,
  // TODO: confirm chatbot name with the client (Hindi, label/sticker theme).
  chatbotName: "Chipku",
  copyrightYear: 2027, // Kept as on the existing site, per client instruction.
  contact: {
    headOffice:
      "211, Champa Vatika, 1st Floor, Akkipete Main Road, Bengaluru, Karnataka 560053, India",
    phoneDisplay: "+91 90718 74358",
    phoneE164: "+919071874358",
    email: "rplable@yahoo.co.in",
    whatsappE164: "", // TODO: add if the client uses WhatsApp.
  },
  // Enquiry types shown in the contact form. TODO: confirm with the client.
  enquiryTypes: [
    "Get a quote",
    "Request samples",
    "Barcode label query",
    "Other",
  ] as const,
} as const;

export type EnquiryType = (typeof siteConfig.enquiryTypes)[number];
