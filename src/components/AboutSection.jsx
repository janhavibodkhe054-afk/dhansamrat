import { Link } from "react-router-dom";
import FadeInSection from "./FadeInSection";

const highlights = [
  "Trusted Since 2005",
  "Premium Quality Toys",
  "Affordable Pricing",
  "Educational & Creative Range",
  "Franchise Opportunities",
  "Pan India Vision",
];

export default function AboutSection() {
  return (
    <section className="relative py-20 md:py-28 bg-[#FFF9F5] overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-10 left-0 w-64 h-64 bg-[#800020]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-0 w-72 h-72 bg-yellow-200/30 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          
          {/* LEFT CONTENT */}
          <FadeInSection animation="fade-right">
            <div>
              <span className="inline-block px-4 py-2 rounded-full bg-[#800020]/10 text-[#800020] text-sm font-semibold tracking-[0.2em] uppercase">
                About Us
              </span>

              <h2
                className="mt-5 text-4xl md:text-5xl font-bold text-[#3A2D2D] leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Bringing Smiles & Imagination Since 2005
              </h2>

              <p className="mt-6 text-base md:text-lg text-gray-600 leading-relaxed">
                Dhansamrat Toy Mart has been a trusted name in premium toys,
                educational games, and creative play essentials for over two decades.
                We believe every child deserves toys that inspire happiness,
                imagination, and learning.
              </p>

              <p className="mt-4 text-base md:text-lg text-gray-600 leading-relaxed">
                From wooden puzzles to activity kits and collectible toys, we curate
                products loved by families across Mumbai and beyond.
              </p>

              <Link
                to="/about"
                className="inline-block mt-8 px-8 py-4 rounded-full bg-[#800020] text-white font-semibold tracking-wide hover:scale-105 transition duration-300 shadow-lg"
              >
                KNOW MORE ABOUT US
              </Link>
            </div>
          </FadeInSection>

          {/* RIGHT CARD */}
          <FadeInSection animation="zoom-in">
            <div className="relative">
              
              {/* Floating Image Card */}
              <div className="rounded-[32px] overflow-hidden shadow-2xl">
                <img
                  src="/images/hero-about.jpg"
                  alt="About Dhansamrat"
                  className="w-full h-[450px] object-cover hover:scale-105 transition duration-700"
                />
              </div>

              {/* Floating Highlights Card */}
              <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[90%] bg-white/90 backdrop-blur-md rounded-3xl shadow-xl p-6 border border-white">
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {highlights.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-3 text-sm font-medium text-[#3A2D2D]"
                      data-aos="fade-up"
                      data-aos-delay={i * 100}
                    >
                      <span className="text-[#800020] text-lg">✦</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
}