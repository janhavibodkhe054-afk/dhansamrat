import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

const stats = [
  { end: 20, suffix: "+", label: "Years of Experience", isNumber: true },
  { end: 500000, suffix: "+", label: "Happy Families", isNumber: true },
  { end: 1000, suffix: "+", label: "Products Available", isNumber: true },
  { end: null, display: "Pan India", label: "Franchise Vision", isNumber: false },
];

function useCountUp(end, duration, start) {
  const [value, setValue] = useState(0);
  const startTime = useRef(null);

  useEffect(() => {
    if (!start || end == null) return;

    let rafId;

    const step = (timestamp) => {
      if (!startTime.current) startTime.current = timestamp;

      const progress = Math.min(
        (timestamp - startTime.current) / duration,
        1
      );

      setValue(Math.floor(progress * end));

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);

    return () => cancelAnimationFrame(rafId);
  }, [end, duration, start]);

  return value;
}

function StatItem({ stat, isVisible, index }) {
  const count = useCountUp(stat.isNumber ? stat.end : 0, 1800, isVisible);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: index * 0.15,
      }}
      whileHover={{ y: -4 }}
      className="relative text-center px-4 py-6"
    >
      {/* subtle line */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-10 h-[2px] bg-[#800020]/30 rounded-full" />

      <h3
        className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#5A1E2D]"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        {stat.isNumber ? `${count}${stat.suffix}` : stat.display}
      </h3>

      <p className="mt-3 text-sm sm:text-base uppercase tracking-[0.18em] text-[#7A5C61]">
        {stat.label}
      </p>
    </motion.div>
  );
}

export default function StatsBar() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="w-full py-14 md:py-16 bg-[#FFF9F5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, i) => (
            <div
              key={i}
              className={`${
                i !== stats.length - 1
                  ? "md:border-r border-[#800020]/10"
                  : ""
              }`}
            >
              <StatItem
                stat={stat}
                isVisible={isVisible}
                index={i}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}