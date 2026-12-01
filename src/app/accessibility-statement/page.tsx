import type { Metadata } from "next";
import { LegalDraft } from "@/components/legal-draft";

export const metadata: Metadata = { title: "Accessibility Statement" };

export default function AccessibilityPage() {
  return (
    <LegalDraft
      title="Accessibility Statement"
      sections={["Our commitment", "Known limitations", "Feedback and contact"]}
    />
  );
}
