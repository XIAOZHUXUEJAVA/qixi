export default function StarBackground() {
  const stars = Array.from({ length: 56 }, (_, i) => ({
    left: (i * 37 + 9) % 100,
    top: (i * 61 + 7) % 88,
    size: i % 9 === 0 ? 3 : i % 4 === 0 ? 2 : 1,
    duration: 3 + (i % 5),
    delay: -(i % 7),
  }));
  const petals = Array.from({ length: 10 }, (_, i) => ({ left: (i * 23 + 6) % 96, fall: 12 + (i % 6), delay: -(i * 1.7) }));

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {stars.map((star, i) => (
        <i key={i} className="star absolute rounded-full bg-[#f5e9c5]" style={{ left: `${star.left}%`, top: `${star.top}%`, width: star.size, height: star.size, "--duration": `${star.duration}s`, "--delay": `${star.delay}s` } as React.CSSProperties} />
      ))}
      {petals.map((petal, i) => (
        <i key={i} className="petal absolute -top-4 h-2 w-3 rounded-[100%_0_100%_0] bg-[#d99a94]/60" style={{ left: `${petal.left}%`, "--fall": `${petal.fall}s`, "--delay": `${petal.delay}s` } as React.CSSProperties} />
      ))}
    </div>
  );
}
