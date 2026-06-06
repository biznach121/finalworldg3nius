import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchClient } from "./search-client";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: `Search — ${brand.name}`,
  description: `Search ${brand.name} — products, collections, categories.`,
};

export default function SearchPage() {
  return (
    <article className="bg-background">
      <Suspense fallback={<SearchSkeleton />}>
        <SearchClient />
      </Suspense>
    </article>
  );
}

function SearchSkeleton() {
  return (
    <div className="container-full py-8">
      <div className="h-[58px] w-full max-w-xl rounded-full border border-border bg-white animate-pulse" />
    </div>
  );
}
