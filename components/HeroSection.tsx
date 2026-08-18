"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import StarBackground from "./StarBackground";

const navItems = [["溯源", "#origin"], ["传说", "#story"], ["诗章", "#poetry"], ["风物", "#traditions"], ["寄愿", "#wish"]];

export default function HeroSection() {
  const { scrollY } = useScroll();
  const skyY = useTransform(scrollY, [0, 800], [0, 120]);
  const titleY = useTransform(scrollY, [0, 700], [0, 70]);
  const titleOpacity = useTransform(scrollY, [0, 650], [1, 0]);

  return (
    <header className="relative min-h-[100svh] overflow-hidden bg-night text-[#f4efdf]">
      <motion.div className="absolute inset-0" style={{ y: skyY }}>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_68%_34%,rgba(90,148,139,.24),transparent_24%),radial-gradient(ellipse_at_50%_85%,rgba(197,166,107,.08),transparent_38%),linear-gradient(180deg,#06161b_0%,#0a292e_68%,#163b3c_100%)]" />
        <StarBackground />
        <div className="absolute right-[12%] top-[16%] h-28 w-28 rounded-full bg-[#efe5c8] shadow-[0_0_70px_rgba(239,229,200,.26)] sm:h-40 sm:w-40 lg:h-52 lg:w-52">
          <div className="absolute left-[19%] top-[18%] h-5 w-9 rounded-full bg-dai/10 blur-[2px]" />
          <div className="absolute bottom-[22%] right-[12%] h-10 w-14 rounded-full bg-dai/10 blur-[3px]" />
        </div>
        <div className="slow-drift absolute bottom-[17%] left-[-10%] h-40 w-[120%] rounded-[50%] border-t border-[#c5a66b]/30 opacity-70" />
        <svg className="absolute bottom-[12%] left-1/2 h-36 w-[110%] -translate-x-1/2 opacity-55" viewBox="0 0 1200 160" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 136 C170 142 232 94 335 118 C450 144 541 105 636 116 C762 131 890 74 1200 125 L1200 160 L0 160Z" fill="#061b1d" />
          <path d="M350 122 Q600 26 850 122" fill="none" stroke="#c5a66b" strokeOpacity=".42" strokeWidth="2" strokeDasharray="4 7" />
          <path d="M535 97 l8 -22 8 22 m98 0 l8 -22 8 22" fill="#061b1d" stroke="#d5c28f" strokeOpacity=".6" />
        </svg>
        <div className="absolute bottom-0 left-0 h-[15%] w-full bg-[#061719] [clip-path:polygon(0_65%,5%_49%,9%_57%,15%_34%,20%_58%,25%_44%,30%_64%,37%_28%,43%_60%,50%_48%,56%_70%,63%_38%,70%_61%,77%_33%,83%_62%,90%_45%,96%_59%,100%_48%,100%_100%,0_100%)]" />
      </motion.div>

      <nav className="section-shell relative z-20 flex h-24 items-center justify-between" aria-label="主导航">
        <a href="#top" className="focus-ring flex items-center gap-3 text-sm tracking-[0.25em]">
          <span className="grid h-8 w-8 place-items-center border border-cinnabar bg-cinnabar/90 text-paper">夕</span>
          <span>星河长情</span>
        </a>
        <div className="hidden items-center gap-8 lg:flex">
          {navItems.map(([label, href]) => <a key={href} href={href} className="focus-ring text-sm text-paper/65 transition-colors hover:text-paper">{label}</a>)}
        </div>
        <a href="#wish" className="focus-ring border border-paper/25 px-4 py-2 text-xs tracking-[0.2em] text-paper/80 transition hover:border-gold/70 hover:text-paper">写一封笺</a>
      </nav>

      <motion.div id="top" className="section-shell relative z-10 flex min-h-[calc(100svh-6rem)] items-center pb-32" style={{ y: titleY, opacity: titleOpacity }}>
        <div className="max-w-4xl">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: .2 }} className="mb-8 text-xs tracking-[0.42em] text-gold sm:text-sm">中国传统七夕文化数字展</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: .45, ease: [0.22, 1, 0.36, 1] }} className="text-[clamp(3.2rem,9vw,8.2rem)] font-normal leading-[1.08] tracking-[0.08em]">
            七夕<span className="mx-[.08em] text-cinnabar">·</span>星河长情
          </motion.h1>
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: .9 }} className="mt-10 flex items-start gap-6 sm:mt-14">
            <span className="mt-2 h-px w-12 bg-gold/70 sm:w-20" />
            <p className="text-base leading-[2] tracking-[0.12em] text-paper/70 sm:text-xl">穿越千年的浪漫，<br />聆听中国人的爱情故事。</p>
          </motion.div>
        </div>
      </motion.div>
      <a href="#origin" aria-label="向下探索" className="focus-ring absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-3 text-[10px] tracking-[.3em] text-paper/45">
        探索<span className="h-10 w-px bg-gradient-to-b from-gold/80 to-transparent" />
      </a>
    </header>
  );
}
