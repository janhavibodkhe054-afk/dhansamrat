import { Link } from "react-router-dom";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

export default function Footer() {
  const services = [
    "Franchise Support",
    "Product Supply",
    "Training & Workshops",
    "Marketing Assistance",
    "After-Sales Support",
  ];

  return (
    <footer className="relative bg-[#1A1A1A] text-white overflow-hidden">
      {/* Decorative gradient blobs */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-[#800020]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-yellow-400/5 rounded-full blur-3xl" />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;600&display=swap');
      `}</style>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Logo + tagline */}
          <div>
            <div className="inline-flex bg-white rounded-2xl p-3 shadow-lg">
              <img
                src="/images/logo.png"
                alt="Dhansamrat Toy Mart"
                className="h-20 md:h-24 w-auto object-contain"
              />
            </div>

            <p
              className="mt-4 text-lg font-bold text-white"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Every Toy Tells a Story
            </p>

            <p className="mt-3 text-sm text-gray-400 leading-relaxed max-w-sm">
              Premium toys, educational games, and joyful experiences trusted by
              families since 2005.
            </p>

            {/* Social */}
            
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="text-xl font-bold mb-5"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Quick Links
            </h4>

            <ul className="space-y-3 text-sm text-gray-300">
              {["Home", "About", "Franchise", "Products", "Founders", "Contact"].map((item, i) => (
                <li key={i}>
                  <Link
                    to={`/${item === "Home" ? "" : item.toLowerCase()}`}
                    className="hover:text-yellow-400 hover:translate-x-1 inline-block transition duration-300"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4
              className="text-xl font-bold mb-5"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Services
            </h4>

            <ul className="space-y-3 text-sm text-gray-300">
              {services.map((service, i) => (
                <li key={i} className="hover:text-yellow-400 hover:translate-x-1 transition duration-300">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-xl font-bold mb-5"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Contact
            </h4>

            <ul className="space-y-4 text-sm text-gray-300">
              <li className="flex items-center gap-3">
                <FaPhoneAlt className="text-[#FFD700]" />
                <a href="tel:+919987557174">+91 99875 57174</a>
              </li>

              <li className="flex items-center gap-3">
                <FaEnvelope className="text-[#FFD700]" />
                <a href="mailto:sales@dhansamrat.com">sales@dhansamrat.com</a>
              </li>

              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-[#FFD700] mt-1" />
                <a
                  href="https://www.google.com/maps"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Shop No. 266, Abdul Rahman Street, Mumbai – 400003
                </a>
              </li>

            </ul>
            <div className="flex gap-4 mt-6">
              {[
                { icon: <FaFacebook />, link: "https://www.facebook.com/dhansamrat" },
                { icon: <FaInstagram />, link: "https://www.instagram.com/dhansamrat.in" },
                { icon: <FaLinkedin />, link: "https://www.linkedin.com/company/dhansamrattoymart" },
              ].map((item, i) => (
                <a
                  key={i}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#800020] hover:scale-110 transition duration-300"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-14 pt-8 border-t border-white/10 text-center text-sm text-gray-400">
  © {new Date().getFullYear()} Dhansamrat Toy Mart. All rights reserved. <br />
  Designed & Developed by{" "}
  <a
    href=""
    target="_blank"
    rel="noopener noreferrer"
    className="text-yellow-400 hover:underline"
  >
    Arraylogic Softwares Pvt. Ltd.
  </a>
</div>
      </div>
    </footer>
  );
}