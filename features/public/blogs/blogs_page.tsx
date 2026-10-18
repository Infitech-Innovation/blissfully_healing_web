"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Crown, Feather, Search } from "lucide-react";
import { useBlogs, useCategory } from "@/hooks/useBlogs";
import { BlogCardItem } from "@/types/blogs.definations";
import { BlogSectionSkeleton } from "./blogs_skeleton";
import { cn } from "@/lib/utils";
import { CornerFlourish } from "@/features/public/ebooks/LibraryCard";
import styles from "@/features/public/ebooks/LibraryCard.module.css";

const fontDisplay = "font-[family-name:var(--font-moriah-riona)]";

export default function BlogSection() {
  const { data: categoryData, isLoading: categoriesLoading } = useCategory();
  const { data: blogsData, isLoading: blogsLoading } = useBlogs();
  const [activeTab, setActiveTab] = useState("All blogs");

  const categories = ["All blogs", ...(categoryData ?? []).map((cat) => cat.name)];

  const blogCards: BlogCardItem[] = useMemo(
    () =>
      (blogsData?.results ?? []).map((blog) => ({
        href: `/blogs/${blog.slug}`,
        image: blog.cover_image || "/images/bg.webp",
        title: blog.title,
        summary: blog.excerpt,
        category: blog.category.name,
        readTime: `${blog.reading_time} min read`,
      })),
    [blogsData?.results]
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
                      : "border-white/20 bg-white/5 text-[#d5ccbf] hover:border-[#dac69c] hover:bg-white/10 hover:text-white"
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

      <section
        id="journal-library"
        className="px-4 py-14 sm:px-6 lg:px-8"
      >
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
              <div className={`${styles.collection} mx-auto max-w-[82rem]`}>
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
      className={`${styles.card} group transition duration-300 hover:-translate-y-3`}
      style={{ transitionDelay: `${index * 50}ms` }}
    >
      <div className={styles.backdrop} aria-hidden="true">
        <Image src={blog.image} alt="" fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw" unoptimized={blog.image.startsWith("http")} />
      </div>
      <div className={styles.badge} aria-hidden="true"><Crown size={44} strokeWidth={1.4} /></div>
      <CornerFlourish className={styles.topLeft} />
      <CornerFlourish className={styles.topRight} />
      <CornerFlourish className={styles.bottomLeft} />
      <CornerFlourish className={styles.bottomRight} />
      <Link
        href={blog.href}
        aria-label={`Read ${blog.title}`}
        className={styles.productImage}
      >
        <Image
          src={blog.image}
          alt={blog.title}
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
          className={`${styles.cover} transition duration-700 group-hover:scale-105`}
          unoptimized={blog.image.startsWith("http")}
        />
      </Link>
      <div className={styles.content}>
        <Link href={blog.href}>
          <h3 className={styles.title}>{blog.title}</h3>
        </Link>
        <p className={styles.subtitle}>{blog.category}</p>
        <div className={styles.divider} aria-hidden="true"><Crown size={26} strokeWidth={1.4} /></div>
        <p className="mb-5 line-clamp-3 leading-[1.8]">{blog.summary}</p>
        {/* <div className="mb-6 flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.14em]">
          <Clock className="size-3.5" aria-hidden="true" />
          {blog.readTime}
        </div> */}
        <Link className={`${styles.button} mt-auto`} href={blog.href}>
          Read Article<ArrowRight size={25} aria-hidden="true" />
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
