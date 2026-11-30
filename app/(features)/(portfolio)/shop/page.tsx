import type { Metadata } from "next";
import { createMetadata } from "@/app/seo";
import LibrarySection from "@/features/public/shop/ShopSection";
import { ebookKeys } from "@/hooks/useEbooks";
import HydrationProvider from "@/lib/hydration-provider";
import { getEbooks } from "@/services/ebooks.endpoints";
import { dehydrate, QueryClient } from "@tanstack/react-query";

export const metadata: Metadata = createMetadata({
    title: "Marketplace | Blissfully Healing",
    description:
        "Discover a curated selection of ebooks and jewelry designed to support your healing journey. Explore our marketplace for tools that nurture your mind, body, and spirit.",
    path: "/shop",
});

export default async function EbooksPage() {
    const queryClient = new QueryClient({
        defaultOptions: {
            queries: {
                staleTime: 60 * 1000,
            },
        },
    });

    await Promise.all([
        queryClient.prefetchQuery({
            queryKey: ebookKeys.list(1),
            queryFn: () => getEbooks(1),
        }),
    ]);

    return (

        <HydrationProvider state={dehydrate(queryClient)}>
            <LibrarySection />
        </HydrationProvider>
    );
}
