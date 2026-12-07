"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { BLOGS, BLOG_BRANDS } from "@/lib/data/blogs";
import { RevealAnimation } from "@/components/ui/RevealAnimation";

export function BlogsListingClient() {
  const [activeBrand, setActiveBrand] = useState<string>("All Blogs");

  const filteredBlogs = useMemo(() => {
    if (activeBrand === "All Blogs") return BLOGS;
    return BLOGS.filter((b) => (b.brand || "Gastec") === activeBrand);
  }, [activeBrand]);

  return (
    <div className="space-y-10">
      {/* Brand Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 max-w-5xl mx-auto px-4">
        {BLOG_BRANDS.map((brand) => {
          const isActive = activeBrand === brand;
          return (
            <button
              key={brand}
              type="button"
              onClick={() => setActiveBrand(brand)}
              className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                isActive
                  ? "bg-[#0F2E53] text-white shadow-sm"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200 hover:text-black"
              }`}
            >
              {brand}
            </button>
          );
        })}
      </div>

      {/* 3-Column Blog Grid */}
      {filteredBlogs.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-12 text-center max-w-2xl mx-auto">
          <p className="text-base font-semibold text-[#0F2E53] mb-2">
            No articles published yet for {activeBrand}
          </p>
          <p className="text-xs sm:text-sm text-slate-500 mb-5">
            Select &ldquo;All Blogs&rdquo; or &ldquo;Gastec&rdquo; to browse our published technical guides and safety articles.
          </p>
          <button
            type="button"
            onClick={() => setActiveBrand("All Blogs")}
            className="rounded-full bg-[#0F2E53] text-white px-5 py-2 text-xs font-semibold hover:bg-[#164377] transition-colors cursor-pointer"
          >
            View All Blogs
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {filteredBlogs.map((blog) => (
            <div key={blog.slug} className="h-full rounded-2xl">
              <RevealAnimation direction="bottom" backgroundClass="bg-white">
                <div className="group flex flex-col bg-white rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 h-full">
                  <Link
                    href={`/blogs/${blog.slug}`}
                    className="relative w-full aspect-[16/10] overflow-hidden rounded-2xl bg-gray-100 block"
                  >
                    <Image
                      src={blog.imageUrl || "/images/industrial-facility-clean.jpg"}
                      alt={blog.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover w-full h-full transform transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>

                  <div className="pt-4 flex flex-col flex-grow space-y-2.5">
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span className="inline-block px-2.5 py-1 bg-gray-100 text-[#0F2E53] font-medium rounded-md text-[11px] sm:text-xs">
                        {blog.category}
                      </span>
                      <span className="text-gray-400 font-normal ml-auto text-[11px] sm:text-xs">
                        {blog.date}
                      </span>
                    </div>

                    <Link href={`/blogs/${blog.slug}`} className="block">
                      <h3 className="text-lg sm:text-xl font-bold text-[#0F2E53] group-hover:text-[#143c66] transition-colors duration-200 line-clamp-2 leading-snug">
                        {blog.title}
                      </h3>
                    </Link>

                    <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed flex-grow font-normal">
                      {blog.excerpt}
                    </p>
                  </div>
                </div>
              </RevealAnimation>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
