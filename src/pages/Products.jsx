import { useState } from "react";
import { motion } from "framer-motion";

const categories = [
  "All",
  "Educational",
  "Creative",
  "Action",
  "Gifts",
  "Puzzles",
  "Trending",
];

const categoryStyles = {
  Educational: {
    bg: "bg-yellow-100",
    accent: "text-maroon",
    pill: "bg-yellow-100 text-maroon",
    bar: "bg-maroon",
  },
  Creative: {
    bg: "bg-yellow-200",
    accent: "text-maroon",
    pill: "bg-yellow-200 text-maroon",
    bar: "bg-maroon",
  },
  Action: {
    bg: "bg-yellow-50",
    accent: "text-maroon",
    pill: "bg-yellow-50 text-maroon",
    bar: "bg-maroon",
  },
  Gifts: {
    bg: "bg-yellow-300",
    accent: "text-maroon",
    pill: "bg-yellow-300 text-maroon",
    bar: "bg-maroon",
  },
  Puzzles: {
    bg: "bg-yellow-50",
    accent: "text-maroon",
    pill: "bg-yellow-50 text-maroon",
    bar: "bg-maroon",
  },
  Trending: {
    bg: "bg-yellow-100",
    accent: "text-maroon",
    pill: "bg-yellow-100 text-maroon",
    bar: "bg-maroon",
  },
};

const productCards = [
  {
    category: "Educational",
    emoji: "🎓",
    title: "Educational Toys",
    desc: "Learning made joyful for curious minds.",
    image: "/products/educational.jpg",
  },
  {
    category: "Creative",
    emoji: "🎨",
    title: "Creative Activity Kits",
    desc: "Spark imagination with hands-on creativity.",
    image: "/products/creative.jpg",
  },
  {
    category: "Action",
    emoji: "🤖",
    title: "Action & Gaming",
    desc: "Adventure and excitement in every box.",
    image: "/products/action.jpg",
  },
  {
    category: "Gifts",
    emoji: "🎁",
    title: "Return Gift Solutions",
    desc: "Perfect for birthdays and celebrations.",
    image: "/products/gifts.jpg",
  },
  {
    category: "Puzzles",
    emoji: "🧩",
    title: "Wooden & Puzzle Toys",
    desc: "Sharpen focus while having fun.",
    image: "/products/puzzles.jpg",
  },
  {
    category: "Trending",
    emoji: "🪀",
    title: "Trending Collections",
    desc: "Latest hits at the best prices.",
    image: "/products/trending.jpg",
  },
];

const highlights = [
  {
    icon: "🎓",
    label: "Educational",
    count: "80+ products",
    color: "bg-white text-maroon border border-yellow-700",
  },
  {
    icon: "🎨",
    label: "Creative",
    count: "60+ products",
    color: "bg-white text-maroon border border-yellow-700",
  },
  {
    icon: "🎁",
    label: "Return Gifts",
    count: "40+ options",
    color: "bg-white text-maroon border border-yellow-700",
  },
  {
    icon: "🧩",
    label: "Puzzles",
    count: "50+ varieties",
    color: "bg-white text-maroon border border-yellow-700",
  },
];

const Dots = ({ className }) => (
  <svg
    className={className}
    width="120"
    height="120"
    viewBox="0 0 120 120"
    fill="none"
  >
    {[0, 1, 2, 3, 4].map((row) =>
      [0, 1, 2, 3, 4].map((col) => (
        <circle
          key={`${row}-${col}`}
          cx={col * 24 + 12}
          cy={row * 24 + 12}
          r="3"
          fill="black"
          opacity="0.1"
        />
      )),
    )}
  </svg>
);

export default function Products() {
  const [filter, setFilter] = useState("All");
  const filtered =
    filter === "All"
      ? productCards
      : productCards.filter((p) => p.category === filter);

  return (
    <main style={{ fontFamily: "'DM Sans', sans-serif" }}>
      {/* ── HERO ── */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative w-full h-[550px] bg-black overflow-hidden"
      >
        {/* Background image */}
        <img
          src="/images/product-hero.jpg"
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.src =
              "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=1600&q=80";
          }}
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 h-full flex flex-col justify-center md:justify-center">
          <h1
            className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Curated for <br />
            <span className="text-yellow-400">Every Child</span>.<br />
            Every Age.
          </h1>
          <p className="text-white/100 text-base md:text-lg max-w-2xl mb-6">
            From educational toys to trending collections — explore a world of
            safe, joyful, and thoughtfully chosen play for children across
            India.
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() =>
                document
                  .getElementById("grid")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="bg-yellow-400 text-black font-semibold px-5 py-2.5 rounded-lg shadow hover:bg-yellow-500 transition"
            >
              Explore Collection
            </button>
          </div>
        </div>
      </motion.section>

      {/* ── FILTER + GRID ── */}
      <section id="grid" className="bg-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-yellow-500 mb-3">
              Browse by Category
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-black">
              Find the Perfect Toy
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => {
              const isActive = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`
          relative px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300
          ${isActive ? "bg-maroon text-yellow-700 shadow-lg scale-105" : "bg-yellow-100 text-black hover:bg-yellow-200 hover:shadow-md"}
          before:absolute before:inset-0 before:rounded-full before:transition-all before:duration-300
          ${isActive ? "before:bg-maroon before:opacity-80" : "before:bg-transparent"}
          overflow-hidden
        `}
                >
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item, i) => {
              const style =
                categoryStyles[item.category] || categoryStyles["Educational"];
              return (
                <div
                  key={i}
                  className="bg-white rounded-3xl overflow-hidden shadow-sm border border-yellow-100 hover:-translate-y-2 hover:shadow-lg transition-all duration-300 group"
                >
                  <div className={`${style.bg} h-52 relative overflow-hidden`}>
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                        e.currentTarget.nextSibling.style.display = "flex";
                      }}
                    />
                    <div className="absolute inset-0 items-center justify-center text-7xl hidden">
                      {item.emoji}
                    </div>
                    <span
                      className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold ${style.pill}`}
                    >
                      {item.category}
                    </span>
                  </div>

                  <div className="p-5 relative">
                    <div
                      className={`absolute left-0 top-4 bottom-4 w-1 rounded-r-full ${style.bar}`}
                    />
                    <div className="pl-3">
                      <h3
                        className="text-lg font-bold text-black mb-1"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        {item.title}
                      </h3>
                      <p className="text-black/60 text-sm">{item.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── COLLECTION HIGHLIGHTS ── */}
      <section className="bg-yellow-50 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2
              className="text-3xl md:text-4xl font-bold text-black mb-5"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Collection Highlights
            </h2>
            <p className="text-black/70 text-base leading-relaxed mb-8">
              From educational toys to return gifts — find the right fit for
              every age and occasion. Every product is curated for safety, value
              and pure childhood joy.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((h, i) => (
                <div key={i} className={`rounded-2xl p-4 ${h.color}`}>
                  <span className="text-2xl block mb-2">{h.icon}</span>
                  <p className="font-bold text-sm">{h.label}</p>
                  <p className="text-xs mt-0.5 opacity-75">{h.count}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-lg h-[400px]">
            <img
              src="/images/products/collection.jpg"
              alt="Our toy collection"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.src =
                  "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=800&q=80";
              }}
            />
          </div>
        </div>
      </section>

      <style>{`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;600&display=swap');`}</style>
    </main>
  );
}
