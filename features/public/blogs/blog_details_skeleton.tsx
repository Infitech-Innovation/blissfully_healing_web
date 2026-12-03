function SkeletonBlock({ className }: { className: string }) {
  return (
    <div
      aria-hidden="true"
      className={`max-w-full animate-pulse rounded-md bg-[#e7d9cb] motion-reduce:animate-none ${className}`}
    />
  );
}

function SidebarCardSkeleton({ author = false }: { author?: boolean }) {
  return (
    <div className="rounded-2xl border border-[#e9dfd4] bg-[#fffdfa] p-6">
      <SkeletonBlock className="mb-5 h-6 w-24" />

      {author ? (
        <div className="flex items-center gap-3">
          <SkeletonBlock className="h-11 w-11 rounded-full" />
          <div className="min-w-0 flex-1 space-y-2">
            <SkeletonBlock className="h-4 w-28" />
            <SkeletonBlock className="h-3 w-36" />
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {[1, 2, 3].map((item) => (
            <div key={item}>
              <SkeletonBlock className="mb-2 h-3 w-24" />
              <SkeletonBlock className="h-4 w-32" />
              {item < 3 ? <hr className="mt-4 border-[#e9dfd4]" /> : null}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function BlogDetailsSkeleton() {
  return (
    <main
      className="min-h-screen bg-[#f7f3ed] text-[#30231c]"
      aria-label="Loading blog details"
      aria-busy="true"
    >
      <header className="border-b border-[#e9dfd4] bg-[radial-gradient(ellipse_at_80%_0%,#fffdfa,transparent_38rem),linear-gradient(180deg,#f3ece3,#f7f3ed)] px-5 pb-12 pt-8 sm:px-8 md:pb-16 md:pt-10">
        <div className="mx-auto max-w-6xl">
          <SkeletonBlock className="mb-12 h-4 w-36 bg-[#dfd2c5]" />
          <div className="mx-auto max-w-4xl">
            <SkeletonBlock className="mx-auto mb-5 h-3 w-24 bg-[#dfd2c5]" />
            <SkeletonBlock className="mx-auto h-12 w-full max-w-3xl rounded-lg md:h-16" />
            <SkeletonBlock className="mx-auto mt-3 h-12 w-10/12 max-w-2xl rounded-lg md:h-16" />
            <div className="mt-6 space-y-3">
              <SkeletonBlock className="mx-auto h-5 w-full max-w-2xl" />
              <SkeletonBlock className="mx-auto h-5 w-10/12 max-w-xl" />
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <SkeletonBlock className="h-4 w-32 bg-[#dfd2c5]" />
              <SkeletonBlock className="h-4 w-24 bg-[#dfd2c5]" />
              <SkeletonBlock className="h-4 w-36 bg-[#dfd2c5]" />
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto -mt-2 max-w-6xl px-5 sm:px-8">
        <SkeletonBlock className="aspect-[16/8] w-full rounded-[1.5rem] bg-[#e4d7ca] shadow-[0_24px_70px_rgba(73,53,38,0.14)]" />
      </div>

      <section className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 py-12 sm:px-8 md:py-16 lg:grid-cols-[minmax(0,1fr)_250px] lg:gap-16">
        <article className="min-w-0 rounded-2xl border border-[#ece3d9] bg-[#fffdfa] px-6 py-8 shadow-[0_18px_55px_rgba(73,53,38,0.06)] sm:px-10 sm:py-12">
          <div className="mb-8 flex gap-2 border-b border-[#eee5dc] pb-7">
            <SkeletonBlock className="h-7 w-20 rounded-full" />
            <SkeletonBlock className="h-7 w-24 rounded-full" />
            <SkeletonBlock className="h-7 w-16 rounded-full" />
          </div>
          <div className="space-y-4">
            <SkeletonBlock className="h-5 w-full" />
            <SkeletonBlock className="h-5 w-full" />
            <SkeletonBlock className="h-5 w-10/12" />
            <SkeletonBlock className="h-5 w-11/12" />
            <SkeletonBlock className="h-5 w-7/12" />
          </div>
        </article>

        <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
          <SidebarCardSkeleton />
          <SidebarCardSkeleton author />
          <SkeletonBlock className="h-4 w-40 bg-[#dfd2c5]" />
        </aside>
      </section>
    </main>
  );
}
