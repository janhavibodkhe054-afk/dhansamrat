import {
  FiMapPin,
  FiHome,
  FiSettings,
  FiPackage,
  FiUser,
  FiTool,
  FiTrendingUp,
  FiStar
} from "react-icons/fi";

const steps = [
  { icon: <FiMapPin />, label: 'Location Selection', color: 'bg-yellow-400 text-maroon' },
  { icon: <FiHome />, label: 'Infrastructure Building', color: 'bg-maroon text-yellow-400' },
  { icon: <FiSettings />, label: 'Equipment Setup', color: 'bg-yellow-400 text-maroon' },
  { icon: <FiPackage />, label: 'Product & Inventory', color: 'bg-maroon text-yellow-400' },
  { icon: <FiUser />, label: 'Management Training', color: 'bg-yellow-400 text-maroon' },
  { icon: <FiTool />, label: 'Operational Support', color: 'bg-maroon text-yellow-400' },
  { icon: <FiTrendingUp />, label: 'Advertising & Marketing', color: 'bg-yellow-400 text-maroon' },
  { icon: <FiStar />, label: 'Branding & Promotion', color: 'bg-maroon text-yellow-400' },
];

export default function SupportSteps() {
  return (
    <section className="relative py-16 md:py-24 bg-white overflow-hidden">
      {/* Decorative BG Circle */}
      <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-yellow-100/50 pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full bg-maroon/20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <h2
          className="text-3xl md:text-4xl font-bold text-black text-center mb-3"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Franchise Support Journey
        </h2>

        <p className="text-black/70 text-sm md:text-base text-center mb-14">
          Complete guidance from setup to successful operations
        </p>

        {/* Steps Grid */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <div
              key={i}
              className="relative flex flex-col items-center text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-transform duration-300"
            >
              {/* Step Number */}
              <span className="absolute -top-4 -left-4 w-8 h-8 rounded-full bg-maroon text-yellow-400 text-xs flex items-center justify-center font-bold shadow">
                {i + 1}
              </span>

              {/* Icon */}
              <div className={`w-16 h-16 flex items-center justify-center rounded-full text-2xl mb-3 shadow-md ${step.color}`}>
                {step.icon}
              </div>

              {/* Label */}
              <span className="text-sm md:text-base font-semibold text-black">
                {step.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}