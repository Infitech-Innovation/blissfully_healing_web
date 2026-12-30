import type { Metadata } from "next";
import { dehydrate, QueryClient } from "@tanstack/react-query";
import { createMetadata } from "@/app/seo";
import ScrollDetailsContent from "./ScrollDetailsContent";
import { BLOGS_KEYS } from "@/hooks/useBlogs";
import HydrationProvider from "@/lib/hydration-provider";
import { getBlogDetails } from "@/services/blogs.endpoints";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const path = `/temples/scrolls/${encodeURIComponent(slug)}`;
  try {
    const blog = await getBlogDetails(slug);
    return createMetadata({
      title: blog.seo_title || blog.title,
      description:
        blog.seo_description || blog.excerpt || "Read a House of Vinya scroll.",
      path,
      image: blog.cover_image || "/opengraph-image.png",
    });
  } catch {
    return createMetadata({
      title: "Scroll",
      description: "Read a House of Vinya scroll.",
      path,
    });
  }
}

export default async function ScrollDetails({ params }: PageProps) {
  const { slug } = await params;
  const queryClient = new QueryClient();
  await queryClient.prefetchQuery({
    queryKey: BLOGS_KEYS.detail(slug),
    queryFn: () => getBlogDetails(slug),
  });

  return (
    <HydrationProvider state={dehydrate(queryClient)}>
      <ScrollDetailsContent slug={slug} />
    </HydrationProvider>
  );
}
