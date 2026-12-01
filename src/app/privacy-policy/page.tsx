import type { Metadata } from "next";
import { LegalDraft } from "@/components/legal-draft";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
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
  );
}
