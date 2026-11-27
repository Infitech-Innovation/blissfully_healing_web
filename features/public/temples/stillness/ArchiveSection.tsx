import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CornerFlourish } from "@/features/public/ebooks/LibraryCard";
import styles from "@/features/public/ebooks/LibraryCard.module.css";
import { writings } from "./data";
import { eyebrowClass, fontDisplay } from "./styles";

export function ArchiveSection() {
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
        {writings.map((item, index) => (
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
                src={item.image}
                alt=""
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
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                className={styles.cover}
              />
            </div>
            <div className={styles.content}>
              <h4 className={styles.title}>{item.title}</h4>
              <p className={styles.subtitle}>{item.category}</p>
              <div className={styles.divider} aria-hidden="true">
                {/* <Crown size={26} strokeWidth={1.4} /> */}
              </div>
              <p className="mb-7 leading-[1.8]">{item.excerpt}</p>
              <a className={`${styles.button} mt-auto`} href="#">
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
