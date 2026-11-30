"use client";

import { useEffect, useRef, useState } from "react";
import { BriefcaseBusiness, UserRound } from "lucide-react";
import Image from "next/image";

const values = [
  {
    title: "Safety",
    highlight: "Safety",
    titleBase: "",
    description:
      "This is a judgment-free space. Whatever you're carrying, you are welcome here exactly as you are.",
    icon: (
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M18 3L5.25 8.25V18C5.25 24.627 10.8645 30.0645 18 32.25C25.1355 30.0645 30.75 24.627 30.75 18V8.25L18 3Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M12.75 18L16.5 21.75L23.25 15"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Authenticity",
    highlight: "Authenticity",
    titleBase: "",
    description:
      "No performance, no perfection. We speak honestly about healing because real growth requires real honesty.",
    icon: (
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M18 30.75C18 30.75 4.5 23.25 4.5 13.5C4.5 10.0482 7.2982 7.25 10.75 7.25C13.0275 7.25 15.0225 8.4525 16.125 10.275C16.7325 9.1425 17.6925 8.22 18.855 7.625"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18 30.75C18 30.75 31.5 23.25 31.5 13.5C31.5 10.0482 28.7018 7.25 25.25 7.25C22.9725 7.25 20.9775 8.4525 19.875 10.275"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18 13.5V19.5M15 16.5H21"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Accessibility",
    highlight: "Accessibility",
    titleBase: "",
    description:
      "Healing should not be a luxury. We work to make our content and community available to as many people as possible.",
    icon: (
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M6 18H30"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M6 18C6 18 10.5 12 18 12C25.5 12 30 18 30 18"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M6 18C6 18 10.5 24 18 24C25.5 24 30 18 30 18"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="18" cy="18" r="3" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M18 6V9M18 27V30M6 18H3M33 18H30"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Spiritual Grounding",
    highlight: "Spiritual Grounding",
    titleBase: "",
    description:
      "We honor the spiritual dimension of healing — the part of you that goes beyond the mind and body.",
    icon: (
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M18 4.5C18 4.5 11.25 10.5 11.25 17.25C11.25 20.9779 14.2721 24 18 24C21.7279 24 24.75 20.9779 24.75 17.25C24.75 10.5 18 4.5 18 4.5Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M18 24V31.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M13.5 29.25H22.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M11.25 17.25C8.5 16 6 13.5 5.25 10.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M24.75 17.25C27.5 16 30 13.5 30.75 10.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Community",
    highlight: "Community",
    titleBase: "",
    description:
      "You heal faster in connection. Our groups, retreats, and shared spaces exist because no one should heal alone.",
    icon: (
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="18"
          cy="12"
          r="4.5"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <circle
          cx="7.5"
          cy="15"
          r="3.75"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <circle
          cx="28.5"
          cy="15"
          r="3.75"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="M26.25 27C26.25 23.2721 22.5563 20.25 18 20.25C13.4437 20.25 9.75 23.2721 9.75 27"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M33 29.25C33 26.1934 30.7279 23.7187 28.5 22.875"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M3 29.25C3 26.1934 5.27208 23.7187 7.5 22.875"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Growth",
    highlight: "Growth",
    titleBase: "",
    description:
      "Healing is not the destination — it is the beginning. We build tools for lasting, meaningful personal growth.",
    icon: (
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M18 31.5V13.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M18 13.5C18 13.5 18 7.5 24 4.5C24 10.5 21 13.5 18 13.5Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M18 18C18 18 18 12 12 9C12 15 15 18 18 18Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M10.5 31.5H25.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

const flows = {
  mission: [
    {
      title: "Our Mission",
      description:
        "To provide an accessible, judgment-free digital sanctuary where individuals can reconnect with themselves, heal through shared community, and build tools for lasting spiritual and emotional growth.",
      image: "/images/mission.webp",
    },
  ],
  values: values.map((value) => ({
    ...value,
    image: "/loop/clipper-discover-dark.jpg",
  })),
};

export default function AboutValues() {
  const sectionRef = useRef<HTMLElement>(null);
  const [audience, setAudience] = useState<"mission" | "values">("mission");
  const [active, setActive] = useState(0);
  const steps = flows[audience];

  useEffect(() => {
    const update = () => {
      const section = sectionRef.current;
      if (!section || window.matchMedia("(max-width: 767px)").matches) return;
      const distance = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = Math.max(
        0,
        Math.min(0.9999, -section.getBoundingClientRect().top / distance),
      );
      setActive(Math.floor(progress * steps.length));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [steps.length]);

  return (
    <section
      ref={sectionRef}
      className="relative h-[300vh] bg-black text-white max-md:h-auto"
      aria-labelledby="loop-title"
    >
      <div className="sticky top-0 flex min-h-screen flex-col overflow-hidden border-t border-white/10 bg-black px-[2.4%] pt-7 pb-8 max-md:relative max-md:min-h-0 max-md:px-6 max-md:py-16">
        <div className="flex items-end justify-between gap-8 max-md:flex-col max-md:items-start">
          <div>
            <div className="flex items-center gap-3 font-[Arial,sans-serif] text-xs font-bold tracking-[.12em] text-[#99979e]">
              <span className="h-2 w-2 rounded-full bg-[#d4af37]" /> WHAT GUIDES
              US
            </div>
            <h2
              id="loop-title"
              className="mt-3 font-[Impact,Haettenschweiler,Arial_Narrow_Bold,sans-serif] !text-[clamp(48px,6vw,88px)] !leading-[.9] !font-black !tracking-[-.03em]"
            >
              OUR <span className="text-[#d4af37]">PURPOSE.</span>
            </h2>
            <p className="mt-3 font-[Arial,sans-serif] !text-base text-[#a5a3ae]">
              Our mission and values guide the space we hold for healing,
              connection, and growth.
            </p>
          </div>
          <div
            className="flex rounded-[999px] border-2 border-[#d4af37] bg-[#0c0c12] p-2 shadow-[0_0_16px_#d4af3733] font-[Arial,sans-serif] text-sm font-bold"
            aria-label="Choose topic"
          >
            {(["mission", "values"] as const).map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={audience === item}
                onClick={() => {
                  setActive(0);
                  setAudience(item);
                }}
                className={`flex min-w-[120px] max-[380px]:min-w-0 max-[380px]:px-4 items-center justify-center gap-2 rounded-full px-5 py-3 transition-colors ${audience === item ? "bg-white text-black" : "text-[#929198] hover:text-white"}`}
              >
                {item === "mission" ? (
                  <UserRound size={15} />
                ) : (
                  <BriefcaseBusiness size={15} />
                )}
                {item === "mission" ? "Mission" : "Values"}
              </button>
            ))}
          </div>
        </div>
        <div className="relative grid flex-1 grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] items-center gap-0 pt-10 max-md:grid-cols-1 max-md:gap-8 max-md:pt-8">
          <div className="relative flex min-h-[490px] items-center pl-[180px] max-lg:pl-[155px] max-md:min-h-0 max-md:pl-0">
            <svg
              className="pointer-events-none absolute inset-y-0 left-0 h-full w-[150px] overflow-visible max-md:hidden"
              viewBox="0 0 150 490"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M 105 10 C 15 150, 15 340, 105 480"
                fill="none"
                stroke="#9b7927"
                strokeWidth="1.5"
              />
            </svg>
            <div className="absolute inset-y-0 left-0 w-[150px] font-[Impact,sans-serif] text-[28px] text-[#57535a] max-md:hidden">
              {steps.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() =>
                    sectionRef.current &&
                    window.scrollTo({
                      top:
                        sectionRef.current.getBoundingClientRect().top +
                        window.scrollY +
                        (sectionRef.current.offsetHeight - window.innerHeight) *
                          ((index + 0.02) / steps.length),
                      behavior: "smooth",
                    })
                  }
                  className={`absolute -translate-y-1/2 transition-colors hover:text-white ${active === index ? "text-[#e5c45b]" : ""}`}
                  style={{
                    top: `${steps.length === 1 ? 50 : 4 + (92 * index) / (steps.length - 1)}%`,
                    left: `${steps.length === 1 ? 50 : 50 + 64 * Math.pow((index / (steps.length - 1)) * 2 - 1, 2)}px`,
                  }}
                  aria-label={`Go to step ${index + 1}`}
                  aria-current={active === index ? "step" : undefined}
                >
                  {String(index + 1).padStart(2, "0")}
                </button>
              ))}
            </div>
            <div
              className="w-full max-w-[560px] max-md:max-w-none"
              aria-live="polite"
            >
              {audience === "values" && (
                <div className="mb-5 text-[#d4af37]">
                  {values[active]?.icon}
                </div>
              )}
              <h1>
                {steps[active].title}
              </h1>
              <h4 className="mt-4 text-[#a5a3ae]">
                {steps[active].description}
              </h4>
              <div className="mt-6 hidden gap-2 max-md:flex">
                {steps.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setActive(index)}
                    aria-label={`Show step ${index + 1}`}
                    aria-pressed={active === index}
                    className={`h-2 w-8 rounded-full ${active === index ? "bg-[#d4af37]" : "bg-[#3a383f]"}`}
                  />
                ))}
              </div>
            </div>
          </div>
          <div
            className="relative flex h-[min(62vh,540px)] items-center justify-center max-md:h-[min(95vw,420px)]"
            aria-hidden="true"
          >
            {audience === "values" ? (
              <div className="flex h-[78%] w-[260px] flex-col items-center justify-center rounded-[36px] border border-[#9b7927] bg-[#100e0a] p-8 text-center shadow-[0_0_60px_#d4af3726]">
                <div className="text-[#d4af37]">{values[active]?.icon}</div>
                <div className="mt-6 text-3xl font-semibold text-white">
                  {steps[active].title}
                </div>
                <span className="mt-4 text-sm tracking-widest text-[#bfa65f]">
                  BLISSFULLY HEALING
                </span>
              </div>
            ) : (
              <Image
                src={steps[active].image}
                width={500}
                height={500}
                alt=""
                className="h-full w-auto max-w-full object-contain"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
