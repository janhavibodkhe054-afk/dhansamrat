import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function ContactCTA() {
  return (
    <section className="relative py-20 bg-white overflow-hidden">
      
      {/* Decorative soft blobs */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-[#800020]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-yellow-200/20 rounded-full blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative max-w-5xl mx-auto px-4"
      >
        <div className="bg-[#FFF9F5] rounded-[36px] shadow-xl px-8 md:px-14 py-12 text-center border border-[#800020]/10">
          
          {/* Badge */}
          <motion.p
            initial={{ scale: 0.9 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-block px-5 py-2 rounded-full bg-[#800020]/10 text-[#800020] text-sm font-semibold uppercase tracking-[0.25em]"
          >
            Franchise Opportunity
          </motion.p>

          {/* Heading */}
          <h2
            className="mt-6 text-3xl md:text-5xl font-bold text-[#3A2D2D] leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Ready to Start Your
            <span className="block text-[#800020] mt-2">
              Toy Store Journey?
            </span>
          </h2>

          {/* Subtext */}
          <p className="mt-5 text-base md:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Low investment. High returns. Complete Dhansamrat support.
            Build your dream business with a trusted toy brand.
          </p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Link
              to="/contact"
              className="inline-block mt-8 px-10 py-4 rounded-full bg-[#800020] text-white font-semibold tracking-wide shadow-lg hover:scale-105 hover:shadow-2xl transition duration-300"
            >
              CONTACT US TODAY
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}