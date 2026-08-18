"use client";

import { motion, useScroll } from "framer-motion";
import { useRef } from "react";

const eras = [
  { era: "汉代", year: "公元前二世纪", title: "星宿成章", text: "牵牛、织女由天上的星宿走入人间想象。宫廷已有向织女星乞求智巧的记载，七夕的文化雏形由此显现。" },
  { era: "魏晋", year: "三至六世纪", title: "传说成形", text: "牛郎织女的相爱、分离与鹊桥相会逐渐形成完整叙事，浪漫想象与民间信仰交织。" },
  { era: "唐宋", year: "七至十三世纪", title: "人间盛景", text: "乞巧成为全民节俗。长安、汴京灯火如昼，女子穿针望月，文人以诗词写尽相思。" },
  { era: "明清", year: "十四至十九世纪", title: "风物繁盛", text: "拜织女、投针验巧、食巧果等风俗深入民间，七夕成为女性技艺、愿望与情感的节日。" },
  { era: "现代", year: "今日", title: "古意新生", text: "七夕在当代被重新理解为中国人的浪漫节日。古老星河连接起传统记忆与年轻表达。" },
];

export default function Timeline() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start 72%", "end 68%"] });

  return (
    <div ref={timelineRef} className="relative mt-20 md:mt-28">
      {/* 轨道与节点共用这一条中心轴，避免 1px 线宽造成半像素错位。 */}
      <div className="absolute bottom-0 left-4 top-0 w-px -translate-x-1/2 md:left-1/2">
        <div className="absolute inset-0 bg-dai/10" />
        <motion.div
          className="absolute inset-0 origin-top bg-gradient-to-b from-cinnabar via-gold to-jade will-change-transform"
          style={{ scaleY: scrollYProgress }}
        />
      </div>

      {eras.map((item, i) => {
        const isRight = i % 2 === 1;
        return (
          <motion.article
            key={item.era}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: .45 }}
            transition={{ duration: .65, ease: [0.22, 1, 0.36, 1] }}
            className="relative mb-20 grid transform-gpu gap-8 pl-12 will-change-[transform,opacity] last:mb-0 md:min-h-40 md:grid-cols-2 md:pl-0"
          >
            <div className="absolute left-4 top-2 z-10 w-0 md:left-1/2">
              <motion.span
                initial={{ scale: .6, opacity: .45, backgroundColor: "#f4f0e8" }}
                whileInView={{ scale: 1, opacity: 1, backgroundColor: "#a5483f" }}
                viewport={{ once: true, amount: .8 }}
                transition={{ duration: .42, delay: .1, ease: "easeOut" }}
                className="ml-[-8px] block h-4 w-4 rounded-full border-[4px] border-paper shadow-[0_0_0_1px_rgba(165,72,63,.45)]"
              />
            </div>
            <span className={`pointer-events-none absolute top-[-42px] select-none text-[6.5rem] leading-none text-dai/[.035] md:text-[8.5rem] ${isRight ? "left-[54%]" : "right-[54%]"}`}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className={isRight ? "md:col-start-2 md:pl-16" : "md:pr-16 md:text-right"}>
              <div className={`flex flex-wrap items-baseline gap-4 ${isRight ? "" : "md:justify-end"}`}>
                <h3 className="text-3xl tracking-[.15em] text-dai">{item.era}</h3>
                <span className="text-xs tracking-[.12em] text-ink/40">{item.year}</span>
              </div>
              <h4 className="mt-4 text-sm tracking-[.25em] text-cinnabar">{item.title}</h4>
              <p className="mt-5 text-[15px] leading-[2] text-ink/65">{item.text}</p>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}
