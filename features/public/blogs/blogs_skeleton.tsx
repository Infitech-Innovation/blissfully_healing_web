import { Crown, Feather } from "lucide-react";
import { CornerFlourish } from "@/features/public/ebooks/LibraryCard";
import styles from "@/features/public/ebooks/LibraryCard.module.css";

const skeletonCategories = ["w-24", "w-20", "w-28", "w-24"];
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
    <article className={styles.card} aria-hidden="true">
      <div className={styles.badge}><Crown size={44} strokeWidth={1.4} /></div>
      <CornerFlourish className={styles.topLeft} />
      <CornerFlourish className={styles.topRight} />
      <CornerFlourish className={styles.bottomLeft} />
      <CornerFlourish className={styles.bottomRight} />
      <SkeletonBlock className={styles.productImage} />
      <div className={styles.content}>
        <div className="mb-2 w-full space-y-2">
          <SkeletonBlock className="mx-auto h-7 w-11/12" />
          <SkeletonBlock className="mx-auto h-7 w-8/12" />
        </div>
        <SkeletonBlock className="h-[17px] w-28" />
        <div className={styles.divider}><Crown size={26} strokeWidth={1.4} /></div>
        <div className="mb-5 w-full space-y-3">
          <SkeletonBlock className="h-5 w-full" />
          <SkeletonBlock className="mx-auto h-5 w-11/12" />
          <SkeletonBlock className="mx-auto h-5 w-8/12" />
        </div>
        <div className={`${styles.button} mt-auto`}><SkeletonBlock className="h-4 w-full" /></div>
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
            <SkeletonBlock className="mt-6 h-6 w-40" />
          </div>
        </div>
      </section>
      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c6a15b]">Journal Library</p>
              <h2 className={`${fontDisplay} mt-2 text-[clamp(2.8rem,5vw,5rem)] font-normal leading-[0.92] text-[#f1eadf]`}>
                Explore the latest reflections.
              </h2>
            </div>
            <SkeletonBlock className="h-10 w-28 rounded-full" />
          </div>
          <div className={`${styles.collection} mx-auto max-w-[82rem]`}>
            {skeletonCards.map((item) => <BlogSkeletonCard key={item} />)}
          </div>
        </div>
      </section>
    </main>
  );
}
