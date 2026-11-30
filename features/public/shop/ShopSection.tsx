"use client";


import Pagination from "@/components/custom/Pagination";
import ShopHero from "@/features/public/shop/ShopHero";
import { useGetEbooks } from "@/hooks/useEbooks";
import { getPaginationPageSize } from "@/lib/pagination";
import { EBookList } from "@/types/ebooks.definations";
import { useState } from "react";
import ShopCard, { ShopCardSkeleton } from "./ShopCard";


const EMPTY_EBOOKS: EBookList[] = [];

// Temporary preview data; the API-backed queries below are kept for restoration.
const PREVIEW_EBOOKS: EBookList[] = [
    { id: 1, slug: "preview-return-to-self", title: "Returning to Yourself", author: "Blissfully Healing", category_label: "Self-discovery", cover_image: "/images/story-img1.webp", price: "1200.00", file_format: "PDF", file_pages: 48, file_size_mb: "4.2" },
    { id: 2, slug: "preview-moments-of-stillness", title: "Moments of Stillness", author: "Blissfully Healing", category_label: "Mindfulness", cover_image: "/images/story-img3.webp", price: "950.00", file_format: "PDF", file_pages: 36, file_size_mb: "3.1" },
    { id: 3, slug: "preview-gentle-beginnings", title: "Gentle Beginnings", author: "Blissfully Healing", category_label: "Healing", cover_image: "/images/mission.webp", price: "0.00", file_format: "PDF", file_pages: 24, file_size_mb: "2.4" },
];

export default function ShopSection() {
    const [page, setPage] = useState(1);

    // const { data: eBooksData, isLoading, isFetching } = useGetEbooks(page);

    // const eBooks = eBooksData?.results ?? EMPTY_EBOOKS;
    // const pageSize = getPaginationPageSize(eBooksData, page, eBooks.length);

    const pageSize = 6;
    const eBooks = PREVIEW_EBOOKS.slice((page - 1) * pageSize, page * pageSize);
    const isLoading = false;
    const isFetching = false;

    return (
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
            <ShopHero />
            <div id="library-collection" className="scroll-mt-28">
                {isLoading ? <ShopCardSkeleton /> : <ShopCard library={eBooks} />}
            </div>
            <Pagination
                currentPage={page}
                totalItems={PREVIEW_EBOOKS.length}
                pageSize={pageSize}
                onPageChange={setPage}
                disabled={isFetching}
            />
        </div>
    )
}
