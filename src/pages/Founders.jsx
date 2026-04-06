import { motion } from "framer-motion";

const founders = [
  {
    name: 'Sachin Shinde',
    role: 'Founder & Director',
    image: '/founders/Founder.jpeg',
    fallback:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80',
    initials: 'SS',
    accent: {
      bgSoft: 'bg-[#FFF3E0]', // soft yellow
      text: 'text-[#7B1E30]', // maroon
      border: 'border-[#7B1E30]',
      solid: 'bg-[#7B1E30]',
    },
    bio: "Mr. Sachin Shinde established Dhansamrat Toy Mart in 2005 with a mission to make premium-quality toys accessible at affordable prices for every family. His passion for retail and understanding of children's needs has built a trusted toy destination loved by thousands.",
    vision: [
      'Quality toys for every child',
      'Affordable pricing without compromise',
      'Trust and transparency in every transaction',
      'Building a pan-India toy retail brand',
      'Empowering franchise partners to succeed',
    ],
  },
  {
    name: 'Sachin Gaiki',
    role: 'Co-Founder',
    image: '/founders/Co-founder.jpeg',
    fallback:
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=80',
    initials: 'SG',
    accent: {
      bgSoft: 'bg-[#FFF3E0]', // soft yellow
      text: 'text-[#7B1E30]', // maroon
      border: 'border-[#7B1E30]',
      solid: 'bg-[#7B1E30]',
    },
    bio: "As Co-Founder, Sachin Gaiki has been instrumental in scaling operations and strengthening the brand's supply chain and customer experience. Together with the team, he is committed to bringing smiles and quality play to families across India.",
    vision: [
      'Operational excellence at every store',
      'Customer happiness as the top priority',
      'Innovation in product and experience',
      'Sustainable growth with strong values',
      'Community and family at the heart of the brand',
    ],
  },
];

const Dots = ({ className }) => (
  <svg className={className} width="120" height="120" viewBox="0 0 120 120" fill="none">
    {[0,1,2,3,4].map(row =>
      [0,1,2,3,4].map(col => (
        <circle key={`${row}-${col}`} cx={col*24+12} cy={row*24+12} r="3" fill="#7B1E30" opacity="0.12"/>
      ))
    )}
  </svg>
);

function SafeImg({ src, fallback, alt, className }) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={(e) => {
        if (fallback && e.currentTarget.src !== fallback) e.currentTarget.src = fallback;
      }}
    />
  );
}

