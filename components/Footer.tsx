export default function Footer() {
  return (
    <footer className="border-t border-paper/10 bg-[#061719] py-12 text-paper/45">
      <div className="section-shell flex flex-col gap-8 text-xs tracking-[.15em] sm:flex-row sm:items-end sm:justify-between">
        <div><p className="text-base tracking-[.25em] text-paper/80">七夕 · 星河长情</p><p className="mt-3">中国传统七夕文化数字展</p></div>
        <div className="text-left leading-loose sm:text-right"><p>愿有岁月可回首，且以深情共白头</p><p className="mt-2 text-paper/25">© 2026 东方文化数字叙事</p></div>
      </div>
    </footer>
  );
}
