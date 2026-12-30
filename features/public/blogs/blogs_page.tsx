"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Feather, Search } from "lucide-react";
import { useBlogs, useCategory } from "@/hooks/useBlogs";
import { BlogCardItem } from "@/types/blogs.definations";
import { BlogSectionSkeleton } from "./blogs_skeleton";
import { cn } from "@/lib/utils";
import { CornerFlourish } from "@/features/public/shop/CornerFlourish";

const fontDisplay = "font-[family-name:var(--font-moriah-riona)]";

export default function BlogSection() {
  const { data: categoryData, isLoading: categoriesLoading } = useCategory();
  const { data: blogsData, isLoading: blogsLoading } = useBlogs();
  const [activeTab, setActiveTab] = useState("All blogs");

  const categories = [
    "All blogs",
    ...(categoryData ?? []).map((cat) => cat.name),
  ];

  const blogCards: BlogCardItem[] = useMemo(
    () =>
      (blogsData?.results ?? []).map((blog) => ({
        href: `/temples/stillness/blogs/${blog.slug}`,
        image: blog.cover_image || "/images/bg.webp",
        title: blog.title,
        summary: blog.excerpt,
        category: blog.category.name,
        readTime: `${blog.reading_time} min read`,
      })),
    [blogsData?.results],
  );

  const filtered =
    activeTab === "All blogs"
      ? blogCards
      : blogCards.filter((blog) => blog.category === activeTab);

  if (categoriesLoading || blogsLoading) {
    return <BlogSectionSkeleton />;
  }

  return (
    <main className="min-h-screen bg-[#050505] text-[#f1eadf]">
      <section className="bg-[radial-gradient(circle_at_24%_20%,rgba(198,161,91,0.16),transparent_24rem),linear-gradient(#050505,#0b0907)] px-4 py-14 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#dac69c]">
              <Feather className="size-4" />
              Healing Journal
            </p>
            <h1
              className={`${fontDisplay} text-[clamp(3.2rem,6vw,6.2rem)] font-normal leading-[0.86]`}
            >
              Readings for return.
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-[#d5ccbf] sm:text-base">
              Articles, reflections, and practice notes for emotional care,
              spiritual reconnection, and the quiet work of becoming whole.
            </p>
          </div>

          <div className="mt-8">
            <p className="mb-3 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-[#dac69c]/80">
              Explore Topics
            </p>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveTab(category)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] transition",
                    activeTab === category
                      ? "border-[#dac69c] bg-[#dac69c] text-[#171a16]"
                      : "border-white/20 bg-white/5 text-[#d5ccbf] hover:border-[#dac69c] hover:bg-white/10 hover:text-white",
                  )}
                >
                  {category}
                </button>
              ))}
            </div>

            <a
              href="#journal-library"
              className="mt-6 inline-flex items-center gap-2 border-b border-[#dac69c] pb-1.5 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-[#f0d6a0] transition hover:text-white"
            >
              Open the archive
              <ArrowRight className="size-3.5" />
            </a>
          </div>
        </div>
      </section>

      <section id="journal-library" className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div>
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c6a15b]">
                  Journal Library
                </p>
                <h2
                  className={`${fontDisplay} mt-2 text-[clamp(2.8rem,5vw,5rem)] font-normal leading-[0.92] text-[#f1eadf]`}
                >
                  Explore the latest reflections.
                </h2>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#c6a15b3d] bg-[#c6a15b12] px-4 py-2 text-sm text-[#d5ccbf]">
                <Search className="size-4 text-[#c6a15b]" />
                {filtered.length} posts
              </div>
            </div>

            {filtered.length > 0 ? (
              <div className="mx-auto grid max-w-[82rem] grid-cols-1 gap-16 px-1 pt-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-7">
                {filtered.map((blog, index) => (
                  <JournalCard key={blog.href} blog={blog} index={index} />
                ))}
              </div>
            ) : (
              <EmptyState />
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

function JournalCard({ blog, index }: { blog: BlogCardItem; index: number }) {
  return (
    <article
      className="group relative isolate flex min-w-0 flex-col rounded-[7px] border border-[#c7a05d] bg-[radial-gradient(ellipse_at_top,#201b13,#0a0908_75%)] px-5 pb-5 pt-8 text-[#ead8b5] transition duration-300 hover:-translate-y-3 md:px-6"
      style={{ transitionDelay: `${index * 50}ms` }}
    >
      <CornerFlourish className="pointer-events-none absolute left-3 top-3 z-10 size-14 fill-none stroke-[#c7a05d] stroke-[2.4]" />
      <CornerFlourish className="pointer-events-none absolute right-3 top-3 z-10 size-14 -scale-x-100 fill-none stroke-[#c7a05d] stroke-[2.4]" />
      <div
        className="absolute inset-[15px] -z-10 overflow-hidden rounded-[28px]"
        aria-hidden="true"
      >
        <Image
          src={blog.image}
          alt=""
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
          unoptimized={blog.image.startsWith("http")}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,9,8,0.67),rgba(10,9,8,0.88)_45%,#0a0908)]" />
      </div>
      <Link
        href={blog.href}
        aria-label={`Read ${blog.title}`}
        className="relative block aspect-[1.31] w-full overflow-hidden rounded-[50%_50%_11%_11%/28%_28%_15%_15%] border-2 border-[#c7a05d] bg-[radial-gradient(ellipse_at_top,#201b13,#0a0908)] shadow-[0_0_0_2px_#806940]"
      >
        <Image
          src={blog.image}
          alt={blog.title}
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
          className="object-contain p-3 transition duration-700 group-hover:scale-105"
          unoptimized={blog.image.startsWith("http")}
        />
      </Link>
      <div className="relative flex flex-1 flex-col items-center px-0 pb-2 pt-4 text-center">
        <Link href={blog.href}>
          <h3 className="mb-2 text-[23px] font-normal leading-[1.15] tracking-[1.4px] text-[#c7a05d] [font-variant:small-caps] sm:text-[29px]">
            {blog.title}
          </h3>
        </Link>
        <p className="text-[10px] leading-[1.7] tracking-[2px] text-[#c7a05d] uppercase">
          {blog.category}
        </p>
        <div
          className="mx-auto my-2.5 flex w-full max-w-[400px] items-center gap-2.5 text-[#c7a05d] before:h-px before:flex-1 before:bg-[linear-gradient(90deg,transparent,#c7a05d)] after:h-px after:flex-1 after:bg-[linear-gradient(90deg,#c7a05d,transparent)]"
          aria-hidden="true"
        />
        <p className="mb-5 line-clamp-3 leading-[1.8]">{blog.summary}</p>
        <Link
          className="mt-auto inline-flex min-h-12 w-[min(270px,calc(100%-30px))] items-center justify-center gap-2 rounded-[20px_8px] border border-[#c7a05d] bg-[linear-gradient(#201b13,#0a0908)] px-4 py-3 text-[14px] tracking-[2px] text-[#ead8b5] uppercase transition duration-200 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(199,160,93,0.19)] focus-visible:outline-3 focus-visible:outline-offset-7 focus-visible:outline-[#ead8b5]"
          href={blog.href}
        >
          Read Article <ArrowRight size={25} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

function EmptyState() {
  return (
    <div className="rounded-[8px] border border-[#c6a15b3d] bg-[#0b0907] px-6 py-20 text-center text-[#d5ccbf]">
      No journal posts are available yet.
    </div>
  );
}