export default function Founders() {
  return (
    <main className="min-h-screen bg-[#FFFDF9] relative overflow-hidden" style={{ fontFamily: "'DM Sans', sans-serif'" }}>

      {/* Decorative background */}
      <div className="absolute top-[-120px] right-[-120px] w-96 h-96 rounded-full bg-[#FFF3E0] opacity-50"/>
      <div className="absolute bottom-[-120px] left-[-120px] w-96 h-96 rounded-full bg-[#7B1E30] opacity-10"/>
      <Dots className="absolute top-40 left-16 opacity-30"/>

      {/* HERO */}
      <motion.section 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative overflow-hidden"
      >

        <div className="absolute inset-0">
          <img
            src="/images/founders-hero.jpg"
            alt=""
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-[#FFFDF9]/50 to-[#FFFDF9]"/>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pt-28 pb-14 md:pt-32 md:pb-20">
          <div className="grid gap-10 md:grid-cols-12 md:items-end">

            {/* LEFT */}
            <div className="md:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF3E0] text-[#7B1E30] px-4 py-2 text-xs font-semibold tracking-widest uppercase">
                <span className="h-2 w-2 rounded-full bg-[#FFD54F]" />
                The People Behind the Brand
              </div>

              <h1 className="mt-5 text-4xl font-bold leading-tight text-[#7B1E30] sm:text-5xl md:text-6xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                Meet Our <span className="text-black">Founders</span>
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#7B1E30]/90 md:text-lg">
                Two visionaries, one mission — making quality toys accessible and joyful for every child across India.
              </p>
            </div>

            {/* RIGHT STATS */}
            <div className="md:col-span-5">
              <div className="relative rounded-3xl bg-white p-6 shadow-xl">
                <div className="absolute top-4 left-4 w-full h-full bg-[#FFF3E0] rounded-3xl -z-10"/>
                <div className="grid grid-cols-3 gap-3 text-center">
                  {[
                    { value: '2005', label: 'Founded' },
                    { value: '20+', label: 'Years Experience' },
                    { value: '500+', label: 'Families Served' },
                  ].map((s) => (
                    <div key={s.label} className="rounded-2xl bg-[#FFF3E0] px-3 py-4">
                      <div className="text-2xl font-bold text-[#7B1E30]" style={{ fontFamily: "'Playfair Display', serif" }}>
                        {s.value}
                      </div>
                      <div className="mt-1 text-[11px] font-semibold uppercase tracking-widest text-[#7B1E30]/60">
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-center gap-8">
                  {founders.map((f) => (
                    <div key={f.name} className="text-center">
                      <div className="mx-auto h-20 w-20 overflow-hidden rounded-full border border-[#7B1E30]/20 bg-white shadow-md">
                        <SafeImg
                          src={f.image}
                          fallback={f.fallback}
                          alt={f.name}
                          className="h-full w-full object-cover object-[center_30%]"
                        />
                      </div>
                      <div className="mt-2 text-sm font-bold text-[#7B1E30]" style={{ fontFamily: "'Playfair Display', serif" }}>
                        {f.name.split(' ')[0]}
                      </div>
                      <div className="text-xs text-[#7B1E30]/60">{f.role}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </motion.section>

      {/* FOUNDER CARDS */}
      <section className="mx-auto max-w-7xl px-4 pb-20 md:pb-24">
        <div className="grid gap-8">
          {founders.map((f, i) => (
            <article key={f.name} className="relative overflow-hidden rounded-3xl bg-white shadow-lg hover:shadow-2xl transition-all duration-300">
              <div className={`absolute left-0 top-0 h-full w-1.5 ${f.accent.solid}`} />
              <div className="grid gap-8 p-6 md:grid-cols-12 md:items-center md:p-8">
                {/* IMAGE */}
                <div className={`md:col-span-5 flex justify-center ${i % 2 === 1 ? 'md:order-2' : ''}`}>
                  <div className="relative">
                    <div className={`absolute -inset-4 rounded-3xl ${f.accent.bgSoft}`} />
                    <div className="relative overflow-hidden rounded-3xl border border-[#7B1E30]/10 bg-white shadow-md">
                      <div className="aspect-[4/5] w-full max-w-[360px]">
                        <SafeImg src={f.image} fallback={f.fallback} alt={f.name} className="h-full w-full object-cover object-top"/>
                      </div>
                    </div>
                  </div>
                </div>

                {/* CONTENT */}
                <div className={`md:col-span-7 ${i % 2 === 1 ? 'md:order-1' : ''}`}>
                  <div className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest ${f.accent.text}`}>
                    <span className={`h-2 w-2 rounded-full ${f.accent.solid}`} />
                    Leadership
                  </div>

                  <h2 className="mt-3 text-3xl font-bold leading-tight text-[#7B1E30] md:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {f.name}
                  </h2>

                  <p className="mt-4 text-base leading-relaxed text-[#7B1E30]/80">{f.bio}</p>

                  <div className="mt-7">
                    <div className="text-xs font-semibold uppercase tracking-widest text-[#7B1E30]/45">
                      Core Beliefs
                    </div>
                    <ul className="mt-4 grid gap-3 md:grid-cols-2">
                      {f.vision.map((v) => (
                        <li key={v} className="flex items-start gap-3">
                          <div className={`mt-1 h-7 w-7 shrink-0 rounded-full ${f.accent.bgSoft} flex items-center justify-center`}>
                            <div className={`h-2 w-2 rounded-full ${f.accent.solid}`} />
                          </div>
                          <div className="text-sm font-medium text-[#7B1E30]">{v}</div>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

              </div>
            </article>
          ))}
        </div>
      </section>

      <style>{`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;600&display=swap');`}</style>
    </main>
  );
}