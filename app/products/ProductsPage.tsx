"use client";

import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";
import { CATEGORIES, Category, Product } from "@/lib/types";

const PAGE_SIZE = 12;

type SortOption = "recommended" | "price-asc" | "price-desc" | "name-asc";

function sortProducts(items: Product[], sort: SortOption): Product[] {
  const sorted = [...items];

  switch (sort) {
    case "price-asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-desc":
      return sorted.sort((a, b) => b.price - a.price);
    case "name-asc":
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    default:
      return sorted;
  }
}

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([]);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState<SortOption>("recommended");
  const [layout, setLayout] = useState<"grid" | "list">("grid");
  const [page, setPage] = useState(1);

  useEffect(() => {
    setQuery(initialQuery);
    setPage(1);
  }, [initialQuery]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const min = minPrice ? Number(minPrice) : null;
    const max = maxPrice ? Number(maxPrice) : null;

    const filtered = products.filter((product) => {
      const matchesQuery =
        !normalizedQuery ||
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.category.toLowerCase().includes(normalizedQuery);

      const matchesCategory =
        selectedCategories.length === 0 ||
        selectedCategories.includes(product.category);

      const matchesMin = min === null || product.price >= min;
      const matchesMax = max === null || product.price <= max;

      return matchesQuery && matchesCategory && matchesMin && matchesMax;
    });

    return sortProducts(filtered, sort);
  }, [query, selectedCategories, minPrice, maxPrice, sort]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const toggleCategory = (category: Category) => {
    setPage(1);
    setSelectedCategories((current) =>
      current.includes(category)
        ? current.filter((item) => item !== category)
        : [...current, category]
    );
  };

  return (
    <div className="container-main py-10">
      <div className="flex flex-col gap-8 lg:flex-row">
        <aside className="card h-fit w-full shrink-0 p-6 lg:w-72">
          <h2 className="font-headline text-xl font-bold text-primary">
            Categories
          </h2>
          <div className="mt-4 space-y-3">
            {CATEGORIES.map((category) => (
              <label
                key={category}
                className="flex cursor-pointer items-center gap-3 text-sm text-on-surface-variant"
              >
                <input
                  checked={selectedCategories.includes(category)}
                  className="h-4 w-4 rounded border-outline-variant text-accent focus:ring-accent"
                  onChange={() => toggleCategory(category)}
                  type="checkbox"
                />
                {category}
              </label>
            ))}
          </div>

          <h3 className="mt-8 font-headline text-lg font-semibold text-primary">
            Price Range
          </h3>
          <div className="mt-4 flex items-center gap-3">
            <input
              aria-label="Minimum price"
              className="w-full rounded border border-outline-variant px-3 py-2 text-sm outline-none focus:border-accent"
              onChange={(event) => {
                setPage(1);
                setMinPrice(event.target.value);
              }}
              placeholder="Min ₹"
              type="number"
              value={minPrice}
            />
            <span className="text-on-surface-variant">-</span>
            <input
              aria-label="Maximum price"
              className="w-full rounded border border-outline-variant px-3 py-2 text-sm outline-none focus:border-accent"
              onChange={(event) => {
                setPage(1);
                setMaxPrice(event.target.value);
              }}
              placeholder="Max ₹"
              type="number"
              value={maxPrice}
            />
          </div>
        </aside>

        <section className="flex-1">
          <div className="flex flex-col gap-4 border-b border-outline-variant pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="font-headline text-3xl font-bold text-primary">
                All Products
              </h1>
              <p className="mt-1 text-on-surface-variant">
                ({filteredProducts.length})
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <input
                aria-label="Search products"
                className="rounded border border-outline-variant px-4 py-2 text-sm outline-none focus:border-accent sm:hidden"
                onChange={(event) => {
                  setPage(1);
                  setQuery(event.target.value);
                }}
                placeholder="Search products..."
                type="search"
                value={query}
              />

              <select
                aria-label="Sort products"
                className="rounded border border-outline-variant bg-white px-3 py-2 text-sm outline-none focus:border-accent"
                onChange={(event) => {
                  setPage(1);
                  setSort(event.target.value as SortOption);
                }}
                value={sort}
              >
                <option value="recommended">Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A to Z</option>
              </select>

              <div className="inline-flex overflow-hidden rounded border border-outline-variant">
                <button
                  aria-label="Grid view"
                  className={`px-3 py-2 text-sm ${
                    layout === "grid"
                      ? "bg-accent text-white"
                      : "bg-white text-on-surface-variant"
                  }`}
                  onClick={() => setLayout("grid")}
                  type="button"
                >
                  Grid
                </button>
                <button
                  aria-label="List view"
                  className={`px-3 py-2 text-sm ${
                    layout === "list"
                      ? "bg-accent text-white"
                      : "bg-white text-on-surface-variant"
                  }`}
                  onClick={() => setLayout("list")}
                  type="button"
                >
                  List
                </button>
              </div>
            </div>
          </div>

          {paginatedProducts.length === 0 ? (
            <div className="card mt-8 p-10 text-center">
              <p className="font-headline text-xl font-semibold text-primary">
                No products found
              </p>
              <p className="mt-2 text-on-surface-variant">
                Try adjusting your search or filters.
              </p>
            </div>
          ) : (
            <div
              className={
                layout === "grid"
                  ? "mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
                  : "mt-8 space-y-4"
              }
            >
              {paginatedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  layout={layout}
                  product={product}
                />
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
              <button
                className="rounded border border-outline-variant px-3 py-2 text-sm disabled:opacity-40"
                disabled={currentPage === 1}
                onClick={() => setPage((value) => value - 1)}
                type="button"
              >
                ←
              </button>
              {Array.from({ length: totalPages }, (_, index) => index + 1)
                .slice(
                  Math.max(0, currentPage - 3),
                  Math.min(totalPages, currentPage + 2)
                )
                .map((pageNumber) => (
                  <button
                    key={pageNumber}
                    className={`min-w-10 rounded border px-3 py-2 text-sm ${
                      pageNumber === currentPage
                        ? "border-accent bg-accent text-white"
                        : "border-outline-variant bg-white text-on-surface-variant"
                    }`}
                    onClick={() => setPage(pageNumber)}
                    type="button"
                  >
                    {pageNumber}
                  </button>
                ))}
              <button
                className="rounded border border-outline-variant px-3 py-2 text-sm disabled:opacity-40"
                disabled={currentPage === totalPages}
                onClick={() => setPage((value) => value + 1)}
                type="button"
              >
                →
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
