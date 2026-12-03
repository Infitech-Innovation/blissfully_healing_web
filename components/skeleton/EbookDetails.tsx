export default function EbookDetailSkeleton() {
  return (
    <div className="min-h-screen bg-black px-4 py-10 sm:px-6 lg:px-8" role="status" aria-label="Loading book details" aria-busy="true">
      <div className="mx-auto max-w-5xl animate-pulse motion-reduce:animate-none" aria-hidden="true">
        <div className="mb-8 h-4 w-32 rounded bg-[#29241b]" />
        <div className="grid gap-10 md:grid-cols-3">
          <div className="flex flex-col items-center">
            <div className="aspect-square w-full max-w-[400px] rounded-full bg-[#211c14]" />
            <div className="mt-3 h-3 w-24 rounded bg-[#29241b]" />
          </div>
          <div className="space-y-6 sm:p-4 md:col-span-2">
            <div className="h-9 w-3/4 rounded bg-[#29241b]" />
            <div className="h-4 w-1/3 rounded bg-[#29241b]" />
            <div className="h-20 rounded bg-[#211c14]" />
            <div className="space-y-3">
              <div className="h-4 w-1/3 rounded bg-[#29241b]" />
              <div className="h-4 w-full rounded bg-[#29241b]" />
              <div className="h-4 w-4/5 rounded bg-[#29241b]" />
            </div>
            <div className="h-12 rounded bg-[#211c14]" />
          </div>
        </div>
      </div>
    </div>
  );
}
