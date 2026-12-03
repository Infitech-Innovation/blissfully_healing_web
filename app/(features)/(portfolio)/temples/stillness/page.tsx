import type { Metadata } from "next";
import { createMetadata } from "@/app/seo";
import StillnessTemplePage from "@/features/public/temples/TempleOfStillness";
import HydrationProvider from "@/lib/hydration-provider";
import { F_BLOGS_KEYS } from "@/hooks/useBlogs";
import { videosKeys } from "@/hooks/useVideos";
import { fetchVideosList } from "@/services/videos.endpoints";
import { getFeaturedBlogs } from "@/services/blogs.endpoints";
import { dehydrate, QueryClient } from "@tanstack/react-query";

export const metadata: Metadata = createMetadata({
    title: "Temple of Stillness",
    description: "Explore the Blissfully Healing Temple of Stillness.",
    path: "/temples/stillness",
});

export default async function StillnessPage() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 5 * 60 * 1000,
      },
    },
  });

  await Promise.all([
    queryClient.prefetchQuery({
      queryKey: videosKeys.list(1),
      queryFn: () => fetchVideosList(1),
    }),
    queryClient.prefetchQuery({
      queryKey: [...F_BLOGS_KEYS, 1],
      queryFn: () => getFeaturedBlogs(1),
    }),
  ]);

  return (
    <HydrationProvider state={dehydrate(queryClient)}>
      <StillnessTemplePage />
    </HydrationProvider>
  );
}
