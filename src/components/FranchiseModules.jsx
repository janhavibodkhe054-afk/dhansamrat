import React from "react";
import { motion } from "framer-motion";
import {
  FiHome,
  FiTrendingUp,
  FiLayers,
  FiUsers,
  FiDollarSign,
  FiAward,
  FiCheckCircle,
} from "react-icons/fi";

const FranchiseModules = () => {
  const fofoFeatures = [
    "Complete store branding support",
    "Inventory & stock planning",
    "Billing software setup",
    "Staff training & SOP guidance",
    "Marketing & launch support",
    "Fast ROI business model",
  ];

  const masterFeatures = [
    "Exclusive territory rights",
    "Multiple store ownership",
    "Sub-franchise commissions",
    "Regional supply margin",
    "Scalable growth model",
    "Premium business support",
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-[#FFF9EC] to-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-[#D4A017] font-semibold tracking-widest uppercase mb-3">
            Franchise Modules
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Choose Your Growth Model
          </h2>
          <p className="text-gray-600 mt-4 max-w-3xl mx-auto text-lg">
            Partner with Dhansamrat Toy Mart through our carefully designed
            FOFO and Master Franchise opportunities.
          </p>
        </div>

        {/* Cards */}
        <div className="grid lg:grid-cols-2 gap-10">
          
          {/* FOFO */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 hover:shadow-2xl transition"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-[#FFF3CD] p-4 rounded-2xl">
                <FiHome className="text-3xl text-[#D4A017]" />
              </div>
              <div>
                <h3 className="text-3xl font-bold text-gray-900">FOFO</h3>
                <p className="text-gray-500">
                  Franchise Owned Franchise Operated
                </p>
              </div>
            </div>

            <p className="text-gray-600 mb-6 leading-7">
              Own and operate your store independently with complete support
              from our brand in setup, inventory, training, and marketing.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-[#FFF9EC] rounded-2xl p-4">
                <p className="text-sm text-gray-500">Investment</p>
                <h4 className="text-xl font-bold">₹5–15 Lakhs</h4>
              </div>
              <div className="bg-[#FFF9EC] rounded-2xl p-4">
                <p className="text-sm text-gray-500">ROI</p>
                <h4 className="text-xl font-bold">8–14 Months</h4>
              </div>
            </div>

            <div className="space-y-4">
              {fofoFeatures.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <FiCheckCircle className="text-[#D4A017]" />
                  <p className="text-gray-700">{item}</p>
                </div>
              ))}
            </div>

            <button className="mt-8 w-full bg-[#D4A017] text-white py-3 rounded-xl font-semibold hover:scale-105 transition">
              Apply for FOFO
            </button>
          </motion.div>

          {/* MASTER */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-gray-900 text-white rounded-3xl shadow-xl p-8 hover:shadow-2xl transition"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-[#D4A017]/20 p-4 rounded-2xl">
                <FiLayers className="text-3xl text-[#F2C94C]" />
              </div>
              <div>
                <h3 className="text-3xl font-bold">Master Franchise</h3>
                <p className="text-gray-300">
                  Exclusive Territory Partnership
                </p>
              </div>
            </div>

            <p className="text-gray-300 mb-6 leading-7">
              Build and manage multiple stores within your territory while
              earning from store operations, commissions, and regional supply.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-white/10 rounded-2xl p-4">
                <p className="text-sm text-gray-300">Territory Rights</p>
                <h4 className="text-xl font-bold">Exclusive</h4>
              </div>
              <div className="bg-white/10 rounded-2xl p-4">
                <p className="text-sm text-gray-300">Growth</p>
                <h4 className="text-xl font-bold">Multi-Store</h4>
              </div>
            </div>

            <div className="space-y-4">
              {masterFeatures.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <FiCheckCircle className="text-[#F2C94C]" />
                  <p className="text-gray-200">{item}</p>
                </div>
              ))}
            </div>

            <button className="mt-8 w-full bg-[#F2C94C] text-black py-3 rounded-xl font-semibold hover:scale-105 transition">
              Apply for Master Franchise
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FranchiseModules;