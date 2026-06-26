"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { useCart } from "@/lib/cart";

const navLinks = [
  { href: "/products", label: "Shop" },
  { href: "/products", label: "Deals" },
  { href: "/support", label: "Support" },
];

function CartIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        d="M3 3h2l.4 2M7 13h10l3-8H6.4M7 13L5.4 5M7 13l-1.5 6M17 13l1.5 6M9 21a1 1 0 100-2 1 1 0 000 2zm8 0a1 1 0 100-2 1 1 0 000 2z"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4 text-on-surface-variant"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        d="M21 21l-4.3-4.3M10.5 18a7.5 7.5 0 110-15 7.5 7.5 0 010 15z"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
}

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { itemCount } = useCart();
  const [query, setQuery] = useState("");

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      router.push(`/products?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/products");
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-outline-variant bg-surface-container-lowest/95 backdrop-blur">
      <div className="container-main flex h-16 items-center justify-between gap-4">
        <Link href="/" className="font-headline text-xl font-bold text-primary">
          Anand Electronics
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const isActive =
              link.label === "Shop"
                ? pathname.startsWith("/products")
                : pathname === link.href;

            return (
              <Link
                key={link.label}
                href={link.href}
                className={`text-sm font-medium transition ${
                  isActive
                    ? "text-primary underline decoration-2 underline-offset-8"
                    : "text-on-surface-variant hover:text-primary"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <form
            onSubmit={handleSearch}
            className="hidden items-center gap-2 rounded-full border border-outline-variant bg-surface px-3 py-2 sm:flex"
          >
            <SearchIcon />
            <input
              aria-label="Search products"
              className="w-36 bg-transparent text-sm outline-none placeholder:text-on-surface-variant lg:w-48"
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search products..."
              type="search"
              value={query}
            />
          </form>

          <Link
            aria-label={`Cart with ${itemCount} items`}
            className="relative rounded-full p-2 text-primary transition hover:bg-surface-container-low"
            href="/cart"
          >
            <CartIcon />
            {itemCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[11px] font-semibold text-white">
                {itemCount > 99 ? "99+" : itemCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
