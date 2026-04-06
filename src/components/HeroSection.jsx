import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated Desktop Background */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          x: [0, 10, 0],
          y: [0, -8, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute inset-0 bg-cover bg-center hidden md:block"
        style={{
          backgroundImage: "url('/images/toy1.png')",
        }}
      />

      {/* Animated Mobile Background */}
      <motion.div
        animate={{
          scale: [1, 1.06, 1],
          y: [0, -5, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute inset-0 bg-cover bg-center md:hidden"
        style={{
          backgroundImage: "url('/images/toy-hero-mobile.png')",
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto -mt-16">
        
        {/* Premium Label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="inline-block px-5 py-2 rounded-full bg-white/85 backdrop-blur-md text-[#800020] font-semibold tracking-[0.25em] uppercase shadow-lg"
        >
          Since 2005
        </motion.p>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-6 text-5xl sm:text-7xl md:text-8xl font-bold text-white leading-tight"
          style={{
            fontFamily: "'Playfair Display', serif",
            textShadow:
              "0 4px 20px rgba(0,0,0,0.45), 0 2px 8px rgba(128,0,32,0.35)",
          }}
        >
          Dhansamrat
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-3 text-yellow-400 text-2xl sm:text-3xl font-bold tracking-[0.35em]"
        >
          TOY MART
        </motion.p>

        {/* Content */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mt-8 text-gray-800 text-xl sm:text-2xl font-medium leading-relaxed max-w-3xl mx-auto"
        >
          Bringing joy, imagination, and endless smiles with premium toys
          for every age and every story.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="mt-12 flex flex-col sm:flex-row gap-5 justify-center items-center"
        >
          <Link
            to="/franchise"
            className="px-10 py-4 rounded-full bg-[#800020] text-white font-bold tracking-wide shadow-xl hover:scale-105 hover:-translate-y-1 transition-all duration-300"
          >
            BE A FRANCHISE PARTNER
          </Link>

          <Link
            to="/products"
            className="px-10 py-4 rounded-full bg-white/90 text-[#800020] font-bold tracking-wide shadow-xl hover:scale-105 hover:-translate-y-1 transition-all duration-300"
          >
            EXPLORE PRODUCTS
          </Link>
        </motion.div>
      </div>
    </motion.section>
  );
}