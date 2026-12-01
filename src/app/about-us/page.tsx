import type { Metadata } from "next";
import { ButtonLink, Heading, PageHero, Section } from "@/components/ui";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About us",
  description: `About ${siteConfig.name}, a supplier of premium self-adhesive papers since ${siteConfig.foundedYear}.`,
};

const stickerPapers = ["Chromo", "Mirror-Coat", "Hologram", "Fluorescent", "Kraft"];
const partnerBrands = ["Realtak", "Expresso", "Dubble"];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={`About ${siteConfig.name}`}
        intro={`Founded in ${siteConfig.foundedYear}, we are a trusted supplier of premium self-adhesive papers.`}
      />

      <Section>
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <Heading className="text-3xl md:text-4xl">Our story</Heading>
            <p className="mt-6 text-lg leading-8 text-muted">
              With decades of experience, we supply self-adhesive papers for packaging, promotional and
              DIY users. Our sticker papers include chromo, mirror-coat, hologram, fluorescent and kraft.
            </p>
            <p className="mt-4 text-lg leading-8 text-muted">
              We also carry partner brands, including Realtak, Expresso and Dubble.
            </p>
          </div>

          <div className="grid gap-6">
            <div className="rounded-2xl border border-line bg-panel p-6">
              <h3 className="font-display text-xl font-semibold">Sticker papers</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {stickerPapers.map((p) => (
                  <li key={p} className="rounded-full border border-line px-3 py-1 text-sm">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-line bg-panel p-6">
              <h3 className="font-display text-xl font-semibold">Partner brands</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {partnerBrands.map((p) => (
                  <li key={p} className="rounded-full border border-line px-3 py-1 text-sm">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14">
          <ButtonLink href="/products">Explore our products</ButtonLink>
        </div>
      </Section>
    </>
  );
}
