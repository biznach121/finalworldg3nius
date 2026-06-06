import type { Metadata } from "next";
import { getServerClient, tags } from "@cimplify/sdk/server";
import { ShopClient } from "./shop-client";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Shop",
  description: brand.description,
};

export const revalidate = 3600;

async function getShopData() {
  const client = getServerClient();
  const [p, c] = await Promise.all([
    client.catalogue.getProducts(
      { limit: 50 },
      { cacheOptions: { revalidate: 3600, tags: [tags.products()] } },
    ),
    client.catalogue.getCategories({
      cacheOptions: { revalidate: 3600, tags: [tags.categories()] },
    }),
  ]);
  return {
    products: p.ok ? p.value.items : [],
    categories: c.ok ? c.value : [],
  };
}

export default async function ShopPage() {
  const { products, categories } = await getShopData();
  return <ShopClient products={products} categories={categories} />;
}
