"use client";

import { useMemo, useState } from "react";
import type { Category, Product } from "@cimplify/sdk";
import { parsePrice } from "@cimplify/sdk";
import { StoreProductCard, getProductCategoryLabel } from "@/components/store-product-card";

type SortKey = "newest" | "price-asc" | "price-desc" | "name-asc";

const CATEGORY_ORDER = ["BAGS", "JERSEYS", "HATS", "BOTTOMS", "T-SHIRTS"];

export function ShopClient({
  products,
  categories,
}: {
  products: Product[];
  categories: Category[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState<SortKey>("newest");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const categoryOptions = useMemo(
    () => buildCategoryOptions(products, categories),
    [products, categories],
  );

  const visibleProducts = useMemo(() => {
    const min = toPriceFilter(minPrice);
    const max = toPriceFilter(maxPrice);

    return [...products]
      .filter((product) => {
        const productCategory = getProductCategoryLabel(product);
        const price = parsePrice(product.default_price);
        const categoryMatch =
          !selectedCategory ||
          product.category_id === selectedCategory ||
          productCategory === selectedCategory;

        return (
          categoryMatch &&
          (min === undefined || price >= min) &&
          (max === undefined || price <= max)
        );
      })
      .sort((a, b) => {
        if (sort === "price-asc") {
          return parsePrice(a.default_price) - parsePrice(b.default_price);
        }
        if (sort === "price-desc") {
          return parsePrice(b.default_price) - parsePrice(a.default_price);
        }
        if (sort === "name-asc") {
          return a.name.localeCompare(b.name);
        }
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      });
  }, [maxPrice, minPrice, products, selectedCategory, sort]);

  const pieceLabel = visibleProducts.length === 1 ? "piece" : "pieces";

  return (
    <div className="shop-page" style={{ background: "var(--color-background, #fdfbf7)" }}>
      <section
        className="shop-hero"
        style={{
          minHeight: "clamp(13rem, 18vw, 16.875rem)",
          display: "grid",
          placeContent: "center",
          textAlign: "center",
          padding: "3.25rem 1.5rem 3rem",
          borderTop: "1px solid #e5e7eb",
          borderBottom: "1px solid #e5e7eb",
          background: "var(--color-background, #fdfbf7)",
        }}
      >
        <h1
          style={{
            margin: 0,
            color: "#202020",
            fontFamily: 'var(--font-display), "Playfair Display", Georgia, serif',
            fontSize: "clamp(3.25rem, 5vw, 4.75rem)",
            fontWeight: 500,
            lineHeight: 0.95,
            letterSpacing: "-0.015em",
          }}
        >
          All Products
        </h1>
        <p
          style={{
            margin: "1.25rem 0 0",
            color: "#6b7280",
            fontSize: "clamp(1.125rem, 1.5vw, 1.5rem)",
            fontWeight: 400,
            lineHeight: 1.25,
          }}
        >
          {visibleProducts.length} {pieceLabel}
        </p>
      </section>

      <div
        className="shop-toolbar"
        style={{
          minHeight: "6.75rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1.5rem",
          padding: "1.5rem clamp(1.5rem, 4.65vw, 5.9375rem)",
          borderBottom: "1px solid #e5e7eb",
          background: "var(--color-background, #fdfbf7)",
        }}
      >
        <button
          type="button"
          className="shop-filter-toggle"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.875rem",
            border: 0,
            background: "transparent",
            color: "#111827",
            padding: 0,
            fontSize: "1.125rem",
            fontWeight: 500,
            lineHeight: "1.5rem",
            letterSpacing: "0.05em",
            cursor: "pointer",
          }}
          aria-expanded={filtersOpen}
          aria-controls="shop-filters"
          onClick={() => setFiltersOpen((open) => !open)}
        >
          <FilterIcon />
          <span>FILTER</span>
        </button>

        <label className="sr-only" htmlFor="shop-sort">
          Sort products
        </label>
        <div className="shop-sort">
          <select
            id="shop-sort"
            value={sort}
            style={{
              width: "min(17.25rem, 55vw)",
              minHeight: "3.625rem",
              border: "1px solid #6b7280",
              background: "var(--color-background, #fdfbf7)",
              color: "#111827",
              padding: "0 3.5rem 0 1.25rem",
              fontSize: "1.125rem",
              fontWeight: 500,
              lineHeight: "1.5rem",
              letterSpacing: "0.06em",
            }}
            onChange={(event) => setSort(event.target.value as SortKey)}
          >
            <option value="newest">NEWEST</option>
            <option value="price-asc">PRICE: LOW TO HIGH</option>
            <option value="price-desc">PRICE: HIGH TO LOW</option>
            <option value="name-asc">NAME: A-Z</option>
          </select>
          <ChevronIcon />
        </div>
      </div>

      <div
        className="shop-shell"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(13rem, 24rem) minmax(0, 1fr)",
          gap: "clamp(2.5rem, 3.8vw, 4.5rem)",
          padding: "clamp(3rem, 4vw, 4.5rem) clamp(1.5rem, 4.65vw, 5.9375rem) 5.5rem",
        }}
      >
        <aside
          id="shop-filters"
          className="shop-sidebar"
          data-open={filtersOpen}
        >
          <section className="shop-filter-group">
            <h2>CATEGORY</h2>
            <button
              type="button"
              className="shop-filter-option"
              data-active={selectedCategory === null}
              onClick={() => {
                setSelectedCategory(null);
                setFiltersOpen(false);
              }}
            >
              All Categories
            </button>
            {categoryOptions.map((category) => (
              <button
                key={category.value}
                type="button"
                className="shop-filter-option"
                data-active={selectedCategory === category.value}
                onClick={() => {
                  setSelectedCategory(category.value);
                  setFiltersOpen(false);
                }}
              >
                {category.label}
              </button>
            ))}
          </section>

          <section className="shop-filter-group">
            <h2>PRICE RANGE</h2>
            <div className="shop-price-inputs">
              <label>
                <span className="sr-only">Minimum price</span>
                <input
                  inputMode="decimal"
                  min="0"
                  placeholder="Min"
                  type="number"
                  value={minPrice}
                  onChange={(event) => setMinPrice(event.target.value)}
                />
              </label>
              <label>
                <span className="sr-only">Maximum price</span>
                <input
                  inputMode="decimal"
                  min="0"
                  placeholder="Max"
                  type="number"
                  value={maxPrice}
                  onChange={(event) => setMaxPrice(event.target.value)}
                />
              </label>
            </div>
          </section>
        </aside>

        <section className="shop-results" aria-live="polite">
          {visibleProducts.length > 0 ? (
            <div
              className="shop-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                gap: "clamp(2rem, 2.75vw, 2.25rem)",
              }}
            >
              {visibleProducts.map((product) => (
                <StoreProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="shop-empty">
              No products match those filters.
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function buildCategoryOptions(products: Product[], categories: Category[]) {
  const byLabel = new Map<string, { label: string; value: string }>();

  for (const category of categories) {
    byLabel.set(category.name.toUpperCase(), {
      label: category.name,
      value: category.id,
    });
  }

  for (const product of products) {
    const label = getProductCategoryLabel(product);
    if (!byLabel.has(label)) {
      byLabel.set(label, {
        label: toTitleCase(label),
        value: label,
      });
    }
  }

  return Array.from(byLabel.values()).sort((a, b) => {
    const aIndex = CATEGORY_ORDER.indexOf(a.label.toUpperCase());
    const bIndex = CATEGORY_ORDER.indexOf(b.label.toUpperCase());
    if (aIndex !== -1 || bIndex !== -1) {
      return (aIndex === -1 ? 99 : aIndex) - (bIndex === -1 ? 99 : bIndex);
    }
    return a.label.localeCompare(b.label);
  });
}

function toTitleCase(value: string) {
  return value
    .toLowerCase()
    .split(/[\s-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("-");
}

function toPriceFilter(value: string) {
  if (!value.trim()) return undefined;
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}

function FilterIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" focusable="false">
      <path d="M4 7h9" />
      <path d="M17 7h3" />
      <path d="M15 5v4" />
      <path d="M4 12h3" />
      <path d="M11 12h9" />
      <path d="M9 10v4" />
      <path d="M4 17h11" />
      <path d="M19 17h1" />
      <path d="M17 15v4" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" focusable="false">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}
