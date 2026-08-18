import Reveal from "./Reveal";

export default function SectionTitle({ index, title, subtitle, align = "left" }: { index: string; title: string; subtitle: string; align?: "left" | "center" }) {
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="eyebrow mb-5">{index} · {subtitle}</p>
      <h2 className="text-4xl font-normal tracking-[0.12em] text-dai sm:text-5xl lg:text-6xl">{title}</h2>
      <div className={`mt-7 h-px w-20 bg-cinnabar/70 ${align === "center" ? "mx-auto" : ""}`} />
    </Reveal>
  );
}
