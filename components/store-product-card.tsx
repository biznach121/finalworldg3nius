"use client";

import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@cimplify/sdk";
import type { CurrencyCode, Product } from "@cimplify/sdk";
import { brand } from "@/lib/brand";

interface Props {
  product: Product;
}

export function StoreProductCard({ product }: Props) {
  const slug = product.slug || product.id;
  const image = product.image_url ?? product.images?.[0] ?? brand.assets.hero.src;
  const stockLevel = product.inventory_status?.stock_level;
  const lowStock = typeof stockLevel === "number" && stockLevel > 0 && stockLevel <= 5;
  const outOfStock =
    product.inventory_status?.in_stock === false ||
    product.inventory_status?.stock_level === 0;

  return (
    <Link
      href={`/products/${encodeURIComponent(slug)}`}
      className="store-product-card group block"
      aria-label={`${product.name}${outOfStock ? " - out of stock" : ""}`}
    >
      <div
        className="store-product-card__media"
        style={{
          position: "relative",
          aspectRatio: "3 / 4",
          overflow: "hidden",
          background: "var(--color-muted, #f1eee8)",
        }}
      >
        <Image
          src={image}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="store-product-card__image"
          style={{ objectFit: "cover" }}
        />
        {outOfStock && (
          <>
            <div className="store-product-card__soldout-scrim" />
            <span className="store-product-card__soldout">Out of Stock</span>
          </>
        )}
      </div>
      <div className="store-product-card__body">
        <p
          className="store-product-card__category"
          style={{
            margin: 0,
            color: "#6b7280",
            fontSize: "0.75rem",
            fontWeight: 400,
            lineHeight: "1rem",
            letterSpacing: "0.05em",
            textTransform: "uppercase",
          }}
        >
          {getProductCategoryLabel(product)}
        </p>
        <h3
          className="store-product-card__name"
          style={{
            margin: 0,
            color: "var(--color-foreground, #000000)",
            fontFamily: 'var(--font-display), "Playfair Display", Georgia, serif',
            fontSize: "1.125rem",
            fontWeight: 500,
            lineHeight: "1.75rem",
            letterSpacing: "-0.025em",
          }}
        >
          {product.name}
        </h3>
        <p
          className="store-product-card__price"
          style={{
            margin: 0,
            color: "var(--color-foreground, #000000)",
            fontSize: "1rem",
            fontWeight: 500,
            lineHeight: "1.5rem",
          }}
        >
          {formatPrice(product.default_price, brand.currency as CurrencyCode)}
        </p>
        {lowStock && (
          <p className="store-product-card__stock">
            Only {stockLevel} left
          </p>
        )}
      </div>
    </Link>
  );
}

export function getProductCategoryLabel(product: Product) {
  type ProductWithCategory = Product & {
    category?: string | { name?: string };
    category_name?: string;
  };

  const productWithCategory = product as ProductWithCategory;
  const category =
    typeof productWithCategory.category === "string"
      ? productWithCategory.category
      : productWithCategory.category?.name ?? productWithCategory.category_name;

  if (category) return category.toUpperCase();

  const haystack = `${product.name} ${product.tags?.join(" ") ?? ""}`.toLowerCase();
  const categoryMap = [
    ["bag", "BAGS"],
    ["jersey", "JERSEYS"],
    ["hat", "HATS"],
    ["cap", "HATS"],
    ["bottom", "BOTTOMS"],
    ["short", "BOTTOMS"],
    ["pant", "BOTTOMS"],
    ["hoodie", "HOODIES"],
    ["t-shirt", "T-SHIRTS"],
    ["tee", "T-SHIRTS"],
  ] as const;

  return categoryMap.find(([needle]) => haystack.includes(needle))?.[1] ?? "WORLDG3NIUS";
}
