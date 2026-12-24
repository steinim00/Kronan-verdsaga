import { writeFile } from "node:fs/promises";

// A small file (just enough to search by name/sku/brand and show today's label
// price) so the dashboard can offer instant search without a full snapshot.
export async function buildIndex(products) {
  const index = products.map((p) => ({
    sku: p.sku,
    name: p.name,
    brand: p.brand,
    categoryPath: p.categoryPath,
    chargedByWeight: p.chargedByWeight,
    price: p.price,
  }));

  await writeFile(
    new URL("../data/products-index.json", import.meta.url),
    JSON.stringify(index)
  );

  return index;
}
