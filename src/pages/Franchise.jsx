import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import SupportSteps from "../components/SupportSteps";
import ContactForm from "../components/ContactForm";
import {
  FiTrendingUp,
  FiBookOpen,
  FiCheckCircle,
  FiDollarSign,
  FiMap,
  FiHeart,
  FiAward,
  FiTool,
  FiSpeaker,
  FiPackage,
  FiTarget,
  FiUsers,
  FiStar,
} from "react-icons/fi";

const weAimTo = [
  {
    text: "Deliver a proven, scalable toy retail model",
    icon: <FiTrendingUp />,
    color: "bg-[#DFF2FF] text-[#1A6FA0]",
  },
  {
    text: "Support franchisees with end-to-end training",
    icon: <FiBookOpen />,
    color: "bg-[#FFF4E6] text-[#E07B39]",
  },
  {
    text: "Maintain consistent quality and branding",
    icon: <FiCheckCircle />,
    color: "bg-[#E8F5E9] text-[#2E7D55]",
  },
  {
    text: "Enable low investment with high return potential",
    icon: <FiDollarSign />,
    color: "bg-[#FFF9C4] text-[#F9A825]",
  },
  {
    text: "Build a pan-India network of trusted stores",
    icon: <FiMap />,
    color: "bg-[#EDE7F6] text-[#6A3DB8]",
  },
  {
    text: "Put customer happiness at the centre",
    icon: <FiHeart />,
    color: "bg-[#FCE4EC] text-[#C2185B]",
  },
];

const whyChooseUs = [
  {
    icon: <FiAward />,
    title: "Proven Brand",
    desc: "Trusted since 2005 across Mumbai and growing.",
    color: "bg-[#DFF2FF] text-[#1A6FA0]",
  },
  {
    icon: <FiDollarSign />,
    title: "Low Investment",
    desc: "Entry model designed for aspiring entrepreneurs.",
    color: "bg-[#FFF4E6] text-[#E07B39]",
  },
  {
    icon: <FiBookOpen />,
    title: "Full Training",
    desc: "Operations, management, and product training.",
    color: "bg-[#E8F5E9] text-[#2E7D55]",
  },
  {
    icon: <FiTool />,
    title: "Ongoing Support",
    desc: "Dedicated support for day-to-day operations.",
    color: "bg-[#EDE7F6] text-[#6A3DB8]",
  },
  {
    icon: <FiSpeaker />,
    title: "Marketing Help",
    desc: "Brand campaigns and local marketing support.",
    color: "bg-[#FFF9C4] text-[#F9A825]",
  },
  {
    icon: <FiPackage />,
    title: "Quality Inventory",
    desc: "Curated product range with reliable supply.",
    color: "bg-[#FCE4EC] text-[#C2185B]",
  },
  {
    icon: <FiTarget />,
    title: "Clear Model",
    desc: "Transparent fees and expectations.",
    color: "bg-[#DFF2FF] text-[#1A6FA0]",
  },
  {
    icon: <FiUsers />,
    title: "Trust & Values",
    desc: "Alignment on quality, affordability, and trust.",
    color: "bg-[#E8F5E9] text-[#2E7D55]",
  },
  {
    icon: <FiTrendingUp />,
    title: "Growth Potential",
    desc: "Expand with multiple outlets over time.",
    color: "bg-[#EDE7F6] text-[#6A3DB8]",
  },
  {
    icon: <FiUsers />,
    title: "Community",
    desc: "Part of a network that shares best practices.",
    color: "bg-[#FFF4E6] text-[#E07B39]",
  },
  {
    icon: <FiStar />,
    title: "Recognition",
    desc: "Certifications and brand credibility.",
    color: "bg-[#FFF9C4] text-[#F9A825]",
  },
];

const visionPillars = [
  { label: "Quality & Safety", color: "bg-[#FFF4E6] text-[#E07B39]" },
  { label: "Affordability", color: "bg-[#E8F5E9] text-[#2E7D55]" },
  { label: "Trust & Transparency", color: "bg-[#EDE7F6] text-[#6A3DB8]" },
  { label: "Innovation", color: "bg-[#DFF2FF] text-[#1A6FA0]" },
  { label: "Customer First", color: "bg-[#FFF4E6] text-[#E07B39]" },
  { label: "Entrepreneur Empowerment", color: "bg-[#E8F5E9] text-[#2E7D55]" },
  { label: "Pan India Presence", color: "bg-[#EDE7F6] text-[#6A3DB8]" },
];

