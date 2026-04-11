import { useState } from "react";
import { motion } from "framer-motion";

const contactInfo = [
 
  { icon: "✉️", label: "Email", value: "sales@dhansamrat.com" },
  
 {
  icon: "📍",
  label: "Address",
  value: `Dhansamrat Marketing Pvt Ltd, Office no 4 bilding no 279/281. Abdul rehaman street mumbai 03`,
},
];

const teamContacts = [
  { role: "Sales Team 1", number: "+91 9987557174" },
  { role: "Sales Team 2", number: "+91 9987257174" },
  { role: "Sales Team 3", number: "+91 9372467174" },
  { role: "Support Team", number: "+91 9987467174" },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    message: "",
    department: "Sales Team 1",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const selectedContact = teamContacts.find(
      (item) => item.role === form.department
    );

    const whatsappNumber = selectedContact.number.replace(/\D/g, "");

    const text = `Hello Dhansamrat,%0A
Department: ${form.department}%0A
Name: ${form.name}%0A
Phone: ${form.phone}%0A
Message: ${form.message}`;

    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, "_blank");
  };

  return (
    <main className="w-full min-h-screen bg-white overflow-hidden">
      {/* HERO */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full px-4 md:px-10 lg:px-20 py-16 bg-gradient-to-br from-[#FFF8E1] via-white to-[#FDECEC]"
      >
        <div className="w-full grid md:grid-cols-2 gap-10 items-center">
          {/* LEFT */}
          <div>
            <div className="inline-flex items-center gap-2 bg-[#FFF8E1] px-4 py-2 rounded-full text-[#6A1B1A] text-xs font-semibold uppercase">
              <span className="h-2 w-2 bg-[#F9C74F] rounded-full"></span>
              Support & Enquiries
            </div>

            <h1 className="mt-5 text-4xl md:text-6xl font-bold text-[#4A0F0F] font-serif">
              Contact <span className="text-[#6A1B1A]">Dhansamrat</span>
            </h1>

            <p className="mt-4 text-[#4A0F0F]/70 text-lg">
              For product enquiry, bulk orders or franchise — connect with us
              directly on WhatsApp.
            </p>
          </div>

          {/* RIGHT BOX */}
          <div className="bg-white rounded-3xl p-6 shadow-lg border border-yellow-200">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#FFF8E1] p-4 rounded-xl">
                <p className="text-xs text-[#6A1B1A] uppercase">Response</p>
                <p className="text-xl font-bold text-[#4A0F0F]">24–48h</p>
              </div>

              <div className="bg-[#FDECEC] p-4 rounded-xl">
                <p className="text-xs text-[#6A1B1A] uppercase">Location</p>
                <p className="text-xl font-bold text-[#4A0F0F]">Mumbai</p>
              </div>
            </div>

            <div className="mt-4 bg-[#FFF8E1] p-4 rounded-xl">
              <p className="text-xs text-[#6A1B1A] uppercase">Email</p>
              <p className="text-sm font-semibold text-[#4A0F0F]">
                sales@dhansamrat.com
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* CONTENT */}
      <section className="w-full px-4 md:px-10 lg:px-20 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* CONTACT INFO */}
          <div className="bg-white rounded-3xl p-8 shadow-lg border border-yellow-200">
            <h2 className="text-3xl font-bold text-[#4A0F0F] mb-6">
              Get in touch
            </h2>

            <div className="space-y-4">
              {contactInfo.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 p-4 rounded-xl bg-[#FFF8E1]"
                >
                  <div className="text-xl">{item.icon}</div>
                  <div>
                    <p className="text-xs text-[#6A1B1A] uppercase">
                      {item.label}
                    </p>
                    <p className="text-sm font-semibold text-[#4A0F0F]">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* TEAM CONTACTS ADDED */}
            <div className="mt-8">
              <h3 className="text-xl font-bold text-[#4A0F0F] mb-4">
                Team Contacts
              </h3>

              <div className="space-y-3">
                {teamContacts.map((member, i) => (
                  <a
                    key={i}
                    href={`https://wa.me/${member.number.replace(/\D/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex justify-between items-center p-4 rounded-xl bg-[#FDECEC] hover:bg-[#FFF8E1] transition"
                  >
                    <div>
                      <p className="font-semibold text-[#4A0F0F]">
                        {member.role}
                      </p>
                      <p className="text-sm text-[#6A1B1A]">
                        {member.number}
                      </p>
                    </div>

                    <button className="bg-[#6A1B1A] text-white px-4 py-2 rounded-lg">
                      Chat
                    </button>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* FORM */}
          <div className="bg-white rounded-3xl p-8 shadow-lg border border-yellow-200">
            <h2 className="text-3xl font-bold text-[#4A0F0F] mb-6">
              Send Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Department Dropdown */}
              <select
                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#6A1B1A]"
                value={form.department}
                onChange={(e) =>
                  setForm({ ...form, department: e.target.value })
                }
              >
                {teamContacts.map((member, i) => (
                  <option key={i}>{member.role}</option>
                ))}
              </select>

              <input
                type="text"
                placeholder="Your Name"
                required
                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#6A1B1A]"
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
              />

              <input
                type="tel"
                placeholder="Phone Number"
                required
                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#6A1B1A]"
                onChange={(e) =>
                  setForm({ ...form, phone: e.target.value })
                }
              />

              <textarea
                placeholder="Your Message"
                rows="4"
                required
                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#6A1B1A]"
                onChange={(e) =>
                  setForm({ ...form, message: e.target.value })
                }
              ></textarea>

              <button
                type="submit"
                className="w-full bg-[#6A1B1A] text-white py-3 rounded-xl font-semibold hover:bg-[#4A0F0F] transition"
              >
                Send on WhatsApp
              </button>
            </form>
          </div>
        </div>

        {/* MAP */}
        <div className="mt-12 w-full rounded-3xl overflow-hidden shadow-lg border border-yellow-200">
          <iframe
            src="https://www.google.com/maps?q=Abdul+Rehman+Street,+Masjid+Bunder,+Mumbai+400003&output=embed"
            className="w-full h-80 border-0"
            loading="lazy"
          ></iframe>
        </div>
      </section>
    </main>
  );
}