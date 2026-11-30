import { ArrowDown, BookOpen } from "lucide-react";
import Image from "next/image";

export default function ShopHero() {
  return (
    <section
      className="relative mb-4 overflow-hidden rounded-[28px] border border-[#8e7540]/30 bg-[#15120e] text-[#fff4e3] sm:mb-20 lg:rounded-[36px]"
      aria-labelledby="shop-title"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-60 h-[480px] w-[480px] rounded-full border border-[#c6a55d]/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 -top-24 h-[350px] w-[350px] rounded-full border border-[#c6a55d]/10"
      />
      <div className="relative grid items-center gap-12 px-7 py-0 sm:px-12 lg:grid-cols-[1fr_0.8fr] lg:gap-16 lg:px-16">
        <div className="max-w-2xl">
          <h1 id="library-title" className="max-w-xl text-[#fff4e3]">
            Books and jewelry for{" "}
            <span className="text-[#d9b876]">your healing journey.</span>
          </h1>
          <p className="mt-6 max-w-lg text-[#c7bba8]">
            Discover thoughtful books and meaningful jewelry to inspire reflection,
            nurture your spirit, and keep your intentions close.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <a
              href="#library-collection"
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#d8b975] px-6 py-3 font-semibold text-[#17120a] transition-colors hover:bg-[#ecd39a]"
            >
              Explore the shop <ArrowDown size={17} />
            </a>
            <span className="flex items-center gap-2 text-sm text-[#a99c87]">
              <BookOpen size={16} /> Thoughtful finds for your journey
            </span>
          </div>
        </div>
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[380px] lg:max-w-none">
          <Image
            src="/images/shopheader.webp"
            alt=""
            fill
            priority
            sizes="(max-width: 1023px) 80vw, 38vw"
            className="object-contain"
          />
        </div>
      </div>
    </section>
  );
}
