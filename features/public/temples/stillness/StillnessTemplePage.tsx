"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import ArchiveSection, { ArchiveSkeletonSection } from "./ArchiveSection";
import { ArrivalSection } from "./ArrivalSection";
import { FinalPassageSection } from "./FinalPassageSection";
import { ReflectionPoolSection } from "./ReflectionPoolSection";
import { SilenceSection } from "./SilenceSection";
import { TempleHeader } from "./TempleHeader";
import { WisdomSection } from "./WisdomSection";
import { quotes } from "./data";
import { noiseBackground } from "./styles";
import { useStillnessTempleEffects } from "./useStillnessTemple";
import { useGetVideos } from "@/hooks/useVideos";
import { useFeaturedBlogs } from "@/hooks/useBlogs";
import VideoSanctuarySkeleton from "@/components/skeleton/VideoSanctuary";

export default function StillnessTemplePage() {
  const [quiet, setQuiet] = useState(false);
  const [activeVideo, setActiveVideo] = useState<number | null>(null);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useStillnessTempleEffects({ quiet, soundOn, audioRef });

  useEffect(() => {
    const timer = setInterval(
      () => setQuoteIndex((i) => (i + 1) % quotes.length),
      15000,
    );
    return () => clearInterval(timer);
  }, []);

  const handleToggleMeditationMode = () => {
    const nextQuiet = !quiet;
    const audio = audioRef.current;

    setQuiet(nextQuiet);
    setSoundOn(nextQuiet);

    if (!audio) {
      return;
    }

    if (nextQuiet) {
      audio.volume = 0.18;
      audio.play().catch(() => undefined);
    } else {
      audio.pause();
    }
  };

  const { data: videos, isLoading: isVideoLoading } = useGetVideos();
  const { data: FeaturedBlogData, isLoading: isBlogLoading } =
    useFeaturedBlogs();
  return (
    <main className="relative overflow-x-hidden bg-[#050505] text-[#f1eadf]">
      <audio ref={audioRef} src="/audio/temple-ambience.mp3" loop />
      <div
        className="pointer-events-none fixed inset-0 z-[100] opacity-[0.035] mix-blend-screen"
        style={{ backgroundImage: noiseBackground }}
      />

      <TempleHeader
        quiet={quiet}
        soundOn={soundOn}
        onToggleMeditation={handleToggleMeditationMode}
        onToggleSound={() => setSoundOn((value) => !value)}
      />

      <div
        className={cn(
          "transition-[filter] duration-[1200ms] ease-in-out",
          quiet && "brightness-[0.84] saturate-[0.72]",
        )}
      >
        <ArrivalSection
          quiet={quiet}
          onToggleQuiet={handleToggleMeditationMode}
        />
        <SilenceSection />
        {isVideoLoading ? (
          <VideoSanctuarySkeleton />
        ) : (
          <ReflectionPoolSection
            videos={videos?.results ?? []}
            activeVideo={activeVideo}
            onSelect={setActiveVideo}
            onClose={() => setActiveVideo(null)}
          />
        )}
        {isBlogLoading ? (
          <ArchiveSkeletonSection />
        ) : (
          <ArchiveSection blogs={FeaturedBlogData?.results} />
        )}

        <WisdomSection quoteIndex={quoteIndex} />
        <FinalPassageSection />
      </div>
    </main>
  );
}
