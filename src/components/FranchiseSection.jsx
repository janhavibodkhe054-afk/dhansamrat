import { Link } from "react-router-dom";
import FadeInSection from "./FadeInSection";

const highlights = [
  { icon: "🏆", title: "Proven Brand Since 2005" },
  { icon: "💰", title: "Low Investment Model" },
  { icon: "📚", title: "Full Training & Support" },
  { icon: "📈", title: "High Return Potential" },
];

export default function FranchiseSection() {
  return (
    <section
      className="relative py-16 md:py-24 bg-cover bg-center overflow-hidden"
      style={{ backgroundImage: "url('/images/franchise1.png')" }}
    >
      {/* Soft premium overlay */}
      <div className="absolute inset-0 bg-white/55 backdrop-blur-[1px]"></div>

      {/* decorative subtle blob */}
      <div className="absolute top-10 right-10 w-60 h-60 bg-[#800020]/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* LEFT CONTENT */}
          <FadeInSection animation="fade-right">
            <div className="text-[#3A2D2D]">
              <span className="inline-block px-4 py-2 rounded-full bg-[#800020]/10 text-[#800020] text-sm font-semibold tracking-[0.2em] uppercase">
                Franchise Opportunity
              </span>

              <h2
                className="mt-5 text-3xl md:text-5xl font-bold leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Build Your Dream Business with
                <span className="block text-[#800020] mt-2">
                  Dhansamrat Toy Mart
                </span>
              </h2>

              <p className="mt-6 text-base md:text-lg text-gray-700 leading-relaxed max-w-xl">
                Join one of the most trusted toy retail brands and bring
                joy to families in your city with a proven business model,
                strong support, and premium product collections.
              </p>

              <Link
                to="/franchise"
                className="inline-block mt-8 px-8 py-4 rounded-full bg-[#800020] text-white font-semibold shadow-lg hover:scale-105 hover:shadow-xl transition duration-300"
              >
                BECOME A FRANCHISE PARTNER
              </Link>
            </div>
          </FadeInSection>

          {/* RIGHT HIGHLIGHTS */}
          <div className="grid grid-cols-2 gap-5">
            {highlights.map((item, i) => (
              <FadeInSection
                key={i}
                animation="zoom-in"
                delay={i * 120}
              >
                <div className="group bg-white/85 backdrop-blur-md rounded-3xl p-6 text-center shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-white">
                  <span className="text-4xl block mb-3 group-hover:scale-110 transition duration-300">
                    {item.icon}
                  </span>

                  <span className="text-sm md:text-base font-semibold text-[#3A2D2D] leading-relaxed">
                    {item.title}
                  </span>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}