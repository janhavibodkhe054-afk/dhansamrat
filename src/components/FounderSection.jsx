import FadeInSection from "./FadeInSection";

const founders = [
  {
    name: "Sachin Shinde",
    role: "Founder & Director",
    image: "/founders/Founder.jpeg",
    fallback:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80",
    bio: "Mr. Sachin Shinde established Dhansamrat Toy Mart in 2005 with a mission to make premium-quality toys accessible at affordable prices for every family.",
    vision: [
      "Quality toys for every child",
      "Affordable pricing without compromise",
      "Trust and transparency",
      "Pan-India retail vision",
      "Empowering franchise partners",
    ],
  },
  {
    name: "Sachin Gaiki",
    role: "Co-Founder",
    image: "/founders/Co-founder.jpeg",
    fallback:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80",
    bio: "As Co-Founder, Sachin Gaiki has been instrumental in scaling operations and strengthening the brand's supply chain and customer experience.",
    vision: [
      "Operational excellence",
      "Customer-first mindset",
      "Innovation in experience",
      "Sustainable growth",
      "Community-driven values",
    ],
  },
];

export default function FounderSection() {
  return (
    <section className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <FadeInSection animation="fade-up">
          <h2
            className="text-3xl md:text-5xl font-bold text-center text-[#3A2D2D]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Meet Our Visionaries
          </h2>

          <p className="mt-3 text-center text-gray-600 max-w-2xl mx-auto">
            The minds behind Dhansamrat Toy Mart’s journey of trust,
            innovation, and joyful experiences.
          </p>
        </FadeInSection>

        {/* Founders */}
        <div className="mt-16 space-y-16">
          {founders.map((f, i) => (
            <FadeInSection
              key={i}
              animation={i % 2 === 0 ? "fade-right" : "fade-left"}
            >
              <div
                className={`grid lg:grid-cols-2 gap-10 items-center ${
                  i % 2 !== 0 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Image */}
                <div className={`${i % 2 !== 0 ? "lg:order-2" : ""}`}>
                  <div className="rounded-[32px] overflow-hidden shadow-2xl">
                    <img
                      src={f.image}
                      alt={f.name}
                      className="w-full h-[450px] object-cover object-top hover:scale-105 transition duration-700"
                      onError={(e) => {
                        e.currentTarget.src = f.fallback;
                      }}
                    />
                  </div>
                </div>

                {/* Content */}
                <div
                  className={`bg-[#FFF9F5] rounded-[32px] p-8 shadow-lg ${
                    i % 2 !== 0 ? "lg:order-1" : ""
                  }`}
                >
                  <span className="inline-block px-4 py-2 rounded-full bg-[#800020]/10 text-[#800020] text-sm font-semibold uppercase tracking-wide">
                    {f.role}
                  </span>

                  <h3
                    className="mt-4 text-3xl font-bold text-[#3A2D2D]"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {f.name}
                  </h3>

                  <p className="mt-4 text-gray-600 leading-relaxed">
                    {f.bio}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {f.vision.map((v, j) => (
                      <li
                        key={j}
                        className="flex items-start gap-3 text-sm text-[#5A4A4A]"
                      >
                        <span className="text-[#800020] mt-1">✦</span>
                        {v}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeInSection>
          ))}
        </div>

        {/* Quote */}
        <FadeInSection animation="zoom-in">
          <div className="mt-20 bg-[#FFF9F5] rounded-[32px] px-8 py-10 text-center shadow-md">
            <p
              className="text-xl md:text-2xl italic text-[#5A3A3A]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              “Driven by trust, affordability, and innovation —
              building smiles across India, one toy at a time.”
            </p>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}