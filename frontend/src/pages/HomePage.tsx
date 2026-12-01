import { Link } from "react-router-dom";
import { PageMeta } from "@/components/PageMeta";
import { ButtonLink, Eyebrow, Heading, Section } from "@/components/Ui";
import { categories } from "@/data/catalogue";
import { siteConfig } from "@/lib/siteConfig";

// Sticker samples shown as stacked label cards. These are product names from the current site.
const sampleLabels = [
  { name: "Chromo", finish: "Sticker paper", tone: "bg-accent text-accent-ink" },
  { name: "Mirror-Coat", finish: "Sticker paper", tone: "bg-signal text-accent-ink" },
  { name: "Hologram", finish: "Sticker paper", tone: "bg-paper text-ink" },
  { name: "Kraft", finish: "Sticker paper", tone: "bg-raised text-paper" },
];

const reasons = [
  { title: "Over 25 years", body: "Industry experience and trust from major brands." },
  { title: "Strong Adhesion", body: "Durable bonding." },
  { title: "Tailored Solutions", body: "Custom specifications for adhesive strength and finish." },
  { title: "Unmatched Quality", body: "Precise manufacturing and consistent performance." },
];

export function HomePage() {
  return (
    <>
      <PageMeta description={siteConfig.tagline} />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-20 md:grid-cols-2 md:py-28">
          <div>
            <Eyebrow>Self-adhesive labels · Est. {siteConfig.foundedYear}</Eyebrow>
            <h1 className="mt-4 font-display text-5xl font-semibold leading-[1.02] tracking-tight md:text-7xl">
              Premium self-adhesive papers.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
              A trusted supplier of premium self-adhesive papers, with sticker papers, speciality
              finishes and labels for packaging, promotions and DIY projects.
            </p>
            <p className="mt-4 font-display text-2xl italic text-accent">Quality isn&apos;t just a promise.</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <ButtonLink href="/contact">Get a quote for your upcoming project</ButtonLink>
              <ButtonLink href="/products" variant="ghost">
                Explore products
              </ButtonLink>
            </div>
          </div>

          {/* Label stack (decorative). Built from CSS, no image files needed. */}
          <div aria-hidden="true" className="relative mx-auto h-[380px] w-full max-w-md">
            {sampleLabels.map((l, i) => (
              <div
                key={l.name}
                className={`absolute left-0 right-0 flex h-28 flex-col justify-between rounded-2xl p-6 shadow-2xl ${l.tone}`}
                style={{
                  top: `${i * 72}px`,
                  transform: `rotate(${(i - 1.5) * 3.5}deg)`,
                  zIndex: sampleLabels.length - i,
                }}
              >
                <span className="font-display text-3xl font-semibold">{l.name}</span>
                <span className="text-xs font-bold uppercase tracking-[0.2em] opacity-70">{l.finish}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About teaser */}
      <Section>
        <div className="grid gap-12 md:grid-cols-5">
          <div className="md:col-span-2">
            <Eyebrow>About</Eyebrow>
            <Heading>About Rajendra Process</Heading>
          </div>
          <div className="md:col-span-3">
            <p className="text-lg leading-8 text-muted">
              Founded in {siteConfig.foundedYear}, Rajendra Process supplies self-adhesive papers for
              packaging, promotional and DIY users. Our range includes chromo, mirror-coat, hologram,
              fluorescent and kraft sticker papers, along with partner brands Realtak, Expresso and Dubble.
            </p>
            <div className="mt-8">
              <ButtonLink href="/about-us" variant="ghost">
                Learn more
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>

      {/* Barcode teaser */}
      <Section band>
        <div className="grid gap-10 rounded-3xl border border-line bg-ink p-8 md:grid-cols-2 md:p-14">
          <div>
            <Eyebrow>Product range</Eyebrow>
            <Heading className="text-3xl md:text-4xl">Direct Thermal Barcode Labels</Heading>
          </div>
          <div className="flex flex-col justify-center">
            <p className="text-lg leading-8 text-muted">
              Ribbon-free, high-contrast printing for shipping, logistics and retail.
            </p>
            <div className="mt-6">
              <ButtonLink href="/products/direct-thermal-barcode-labels">See more</ButtonLink>
            </div>
          </div>
        </div>
      </Section>

      {/* Why choose us */}
      <Section>
        <Eyebrow>Why choose us?</Eyebrow>
        <Heading>Quality isn&apos;t just a promise.</Heading>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r) => (
            <article key={r.title} className="rounded-2xl border border-line bg-panel p-6">
              <h3 className="font-display text-2xl font-semibold">{r.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{r.body}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* Products */}
      <Section band id="products">
        <Eyebrow>Our products</Eyebrow>
        <Heading>Browse our categories.</Heading>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <Link
              key={c.slug}
              to={`/products/${c.slug}`}
              className="group flex flex-col rounded-2xl border border-line bg-ink p-7 transition hover:-translate-y-1 hover:border-accent"
            >
              <h3 className="font-display text-2xl font-semibold group-hover:text-accent">{c.name}</h3>
              <p className="mt-3 flex-1 text-sm leading-6 text-muted">{c.description}</p>
              <span className="mt-6 text-sm font-bold text-accent">Read more →</span>
            </Link>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section>
        <div className="flex flex-col items-start justify-between gap-8 rounded-3xl bg-accent p-10 text-accent-ink md:flex-row md:items-center md:p-14">
          <div>
            <h2 className="font-display text-4xl font-semibold leading-tight">
              Get a quote for your upcoming project
            </h2>
            <p className="mt-3 max-w-xl text-base opacity-80">
              Tell us what you need and our team will get back to you.
            </p>
          </div>
          <Link
            to="/contact"
            className="rounded-full bg-ink px-8 py-3 text-sm font-bold text-paper hover:brightness-125"
          >
            Contact
          </Link>
        </div>
      </Section>
    </>
  );
}
