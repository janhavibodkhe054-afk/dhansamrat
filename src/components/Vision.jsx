import React from "react";
import { motion } from "framer-motion";

const cards = [
  {
    number: "01",
    icon: "👓",
    title: "Vision",
    subtitle: "Where we're headed",
    desc: "Build a trusted toy brand across India with safe and joyful play experiences.",
  },
  {
    number: "02",
    icon: "💡",
    title: "Mission",
    subtitle: "How we get there",
    desc: "Deliver quality toys at affordable prices while empowering franchise partners.",
  },
  {
    number: "03",
    icon: "🎯",
    title: "Goals",
    subtitle: "What success means",
    desc: "Expand nationwide while keeping trust, learning and happiness at the core.",
  },
];

const stats = [
  { value: "20+", label: "Years Legacy" },
  { value: "500+", label: "Partners" },
  { value: "2M+", label: "Happy Kids" },
  { value: "Pan India", label: "Vision" },
];

export default function VisionMissionGoals() {
  return (
    <section className="relative w-full bg-[#FFF9F5] overflow-hidden">
      
      {/* top hero banner */}
      <div className="relative h-[420px] w-full">
        <img
          src="/images/vision-mission.jpg"
          alt="Educational toys"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#800020]/70 via-[#800020]/40 to-transparent" />

        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-6 w-full">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-sm uppercase tracking-[0.3em] text-yellow-300 font-semibold">
                Our Purpose
              </p>

              <h2
                className="mt-4 text-4xl md:text-6xl font-bold text-white leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Building India’s
                <br />
                Toy Future
              </h2>
            </motion.div>
          </div>
        </div>
      </div>

      {/* floating cards timeline */}
      <div className="relative max-w-7xl mx-auto px-4 -mt-24 z-10">
        
        {/* connector line */}
        <div className="hidden md:block absolute top-1/2 left-0 right-0 h-[2px] bg-[#800020]/10" />

        <div className="grid md:grid-cols-3 gap-8 relative">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -8 }}
              className="relative bg-white/90 backdrop-blur-xl rounded-[32px] shadow-2xl p-8 border border-[#800020]/5"
            >
              {/* number badge */}
              <div className="absolute -top-5 left-8 w-12 h-12 rounded-2xl bg-[#800020] text-white flex items-center justify-center font-bold shadow-lg">
                {card.number}
              </div>

              <div className="text-4xl mt-4">{card.icon}</div>

              <h3
                className="mt-4 text-2xl font-bold text-[#2B1B1B]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {card.title}
              </h3>

              <p className="mt-1 text-sm uppercase tracking-wide text-[#800020] font-medium">
                {card.subtitle}
              </p>

              <p className="mt-4 text-gray-600 leading-relaxed">
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* stats strip */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 pb-20">
          {stats.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.03 }}
              className="bg-white rounded-3xl shadow-lg p-6 text-center border border-[#800020]/5"
            >
              <p
                className="text-3xl font-bold text-[#800020]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {item.value}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&display=swap');
      `}</style>
    </section>
  );
}