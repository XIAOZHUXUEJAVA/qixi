"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

type PoetryCardProps = { dynasty: string; author: string; title: string; lines: string[]; background: string; analysis: string };

export default function PoetryCard({ dynasty, author, title, lines, background, analysis }: PoetryCardProps) {
  const [open, setOpen] = useState(false);
  return (
    <motion.article layout className="relative border border-dai/10 bg-[#f8f4eb] p-7 shadow-paper sm:p-10 lg:p-12">
      <div className="absolute bottom-3 left-3 right-3 top-3 border border-dai/[.06]" />
      <div className="relative">
        <div className="flex items-start justify-between gap-5">
          <div><p className="text-xs tracking-[.28em] text-cinnabar">{dynasty} · {author}</p><h3 className="mt-4 text-3xl tracking-[.16em] text-dai">《{title}》</h3></div>
          <span className="vertical-text text-[10px] tracking-[.25em] text-ink/25">星河诗笺</span>
        </div>
        <div className="my-10 h-px bg-gradient-to-r from-dai/20 to-transparent" />
        <div className="space-y-3 text-xl leading-[2] tracking-[.14em] text-ink/80 sm:text-2xl">
          {lines.map((line) => <p key={line}>{line}</p>)}
        </div>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="focus-ring relative z-10 mt-10 inline-flex items-center gap-3 text-sm tracking-[.18em] text-cinnabar">
          {open ? "收起笺注" : "展开笺注"}<span className={`grid h-6 w-6 place-items-center rounded-full border border-cinnabar/35 transition-transform ${open ? "rotate-45" : ""}`}>＋</span>
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .45 }} className="overflow-hidden">
              <div className="mt-8 grid gap-7 border-t border-dai/10 pt-8 text-sm leading-[2] text-ink/60 sm:grid-cols-2">
                <div><h4 className="mb-2 tracking-[.2em] text-dai">创作背景</h4><p>{background}</p></div>
                <div><h4 className="mb-2 tracking-[.2em] text-dai">诗意解析</h4><p>{analysis}</p></div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}