const stats = [
  { value: "20+", label: "Years of Trust" },
  { value: "500+", label: "Happy Families" },
  { value: "₹Low", label: "Investment Required" },
  { value: "28", label: "States Target" },
];

const franchisePlans = [
  {
    type: "FOFO Module",
    subtitle: "Franchise Owned Franchise Operated",
    format: "Small Format Retail Outlet",
    area: "100 to 200 sqft",
    investment: "₹8 to ₹10 Lacs",
    fees: "No Franchise Fees",
    royalty: "0",
    agreement: "5 Years",
    roi: "18 Months",
    margins: "45% to 50% on product MRP",
    support: "Full Backend Support from Company",
    highlight: "Best for Small Retail Investors",
    color: "from-[#FFF8E7] to-[#FFE8B3]",
  },
  {
    type: "Master Franchise",
    subtitle: "City Territory Model",
    format: "Large Format",
    area: "800 to 1500 sqft",
    investment: "₹45 to ₹50 Lacs",
    fees: "No Franchise Fees",
    royalty: "0",
    agreement: "5 Years",
    roi: "24 Months",
    margins: "Retail 40–50% | Wholesale 10–12%",
    support: "Full Backend Support from Company",
    highlight: "Ideal for City Expansion",
    color: "from-[#FFF4E6] to-[#FFD8A8]",
  },
];

// Decorative SVG shapes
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
          fill="#2F4858"
          opacity="0.12"
        />
      )),
    )}
  </svg>
);

const WaveDivider = ({ fill = "#ffffff" }) => (
  <div className="w-full overflow-hidden leading-none">
    <svg
      viewBox="0 0 1440 48"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      className="w-full h-12"
    >
      <path
        d="M0,24 C240,48 480,0 720,24 C960,48 1200,0 1440,24 L1440,48 L0,48 Z"
        fill={fill}
      />
    </svg>
  </div>
);


