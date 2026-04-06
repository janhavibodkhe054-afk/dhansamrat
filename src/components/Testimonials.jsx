import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    stars: 5,
    quote:
      "Dhansamrat Toy Mart is a huge part of our family life. They always have something new and the quality is outstanding. My kids love every toy!",
    name: "Priya M.",
    role: "Mumbai Regular",
  },
  {
    stars: 5,
    quote:
      "I found Dhansamrat when I was looking for birthday return gifts. The variety is amazing and prices are very reasonable.",
    name: "Rahul S.",
    role: "New Customer",
  },
  {
    stars: 5,
    quote:
      "Educational toys at such affordable prices — exactly what every parent needs!",
    name: "Sunita K.",
    role: "Loyal Customer",
  },
];

const avatarBg = [
  "bg-white/20",
  "bg-white/15",
  "bg-white/25",
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(id);
  }, []);

  const t = testimonials[active];

  const initials = t.name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <section
      className="relative w-full py-20 md:py-10 bg-cover bg-center overflow-hidden"
      style={{
        backgroundImage: "url('https://c8.alamy.com/comp/2M6RT39/baby-kids-toy-background-wooden-educational-musical-sensory-sorting-and-stacking-toys-abacus-train-rainbow-colorful-building-blocks-on-white-2M6RT39.jpg')",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* subtle maroon glow */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#800020]/20 via-transparent to-transparent" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-sm uppercase tracking-[0.25em] text-yellow-300 font-semibold">
            Testimonials
          </p>

          <h2
            className="mt-3 text-3xl md:text-5xl font-bold text-white"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            What Our Community Says
          </h2>
        </motion.div>

        {/* Testimonial Card */}
        <div className="mt-16 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.6 }}
              className="relative max-w-4xl mx-auto bg-white/10 backdrop-blur-xl rounded-[40px] shadow-2xl border border-white/10 px-8 md:px-14 py-12"
            >
              {/* decorative quote */}
              <div className="absolute top-6 right-8 text-7xl text-white/10 font-serif">
                ”
              </div>

              {/* stars */}
              <div className="flex gap-1 text-xl mb-6">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <span key={i}>⭐</span>
                ))}
              </div>

              {/* quote */}
              <p
                className="text-lg md:text-2xl italic leading-relaxed text-white"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                “{t.quote}”
              </p>

              {/* user */}
              <div className="mt-8 flex items-center gap-4">
                <div
                  className={`w-14 h-14 rounded-full flex items-center justify-center font-semibold text-white ${avatarBg[active]}`}
                >
                  {initials}
                </div>

                <div>
                  <p className="font-semibold text-white">
                    {t.name}
                  </p>
                  <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                    {t.role}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* dots */}
          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`transition-all duration-300 rounded-full ${
                  i === active
                    ? "w-8 h-3 bg-yellow-300"
                    : "w-3 h-3 bg-white/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}