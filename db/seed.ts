import migratedProducts from "./migrated-products.json";

export interface MigratedProductRecord {
  categorySlug: string;
  imageUrl: string;
  sku: string;
  nameHe: string;
}

export const MIGRATED_PRODUCTS: MigratedProductRecord[] = migratedProducts;
