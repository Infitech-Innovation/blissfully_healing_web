import { Feather, Search } from "lucide-react";
import { CornerFlourish } from "@/features/public/shop/CornerFlourish";

const skeletonCategories = ["w-24", "w-24", "w-20", "w-28", "w-24"];
const skeletonCards = [1, 2, 3, 4, 5, 6];
const fontDisplay = "font-[family-name:var(--font-moriah-riona)]";

function SkeletonBlock({ className }: { className: string }) {
  return (
    <div
      aria-hidden="true"
      className={`max-w-full animate-pulse rounded-md bg-[#29241b] motion-reduce:animate-none ${className}`}
    />
  );
}

function BlogSkeletonCard() {
  return (
    <article
      className="relative isolate flex min-w-0 flex-col rounded-[7px] border border-[#c7a05d] bg-[radial-gradient(ellipse_at_top,#201b13,#0a0908_75%)] px-5 pb-5 pt-8 text-[#ead8b5] md:px-6"
      aria-hidden="true"
    >
      <CornerFlourish className="pointer-events-none absolute left-3 top-3 z-10 size-14 fill-none stroke-[#c7a05d] stroke-[2.4]" />
      <CornerFlourish className="pointer-events-none absolute right-3 top-3 z-10 size-14 -scale-x-100 fill-none stroke-[#c7a05d] stroke-[2.4]" />
      <SkeletonBlock className="relative aspect-[1.31] w-full overflow-hidden rounded-[50%_50%_11%_11%/28%_28%_15%_15%] border-2 border-[#c7a05d] bg-[radial-gradient(ellipse_at_top,#201b13,#0a0908)] shadow-[0_0_0_2px_#806940]" />
      <div className="relative flex flex-1 flex-col items-center px-0 pb-2 pt-4 text-center">
        <div className="mb-2 w-full space-y-2">
          <SkeletonBlock className="mx-auto h-7 w-11/12" />
          <SkeletonBlock className="mx-auto h-7 w-8/12" />
        </div>
        <SkeletonBlock className="h-[17px] w-28" />
        <div
          className="mx-auto my-2.5 flex w-full max-w-[400px] items-center gap-2.5 before:h-px before:flex-1 before:bg-[linear-gradient(90deg,transparent,#c7a05d)] after:h-px after:flex-1 after:bg-[linear-gradient(90deg,#c7a05d,transparent)]"
          aria-hidden="true"
        />
        <div className="mb-5 w-full space-y-3">
          <SkeletonBlock className="h-5 w-full" />
          <SkeletonBlock className="mx-auto h-5 w-11/12" />
          <SkeletonBlock className="mx-auto h-5 w-8/12" />
        </div>
        <SkeletonBlock className="mt-auto min-h-12 w-[min(270px,calc(100%-30px))] rounded-[20px_8px] border border-[#c7a05d] bg-[linear-gradient(#201b13,#0a0908)]" />
      </div>
    </article>
  );
}

export function BlogSectionSkeleton() {
  return (
    <main
      className="min-h-screen bg-[#050505] text-[#f1eadf]"
      role="status"
      aria-label="Loading blogs"
      aria-busy="true"
    >
      <section className="bg-[radial-gradient(circle_at_24%_20%,rgba(198,161,91,0.16),transparent_24rem),linear-gradient(#050505,#0b0907)] px-4 py-14 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#dac69c]">
              <Feather className="size-4" aria-hidden="true" />
              Healing Journal
            </p>
            <h1 className={`${fontDisplay} text-[clamp(3.2rem,6vw,6.2rem)] font-normal leading-[0.86]`}>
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
              {skeletonCategories.map((width, index) => (
                <SkeletonBlock
                  key={`${width}-${index}`}
                  className={`h-9 rounded-full ${width}`}
                />
              ))}
            </div>
            <div className="mt-6 inline-flex items-center gap-2 border-b border-[#dac69c] pb-1.5">
              <SkeletonBlock className="h-4 w-32" />
              <div className="size-3.5 rounded-sm border border-[#f0d6a0]/50" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>
      <section
        id="journal-library"
        className="px-4 py-14 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c6a15b]">Journal Library</p>
              <h2 className={`${fontDisplay} mt-2 text-[clamp(2.8rem,5vw,5rem)] font-normal leading-[0.92] text-[#f1eadf]`}>
                Explore the latest reflections.
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#c6a15b3d] bg-[#c6a15b12] px-4 py-2 text-sm text-[#d5ccbf]">
              <Search className="size-4 text-[#c6a15b]" aria-hidden="true" />
              <SkeletonBlock className="h-4 w-14" />
            </div>
          </div>
          <div className="mx-auto grid max-w-[82rem] grid-cols-1 gap-16 px-1 pt-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-7">
            {skeletonCards.map((item) => <BlogSkeletonCard key={item} />)}
          </div>
        </div>
      </section>
    </main>
  );
}
