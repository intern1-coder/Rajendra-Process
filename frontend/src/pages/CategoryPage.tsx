import { useParams } from "react-router-dom";
import { PageMeta } from "@/components/PageMeta";
import { ButtonLink, PageHero, Section } from "@/components/Ui";
import { getCategory } from "@/data/catalogue";
import { NotFoundPage } from "./NotFoundPage";

export function CategoryPage() {
  const { category } = useParams<{ category: string }>();
  const cat = category ? getCategory(category) : undefined;
  if (!cat) return <NotFoundPage />;

  const hasDescription = !cat.description.startsWith("TODO");

  return (
    <>
      <PageMeta title={cat.name} description={cat.description} />
      <PageHero
        eyebrow="Product category"
        title={cat.name}
        intro={hasDescription ? cat.description : undefined}
      />
      <Section>
        {cat.products.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-line p-10 text-center">
            <h2 className="font-display text-2xl font-semibold">Product list coming soon</h2>
            <p className="mx-auto mt-3 max-w-xl text-muted">
              {/* TODO: add the product list for this category once the client supplies it. */}
              Contact our team for samples, current stock and prices in this category.
            </p>
          </div>
        ) : (
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {cat.products.map((p) => (
              <li key={p.slug} className="rounded-2xl border border-line bg-panel p-6">
                <h2 className="font-display text-xl font-semibold">{p.name}</h2>
                <p className="mt-2 text-sm text-muted">{p.summary}</p>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-14 flex flex-wrap gap-4">
          <ButtonLink href="/contact">Get a quote</ButtonLink>
          <ButtonLink href="/contact" variant="ghost">
            Request samples
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
