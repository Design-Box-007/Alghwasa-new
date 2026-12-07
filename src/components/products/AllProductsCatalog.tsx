"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, ChevronLeft, ChevronRight, X } from "lucide-react";
import { PRODUCTS } from "@/lib/data/products";
import { BRANDS } from "@/lib/data/brands";

const ITEMS_PER_PAGE = 12;

const POPULAR_TAGS = [
  { label: "Gas Detector Tubes", query: "Gas" },
  { label: "Static Grounding", query: "Bond-Rite" },
  { label: "Static Eliminators", query: "Static" },
  { label: "Explosion Protection", query: "Suppressor" },
  { label: "Chart Recorders", query: "Chart" },
  { label: "EX-Proof Conduits", query: "Conduit" },
];

export function AllProductsCatalog() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);

  const categoryCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of PRODUCTS) {
      const cat = p.categoryLabel || "Industrial Safety";
      map.set(cat, (map.get(cat) ?? 0) + 1);
    }
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }, []);

  const brandCounts = useMemo(() => {
    return BRANDS.map((b) => ({
      slug: b.slug,
      name: b.name,
      count: PRODUCTS.filter((p) => p.brandSlug === b.slug).length,
    })).filter((b) => b.count > 0);
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      if (
        selectedCategories.length > 0 &&
        !selectedCategories.includes(product.categoryLabel || "Industrial Safety")
      ) {
        return false;
      }
      if (selectedBrands.length > 0 && !selectedBrands.includes(product.brandSlug)) {
        return false;
      }
      if (q) {
        const haystack = [
          product.name,
          product.model,
          product.brand,
          product.categoryLabel,
          product.overviewDescription,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [searchQuery, selectedCategories, selectedBrands]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const toggleCategory = (cat: string) => {
    setCurrentPage(1);
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const toggleBrand = (slug: string) => {
    setCurrentPage(1);
    setSelectedBrands((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategories([]);
    setSelectedBrands([]);
    setCurrentPage(1);
  };

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    selectedCategories.length > 0 ||
    selectedBrands.length > 0;

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Search Bar */}
      <div className="mb-4">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search across all products, models, brands, and categories..."
            className="w-full rounded-xl border border-slate-200 bg-white pl-11 pr-10 py-3 text-sm text-[#0F2E53] placeholder:text-slate-400 shadow-xs focus:outline-none focus:ring-2 focus:ring-[#0F2E53]/20 focus:border-[#0F2E53]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setCurrentPage(1);
              }}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0F2E53] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Popular Quick Filters */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
        <span className="text-xs font-medium text-slate-500 mr-1">Popular:</span>
        {POPULAR_TAGS.map((tag) => {
          const isActive = searchQuery.toLowerCase() === tag.query.toLowerCase();
          return (
            <button
              key={tag.label}
              type="button"
              onClick={() => {
                setSearchQuery(isActive ? "" : tag.query);
                setCurrentPage(1);
              }}
              className={`rounded-full px-3.5 py-1 text-xs font-medium border transition-colors cursor-pointer ${
                isActive
                  ? "bg-[#0F2E53] text-white border-[#0F2E53]"
                  : "bg-slate-50 text-slate-600 border-slate-200 hover:border-[#0F2E53]/40 hover:text-[#0F2E53]"
              }`}
            >
              {tag.label}
            </button>
          );
        })}

        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="ml-auto text-xs font-semibold text-[#0284c7] hover:text-[#0F2E53] transition-colors cursor-pointer"
          >
            Clear all filters
          </button>
        )}
      </div>

      {/* Sidebar + 4-Column Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6 items-start">
        {/* Left Filter Sidebar */}
        <aside className="space-y-5">
          {/* Categories Box */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
            <h3 className="text-sm font-bold text-[#0F2E53] pb-2.5 mb-3 border-b border-slate-100">
              Categories
            </h3>
            <ul className="space-y-2 max-h-72 overflow-y-auto pr-1">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategories([]);
                    setCurrentPage(1);
                  }}
                  className={`flex w-full items-center justify-between text-left text-xs py-1 rounded transition-colors cursor-pointer ${
                    selectedCategories.length === 0
                      ? "font-bold text-[#0F2E53]"
                      : "text-slate-600 hover:text-[#0F2E53]"
                  }`}
                >
                  <span>All Categories</span>
                  <span className="text-[11px] text-slate-400">{PRODUCTS.length}</span>
                </button>
              </li>
              {categoryCounts.map(([cat, count]) => {
                const checked = selectedCategories.includes(cat);
                return (
                  <li key={cat}>
                    <label className="flex items-center justify-between gap-2 text-xs text-slate-600 hover:text-[#0F2E53] cursor-pointer py-0.5">
                      <span className="flex items-center gap-2 min-w-0">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleCategory(cat)}
                          className="rounded border-slate-300 text-[#0F2E53] focus:ring-[#0F2E53]"
                        />
                        <span className={`truncate ${checked ? "font-semibold text-[#0F2E53]" : ""}`}>
                          {cat}
                        </span>
                      </span>
                      <span className="text-[11px] text-slate-400 shrink-0">{count}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Brands Box */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
            <h3 className="text-sm font-bold text-[#0F2E53] pb-2.5 mb-3 border-b border-slate-100">
              Brands
            </h3>
            <ul className="space-y-2">
              {brandCounts.map((b) => {
                const checked = selectedBrands.includes(b.slug);
                return (
                  <li key={b.slug}>
                    <label className="flex items-center justify-between gap-2 text-xs text-slate-600 hover:text-[#0F2E53] cursor-pointer py-0.5">
                      <span className="flex items-center gap-2 min-w-0">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleBrand(b.slug)}
                          className="rounded border-slate-300 text-[#0F2E53] focus:ring-[#0F2E53]"
                        />
                        <span className={`truncate ${checked ? "font-semibold text-[#0F2E53]" : ""}`}>
                          {b.name}
                        </span>
                      </span>
                      <span className="text-[11px] text-slate-400 shrink-0">{b.count}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>

        {/* Right Product Grid + Pagination */}
        <div>
          <div className="flex items-center justify-between mb-4 text-xs text-slate-500">
            <span>
              Showing <strong className="text-[#0F2E53]">{paginatedProducts.length}</strong> of{" "}
              <strong className="text-[#0F2E53]">{filteredProducts.length}</strong> products
            </span>
            <span>
              Page {safePage} of {totalPages}
            </span>
          </div>

          {paginatedProducts.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-12 text-center">
              <p className="text-sm font-semibold text-[#0F2E53] mb-2">
                No products match your current filters
              </p>
              <p className="text-xs text-slate-500 mb-4">
                Try clearing your search query or selecting different categories or brands.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="rounded-full bg-[#0F2E53] text-white px-5 py-2 text-xs font-semibold hover:bg-[#164377] transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {paginatedProducts.map((product) => (
                <Link
                  key={product.slug}
                  href={`/products/${product.slug}`}
                  className="group bg-white rounded-xl border border-slate-200 shadow-xs hover:shadow-md hover:border-[#0F2E53]/30 transition-all flex flex-col justify-between overflow-hidden"
                >
                  <div className="relative h-44 w-full bg-slate-50/70 flex items-center justify-center p-4 overflow-hidden">
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4 text-center border-t border-slate-100">
                    <h3 className="text-xs sm:text-[13px] font-bold text-[#0F2E53] uppercase tracking-tight line-clamp-2 group-hover:text-[#0284c7] transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-1">{product.brand}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-1.5 flex-wrap">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                aria-label="Previous page"
                className="w-8 h-8 rounded-lg border border-slate-200 bg-white text-slate-600 flex items-center justify-center hover:border-[#0F2E53] hover:text-[#0F2E53] disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                const isCurrent = page === safePage;
                return (
                  <button
                    key={page}
                    type="button"
                    onClick={() => setCurrentPage(page)}
                    className={`w-8 h-8 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                      isCurrent
                        ? "bg-[#0F2E53] text-white border-[#0F2E53] shadow-xs"
                        : "bg-white text-slate-600 border-slate-200 hover:border-[#0F2E53] hover:text-[#0F2E53]"
                    }`}
                  >
                    {page}
                  </button>
                );
              })}

              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                aria-label="Next page"
                className="w-8 h-8 rounded-lg border border-slate-200 bg-white text-slate-600 flex items-center justify-center hover:border-[#0F2E53] hover:text-[#0F2E53] disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
