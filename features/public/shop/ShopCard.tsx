"use client";

import type { EBookList } from "@/types/ebooks.definations";
import { SacredOrbScene } from "@/features/public/home/SacredOrb";
import { View } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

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
    <div className={`relative isolate ${grid}`}>
      <Canvas
        aria-hidden="true"
        className="z-10"
        style={{
          position: "fixed",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
        }}
        camera={{ position: [0, 0, 6], fov: 40 }}
      >
        <View.Port />
      </Canvas>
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
            <View
              className="pointer-events-none absolute inset-0"
              aria-hidden="true"
            >
              <SacredOrbScene sharedCanvas />
            </View>
            <div className="pointer-events-none absolute inset-[25%] z-20 overflow-hidden rounded-md shadow-[0_10px_25px_#0009] transition-transform duration-300 group-hover:scale-105">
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
