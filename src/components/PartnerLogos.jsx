import { motion } from "framer-motion";

const logos = [
  { icon: "🏅", label: "ISO Certified" },
  { icon: "🏢", label: "MSME Registered" },
  { icon: "🚀", label: "Startup India" },
  { icon: "🇮🇳", label: "Made in India" },
  { icon: "🏛️", label: "Mumbai Chamber" },
  { icon: "⭐", label: "Trusted Brand" },
  { icon: "🧸", label: "Safe Toys" },
  { icon: "✔️", label: "Quality Assured" },
];

export default function PartnerLogos() {
  return (
    <section className="py-16 bg-white overflow-hidden border-y border-[#800020]/10">
      
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="text-center mb-10"
      >
        <p className="text-xs uppercase tracking-[0.3em] text-[#800020] font-semibold">
          Certifications & Recognition
        </p>

        <div className="mt-4 w-20 h-[2px] bg-[#800020]/20 mx-auto rounded-full" />
      </motion.div>

      {/* Marquee */}
      <div className="relative">
        <div className="flex animate-marquee whitespace-nowrap w-max hover:[animation-play-state:paused]">
          
          {/* First set */}
          <div className="flex gap-6 pr-6 shrink-0">
            {logos.map((item, index) => (
              <div
                key={`logo-${index}`}
                className="group flex items-center gap-3 px-6 py-4 rounded-full bg-[#FFF9F5] border border-[#800020]/10 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <span className="text-xl group-hover:scale-110 transition duration-300">
                  {item.icon}
                </span>

                <span className="text-sm font-semibold text-[#3A2D2D]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* Duplicate for infinite scroll */}
          <div className="flex gap-6 pr-6 shrink-0" aria-hidden="true">
            {logos.map((item, index) => (
              <div
                key={`dup-${index}`}
                className="group flex items-center gap-3 px-6 py-4 rounded-full bg-[#FFF9F5] border border-[#800020]/10 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <span className="text-xl group-hover:scale-110 transition duration-300">
                  {item.icon}
                </span>

                <span className="text-sm font-semibold text-[#3A2D2D]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}