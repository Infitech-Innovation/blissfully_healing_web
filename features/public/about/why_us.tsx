import { BookOpen, Heart, Leaf, Sparkles, Users } from "lucide-react";

const points = [
    {
        title: "Your journey",
        delay: "0s",
        description: "Begin wherever you are.",
        icon: Heart,
        position: "left-1/2 top-0 -translate-x-1/2 -translate-y-1/2",
        text: "top-[-54px] left-1/2 -translate-x-1/2",
    },
    {
        title: "Guidance",
        delay: "5s",
        description: "Learn at your own pace.",
        icon: BookOpen,
        position: "right-0 top-1/2 -translate-y-1/2 translate-x-1/2",
        text: "left-[calc(100%+18px)] top-1/2 -translate-y-1/2 max-[640px]:left-auto max-[640px]:right-0 max-[640px]:top-[calc(100%+8px)] max-[640px]:translate-y-0",
    },
    {
        title: "Connection",
        delay: "7.5s",
        description: "Find support in community.",
        icon: Users,
        position: "bottom-[8%] right-[14%] translate-y-1/2",
        text: "top-[calc(100%+10px)] left-1/2 -translate-x-1/2",
    },
    {
        title: "Healing",
        delay: "12.5s",
        description: "Make space for yourself.",
        icon: Sparkles,
        position: "bottom-[8%] left-[14%] translate-y-1/2",
        text: "top-[calc(100%+10px)] left-1/2 -translate-x-1/2",
    },
    {
        title: "Growth",
        delay: "15s",
        description: "Reconnect and grow.",
        icon: Leaf,
        position: "left-0 top-1/2 -translate-x-1/2 -translate-y-1/2",
        text: "right-[calc(100%+18px)] top-1/2 -translate-y-1/2 text-right max-[640px]:right-auto max-[640px]:left-0 max-[640px]:top-[calc(100%+8px)] max-[640px]:translate-y-0 max-[640px]:text-left",
    },
];

export default function WhyUs() {
    return (
        <section
            className="overflow-hidden bg-black px-6 pb-16 text-center text-white sm:px-10 sm:pt-12 sm:pb-44"
            aria-labelledby="why-us-title"
        >
            <div className="mx-auto max-w-5xl">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[.18em] text-[#aaa6a0]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#d4af37]" /> Why
                    Blissfully Healing
                </span>
                <h1 id="why-us-title" className="mt-7">
                    Healing is a journey.
                    <br />
                    <span className="text-[#d4af37]">
                        You don’t have to walk it alone.
                    </span>
                </h1>
                <div className="mt-8 flex justify-center">
                    <p className="w-full max-w-xl text-center text-[#aaa7a5]">
                        Blissfully Healing brings guidance, community, and care together in a
                        space where you can reconnect with yourself.
                    </p>
                </div>
            </div>
            <div className="relative mx-auto mt-36 max-sm:hidden h-[250px] w-[min(100%,330px)] rounded-[50%] border border-[#d9c895] sm:mt-40 sm:h-[350px] sm:w-[460px]">
                <div className="absolute left-1/2 top-1/2 aspect-square h-[76%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#e9c24c] shadow-[0_0_50px_#d4af3714]" />
                <div className="absolute left-1/2 top-1/2 flex aspect-square h-[64%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[#3e382b] bg-[#080807]">
                    <span className="text-[clamp(19px,3vw,28px)] font-semibold tracking-tight">
                        blissfully <span className="text-[#d4af37]">healing.</span>
                    </span>
                    <span className="mt-3 text-[8px] font-semibold uppercase tracking-[.17em] text-[#a8a29a]">
                        Heal · Connect · Grow
                    </span>
                </div>
                {points.map(({ title, description, icon: Icon, position, text, delay }) => (
                    <div key={title} className={`absolute z-10 ${position}`}>
                        <div style={{ animationDelay: delay }} className="flex h-10 w-10 items-center justify-center rounded-full border border-[#3d382e] bg-[#0e0d0b] text-[#d4af37] motion-safe:animate-[orbit-glow_20s_linear_infinite] sm:h-12 sm:w-12">
                            <Icon size={16} strokeWidth={1.5} />
                        </div>
                        <div className={`absolute w-48 text-center ${text}`}>
                            <h4 className="block text-[#f4f1ea]">
                                {title}
                            </h4>
                            <h5 className="mt-1 text-[#a8a4a2]">
                                {description}
                            </h5>
                        </div>
                    </div>
                ))}
                <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible motion-reduce:hidden" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                    <circle r="0.8" fill="#e5c45b" style={{ filter: "drop-shadow(0 0 3px #d4af37)" }}>
                        <animateMotion path="M 50,0 A 50,50 0 1,1 49.99,0 Z" dur="20s" repeatCount="indefinite" />
                    </circle>
                </svg>
            </div>
            <div className="mx-auto mt-12 grid max-w-md grid-cols-1 gap-4 text-left sm:hidden">
                {points.map(({ title, description, icon: Icon }) => (
                    <div key={title} className="flex items-center gap-4 rounded-xl border border-[#3d382e] bg-[#0e0d0b] p-4">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#9b7927] text-[#d4af37]"><Icon size={18} /></span>
                        <div><h4 className="text-[#f4f1ea]">{title}</h4><p className="text-[#a8a4a2]">{description}</p></div>
                    </div>
                ))}
            </div>
        </section>
    );
}
