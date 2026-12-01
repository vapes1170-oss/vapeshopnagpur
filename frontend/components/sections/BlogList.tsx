"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import {
  BLOG_CATEGORIES,
  BLOG_POSTS,
  type BlogCategory,
} from "@/data/blog";

export function BlogList() {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const matchesCat =
        selectedCategory === "All" || post.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div>
      {/* Filter & Search Bar */}
      <div className="mt-6 flex flex-col justify-between gap-4 border-b border-[#EAE2D3] pb-6 md:flex-row md:items-center">
        <div
          role="tablist"
          aria-label="Blog categories"
          className="flex flex-wrap gap-2"
        >
          {BLOG_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "border-[#FD08FC] bg-[#FD08FC] text-slate-950 shadow-xs"
                    : "border-[#EAE2D3] bg-white text-slate-700 hover:border-[#FD08FC]/60"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <label htmlFor="blog-search" className="sr-only">
            Search guides
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id="blog-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search guides..."
            className="w-full rounded-full border border-[#EAE2D3] bg-white py-2 pl-9 pr-4 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#FD08FC] focus:outline-none focus:ring-1 focus:ring-[#FD08FC]"
          />
        </div>
      </div>

      {/* Blog Cards Stack */}
      {filteredPosts.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-[#EAE2D3] bg-white p-10 text-center">
          <p className="text-sm font-semibold text-slate-700">
            No guides matched &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("All");
            }}
            className="mt-3 text-xs font-bold text-[#B800B8] underline"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-7 space-y-4">
          {filteredPosts.map((post) => (
            <article
              key={post.slug}
              className="group rounded-2xl border border-[#EAE2D3] bg-white p-6 shadow-2xs transition hover:border-[#FD08FC] hover:shadow-md"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span>{post.publishedDate}</span>
                <span aria-hidden="true">•</span>
                <span>{post.readTime}</span>
                <span aria-hidden="true">•</span>
                <span className="font-bold text-[#B800B8]">
                  {post.category}
                </span>
              </div>

              <h2 className="mt-2 text-lg font-extrabold text-[#0F2135] transition group-hover:text-[#B800B8] sm:text-xl">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>

              <p className="mt-2 max-w-4xl text-sm leading-relaxed text-slate-600">
                {post.excerpt}
              </p>

              <Link
                href={`/blog/${post.slug}`}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#B800B8] transition hover:text-[#0F2135]"
              >
                <span>Read guide</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