export default function Franchise() {
  return (
    <main style={{ fontFamily: "'DM Sans', sans-serif" }}>
      {/* ── HERO ── */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="bg-[#FFF8E7] bg-[url('/images/franchise-hero-bg.png')] bg-cover bg-center bg-no-repeat relative overflow-hidden pt-12 pb-20 md:py-28"
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#6D0F1B]/80 via-[#6D0F1B]/60 to-transparent"></div>

        {/* Decorative circles */}
        <div className="absolute top-[-80px] right-[-80px] w-80 h-80 rounded-full bg-[#F4C430] opacity-30 pointer-events-none" />
        <div className="absolute bottom-[-60px] left-[-60px] w-64 h-64 rounded-full bg-[#FFF4C2] opacity-50 pointer-events-none" />

        <Dots className="absolute top-8 left-8 opacity-50 text-[#F4C430]" />

        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center relative z-10">
          {/* Left text */}
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#FFF4C2] mb-4">
              <span className="w-2 h-2 rounded-full bg-[#F4C430] inline-block" />
              Franchise Opportunity
            </span>

            <h1
              className="text-4xl md:text-6xl font-bold text-[#FFF8E7] leading-tight mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Low Investment.
              <br />
              <span className="text-[#F4C430]">High Returns.</span>
              <br />
              Real Impact.
            </h1>

            <p className="text-[#FFF4C2] text-base leading-relaxed max-w-md mb-8">
              Join India's growing trusted toy retail brand. Build your own
              store with our full support, proven systems, and a name families
              already love.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#enquire"
                className="bg-[#F4C430] text-[#6D0F1B] px-7 py-3.5 rounded-full font-semibold text-sm hover:bg-[#FFD54F] transition-colors"
              >
                Apply for Franchise
              </a>

              <a
                href="#why-us"
                className="border border-[#F4C430] text-[#F4C430] px-7 py-3.5 rounded-full font-semibold text-sm hover:bg-[#F4C430]/10 transition-colors"
              >
                Learn More
              </a>
            </div>
          </div>

          {/* Right image */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden h-[400px] shadow-2xl relative border-4 border-[#F4C430]/20">
              <img
                src="/images/franchise-hero.png"
                alt="Dhansamrat Toy Mart franchise store"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src =
                    "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=800&q=80";
                }}
              />
              <div className="absolute inset-0 bg-[#6D0F1B]/20" />
            </div>

            {/* Floating stat cards */}
            <div className="absolute bottom-3 left-3 md:-bottom-6 md:-left-6 bg-white rounded-2xl px-5 py-4 shadow-lg border border-[#F4C430]/30">
              <p
                className="text-2xl font-bold text-[#6D0F1B]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                20+
              </p>
              <p className="text-xs text-[#6D0F1B]/70 mt-0.5 uppercase tracking-wide">
                Years of Trust
              </p>
            </div>

            <div className="absolute top-3 right-3 md:-top-5 md:-right-5 bg-[#F4C430] rounded-2xl px-5 py-4 shadow-lg">
              <p
                className="text-2xl font-bold text-[#6D0F1B]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                500+
              </p>
              <p className="text-xs text-[#4A0B14] mt-0.5 uppercase tracking-wide font-semibold">
                Happy Families
              </p>
            </div>
          </div>
        </div>

        <WaveDivider fill="#ffffff" />
      </motion.section>

      {/* ── OBJECTIVE ── */}
      <section className="bg-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-14 items-center">
            {/* Image */}
            <div className="relative order-2 md:order-1">
              <div className="rounded-3xl overflow-hidden h-[380px] shadow-lg">
                <img
                  src="https://img.freepik.com/premium-photo/toys-collection-isolated-background_488220-2406.jpg?w=360"
                  alt="Franchise team support"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&q=80";
                  }}
                />
              </div>
              {/* Decorative blob behind image */}
              <div className="absolute -bottom-4 -right-4 w-48 h-48 rounded-full bg-[#FFF4E6] -z-10" />
              <Dots className="absolute -top-6 -left-6 opacity-50" />
            </div>

            {/* Text */}
            <div className="order-1 md:order-2">
              <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#2F9E8F] mb-3">
                Our Objective
              </span>
              <h2
                className="text-3xl md:text-4xl font-bold text-[#2F4858] mb-5 leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Empowering entrepreneurs,
                <br />
                one store at a time
              </h2>
              <p className="text-[#2F4858]/70 text-base leading-relaxed mb-6">
                We aim to expand Dhansamrat Toy Mart across India through a
                franchise model that shares our values and delivers the same
                quality and affordability families trust. Our objective is to
                empower entrepreneurs with a proven business model, full
                training, and ongoing support so every partner can succeed.
              </p>

              {/* Pull quote */}
              <div className="bg-[#FFF4E6] rounded-2xl p-5 border-l-4 border-[#E07B39]">
                <p className="text-[#2F4858] italic text-base leading-relaxed">
                  &ldquo;Turn your passion into profit. Join a brand that
                  families already love.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── WE AIM TO ── */}
      <section className="relative py-20 md:py-24 bg-white overflow-hidden">
        {/* Soft background accents */}
        <div className="absolute top-0 left-0 w-72 h-72 rounded-full bg-[#F4C430]/10 blur-3xl -translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-[#6D0F1B]/10 blur-3xl translate-x-1/3 translate-y-1/3" />

        {/* Decorative dots */}
        <div className="absolute top-10 right-16 w-4 h-4 rounded-full bg-[#F4C430]/50 animate-pulse" />
        <div className="absolute bottom-16 left-10 w-5 h-5 rounded-full bg-[#6D0F1B]/20 animate-bounce" />

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          {/* Heading */}
          <div className="text-center mb-14">
            <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-[#6D0F1B] mb-3 bg-[#FFF8E7] px-4 py-2 rounded-full">
              Our Commitment
            </span>

            <h2
              className="text-3xl md:text-5xl font-bold text-[#6D0F1B]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              What We Aim To Deliver
            </h2>

            <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-sm md:text-base">
              Creating joyful moments for every child through quality toys,
              creativity, and trusted experiences.
            </p>
          </div>

          {/* Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {weAimTo.map((item, i) => (
              <div
                key={i}
                className="group bg-white rounded-3xl p-6 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-gray-100 relative"
              >
                {/* Accent top border */}
                <div className="absolute top-0 left-0 w-full h-1 rounded-t-3xl bg-[#6D0F1B]" />

                <div className="flex items-start gap-4">
                  {/* Icon box */}
                  <div className="w-14 h-14 rounded-2xl bg-[#FFF8E7] flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>

                  {/* Content */}
                  <div>
                    <span className="text-[#6D0F1B] font-bold text-xs tracking-widest uppercase mb-2 block">
                      0{i + 1}
                    </span>

                    <p className="text-gray-700 font-semibold text-sm md:text-base leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </div>

                {/* Soft corner circle */}
                <div className="absolute bottom-0 right-0 w-16 h-16 bg-[#F4C430]/10 rounded-full translate-x-4 translate-y-4" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section
  id="why-us"
  className="bg-white py-16 md:py-24 relative overflow-hidden"
>
  {/* Decorative dots */}
  <Dots className="absolute bottom-8 right-8 opacity-20" />

  <div className="max-w-7xl mx-auto px-4">
    {/* Section header */}
    <div className="text-center mb-14">
      <span className="inline-block text-xs font-semibold tracking-widest uppercase text-maroon-600 mb-3">
        Our Advantages
      </span>
      <h2
        className="text-3xl md:text-4xl font-bold text-black mb-3"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        Why Choose Us
      </h2>
      <p className="text-black/70 max-w-md mx-auto text-sm">
        Everything you need to launch and scale a successful toy retail business — under one roof.
      </p>
    </div>

    {/* Feature image banner */}
    <div className="relative rounded-3xl overflow-hidden h-56 mb-12 shadow-lg">
      <img
        src="/images/toy-store-interior.jpg"
        alt="Toy store interior"
        className="w-full h-full object-cover"
        onError={(e) => {
          e.currentTarget.src =
            "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1200&q=80";
        }}
      />
      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
        <p
          className="text-white text-2xl md:text-4xl font-bold text-center px-4"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          11 Reasons to Partner With Us
        </p>
      </div>
    </div>

    {/* Feature cards */}
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {whyChooseUs.map((item, i) => (
        <div
          key={i}
          className="relative bg-white border-2 border-maroon rounded-2xl p-6 hover:scale-105 hover:shadow-xl transition-transform duration-300 group"
        >
          {/* Icon circle */}
          <div
            className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 text-2xl ${item.color} group-hover:bg-maroon group-hover:text-yellow-400 transition-colors duration-300`}
          >
            {item.icon}
          </div>
          {/* Card text */}
          <h3
            className="text-lg font-bold text-black mb-2"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {item.title}
          </h3>
          <p className="text-black/70 font-semibold text-sm">
            {item.desc}
          </p>
          {/* Decorative bottom bar */}
          <div className="absolute bottom-0 left-0 w-full h-1 bg-yellow-400 rounded-b-2xl group-hover:h-2 transition-all duration-300"></div>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* ── STATS BANNER ── */}
      <section className="bg-[#2F4858] py-14 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <svg width="100%" height="100%">
            <defs>
              <pattern
                id="grid"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="white"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <div key={i} className="text-center">
                <p
                  className="text-4xl font-bold text-white mb-1"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {s.value}
                </p>
                <p className="text-white/60 text-xs uppercase tracking-widest">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VISION PILLARS ── */}
      <section className="bg-white py-16 md:py-20 relative overflow-hidden">
  {/* Decorative background circles */}
  <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-yellow-200 opacity-30 translate-y-1/2 -translate-x-1/3 pointer-events-none" />
  <div className="absolute top-10 right-10 w-48 h-48 rounded-full bg-maroon/20 opacity-40 pointer-events-none" />

  <div className="max-w-7xl mx-auto px-4 relative z-10">
    <div className="grid md:grid-cols-2 gap-14 items-center">

      {/* Text */}
      <div>
        <span className="inline-block text-xs font-semibold tracking-widest uppercase text-maroon mb-3">
          Our Core Beliefs
        </span>
        <h2
          className="text-3xl md:text-4xl font-bold text-black mb-5 leading-tight"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Franchise Vision Pillars
        </h2>
        <p className="text-black/70 text-base leading-relaxed mb-8">
          These pillars guide every decision we make — from the products
          on our shelves to the partners we onboard. They're not just
          words; they're our operating system.
        </p>

        <div className="flex flex-wrap gap-3">
          {visionPillars.map((p, i) => (
            <span
              key={i}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide shadow-md transition-all duration-200 ${
                // Use maroon pill with yellow text or yellow pill with maroon text
                p.color === "maroon"
                  ? "bg-maroon text-yellow-400"
                  : "bg-yellow-400 text-maroon"
              }`}
            >
              {p.label}
            </span>
          ))}
        </div>
      </div>

      {/* Image */}
      <div className="relative">
        <div className="rounded-3xl overflow-hidden h-[380px] shadow-lg">
          <img
            src="/images/franchise-vision-pillars.jpg"
            alt="Our vision and values"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src =
                "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80";
            }}
          />
          <div className="absolute inset-0 bg-maroon/15" />
        </div>
        <div className="absolute -bottom-5 -right-5 w-40 h-40 rounded-full bg-yellow-200 -z-10" />
      </div>
    </div>
  </div>
