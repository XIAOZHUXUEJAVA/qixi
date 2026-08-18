"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

const poems = [
  ["愿我如星君如月，夜夜流光相皎洁。", "范成大《车遥遥篇》"],
  ["身无彩凤双飞翼，心有灵犀一点通。", "李商隐《无题》"],
  ["金风玉露一相逢，便胜却人间无数。", "秦观《鹊桥仙》"],
  ["只愿君心似我心，定不负相思意。", "李之仪《卜算子》"],
  ["山有木兮木有枝，心悦君兮君不知。", "《越人歌》"],
];

export default function WishGenerator() {
  const [input, setInput] = useState("");
  const [wish, setWish] = useState("愿岁岁常欢愉，年年皆胜意");
  const [poemIndex, setPoemIndex] = useState(0);

  const makeWish = () => {
    const clean = input.trim().slice(0, 40);
    if (clean) setWish(clean);
  };

  return (
    <div className="mt-16 grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-14">
      <div className="border border-paper/10 bg-paper/[.04] p-7 sm:p-10">
        <p className="text-xs tracking-[.28em] text-gold">写下你的七夕祝福</p>
        <label htmlFor="wish-input" className="mt-8 block text-sm text-paper/55">一句想送给重要之人的话</label>
        <textarea id="wish-input" value={input} onChange={(e) => setInput(e.target.value)} maxLength={40} placeholder="愿岁岁常欢愉，年年皆胜意" className="focus-ring mt-4 h-32 w-full resize-none border border-paper/15 bg-night/35 p-5 text-lg leading-loose text-paper outline-none placeholder:text-paper/25" />
        <div className="mt-3 flex justify-between text-[11px] text-paper/30"><span>宜真诚，宜长情</span><span>{input.length} / 40</span></div>
        <button onClick={makeWish} type="button" className="focus-ring mt-8 w-full bg-cinnabar px-6 py-4 text-sm tracking-[.2em] text-paper transition hover:bg-[#b8584d]">生成古风祝福笺</button>

        <div className="mt-12 border-t border-paper/10 pt-8">
          <div className="flex items-center justify-between"><p className="text-xs tracking-[.24em] text-paper/45">偶得一句</p><button type="button" onClick={() => setPoemIndex((poemIndex + 1) % poems.length)} className="focus-ring text-xs tracking-[.15em] text-gold transition hover:text-paper">换一句 ↻</button></div>
          <AnimatePresence mode="wait">
            <motion.div key={poemIndex} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="mt-6">
              <p className="text-lg leading-[2] tracking-[.1em] text-paper/80">{poems[poemIndex][0]}</p><p className="mt-3 text-xs text-paper/35">—— {poems[poemIndex][1]}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="grid min-h-[520px] place-items-center bg-[#eadfce] p-5 sm:p-10 paper-noise">
        <AnimatePresence mode="wait">
          <motion.div key={wish} initial={{ opacity: 0, scale: .96, rotate: -1 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0, scale: .97 }} transition={{ duration: .7 }} className="relative flex aspect-[4/5] w-full max-w-[390px] flex-col items-center justify-between border border-dai/15 bg-[#f7f0df] px-8 py-10 text-center shadow-paper sm:px-12">
            <span className="absolute left-3 top-3 h-8 w-8 border-l border-t border-cinnabar/35" /><span className="absolute bottom-3 right-3 h-8 w-8 border-b border-r border-cinnabar/35" />
            <p className="text-[10px] tracking-[.38em] text-cinnabar">七夕 · 星河长情</p>
            <div><span className="mx-auto mb-8 grid h-12 w-12 place-items-center border border-cinnabar bg-cinnabar text-xl text-paper">愿</span><p className="text-2xl leading-[2.1] tracking-[.16em] text-dai sm:text-3xl">{wish}</p></div>
            <div><div className="mx-auto mb-4 h-px w-16 bg-gold/70"/><p className="text-xs tracking-[.25em] text-ink/40">岁在丙午 · 七月初七</p></div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
