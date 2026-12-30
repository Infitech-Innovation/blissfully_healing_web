import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CornerFlourish } from "@/features/public/shop/CornerFlourish";
import styles from "@/features/public/ebooks/LibraryCard.module.css";
import { eyebrowClass, fontDisplay } from "./styles";
import { Blog } from "@/types/blogs.definations";

export function ArchiveSkeletonSection() {
  return (
    <section
      className="min-h-screen bg-[radial-gradient(circle_at_50%_16%,rgba(198,161,91,0.09),transparent_25rem),#0a0908] px-[6vw] py-16"
      role="status"
      aria-label="Loading archive"
      aria-busy="true"
    >
      <div className="mx-auto mb-16 max-w-[46rem] text-center">
        <p className={eyebrowClass}>The Archive</p>
        <h1
          className={`${fontDisplay} my-4 text-[clamp(3rem,5.5vw,5.7rem)] font-normal leading-[0.94]`}
        >
          Written works from the inner chamber.
        </h1>
      </div>
      <div
        className={`${styles.collection} mx-auto max-w-[85rem] animate-pulse motion-reduce:animate-none`}
        aria-hidden="true"
      >
        {Array.from({ length: 3 }, (_, index) => (
          <div className={`${styles.card} min-h-[32rem]`} key={index}>
            <div className={`${styles.productImage} bg-[#29241b]`} />
            <div className={`${styles.content} gap-4`}>
              <div className="h-7 w-3/4 rounded bg-[#29241b]" />
              <div className="h-3 w-1/3 rounded bg-[#29241b]" />
              <div className="mt-4 h-4 w-full rounded bg-[#29241b]" />
              <div className="h-4 w-5/6 rounded bg-[#29241b]" />
              <div className="mt-auto h-12 w-3/4 rounded-full bg-[#29241b]" />
            </div>
          </div>
        ))}
      </div>
      <span className="sr-only">Loading archive</span>
    </section>
  );
}

export function ArchiveErrorSection() {
  return (
    <section className="min-h-screen bg-[radial-gradient(circle_at_50%_16%,rgba(198,161,91,0.09),transparent_25rem),#0a0908] px-[6vw] py-16">
      <div className="mx-auto mb-16 max-w-[46rem] text-center">
        <p className={eyebrowClass}>The Archive</p>
        <h1
          className={`${fontDisplay} my-4 text-[clamp(3rem,5.5vw,5.7rem)] font-normal leading-[0.94]`}
        >
          Written works from the inner chamber.
        </h1>
      </div>
    </section>
  );
}

export default function ArchiveSection({
  blogs: _blogs = [],
}: {
  blogs?: Blog[];
}) {
  return (
    <section className="min-h-screen bg-[radial-gradient(circle_at_50%_16%,rgba(198,161,91,0.09),transparent_25rem),#0a0908] px-[6vw] py-16">
      <div className="mx-auto mb-16 max-w-[46rem] text-center">
        <p className={eyebrowClass}>The Archive</p>
        <h1
          className={`${fontDisplay} my-4 text-[clamp(3rem,5.5vw,5.7rem)] font-normal leading-[0.94]`}
        >
          Written works from the inner chamber.
        </h1>
      </div>

      <div className={`${styles.collection} mx-auto max-w-[85rem]`}>
        {_blogs.map((item, index) => (
          <motion.article
            className={`${styles.card} min-h-[32rem]`}
            key={item.title}
            initial={{ opacity: 0, y: 70, rotate: index - 1 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -15, rotate: 0 }}
            viewport={{ once: true }}
          >
            <div className={styles.backdrop} aria-hidden="true">
              <Image
                src={item.cover_image}
                alt={item.cover_image_alt}
                fill
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
              />
            </div>
            <CornerFlourish className={styles.topLeft} />
            <CornerFlourish className={styles.topRight} />
            {/* <CornerFlourish className={styles.bottomLeft} /> */}
            {/* <CornerFlourish className={styles.bottomRight} /> */}
            <div className={styles.productImage}>
              <Image
                src={item.cover_image}
                alt={item.cover_image_alt}
                fill
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                className={styles.cover}
              />
            </div>
            <div className={styles.content}>
              <h4 className={styles.title}>{item.title}</h4>
              <p className={styles.subtitle}>{item.category.name}</p>
              <p className="mb-7 leading-[1.8]">{item.excerpt}</p>
              <a className={`${styles.button} mt-auto`} href={`/temples/stillness/blogs/${item.slug}`}>
                Read Article <ArrowRight size={25} aria-hidden="true" />
              </a>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="mt-14 flex justify-center">
        <Button
          asChild
          size="sm"
          variant="ghost"
          className="inline-flex h-auto rounded-full border border-[#d8bd8566] bg-[#f0deb812] px-7 py-3 text-[0.68rem] uppercase tracking-[0.18em] text-[#f0d6a0] transition hover:-translate-y-0.5 hover:bg-[#f0deb824] hover:text-white"
        >
          <Link href="/temples/stillness/blogs">
            Explore More
            <ArrowRight className="ml-2 size-3.5" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