</section>

{/* ── FRANCHISE MODELS ── */}
<section className="py-20 bg-gradient-to-br from-[#fffdf7] to-[#fff6e5] relative overflow-hidden">
  <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-yellow-100 opacity-40 blur-3xl" />
  <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[#6D0F1B]/10 blur-3xl" />

  <div className="max-w-7xl mx-auto px-4 relative z-10">
    <div className="text-center mb-14">
      <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#6D0F1B] mb-3">
        Investment Plans
      </span>

      <h2
        className="text-3xl md:text-5xl font-bold text-[#6D0F1B]"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        Choose Your Franchise Model
      </h2>

      <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
        Flexible investment plans designed for every scale of business growth.
      </p>
    </div>

    <div className="grid lg:grid-cols-2 gap-8">
      {franchisePlans.map((plan, i) => (
        <div
          key={i}
          className={`rounded-3xl p-8 shadow-xl border border-yellow-200 bg-gradient-to-br ${plan.color} hover:scale-[1.02] transition duration-300`}
        >
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3
                className="text-2xl font-bold text-[#6D0F1B]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {plan.type}
              </h3>
              <p className="text-sm text-[#6D0F1B]/70 mt-1">
                {plan.subtitle}
              </p>
            </div>

            <span className="bg-[#6D0F1B] text-white text-xs px-4 py-2 rounded-full">
              {plan.highlight}
            </span>
          </div>

          <div className="space-y-4">
            {[
              ["Module", plan.format],
              ["Area", plan.area],
              ["Investment", plan.investment],
              ["Franchise Fee", plan.fees],
              ["Royalty", plan.royalty],
              ["Agreement", plan.agreement],
              ["ROI", plan.roi],
              ["Margins", plan.margins],
              ["Support", plan.support],
            ].map(([label, value], idx) => (
              <div
                key={idx}
                className="flex justify-between gap-4 border-b border-[#6D0F1B]/10 pb-3"
              >
                <span className="font-semibold text-[#6D0F1B]">
                  {label}
                </span>
                <span className="text-gray-700 text-right">
                  {value}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <a
              href="#enquire"
              className="block text-center bg-[#6D0F1B] text-white py-3 rounded-xl font-semibold hover:bg-[#4A0B14] transition"
            >
              Apply for {plan.type}
            </a>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* ── SUPPORT STEPS ── */}
      <SupportSteps />

      {/* ── LONG-TERM VISION ── */}
      <section className="bg-gray-100 py-16 md:py-20 relative overflow-hidden">
  {/* Decorative Circles */}
  <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-yellow-100/40 pointer-events-none" />
  <div className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full bg-maroon/20 pointer-events-none" />

  <div className="max-w-7xl mx-auto px-4 relative z-10">
    <div className="grid md:grid-cols-2 gap-14 items-center">

      {/* Image */}
      <div className="relative">
        <div className="rounded-3xl overflow-hidden h-[340px] shadow-xl">
          <img
            src="/images/india-network.jpg"
            alt="Pan India network"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src =
                "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80";
            }}
          />
          <div className="absolute inset-0 bg-maroon/20" />
        </div>

        {/* Floating Badge */}
        <div className="absolute bottom-5 left-5 bg-yellow-400/90 rounded-2xl px-4 py-3 flex items-center gap-3 shadow-lg">
          <span className="w-2.5 h-2.5 rounded-full bg-maroon animate-pulse" />
          <span className="text-black font-semibold text-sm">Expanding Pan-India</span>
        </div>
      </div>

      {/* Text */}
      <div className="text-center md:text-left">
        <span className="inline-block text-xs font-semibold tracking-widest uppercase text-maroon mb-3">
          The Big Picture
        </span>
        <h2
          className="text-3xl md:text-4xl font-bold text-black mb-5 leading-tight"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Long-term Vision
        </h2>
        <p className="text-black/70 leading-relaxed text-base">
          We are building a pan-India network of Dhansamrat Toy Mart stores
          that uphold quality, affordability, and trust. Every new franchise
          partner strengthens our community and brings more smiles to
          families across every corner of India.
        </p>

        {/* Mini milestone cards */}
        <div className="grid grid-cols-2 gap-4 mt-8">
          {[
            { label: "Mumbai", sub: "Where it began" },
            { label: "Pan India", sub: "Where we're going" },
            { label: "Trusted Brand", sub: "Built since 2005" },
            { label: "Your City Next", sub: "Franchise now open" },
          ].map((m, i) => (
            <div
              key={i}
              className="bg-maroon/5 hover:bg-maroon/10 transition p-4 rounded-xl shadow-md border border-maroon/20"
            >
              <p
                className="font-bold text-maroon text-sm mb-1"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {m.label}
              </p>
              <p className="text-black/50 text-xs">{m.sub}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  </div>
</section>

      {/* ── ENQUIRE ── */}
      <section
  id="enquire"
  className="relative overflow-hidden py-16 md:py-24 bg-gradient-to-br from-maroon/90 via-yellow-50/40 to-yellow-100"
>
  {/* Decorative floating shapes */}
  <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-yellow-200/40 pointer-events-none animate-pulse-slow" />
  <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-maroon/20 pointer-events-none" />
  <Dots className="absolute top-10 left-10 opacity-20" />

  <div className="max-w-7xl mx-auto px-4 relative z-10">
    <div className="grid lg:grid-cols-2 gap-14 items-start">

      {/* Left info panel */}
      <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 shadow-xl">
        <span className="inline-block text-xs font-semibold tracking-widest uppercase text-yellow-400 mb-3">
          Get in Touch
        </span>
        <h2
          className="text-3xl md:text-4xl font-bold text-black mb-4 leading-tight"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Enquire About <br /> Franchise
        </h2>
        <p className="text-black/70 text-base mb-6 leading-relaxed">
          Fill in the form and we&apos;ll get back to you with details on investment,
          support, and next steps. Your journey to business ownership starts here.
        </p>

        {/* What to expect */}
        <div className="bg-yellow-100/80 rounded-2xl p-6 mb-6 shadow-lg border border-yellow-300">
          <p className="text-xs font-semibold tracking-widest uppercase text-maroon mb-4">
            What happens next
          </p>
          <div className="flex flex-col gap-3">
            {[
              "We review your application within 48 hours",
              "Our team reaches out for an intro call",
              "You receive the full franchise kit",
              "Site visit and final onboarding",
            ].map((step, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-maroon text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                  {i + 1}
                </span>
                <p className="text-black text-sm font-medium">{step}</p>
              </div>
            ))}
          </div>
        </div>

        <Link
          to="/contact"
          className="text-yellow-400 font-semibold hover:underline text-sm"
        >
          Or contact us directly →
        </Link>
      </div>

      {/* Right form */}
      <div className="bg-maroon/10 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-maroon/20">
        <ContactForm
          inputClassName="rounded-lg border border-maroon/40 focus:ring-yellow-400 focus:border-yellow-400"
          buttonClassName="bg-[#800000] text-white hover:bg-yellow-400 hover:text-black font-semibold py-3 px-6 rounded-lg transition-all"
        />
      </div>

    </div>
  </div>
</section>

      <style>{`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;600&display=swap');`}</style>
    </main>
  );
}
