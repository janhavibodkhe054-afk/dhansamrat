import React from "react";
import { motion } from "framer-motion";

export default function AboutHero() {
  return (
    <section className="relative bg-[#FFF9F5] overflow-hidden py-20 md:py-24">
      
      {/* premium soft background glows */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#800020]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#F4C542]/20 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-[#800020]/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-16 items-center">
        
        {/* LEFT PREMIUM CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="relative z-10"
        >
          <p className="text-sm uppercase tracking-[0.35em] text-[#800020] font-semibold">
            About Our Journey
          </p>

          <h1
            className="mt-5 text-4xl md:text-6xl lg:text-7xl font-bold leading-tight text-[#2B1B1B]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Creating Joy,
            <br />
            <span className="text-[#800020]">One Toy at a Time</span>
          </h1>

          {/* animated gold line */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 100 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-6 h-[3px] bg-[#F4C542] rounded-full"
          />

          <p className="mt-8 text-[#5A4A4A] text-lg leading-relaxed max-w-xl">
            Since 2005, Dhansamrat Toy Mart has been bringing smiles,
            creativity and imagination into every home with safe,
            premium and affordable toys loved by families across India.
          </p>

          {/* premium stat chips */}
          <div className="mt-10 flex flex-wrap gap-4">
            {[
              "20+ Years Legacy",
              "1000+ Toys",
              "Trusted Families",
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -4, scale: 1.03 }}
                className="px-6 py-3 rounded-full bg-white shadow-lg border border-[#800020]/5 text-sm font-medium text-[#2B1B1B]"
              >
                {item}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT LUXURY IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 50, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1 }}
          whileHover={{ y: -6 }}
          className="relative"
        >
          {/* luxury layered background */}
          <div className="absolute inset-0 translate-x-8 translate-y-8 rounded-[50px] bg-[#800020]/10" />
          <div className="absolute inset-0 -translate-x-4 -translate-y-4 rounded-[50px] border border-[#F4C542]/40" />

          {/* main image */}
          <div className="relative rounded-[50px] overflow-hidden shadow-2xl">
            <img
              src="/images/About-hero.png"
              alt="Kids playing with toys"
              className="w-full h-[500px] object-cover hover:scale-105 transition duration-700"
            />
          </div>

          {/* floating premium glass card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl px-6 py-5 border border-white/50"
          >
            <p
              className="text-2xl font-bold text-[#800020]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Since 2005
            </p>
            <p className="text-sm text-gray-500">
              Trusted toy destination
            </p>
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&display=swap');
      `}</style>
    </section>
  );
}