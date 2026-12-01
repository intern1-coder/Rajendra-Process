import type { Metadata } from "next";
import { LegalDraft } from "@/components/legal-draft";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return (
    <LegalDraft
      title="Terms & Conditions"
      sections={["Orders and quotations", "Pricing and payment", "Delivery", "Returns and claims", "Governing law"]}
    />
  );
}
