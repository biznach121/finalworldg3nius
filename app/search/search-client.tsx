"use client";

import { useMemo, useState } from "react";
import { useProducts } from "@cimplify/sdk/react";
import { StoreProductCard } from "@/components/store-product-card";

export function SearchClient() {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim();
  const shouldSearch = normalizedQuery.length > 0;
  const { products, isLoading } = useProducts(
    shouldSearch ? { search: normalizedQuery, limit: 24 } : { limit: 0 },
  );
  const results = useMemo(() => (shouldSearch ? products : []), [products, shouldSearch]);

  return (
    <div className="container-full py-8">
      <label className="relative mb-6 block w-full max-w-xl">
        <span className="sr-only">Search products</span>
        <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-6 w-6 -translate-y-1/2 text-gray-400" />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search products..."
          autoFocus
          className="w-full rounded-full border border-gray-300 bg-white py-4 pl-12 pr-4 text-lg text-foreground outline-none placeholder:text-gray-500 focus:border-primary focus:ring-1 focus:ring-primary"
        />
      </label>

      {!shouldSearch ? (
        <EmptySearchState />
      ) : isLoading ? (
        <div className="mt-20 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="space-y-4" aria-hidden>
              <div className="aspect-[3/4] bg-muted" />
              <div className="h-4 w-24 bg-muted" />
              <div className="h-5 w-full bg-muted" />
            </div>
          ))}
        </div>
      ) : results.length > 0 ? (
        <div className="mt-20 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {results.map((product) => (
            <StoreProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <EmptySearchState title="No products found" body="Try another keyword or browse the catalogue." />
      )}
    </div>
  );
}

function EmptySearchState({
  title = "Search for products",
  body = "Enter a keyword to find what you're looking for",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <div className="py-12 text-center">
      <SearchIcon className="mx-auto mb-4 h-16 w-16 text-gray-300" />
      <h1 className="mb-2 text-xl font-semibold leading-none text-foreground">
        {title}
      </h1>
      <p className="text-base text-gray-500">{body}</p>
    </div>
  );
}

function SearchIcon({
  className,
  strokeWidth = 2,
}: {
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m21 21-4.34-4.34" />
      <circle cx="11" cy="11" r="8" />
    </svg>
  );
}
