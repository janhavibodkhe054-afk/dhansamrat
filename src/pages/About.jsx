import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import VisionMissionGoals from "../components/Vision";
import AboutHero from "../components/AboutHero";

const coreValuesList = [
  { icon: "😊", title: "Customer Happiness First" },
  { icon: "🛡️", title: "Quality & Safety" },
  { icon: "💛", title: "Affordability" },
  { icon: "🤝", title: "Trust & Transparency" },
  { icon: "💡", title: "Innovation & Creativity" },
  { icon: "🚀", title: "Entrepreneur Empowerment" },
  { icon: "✓", title: "Consistency" },
  { icon: "🏘️", title: "Community" },
];

export default function About() {
  return (
    <main className="overflow-hidden bg-[#FFF9F5]">
      <AboutHero />

      {/* Vision + Mission */}
      <VisionMissionGoals />

      {/* Core Values */}
      <section className="relative py-24">
        <div className="absolute top-10 left-10 w-80 h-80 bg-[#800020]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#F4C542]/20 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <p className="text-sm uppercase tracking-[0.3em] text-[#800020] font-semibold">
              What Defines Us
            </p>

            <h2
              className="mt-4 text-4xl md:text-5xl font-bold text-[#2B1B1B]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Core Values
            </h2>

            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Our foundation is built on trust, joy, innovation and meaningful
              experiences for every family.
            </p>
          </motion.div>

          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValuesList.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                viewport={{ once: true }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="bg-white rounded-[32px] p-7 shadow-xl border border-[#800020]/5"
              >
                <div className="text-4xl">{item.icon}</div>

                <h3 className="mt-4 text-[#2B1B1B] text-base">{item.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Journey Section */}
      <section
        className="relative py-10 text-white overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage: "url('/bg1.avif')", // 👉 replace with your image
        }}
      >
        {/* DARK OVERLAY (important for readability) */}
        <div className="absolute inset-0 bg-black/70" />

        {/* GRADIENT ACCENT */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#800020]/20 via-transparent to-[#F4C542]/10" />

        <div className="relative max-w-6xl mx-auto px-4">
          {/* HEADER */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <p className="text-sm uppercase tracking-[0.3em] text-[#F4C542]">
              Our Journey
            </p>

            <h2
              className="mt-4 text-4xl md:text-5xl"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              From One Store to
              <br />A Growing Legacy
            </h2>
          </motion.div>

          {/* TIMELINE */}
          <div className="mt-16 relative">
            {/* center line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-white/20 -translate-x-1/2" />

            {[
              {
                year: "2005",
                text: "Started our journey in Mumbai with a vision to make quality toys accessible to every family. Built on trust, passion, and a deep understanding of customer needs.",
              },
              {
                year: "2008",
                text: "Established a strong local presence by building lasting relationships with customers and focusing on consistent product quality and service.",
              },
              {
                year: "2012",
                text: "Expanded product categories to include educational toys, games, and lifestyle products, becoming a one-stop destination for families.",
              },
              {
                year: "2015",
                text: "Strengthened brand identity and streamlined operations, gaining recognition as a trusted and reliable retail brand.",
              },
              {
                year: "2018",
                text: "Introduced modern retail practices and improved store experience to match evolving customer expectations.",
              },
              {
                year: "2020",
                text: "Adapted to changing market conditions with improved supply chain systems and customer-focused strategies.",
              },
              {
                year: "2022",
                text: "Achieved consistent growth and built a scalable business model ready for expansion beyond a single location.",
              },
              {
                year: "2025",
                text: "Launched franchise model to expand across India, empowering entrepreneurs to grow with a proven and profitable business system.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`relative flex ${
                  i % 2 === 0 ? "justify-start" : "justify-end"
                } mb-12`}
              >
                <div className="w-full md:w-[45%] bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                  <p className="text-[#F4C542] text-sm">{item.year}</p>
                  <p className="mt-2 text-white/80 text-sm leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Premium CTA */}
      <section className="py-24 bg-[#FFF9F5]">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative bg-white rounded-[40px] shadow-2xl border border-[#800020]/5 px-8 md:px-14 py-14 text-center overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#800020] via-[#F4C542] to-[#800020]" />

            <h2
              className="text-3xl md:text-4xl font-bold text-[#2B1B1B]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Grow With Dhansamrat
            </h2>

            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Join our expanding network and bring joy, creativity and premium
              toy experiences to your city.
            </p>

            <Link
              to="/franchise"
              className="inline-block mt-8 px-10 py-4 rounded-full bg-[#800020] text-white font-bold tracking-wide hover:scale-105 transition duration-300 shadow-xl"
            >
              EXPLORE FRANCHISE
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
