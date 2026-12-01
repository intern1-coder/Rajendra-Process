import { LegalDraft } from "@/components/LegalDraft";
import { PageMeta } from "@/components/PageMeta";

export function TermsPage() {
  return (
    <>
      <PageMeta title="Terms & Conditions" />
      <LegalDraft
        title="Terms & Conditions"
        sections={["Orders and quotations", "Pricing and payment", "Delivery", "Returns and claims", "Governing law"]}
      />
    </>
  );
}
