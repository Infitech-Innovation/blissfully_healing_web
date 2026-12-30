"use client";

import Image from "next/image";
import Link from "next/link";

import { useEffect, useRef, useState } from "react";
import { useBlogs } from "@/hooks/useBlogs";

export default function ScrollBlogs() {
  const galleryRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const gallery = galleryRef.current;
    if (gallery && window.matchMedia("(min-width: 640px)").matches)
      gallery.scrollLeft = (gallery.scrollWidth - gallery.clientWidth) / 2;
  }, []);
  const { data, isLoading, isError } = useBlogs("", "", "", page);
  const blogs = data?.results ?? [];

  return (
    <section
      className="mt-16 overflow-hidden bg-white text-black sm:mt-24"
      aria-label="House of Vinya scrolls"
    >
      <div
        ref={galleryRef}
        className="overflow-x-hidden sm:overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        onMouseMove={(event) => {
          if (!window.matchMedia("(min-width: 640px)").matches) return;
          const gallery = event.currentTarget;
          const bounds = gallery.getBoundingClientRect();
          const position = Math.max(
            0,
            Math.min(1, (event.clientX - bounds.left) / bounds.width),
          );
          gallery.scrollLeft =
            position * (gallery.scrollWidth - gallery.clientWidth);
        }}
      >
        <div className="relative grid w-full grid-cols-2 gap-[10px] px-[10px] sm:w-[111.11%] sm:grid-cols-5">
          <div className="absolute left-1/2 top-0 z-10 flex -translate-x-1/2 items-start justify-center gap-[clamp(1rem,2vw,2.5rem)]">
            <h1 className="whitespace-nowrap font-sans text-[clamp(6rem,19vw,23rem)] font-black uppercase leading-[0.8] tracking-[-0.08em]">
              Scrolls
            </h1>
            <p className="w-[clamp(6rem,12vw,14rem)] shrink-0 font-sans text-[clamp(0.85rem,1.8vw,2rem)] font-normal leading-[1.2]">
              House of Vinya
            </p>
          </div>
          <div className="col-span-2 grid grid-cols-2 gap-[10px] pt-28 sm:hidden">
            {isLoading &&
              Array.from({ length: 8 }, (_, index) => (
                <div
                  key={index}
                  aria-hidden="true"
                  className="aspect-[3/4] w-full animate-pulse bg-neutral-200 motion-reduce:animate-none"
                />
              ))}
            {blogs.map((blog) => (
              <Link
                key={blog.id}
                href={`/temples/scrolls/${encodeURIComponent(blog.slug)}`}
                aria-label={`Read ${blog.title}`}
                className="relative block aspect-[3/4] w-full overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              >
                <Image
                  src={blog.cover_image || "/images/bg.webp"}
                  alt={blog.cover_image_alt || blog.title}
                  fill
                  sizes="50vw"
                  unoptimized={blog.cover_image?.startsWith("http")}
                  className="object-cover"
                />
              </Link>
            ))}
          </div>
          {Array.from({ length: 5 }, (_, column) => (
            <div
              key={column}
              className={`relative hidden space-y-[10px] sm:block ${column === 2 ? "sm:z-20 sm:pt-[clamp(80px,10vw,186px)]" : column === 1 || column === 3 ? "sm:pt-[clamp(180px,23vw,436px)]" : "sm:pt-1"}`}
            >
              {isLoading &&
                Array.from({ length: 4 }, (_, row) => (
                  <div
                    key={row}
                    aria-hidden="true"
                    className="aspect-[3/4] w-full animate-pulse bg-neutral-200 motion-reduce:animate-none"
                  />
                ))}
              {blogs
                .filter((_, index) => index % 5 === column)
                .map((blog) => (
                  <Link
                    key={blog.id}
                    href={`/temples/scrolls/${encodeURIComponent(blog.slug)}`}
                    aria-label={`Read ${blog.title}`}
                    className="relative block aspect-[3/4] w-full overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                  >
                    <Image
                      src={blog.cover_image || "/images/bg.webp"}
                      alt={blog.cover_image_alt || blog.title}
                      fill
                      sizes="(max-width: 639px) 50vw, 23vw"
                      unoptimized={blog.cover_image?.startsWith("http")}
                      className="object-cover"
                    />
                  </Link>
                ))}
            </div>
          ))}
        </div>
      </div>
      {isLoading && (
        <span className="sr-only" role="status">
          Loading scrolls...
        </span>
      )}
      {isError && (
        <p className="px-6 py-12 text-center" role="alert">
          Unable to load scrolls. Please try again later.
        </p>
      )}
      {!isLoading && !isError && blogs.length === 0 && (
        <p className="px-6 py-12 text-center">No scrolls available yet.</p>
      )}
      {(data?.previous || data?.next) && (
        <nav
          aria-label="Scroll pages"
          className="flex justify-center gap-6 px-6 py-10"
        >
          <button
            type="button"
            disabled={!data.previous}
            onClick={() => setPage((current) => current - 1)}
            className="disabled:opacity-40"
          >
            Previous
          </button>
          <span>Page {page}</span>
          <button
            type="button"
            disabled={!data.next}
            onClick={() => setPage((current) => current + 1)}
            className="disabled:opacity-40"
          >
            Next
          </button>
        </nav>
      )}
    </section>
  );
}
