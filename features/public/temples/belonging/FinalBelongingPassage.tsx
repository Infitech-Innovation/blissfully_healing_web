"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { eyebrowClass, fontDisplay, textLinkClass } from "../stillness/styles";

export function FinalBelongingPassage() {
  return (
    <section
      id="remember-invitation"
      className="belonging-passage group relative grid min-h-svh place-content-center overflow-hidden bg-[linear-gradient(135deg,#102F81,#071B50_55%,#153B91)] px-[7vw] py-16 text-center"
    >
      {/* Background panels */}
      <div className="absolute inset-y-0 left-0 w-1/2 border-r border-[#FFD76440] bg-[linear-gradient(90deg,rgba(255,215,100,0.18),transparent),#102B70] transition-transform duration-[2400ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:-translate-x-[14%]" />

      <div className="absolute inset-y-0 right-0 w-1/2 border-l border-[#FFD76440] bg-[linear-gradient(270deg,rgba(255,215,100,0.18),transparent),#102B70] transition-transform duration-[2400ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:translate-x-[14%]" />

      {/* Original invitation lighting */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_50%_44%,rgba(255,215,100,0.24),transparent_16rem)]" />

      {/* Main content */}
      <motion.div
        className="relative z-[2]"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.3 }}
      >
        <p className={cn(eyebrowClass, "text-[#FFD764]")}>
          The Temple of Belonging
        </p>

        <h1
          className={cn(
            fontDisplay,
            "my-4 mb-[1.8rem] text-[clamp(2.5rem,7vw,7.5rem)] font-normal leading-[1] text-white",
          )}
        >
          Cosmic Depth:
          <em className="block font-normal text-[#FFD764]">Connection</em>
        </h1>

        <h4 className="mx-auto max-w-xl text-[#D0DAF2]">
          Through the vastness of the shared soul, discover the beauty of
          connection, the strength of community, and the joy of belonging.
        </h4>

        <Button
          asChild
          variant="ghost"
          className={cn("mt-8 inline-flex", textLinkClass)}
        >
          <a href="/temples/stillness" className="text-[14px] uppercase tracking-[0.18em]" style={{ color: "#F5C95F" }}>
            Continue the Journey
            <ArrowRight className="size-5 shrink-0" />
          </a>
        </Button>
      </motion.div>
    </section>
  );
}
