import Reveal from "./Reveal";

type Scene = "meeting" | "earth" | "separation" | "reunion";
type StoryCardProps = { number: string; title: string; subtitle: string; text: string; quote: string; scene: Scene };

function StoryArtwork({ scene }: { scene: Scene }) {
  if (scene === "earth") {
    return (
      <svg viewBox="0 0 720 520" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <circle cx="555" cy="118" r="67" fill="#d9c894" opacity=".66" />
        <path d="M0 328 130 190l116 138 106-96 128 104 85-72 155 85v171H0Z" fill="#163d3a" />
        <path d="M0 370Q170 322 340 370t380 0" fill="none" stroke="#d7c898" strokeOpacity=".22" />
        <path d="M0 404Q170 356 340 404t380 0M0 438q170-48 340 0t380 0" fill="none" stroke="#d7c898" strokeOpacity=".13" />
        <path d="M310 350h130v98H310zM294 350l81-67 83 67M363 304v144" fill="#0a2828" stroke="#d7c898" strokeOpacity=".34" />
        <path d="M262 437q8-38 17 0m-8-38v-22m-12 33 12-16 13 16M476 437q8-38 17 0m-8-38v-22m-12 33 12-16 13 16" fill="none" stroke="#efe8d3" strokeOpacity=".72" strokeWidth="3" />
        <path d="M210 436v-66h55v66m-55-48h55m-42-18v66m29-66v66" fill="none" stroke="#c5a66b" strokeOpacity=".55" />
      </svg>
    );
  }

  if (scene === "separation") {
    return (
      <svg viewBox="0 0 1200 700" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs><linearGradient id="river" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#d9cfad" stopOpacity=".04"/><stop offset=".5" stopColor="#b8d7d0" stopOpacity=".42"/><stop offset="1" stopColor="#d9cfad" stopOpacity=".04"/></linearGradient></defs>
        <circle cx="930" cy="122" r="83" fill="#e7d8ac" opacity=".7" />
        <path d="M436-80C555 122 488 252 612 390c105 116 76 232 150 390" fill="none" stroke="url(#river)" strokeWidth="130" />
        <path d="M440-80C555 122 493 250 615 389c102 117 71 230 145 390" fill="none" stroke="#ecdfb8" strokeOpacity=".42" strokeWidth="2" strokeDasharray="3 13" />
        <path d="M0 572 178 372l132 122 116-79 110 157v128H0ZM1200 542l-176-158-150 112-95-81-83 166v119h504Z" fill="#061a1d" />
        <g fill="#eadfca" opacity=".88"><circle cx="325" cy="414" r="8"/><path d="M316 425q9-12 18 0v48h-18z"/><circle cx="843" cy="430" r="8"/><path d="M834 441q9-12 18 0v48h-18z"/></g>
        {[160,260,350,470,670,790,900,1020].map((x, i) => <circle key={x} cx={x} cy={(i * 83) % 270 + 60} r={i % 3 === 0 ? 2.5 : 1.5} fill="#efe5c8" opacity=".7" />)}
      </svg>
    );
  }

  if (scene === "reunion") {
    return (
      <svg viewBox="0 0 820 500" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <circle cx="410" cy="145" r="92" fill="#efe3bd" opacity=".9" />
        <path d="M70 405Q410 82 750 405" fill="none" stroke="#173b3d" strokeOpacity=".46" strokeWidth="3" strokeDasharray="2 8" />
        {Array.from({ length: 17 }, (_, i) => {
          const x = 110 + i * 37.5;
          const y = 365 - Math.sin((i / 16) * Math.PI) * 205;
          return <path key={i} d={`M${x - 8} ${y}q8-9 16 0-8-4-16 0Z`} fill="#173b3d" opacity={.46 + (i % 3) * .12} />;
        })}
        <path d="M0 422q145-65 280 0v78H0ZM820 422q-145-65-280 0v78h280Z" fill="#173b3d" opacity=".87" />
        <path d="M378 337q9-45 18 0m-9-45v-26m-14 44 14-20 15 20M426 337q9-45 18 0m-9-45v-26m-14 44 14-20 15 20" fill="none" stroke="#173b3d" strokeWidth="3" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 620 560" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <circle cx="177" cy="136" r="72" fill="#e7d8ac" opacity=".82" />
      <path d="M-20 470Q105 297 260 407T650 376v204H-20Z" fill="#071d1f" />
      <path d="M54 398Q306 135 568 398" fill="none" stroke="#c5a66b" strokeOpacity=".4" strokeWidth="2" strokeDasharray="4 9" />
      <path d="M224 405q10-47 21 0m-11-47v-28m-14 42 14-20 16 20M404 401q10-47 21 0m-11-47v-28m-14 42 14-20 16 20" fill="none" stroke="#eadfca" strokeOpacity=".72" strokeWidth="3" />
      <path d="M260 224c44 25 82 24 126-4" fill="none" stroke="#d9c89b" strokeOpacity=".28" strokeDasharray="4 8" />
      <circle cx="316" cy="270" r="3" fill="#e7d8ac"/><circle cx="348" cy="238" r="2" fill="#e7d8ac"/><circle cx="380" cy="285" r="2" fill="#e7d8ac"/>
    </svg>
  );
}

function Label({ number }: { number: string }) {
  return <><div className="absolute left-7 top-7 z-10 text-[10px] tracking-[.28em] text-paper/45">ILLUSTRATION · {number}</div><span className="absolute bottom-6 right-7 z-10 text-[10px] tracking-[.18em] text-paper/25">古风手绘素材预留位</span></>;
}

export default function StoryCard({ number, title, subtitle, text, quote, scene }: StoryCardProps) {
  if (scene === "separation") {
    return (
      <Reveal className="group relative min-h-[650px] overflow-hidden border border-paper/10 bg-[#06181d] md:min-h-[720px]">
        <div className="absolute inset-0 transition duration-[1400ms] group-hover:scale-[1.025]"><StoryArtwork scene={scene} /></div>
        <div className="absolute inset-0 bg-gradient-to-r from-night/90 via-night/25 to-transparent" />
        <Label number={number} />
        <div className="absolute bottom-0 left-0 z-10 max-w-xl p-8 sm:p-12 lg:p-16">
          <p className="text-xs tracking-[.25em] text-gold">第 {number} 章 · {subtitle}</p>
          <h3 className="mt-6 text-5xl tracking-[.14em] text-paper sm:text-6xl">{title}</h3>
          <p className="mt-7 text-[15px] leading-[2.1] text-paper/60">{text}</p>
          <blockquote className="mt-8 text-lg tracking-[.12em] text-paper/85">“{quote}”</blockquote>
        </div>
      </Reveal>
    );
  }

  if (scene === "reunion") {
    return (
      <Reveal className="overflow-hidden bg-[#ddd8c2] text-dai">
        <div className="relative min-h-[400px] overflow-hidden sm:min-h-[470px]"><StoryArtwork scene={scene} /><div className="absolute left-7 top-7 text-[10px] tracking-[.28em] text-dai/45">ILLUSTRATION · {number}</div><span className="absolute bottom-5 right-7 text-[10px] tracking-[.18em] text-dai/35">古风手绘素材预留位</span></div>
        <div className="grid gap-8 border-t border-dai/15 p-8 sm:p-12 lg:grid-cols-[.8fr_1.2fr] lg:p-14">
          <div><p className="text-xs tracking-[.25em] text-cinnabar">第 {number} 章 · {subtitle}</p><h3 className="mt-5 text-5xl tracking-[.14em]">{title}</h3></div>
          <div><p className="text-[15px] leading-[2.1] text-dai/70">{text}</p><blockquote className="mt-6 border-l border-cinnabar pl-5 text-lg tracking-[.1em]">{quote}</blockquote></div>
        </div>
      </Reveal>
    );
  }

  const isEarth = scene === "earth";
  return (
    <Reveal className={`grid overflow-hidden border border-paper/10 md:min-h-[520px] ${isEarth ? "bg-[#103431] md:grid-cols-[.82fr_1.18fr]" : "bg-paper/[.035] md:grid-cols-[1.1fr_.9fr]"}`}>
      <div className={`group relative min-h-[370px] overflow-hidden ${isEarth ? "order-2 bg-[#173f3b] md:min-h-[520px]" : "bg-[#102d30] md:min-h-[520px]"}`}>
        <div className="ink-wash absolute inset-0 opacity-75 transition duration-1000 group-hover:scale-105" />
        <StoryArtwork scene={scene} /><Label number={number} />
      </div>
      <div className={`flex flex-col justify-center p-8 sm:p-12 lg:p-16 ${isEarth ? "order-1" : ""}`}>
        <div className="flex items-center gap-5"><span className="text-sm text-gold">第 {number} 章</span><span className="h-px flex-1 bg-paper/15" /></div>
        <h3 className="mt-9 text-4xl tracking-[.14em] text-paper sm:text-5xl">{title}</h3>
        <p className="mt-3 text-xs tracking-[.3em] text-gold/65">{subtitle}</p>
        <p className="mt-8 text-[15px] leading-[2.1] text-paper/60">{text}</p>
        <blockquote className="mt-9 border-l border-cinnabar pl-5 text-lg leading-loose tracking-[.1em] text-paper/80">{quote}</blockquote>
      </div>
    </Reveal>
  );
}
