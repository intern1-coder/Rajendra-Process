import { EnquiryForm } from "@/components/EnquiryForm";
import { PageMeta } from "@/components/PageMeta";
import { PageHero, Section } from "@/components/Ui";
import { siteConfig } from "@/lib/siteConfig";

export function ContactPage() {
  const { contact } = siteConfig;
  return (
    <>
      <PageMeta
        title="Contact us"
        description={`Get a quote or request samples from ${siteConfig.name}.`}
      />
      <PageHero
        eyebrow="Contact us"
        title="Get a quote for your upcoming project."
        intro="Send us your enquiry and our team will get back to you."
      />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <aside className="space-y-6">
            <div className="rounded-2xl border border-line bg-panel p-6">
              <h2 className="font-display text-xl font-semibold">Head office</h2>
              <p className="mt-3 text-sm leading-6 text-muted">{contact.headOffice}</p>
            </div>
            <div className="rounded-2xl border border-line bg-panel p-6">
              <h2 className="font-display text-xl font-semibold">Phone</h2>
              <a href={`tel:${contact.phoneE164}`} className="mt-3 block text-accent hover:underline">
                {contact.phoneDisplay}
              </a>
            </div>
            <div className="rounded-2xl border border-line bg-panel p-6">
              <h2 className="font-display text-xl font-semibold">Email</h2>
              <a href={`mailto:${contact.email}`} className="mt-3 block text-accent hover:underline">
                {contact.email}
              </a>
            </div>
          </aside>

          <EnquiryForm />
        </div>
      </Section>
    </>
  );
}
