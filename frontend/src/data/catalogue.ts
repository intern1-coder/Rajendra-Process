// Product catalogue data. Source: categories listed on the existing site.
// Only finishes named on the existing site are listed. More products are added once the client supplies them (TODO).

export type Category = {
  slug: string;
  name: string;
  description: string;
  products: Product[];
};

export type Product = {
  slug: string;
  name: string;
  summary: string;
  published: boolean;
};

export const categories: Category[] = [
  {
    slug: "paper-labels",
    name: "Paper Labels",
    description: "Everyday labels in various finishes and adhesive strengths.",
    products: [],
  },
  {
    slug: "film-labels",
    name: "Film Labels",
    description:
      "Tear-resistant, water-resistant labels for premium packaging.",
    products: [],
  },
  {
    slug: "speciality-labels",
    name: "Speciality Labels",
    description:
      "Kraft, hologram, gold, silver and other branding finishes.",
    // Finishes named on the existing site. TODO: client to confirm and add details.
    products: [
      {
        slug: "kraft-labels",
        name: "Kraft Labels",
        summary: "TODO: product summary not yet provided by the client.",
        published: true,
      },
      {
        slug: "hologram-labels",
        name: "Hologram Labels",
        summary: "TODO: product summary not yet provided by the client.",
        published: true,
      },
      {
        slug: "gold-labels",
        name: "Gold Labels",
        summary: "TODO: product summary not yet provided by the client.",
        published: true,
      },
      {
        slug: "silver-labels",
        name: "Silver Labels",
        summary: "TODO: product summary not yet provided by the client.",
        published: true,
      },
    ],
  },
  {
    slug: "direct-thermal-barcode-labels",
    name: "Direct Thermal Barcode Labels",
    description:
      "Ribbon-free, high-contrast labels for shipping, logistics and retail.",
    products: [],
  },
  {
    slug: "papers-boards-print-media",
    name: "Papers, Boards & Print Media",
    description: "TODO: description not yet provided by the client.",
    products: [],
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function publishedProducts(category: Category): Product[] {
  return category.products.filter((p) => p.published);
}

export function getProduct(categorySlug: string, productSlug: string) {
  const category = getCategory(categorySlug);
  const product = category && publishedProducts(category).find((p) => p.slug === productSlug);
  return category && product ? { category, product } : undefined;
}
