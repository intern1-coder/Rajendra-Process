import { LegalDraft } from "@/components/LegalDraft";
import { PageMeta } from "@/components/PageMeta";

export function PrivacyPage() {
  return (
    <>
      <PageMeta title="Privacy Policy" />
      <LegalDraft
        title="Privacy Policy"
        sections={[
          "Information we collect",
          "How we use enquiry details",
          "Data retention",
          "Your rights",
          "Contact for privacy questions",
        ]}
      />
    </>
  );
}
