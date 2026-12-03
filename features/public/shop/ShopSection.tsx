"use client";


import Pagination from "@/components/custom/Pagination";
import ShopHero from "@/features/public/shop/ShopHero";
import { useGetEbooks } from "@/hooks/useEbooks";
import { getPaginationPageSize } from "@/lib/pagination";
import { EBookList } from "@/types/ebooks.definations";
import { useState } from "react";
import ShopCard, { ShopCardSkeleton } from "./ShopCard";


const EMPTY_EBOOKS: EBookList[] = [];

export default function ShopSection() {
    const [page, setPage] = useState(1);

    const { data: eBooksData, isLoading, isFetching } = useGetEbooks(page);

    const eBooks = eBooksData?.results ?? EMPTY_EBOOKS;
    const pageSize = getPaginationPageSize(eBooksData, page, eBooks.length);

    // const pageSize = 6;
    // const eBooks = eBooksData?.results.slice((page - 1) * pageSize, page * pageSize) ?? EMPTY_EBOOKS;
    // const isLoading = false;
    // const isFetching = false;

    return (
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
            <ShopHero />
            <div id="library-collection" className="scroll-mt-28">
                {isLoading ? <ShopCardSkeleton /> : <ShopCard library={eBooks} />}
            </div>
            <Pagination
                currentPage={page}
                totalItems={eBooks.length}
                pageSize={pageSize}
                onPageChange={setPage}
                disabled={isFetching}
            />
        </div>
    )
}
