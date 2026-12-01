import { LegalDraft } from "@/components/LegalDraft";
import { PageMeta } from "@/components/PageMeta";

export function AccessibilityPage() {
  return (
    <>
      <PageMeta title="Accessibility Statement" />
      <LegalDraft
        title="Accessibility Statement"
        sections={["Our commitment", "Known limitations", "Feedback and contact"]}
      />
    </>
  );
}
