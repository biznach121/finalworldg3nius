"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const active = pathname === href;
  return (
    <Link
      href={href}
      className={[
        "wg-link transition-opacity hover:opacity-70",
        active ? "text-foreground" : "text-foreground",
      ].join(" ")}
    >
      {children}
    </Link>
  );
}
