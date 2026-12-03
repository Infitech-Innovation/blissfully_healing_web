import { createMetadata } from "@/app/seo";
import VoyagePage from "@/features/public/temples/voyage/VoyagePage";
import { retreatKeys } from "@/hooks/useRetreats";
import HydrationProvider from "@/lib/hydration-provider";
import { getRetreats } from "@/services/retreats.endpoints";
import { dehydrate, QueryClient } from "@tanstack/react-query";
import { Metadata } from "next";

export const metadata: Metadata = createMetadata({
  title: "Voyage",
  description:
    "Explore Blissfully Healing retreats designed for restoration, emotional spaciousness, and grounded integration.",
  path: "/temples/voyage",
});

export default async function page() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,
      },
    },
  });

  await queryClient.prefetchQuery({
    queryKey: retreatKeys.list(),
    queryFn: () => getRetreats(),
  });

  return (
    <HydrationProvider state={dehydrate(queryClient)}>
      <VoyagePage />
    </HydrationProvider>
  );
}
