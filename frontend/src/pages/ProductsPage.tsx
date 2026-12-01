import { Link } from "react-router-dom";
import { PageMeta } from "@/components/PageMeta";
import { PageHero, Section } from "@/components/Ui";
import { categories } from "@/data/catalogue";

export function ProductsPage() {
  return (
    <>
      <PageMeta
        title="Our products"
        description="Self-adhesive labels, film labels, speciality labels, barcode labels, and papers and boards."
      />
      <PageHero
        eyebrow="Our products"
        title="Labels, papers and boards."
        intro="Choose a category to see what we offer. Contact us for samples, prices and stock."
      />
      <Section>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <Link
              key={c.slug}
              to={`/products/${c.slug}`}
              className="group flex flex-col rounded-2xl border border-line bg-panel p-7 transition hover:-translate-y-1 hover:border-accent"
            >
              <h2 className="font-display text-2xl font-semibold group-hover:text-accent">{c.name}</h2>
              <p className="mt-3 flex-1 text-sm leading-6 text-muted">{c.description}</p>
              <span className="mt-6 text-sm font-bold text-accent">Read more →</span>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
