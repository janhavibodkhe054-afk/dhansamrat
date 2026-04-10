import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/franchise", label: "Franchise" },
  { to: "/products", label: "Products" },
  { to: "/founders", label: "Founders" },
  { to: "/contact", label: "Contact" },
];

const socialLinks = [
  {
    label: "Facebook",
    icon: <FaFacebook />,
    href: "https://www.facebook.com/share/1Du2uZM6Sj/",
  },
  {
    label: "Instagram",
    icon: <FaInstagram />,
    href: "https://www.instagram.com/dhansamrat.in?utm_source=qr&igsh=Z3Q2M2drdTlreGw5",
  },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/75 backdrop-blur-xl shadow-lg border-b border-white/40"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[95%] mx-auto px-2 sm:px-3 lg:px-4">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="shrink-0 flex items-center">
              <img
                src="/Logo1.png"
                alt="Dhansamrat Toy Mart"
                className="h-20 sm:h-20 md:h-28 w-auto object-contain"
              />

              <div className="leading-tight">
                <h1 className="text-[#6D0F1B] text-base sm:text-lg md:text-xl font-semibold">
                  Dhansamrat Toy Mart
                </h1>
                <p className="text-[10px] sm:text-xs text-gray-500 tracking-wide">
                  Trusted Toy Destination
                </p>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              {navItems.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) =>
                    `relative text-sm font-semibold tracking-wide transition-all duration-300 ${
                      isActive
                        ? "text-[#800020]"
                        : "text-[#3A2D2D] hover:text-[#800020]"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <span className="relative">
                      {label}
                      {isActive && (
                        <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-[#800020] rounded-full"></span>
                      )}
                    </span>
                  )}
                </NavLink>
              ))}
            </div>

            {/* Right Side */}
            <div className="hidden lg:flex items-center gap-5">
              <div className="text-right">
                <a
                  href="tel:+919987557174"
                  className="block text-sm font-semibold text-[#3A2D2D] hover:text-[#800020]"
                >
                  +91 99875 57174
                </a>
                <p className="text-xs text-gray-600">Mumbai, Maharashtra</p>
              </div>

              <div className="flex items-center gap-3 text-lg text-[#800020]">
                {socialLinks.map(({ label, icon, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="hover:scale-110 transition duration-300"
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Mobile Button */}
            <button
              className="lg:hidden text-2xl text-[#800020]"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35 }}
            className="fixed top-0 right-0 w-full sm:w-[75%] h-screen bg-white z-40 shadow-2xl lg:hidden"
          >
            <div className="pt-24 px-8 flex flex-col gap-8">
              {navItems.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xl font-semibold text-[#3A2D2D] hover:text-[#800020]"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {label}
                </NavLink>
              ))}

              <div className="pt-6 border-t border-gray-200">
                <a
                  href="tel:+919987557174"
                  className="block text-sm font-semibold text-[#3A2D2D]"
                >
                  📞 +91 99875 57174
                </a>
                <p className="mt-2 text-sm text-gray-600">
                  📍 Mumbai, Maharashtra
                </p>
              </div>

              <div className="flex gap-5 text-2xl text-[#800020] pt-4">
                {socialLinks.map(({ label, icon, href }) => (
                  <a key={label} href={href}>
                    {icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
