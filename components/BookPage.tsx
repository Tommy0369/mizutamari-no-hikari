"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { BookPage as BookPageData } from "@/lib/bookPages";

type Props = {
  page: BookPageData;
  isOpen: boolean;
};

export function BookPage({ page, isOpen }: Props) {
  const textTone = page.textTone ?? "dark";

  return (
    <article className="relative h-full w-full overflow-hidden bg-[#f6edda] paper-texture">
      <Image
        src={page.image}
        alt={page.alt}
        fill
        priority
        sizes="(max-width: 900px) 96vw, 1320px"
        className="object-cover"
      />

      <div className="pointer-events-none absolute inset-y-0 left-1/2 z-10 w-[2.4%] -translate-x-1/2 bg-gradient-to-r from-transparent via-black/16 to-transparent" />
      <div className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(90deg,rgba(255,255,255,0.16),transparent_18%,transparent_82%,rgba(0,0,0,0.08))]" />

      {page.text && (
        <motion.div
          key={page.id}
          initial={{ opacity: 0, y: 12 }}
          animate={isOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 1.2, delay: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
          className={[
            page.final
              ? "absolute bottom-[6%] left-[5%] z-20 flex min-h-[30%] w-[36%] items-center justify-center"
              : "absolute bottom-[5.5%] right-[5%] z-20 flex min-h-[18%] w-[39%] items-center justify-center",
            "bg-[#f7f0df]/88 px-[5%] py-[2.5%] text-center shadow-[0_10px_28px_rgba(45,35,24,0.12)] backdrop-blur-[1px]",
            page.final
              ? "whitespace-pre-line text-[clamp(0.74rem,1.35vw,1.12rem)] leading-[1.8] tracking-[0.08em]"
              : "whitespace-pre-line text-[clamp(0.88rem,2vw,1.55rem)] leading-[1.9] tracking-[0.08em]",
            textTone === "light" ? "text-white" : "text-[#31291f]"
          ].join(" ")}
        >
          {page.text}
        </motion.div>
      )}
    </article>
  );
}
