import "dotenv/config";
import fs from "node:fs/promises";
import path from "node:path";
import { PrismaClient } from "@prisma/client";

type SeedProduct = {
  slug: string;
  name: string;
  summary: string;
  published: boolean;
};

type SeedCategory = {
  slug: string;
  name: string;
  description: string;
  products: SeedProduct[];
};

type SeedQaEntry = {
  id: string;
  questions: string[];
  answer: string;
  category?: string;
};

const prisma = new PrismaClient();

async function main() {
  const dataDir = path.resolve(process.cwd(), "data");
  const [qaRaw, catalogueRaw] = await Promise.all([
    fs.readFile(path.join(dataDir, "qa-dataset.json"), "utf8"),
    fs.readFile(path.join(dataDir, "catalogue.json"), "utf8"),
  ]);

  const qaEntries = JSON.parse(qaRaw) as SeedQaEntry[];
  const categories = JSON.parse(catalogueRaw) as SeedCategory[];

  for (const entry of qaEntries) {
    await prisma.qaEntry.upsert({
      where: { id: entry.id },
      update: {
        questions: entry.questions,
        answer: entry.answer,
        category: entry.category ?? null,
      },
      create: {
        id: entry.id,
        questions: entry.questions,
        answer: entry.answer,
        category: entry.category ?? null,
      },
    });
  }

  for (const [index, category] of categories.entries()) {
    const savedCategory = await prisma.category.upsert({
      where: { slug: category.slug },
      update: {
        name: category.name,
        description: category.description,
        sortOrder: index,
      },
      create: {
        slug: category.slug,
        name: category.name,
        description: category.description,
        sortOrder: index,
      },
    });

    for (const product of category.products) {
      await prisma.product.upsert({
        where: {
          categoryId_slug: {
            categoryId: savedCategory.id,
            slug: product.slug,
          },
        },
        update: {
          name: product.name,
          summary: product.summary,
          published: product.published,
        },
        create: {
          slug: product.slug,
          name: product.name,
          summary: product.summary,
          published: product.published,
          categoryId: savedCategory.id,
        },
      });
    }
  }

  console.log(`Seeded ${qaEntries.length} Q&A entries and ${categories.length} categories.`);
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
