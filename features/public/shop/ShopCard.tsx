import type { EBookList } from "@/types/ebooks.definations";
import SacredOrb from "@/features/public/home/SacredOrb";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function CornerFlourish({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 90 90" aria-hidden="true">
      <path d="M4 82C3 41 22 10 77 5M8 8C9 33 51 41 51 19C51 2 23 5 25 22C27 36 43 24 34 18M8 8C35 10 47 48 26 51C7 54 5 27 20 26C33 25 28 43 20 35M10 76C18 52 48 43 56 59C67 81 28 89 30 69C32 51 48 60 43 71M60 9C46 20 63 37 77 21C60 24 60 17 60 9M9 60C19 48 8 39 5 35M44 45C58 40 67 43 71 51M19 18L13 13M48 47L41 40" />
      <path d="M60 60C74 64 75 76 85 79C68 83 61 71 60 60Z" />
    </svg>
  );
}

const grid = "grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3";

export function ShopCardSkeleton() {
  return (
    <div
      className={grid}
      role="status"
      aria-label="Loading products"
      aria-busy="true"
    >
      {Array.from({ length: 6 }, (_, index) => (
        <div key={index} className="animate-pulse" aria-hidden="true">
          <div className="mx-auto aspect-square w-full max-w-[400px] rounded-full bg-[#211c14]" />
          <div className="mx-auto mt-5 h-5 w-2/3 rounded bg-[#211c14]" />
          <div className="mx-auto mt-3 h-4 w-1/3 rounded bg-[#211c14]" />
        </div>
      ))}
    </div>
  );
}

export default function ShopCard({ library }: { library: EBookList[] }) {
  return (
    <div className={grid}>
      {library.map((book) => (
        <article
          key={book.slug}
          className="group flex min-w-0 flex-col items-center text-center text-[#fff4e3]"
        >
          <Link
            href={`/shop/${book.slug}`}
            aria-label={`View details for ${book.title}`}
            className="relative block aspect-square w-full max-w-[400px] rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8b975]"
          >
            <div
              className="pointer-events-none absolute inset-0"
              aria-hidden="true"
            >
              <SacredOrb />
            </div>
            <div className="pointer-events-none absolute inset-[25%] z-10 overflow-hidden rounded-md shadow-[0_10px_25px_#0009] transition-transform duration-300 group-hover:scale-105">
              <Image
                src={book.cover_image}
                alt=""
                fill
                sizes="(max-width: 639px) 45vw, (max-width: 1023px) 22vw, 160px"
                className="object-contain"
                unoptimized
              />
            </div>
          </Link>
          <div className="mt-3 flex w-full flex-1 flex-col items-center">
            <span className="text-xs uppercase tracking-[.18em] text-[#bd9b5e]">
              {book.category_label}
            </span>
            <h3 className="mt-2 text-[#fff4e3]">{book.title}</h3>
            <p className="mt-1 text-[#a99c87]">by {book.author}</p>
            <span className="mt-3 text-[#dfc58c]">
              {Number(book.price) === 0 ? "Free" : `KES ${book.price}`}
            </span>
            <Link
              href={`/shop/${book.slug}`}
              className="mt-5 inline-flex items-center gap-2 border-b border-[#a98b50] pb-1 text-sm text-[#e4ca92] transition-colors hover:text-white"
            >
              View details <ArrowUpRight size={15} />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
