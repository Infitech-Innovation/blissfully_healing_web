import type { Metadata } from "next";
import { dehydrate, QueryClient } from "@tanstack/react-query";
import { createMetadata } from "@/app/seo";
import PublicVideosPage from "@/features/public/videos/VideosPage";
import HydrationProvider from "@/lib/hydration-provider";
import { videosKeys } from "@/hooks/useVideos";
import { fetchVideosList } from "@/services/videos.endpoints";

export const metadata: Metadata = createMetadata({
  title: "Healing Videos",
  description:
    "Watch Blissfully Healing video resources for guided care, emotional wellness, and reflection.",
  path: "/temples/stillness/videos",
});

export default async function VideosPage() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 5 * 60 * 1000,
      },
    },
  });

  await queryClient.prefetchQuery({
    queryKey: videosKeys.list(1),
    queryFn: () => fetchVideosList(1),
  });

  return (
    <HydrationProvider state={dehydrate(queryClient)}>
      <PublicVideosPage />
    </HydrationProvider>
  );
}
