import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AboutCta() {
  return (
    <section
      className="relative isolate flex min-h-[595px] max-sm:min-h-[480px] items-center justify-center overflow-hidden bg-black px-6 py-20 text-center font-[Arial,Helvetica,sans-serif] text-white"
      aria-labelledby="about-cta-title"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[16%] h-[360px] w-[92%] -translate-x-1/2 rounded-[50%] border border-[#8f7028]/60 max-sm:top-[22%] max-sm:h-[260px]"
      >
        <span className="absolute left-0 top-1/4 h-3 w-3 -translate-x-1/2 rounded-full bg-[#e5c45b] shadow-[0_0_20px_#d4af37]" />
        <span className="absolute right-0 top-1/4 h-3 w-3 translate-x-1/2 rounded-full bg-[#e5c45b] shadow-[0_0_20px_#d4af37]" />
      </div>
      <div className="relative z-10 w-full">
        <h2
          id="about-cta-title"
        >
          YOUR <span className="text-[#d4af37]">HEALING</span> STARTS HERE.
        </h2>
        <p className="!mt-9 !text-[clamp(18px,1.5vw,27px)] text-[#aaa8b3]">
          Take the next step toward healing and connection.
        </p>
        <div className="mt-14 flex flex-wrap justify-center gap-5 max-sm:mt-9 max-sm:flex-col max-sm:items-center">
          <Link
            href="/courses"
            className="inline-flex min-h-[40px] min-w-[300px] items-center justify-center gap-4 rounded-[15px] bg-gradient-to-b from-[#e8c965] to-[#bd942d] px-8 py-5 text-[21px] font-bold text-black transition-opacity hover:opacity-90 max-sm:min-h-16 max-sm:w-full max-sm:max-w-[320px] max-sm:min-w-0 max-sm:text-base"
          >
            Explore courses <ArrowRight size={21} />
          </Link>
          <Link
            href="/support-groups"
            className="inline-flex min-h-[40px] min-w-[300px] items-center justify-center gap-4 rounded-[15px] border border-[#bfa35a] bg-[#211b10] px-8 py-5 text-[21px] font-bold text-[#f3e5ba] transition-colors hover:bg-[#372b16] max-sm:min-h-16 max-sm:w-full max-sm:max-w-[320px] max-sm:min-w-0 max-sm:text-base"
          >
            Find community <ArrowRight size={21} />
          </Link>
        </div>
      </div>
    </section>
  );
}
