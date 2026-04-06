const values = [
  '🎯 Quality & Safety',
  '💛 Affordability',
  '🤝 Trust & Transparency',
  '💡 Innovation',
  '😊 Customer First',
  '🚀 Growth',
  '🏘️ Community',
];

export default function CoreValues() {
  return (
    <section className="bg-white py-8 border-y border-[#2F4858]/10 overflow-hidden">
      <div className="flex animate-marquee hover:[animation-play-state:paused] whitespace-nowrap w-max">
        <div className="flex gap-14 md:gap-16 pr-12 shrink-0">
          {values.map((v, i) => (
            <span
              key={i}
              className="text-[#2F4858]/80 text-base md:text-lg font-medium tracking-wide"
            >
              {v}
            </span>
          ))}
        </div>
        <div className="flex gap-12 pr-12 shrink-0" aria-hidden="true">
          {values.map((v, i) => (
            <span
              key={`dup-${i}`}
              className="text-[#2F4858]/80 text-base md:text-lg font-medium tracking-wide"
            >
              {v}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
