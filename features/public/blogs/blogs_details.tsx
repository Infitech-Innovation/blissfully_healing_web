"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { useBlogDetails } from "@/hooks/useBlogs";
import DOMPurify from "isomorphic-dompurify";
import { useEffect, useMemo } from "react";
import { BlogDetailsSkeleton } from "./blog_details_skeleton";

type Props = {
  slug: string;
  backHref?: string;
  backLabel?: string;
};

declare global {
  interface Window {
    jwreload?: (...args: unknown[]) => typeof jwreloadFallback;
  }
}

function jwreloadFallback() {
  return jwreloadFallback;
}

function installLegacyBlogHtmlGuards() {
  if (typeof window === "undefined") return;

  window.jwreload = jwreloadFallback;
}

function sanitizeBlogBody(body: string) {
  return DOMPurify.sanitize(body, {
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
}

export default function BlogDetailsPage({ slug, backHref = "/temples/stillness/blogs", backLabel = "Back to journal" }: Props) {
  installLegacyBlogHtmlGuards();

  const { data: blog, isError, isLoading } = useBlogDetails(slug);

  useEffect(() => {
    installLegacyBlogHtmlGuards();
  }, []);

  const sanitizedBody = useMemo(
    () => (blog ? sanitizeBlogBody(blog.body) : ""),
    [blog],
  );

  if (isLoading) return <BlogDetailsSkeleton />;
  if (isError || !blog) {
    return (
      <main className="grid min-h-[50vh] place-items-center bg-[#050505] px-5 text-[#ead8b5]">
        <p role="alert" className="text-center text-lg">
          Blog not found.
        </p>
      </main>
    );
  }

  const authorName = `${blog.author?.first_name ?? ""} ${
    blog.author?.last_name ?? ""
  }`.trim();

  const initials = `${blog.author?.first_name?.[0] ?? ""}${
    blog.author?.last_name?.[0] ?? ""
  }`;

  const publishedDate = new Date(blog.published_at).toLocaleDateString(
    "en-GB",
    {
      day: "2-digit",
      month: "long",
      year: "numeric",
    },
  );

  const articleClassName =
    "prose prose-lg max-w-none text-[#493a31] prose-headings:font-[family-name:var(--font-moriah-riona)] prose-headings:font-normal prose-headings:leading-tight prose-headings:text-[#2c211b] prose-h1:text-4xl prose-h2:text-3xl prose-h3:text-2xl prose-p:font-light prose-p:leading-8 prose-p:text-[#51443b] prose-a:font-semibold prose-a:text-[#9b664c] prose-a:underline prose-a:underline-offset-4 prose-strong:text-[#30231c] prose-em:text-[#8b6754] prose-ul:my-6 prose-ul:pl-7 prose-ol:my-6 prose-ol:pl-7 prose-li:my-2 prose-li:pl-1 marker:text-[#b28b67] prose-blockquote:rounded-r-2xl prose-blockquote:border-l-4 prose-blockquote:border-l-[#b28b67] prose-blockquote:bg-[#f7f1e9] prose-blockquote:px-6 prose-blockquote:py-5 prose-blockquote:text-[#5a4638] prose-blockquote:shadow-[0_12px_32px_rgba(63,52,44,0.06)] prose-img:rounded-[22px] prose-img:shadow-[0_18px_46px_rgba(63,52,44,0.12)] prose-figcaption:text-center prose-figcaption:text-[#866452] prose-table:text-sm prose-th:border prose-th:border-[#e8d9cc] prose-th:bg-[#f3e9de] prose-th:text-[#30231c] prose-td:border prose-td:border-[#e8d9cc] prose-td:p-4 prose-hr:border-[#e8d9cc] prose-pre:rounded-2xl prose-pre:bg-[#30231c] prose-code:rounded-md prose-code:bg-[#f3e9de] prose-code:px-1 prose-code:py-0.5 prose-code:text-[#30231c] prose-pre:prose-code:bg-transparent prose-pre:prose-code:text-inherit [&_.ck-list-marker-color::marker]:text-[var(--ck-content-list-marker-color)] [&_.image-style-side]:float-right [&_.image-style-side]:mb-5 [&_.image-style-side]:ml-7 [&_.image-style-side]:max-w-[min(45%,340px)] [&_.image-style-align-left]:float-left [&_.image-style-align-left]:mb-5 [&_.image-style-align-left]:mr-7 [&_.image-style-align-left]:max-w-[min(45%,340px)] [&_.image-style-align-center]:mx-auto [&_.image-style-align-center]:text-center max-md:prose-base max-md:[&_.image-style-align-left]:float-none max-md:[&_.image-style-align-left]:mx-0 max-md:[&_.image-style-align-left]:max-w-full max-md:[&_.image-style-side]:float-none max-md:[&_.image-style-side]:mx-0 max-md:[&_.image-style-side]:max-w-full";

  return (
    <main className="min-h-screen bg-[#f7f3ed] text-[#30231c]">
      <header className="relative overflow-hidden border-b border-[#e9dfd4] bg-[radial-gradient(ellipse_at_80%_0%,#fffdfa,transparent_38rem),linear-gradient(180deg,#f3ece3,#f7f3ed)] px-5 pb-12 pt-8 sm:px-8 md:pb-16 md:pt-10">
        <div className="mx-auto max-w-6xl">
          <Link
            href={backHref}
            className="mb-12 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#80634e] transition hover:text-[#a36e4d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a36e4d]"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            {backLabel}
          </Link>

          <div className="mx-auto max-w-4xl text-center">
            {blog.category?.name && (
              <p className="mb-5 text-[0.68rem] font-bold uppercase tracking-[0.24em] text-[#a36e4d]">
                {blog.category.name}
              </p>
            )}
            <h1 className="font-[family-name:var(--font-moriah-riona)] text-[clamp(2.8rem,7vw,6rem)] font-normal leading-[0.94] tracking-[-0.035em] text-[#30231c]">
              {blog.title}
            </h1>
            {blog.excerpt && (
              <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-[#705c4e] sm:text-lg">
                {blog.excerpt}
              </p>
            )}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-[#80634e]">
              <span className="inline-flex items-center gap-2">
                <Calendar size={15} aria-hidden="true" />
                <time dateTime={blog.published_at}>{publishedDate}</time>
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock size={15} aria-hidden="true" />
                {blog.reading_time} min read
              </span>
              {authorName && <span>Words by {authorName}</span>}
            </div>
          </div>
        </div>
      </header>

      {blog.cover_image && (
        <div className="mx-auto -mt-2 max-w-6xl px-5 sm:px-8">
          <div className="relative aspect-[16/8] overflow-hidden rounded-[1.5rem] bg-[#e8ddd0] shadow-[0_24px_70px_rgba(73,53,38,0.14)]">
            <Image
              src={blog.cover_image}
              alt={blog.cover_image_alt || blog.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 1152px"
              className="object-cover"
              unoptimized={blog.cover_image.startsWith("http")}
            />
          </div>
        </div>
      )}

      <section className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 py-12 sm:px-8 md:py-16 lg:grid-cols-[minmax(0,1fr)_250px] lg:gap-16">
        <article className="min-w-0 rounded-2xl border border-[#ece3d9] bg-[#fffdfa] px-6 py-8 shadow-[0_18px_55px_rgba(73,53,38,0.06)] sm:px-10 sm:py-12">
          {blog.tags?.length > 0 && (
            <div className="mb-8 flex flex-wrap gap-2 border-b border-[#eee5dc] pb-7">
              {blog.tags.map((tag) => (
                <span
                  key={tag.id}
                  className="rounded-full bg-[#f3ece4] px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-[#80634e]"
                >
                  {tag.name}
                </span>
              ))}
            </div>
          )}
          <div
            className={articleClassName}
            dangerouslySetInnerHTML={{ __html: sanitizedBody }}
          />
        </article>

        <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-2xl border border-[#e9dfd4] bg-[#fffdfa] p-6">
            <p className="mb-5 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-[#a36e4d]">
              In this entry
            </p>
            <SidebarItem label="Topic" value={blog.category?.name} />
            <Divider />
            <SidebarItem
              label="Published"
              value={publishedDate}
              icon={<Calendar size={14} />}
            />
            <Divider />
            <SidebarItem
              label="Reading time"
              value={`${blog.reading_time} min`}
              icon={<Clock size={14} />}
            />
          </div>

          <div className="rounded-2xl border border-[#e9dfd4] bg-[#f1e9df] p-6">
            <p className="mb-5 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-[#a36e4d]">
              About the author
            </p>
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#e3d3c3] font-[family-name:var(--font-moriah-riona)] text-lg text-[#805e46]">
                {initials}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[#30231c]">
                  {authorName}
                </p>
                <p className="break-all text-xs text-[#80634e]">
                  {blog.author?.email}
                </p>
              </div>
            </div>
          </div>
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 px-1 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#80634e] transition hover:text-[#a36e4d]"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            Explore more writing
          </Link>
        </aside>
      </section>
    </main>
  );
}

function SidebarItem({
  label,
  value,
  icon,
}: {
  label: string;
  value?: string;
  icon?: React.ReactNode;
}) {
  return (
    <div>
      <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.15em] text-[#a36e4d]">
        {label}
      </p>
      <div className="flex items-center gap-2 text-sm text-[#705c4e]">
        {icon}
        {value}
      </div>
    </div>
  );
}

function Divider() {
  return <hr className="my-4 border-[#e9dfd4]" />;
}
