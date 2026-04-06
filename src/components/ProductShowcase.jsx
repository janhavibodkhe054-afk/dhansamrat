import { useState } from "react";
import { Link } from "react-router-dom";
import FadeInSection from "./FadeInSection";

const products = [
  {
    img: "/images/puzzle-toys.png",
    title: "Wooden & Puzzle Toys",
    desc: "Packed with learning and fun",
  },
  {
    img: "/images/activity-toys.png",
    title: "Creative Activity Kits",
    desc: "Spark imagination every day",
  },
  {
    img: "/images/action-toys.png",
    title: "Action & Gaming Toys",
    desc: "Adventure awaits!",
  },
  {
    img: "/images/return-gifts.png",
    title: "Return Gift Solutions",
    desc: "Perfect for every celebration",
  },
  {
    img: "/images/educational-toys.png",
    title: "Educational Toys",
    desc: "Learning made joyful",
  },
  {
    img: "/images/trending-toys.png",
    title: "Trending Collections",
    desc: "Latest picks at best prices",
  },
];

export default function ProductShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <FadeInSection animation="fade-up">
          <h2
            className="text-3xl md:text-5xl font-bold text-center text-[#3A2D2D]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            On Our Shelves
          </h2>

          <p className="mt-3 text-center text-gray-600">
            A curated world of play for every child
          </p>
        </FadeInSection>

        {/* Product Grid */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((item, i) => (
            <FadeInSection
              key={i}
              animation="zoom-in"
              delay={i * 100}
            >
              <div
                onMouseEnter={() => setActiveIndex(i)}
                className={`group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-2 ${
                  activeIndex === i
                    ? "ring-1 ring-[#800020]/20"
                    : ""
                }`}
              >
                {/* Full Width Image */}
                <div className="h-64 w-full overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3
                    className="text-xl font-bold text-[#3A2D2D]"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm text-gray-600">
                    {item.desc}
                  </p>

                  <div className="mt-4 h-[2px] w-10 bg-[#800020]/30 group-hover:w-16 transition-all duration-300" />
                </div>
              </div>
            </FadeInSection>
          ))}
        </div>

        {/* Button */}
        <FadeInSection animation="fade-up" delay={300}>
          <div className="mt-12 text-center">
            <Link
              to="/products"
              className="inline-block px-8 py-4 rounded-full bg-[#800020] text-white font-semibold shadow-lg hover:scale-105 transition duration-300"
            >
              VIEW ALL PRODUCTS
            </Link>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}