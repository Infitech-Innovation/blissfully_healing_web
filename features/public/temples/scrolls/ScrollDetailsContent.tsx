"use client";

import Image from "next/image";
import Link from "next/link";
import DOMPurify from "isomorphic-dompurify";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useBlogDetails } from "@/hooks/useBlogs";

export default function ScrollDetailsContent({ slug }: { slug: string }) {
  const { data: blog, isLoading, isError } = useBlogDetails(slug);

  if (isLoading) {
    return (
      <main
        className="grid min-h-[60vh] place-items-center bg-white text-black"
        role="status"
      >
        Loading scroll...
      </main>
    );
  }

  if (isError || !blog) {
    return (
      <main className="grid min-h-[60vh] place-items-center bg-white px-6 text-center text-black">
        <div>
          <p role="alert">This scroll could not be found.</p>
          <Link
            href="/temples/scrolls"
            className="mt-6 inline-block underline underline-offset-4"
          >
            Back to scrolls
          </Link>
        </div>
      </main>
    );
  }

  const body = DOMPurify.sanitize(blog.body, {
    USE_PROFILES: { html: true },
    ADD_ATTR: ["class", "style", "data-list-item-id"],
    FORBID_TAGS: [
      "script",
      "iframe",
      "object",
      "embed",
      "form",
      "input",
      "button",
      "link",
      "meta",
    ],
    FORBID_ATTR: [
      "onerror",
      "onload",
      "onclick",
      "onmouseover",
      "onfocus",
      "onsubmit",
      "srcdoc",
    ],
  });
  const author = [blog.author?.first_name, blog.author?.last_name]
    .filter(Boolean)
    .join(" ");
  const date = blog.published_at
    ? new Date(blog.published_at).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";

  return (
    <main className="bg-white text-black">
      <header className="mx-auto max-w-[1600px] px-5 pb-10 pt-10 sm:px-10 md:pb-16 md:pt-14 lg:px-16">
        <div className="flex items-center justify-between border-b border-black pb-5 text-xs font-medium uppercase tracking-[0.15em]">
          <Link
            href="/temples/scrolls"
            className="inline-flex items-center gap-2 hover:opacity-60"
          >
            <ArrowLeft size={16} aria-hidden="true" /> All scrolls
          </Link>
          <span>House of Vinya</span>
        </div>
        <div className="grid gap-8 pt-12 md:grid-cols-[1fr_3fr] md:gap-12 md:pt-20">
          <div className="text-xs uppercase tracking-[0.14em] md:pt-3">
            <p>{blog.category?.name || "The Scrolls"}</p>
            {date && <p className="mt-3 text-neutral-500">{date}</p>}
          </div>
          <div>
            <h1 className="max-w-6xl break-words font-sans text-[clamp(3.25rem,8vw,9rem)] font-bold leading-[0.9] tracking-[-0.065em]">
              {blog.title}
            </h1>
            {blog.excerpt && (
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-neutral-600 sm:text-xl">
                {blog.excerpt}
              </p>
            )}
            <p className="mt-8 text-xs uppercase tracking-[0.13em] text-neutral-500">
              {author && `Words by ${author} · `}
              {blog.reading_time} min read
            </p>
          </div>
        </div>
      </header>
      {blog.cover_image && (
        <div className="relative mx-auto aspect-[16/9] w-[calc(100%-2.5rem)] max-h-[500px] max-w-[1000px] overflow-hidden bg-neutral-100">
          <Image
            src={blog.cover_image}
            alt={blog.cover_image_alt || blog.title}
            fill
            priority
            sizes="(max-width: 1040px) calc(100vw - 40px), 1000px"
            unoptimized={blog.cover_image.startsWith("http")}
            className="object-cover"
          />
        </div>
      )}
      <section className="mx-auto grid max-w-[1600px] gap-10 px-5 py-14 sm:px-10 md:grid-cols-[1fr_3fr] md:gap-12 md:py-24 lg:px-16">
        <p className="text-xs uppercase tracking-[0.15em] text-neutral-500">
          The Scrolls / {blog.category?.name || "Journal"}
        </p>
        <article
          className="prose prose-lg max-w-3xl break-words prose-headings:font-sans prose-headings:font-semibold prose-headings:tracking-tight prose-p:leading-[1.8] prose-a:text-black prose-a:underline prose-img:h-auto prose-img:max-w-full"
          dangerouslySetInnerHTML={{ __html: body }}
        />
      </section>
      <div className="mx-auto flex max-w-[1600px] justify-between border-t border-black px-5 py-8 sm:px-10 lg:px-16">
        <Link
          href="/temples/scrolls"
          className="inline-flex items-center gap-3 text-sm font-medium uppercase tracking-[0.1em] hover:opacity-60"
        >
          Explore more scrolls <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
        <span className="hidden text-xs uppercase tracking-[0.15em] sm:block">
          House of Vinya
        </span>
      </div>
    </main>
  );
}
