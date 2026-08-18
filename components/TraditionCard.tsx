import Reveal from "./Reveal";

const symbols: Record<string, React.ReactNode> = {
  needle: <><path d="M30 80 72 22M25 73l8 8M69 26l4-7"/><path d="M22 35c18 10 33 10 51-3" strokeDasharray="3 5"/></>,
  moon: <path d="M66 22a30 30 0 1 0 7 52A34 34 0 0 1 66 22Z"/>,
  star: <><path d="m50 17 7 24 24 7-24 7-7 24-7-24-24-7 24-7Z"/><circle cx="77" cy="23" r="3"/></>,
  fruit: <><path d="M25 56c0-22 16-34 25-34s25 12 25 34-16 25-25 25-25-3-25-25Z"/><path d="M50 22c-2-8 3-12 8-15M35 45h30M32 58h36"/></>,
};

export default function TraditionCard({ index, title, subtitle, text, symbol }: { index: string; title: string; subtitle: string; text: string; symbol: string }) {
  return (
    <Reveal className="group border-t border-dai/15 py-9 transition-colors hover:border-cinnabar/50">
      <div className="grid gap-6 sm:grid-cols-[80px_1fr_auto] sm:items-center">
        <span className="text-xs text-cinnabar/70">{index}</span>
        <div><h3 className="text-3xl tracking-[.14em] text-dai">{title}</h3><p className="mt-2 text-xs tracking-[.2em] text-ink/40">{subtitle}</p><p className="mt-5 max-w-2xl text-sm leading-[2] text-ink/60">{text}</p></div>
        <svg viewBox="0 0 100 100" className="h-20 w-20 fill-none stroke-jade/50 stroke-[1.3] transition duration-500 group-hover:-rotate-6 group-hover:scale-110 group-hover:stroke-cinnabar/70" aria-hidden="true">{symbols[symbol]}</svg>
      </div>
    </Reveal>
  );
}
