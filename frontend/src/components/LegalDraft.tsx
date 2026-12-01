import { PageHero, Section } from "@/components/Ui";

// Placeholder for legal pages. Real wording must come from the client (and their advisers).
export function LegalDraft({ title, sections }: { title: string; sections: string[] }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} />
      <Section>
        <div className="max-w-3xl space-y-8">
          <p className="rounded-xl border border-accent/40 bg-accent/10 p-4 text-sm text-accent">
            Draft placeholder. The final text must be supplied and approved by the client before launch.
          </p>
          {sections.map((s) => (
            <div key={s} className="rounded-2xl border border-line bg-panel p-6">
              <h2 className="font-display text-xl font-semibold">{s}</h2>
              <p className="mt-3 text-sm text-muted">TODO: client-approved text for this section.</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
