"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence } from "framer-motion";
import { ReflectionModal } from "@/features/public/temples/stillness/ReflectionPoolSection";
import { useQuery } from "@tanstack/react-query";
import { fetchVideosList } from "@/services/videos.endpoints";
import type { VideoAsset } from "@/types/videos.definations";

export default function ScrollVideos() {
  const [showAll, setShowAll] = useState(false);
  const [activeVideo, setActiveVideo] = useState<number | null>(null);
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["videos", "all-scrolls"],
    queryFn: async () => {
      const videos: VideoAsset[] = [];
      let page = 1;
      let next: string | null;
      do {
        const result = await fetchVideosList(page);
        videos.push(...result.results);
        next = result.next;
        page += 1;
      } while (next);
      return videos;
    },
    staleTime: 5 * 60 * 1000,
  });
  const videos = data ?? [];
  const visibleVideos = showAll ? videos : videos.slice(0, 6);
  const activeIndex = videos.findIndex((video) => video.id === activeVideo);
  const selectedVideo = activeIndex >= 0 ? videos[activeIndex] : null;

  return (
    <section
      className="bg-white px-5 py-12 text-black sm:px-10 sm:py-16 lg:px-16"
      aria-labelledby="scroll-videos-title"
    >
      <h2
        id="scroll-videos-title"
        className="mb-10 font-serif text-[clamp(5rem,7vw,8.5rem)] font-normal leading-[0.85] tracking-[-0.04em] sm:mb-14"
      >
        Reflection Videos
      </h2>

      {isLoading && (
        <div role="status" aria-label="Loading videos">
          <div
            aria-hidden="true"
            className="grid grid-cols-1 gap-x-[15px] gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
          >
            {Array.from({ length: 6 }, (_, index) => (
              <div key={index} className="motion-safe:animate-pulse">
                <div className="aspect-[4/5] bg-neutral-200 sm:aspect-square" />
                <div className="pt-4">
                  <div className="h-6 w-3/4 bg-neutral-200" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {isError && (
        <div className="py-12 text-center" role="alert">
          <p>Unable to load videos.</p>
          <button
            type="button"
            onClick={() => void refetch()}
            className="mt-4 underline underline-offset-4"
          >
            Try again
          </button>
        </div>
      )}
      {!isLoading && !isError && videos.length === 0 && (
        <p className="py-12 text-center">No videos available yet.</p>
      )}

      <div className="grid grid-cols-1 gap-x-[15px] gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {visibleVideos.map((video) => (
          <article key={video.id}>
            <div className="relative aspect-[4/5] overflow-hidden bg-neutral-100 sm:aspect-square">
              <button
                type="button"
                onClick={() => setActiveVideo(video.id)}
                aria-label={`Play ${video.title}`}
                className="absolute inset-0 block h-full w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-black"
              >
                <Image
                  src={video.thumbnail_image || "/images/bg.webp"}
                  alt=""
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  unoptimized={Boolean(
                    video.thumbnail_image?.startsWith("http"),
                  )}
                  className="object-cover"
                />
              </button>
            </div>
            <div className="flex items-start justify-between gap-4 pt-4">
              <h3 className="text-lg leading-tight sm:text-xl">
                {video.title}
              </h3>
            </div>
          </article>
        ))}
      </div>

      <AnimatePresence>
        {selectedVideo && (
          <ReflectionModal
            video={selectedVideo}
            onClose={() => setActiveVideo(null)}
            onNext={() =>
              setActiveVideo(videos[(activeIndex + 1) % videos.length].id)
            }
            hasNext={videos.length > 1}
          />
        )}
      </AnimatePresence>

      {videos.length > 6 && (
        <div className="flex justify-center py-10">
          <button
            type="button"
            onClick={() => setShowAll((current) => !current)}
            className="border border-black px-8 py-3 text-sm uppercase tracking-[0.12em] transition hover:bg-black hover:text-white"
          >
            {showAll ? "Show fewer videos" : "All videos"}
          </button>
        </div>
      )}
    </section>
  );
}
