import { useState } from 'react';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;
    const phone = e.target.phone.value;
    const message = e.target.message.value;

    const whatsappMessage = `
      Name: ${name}
      Email: ${email}
      Phone: ${phone}

      Message:
      ${message}
      `;

    const encodedMessage = encodeURIComponent(whatsappMessage);

    const whatsappURL = `https://wa.me/919987557174?text=${encodedMessage}`;

    window.open(whatsappURL, "_blank");

    setSubmitted(true);

    e.target.reset();

    setTimeout(() => {
      setSubmitted(false);
    }, 4000);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
      <h3
        className="text-xl font-bold text-[#2F4858] mb-4"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        Send us a message
      </h3>

      {submitted && (
        <div className="bg-green-50 border border-green-200 text-green-700 text-sm rounded-lg px-4 py-3 mb-4">
          ✓ Message sent successfully! We'll contact you shortly.
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-[#2F4858] mb-1">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="w-full px-4 py-2 rounded-lg border border-gray-300 text-sm focus:ring-2 focus:ring-brand-teal focus:border-brand-teal"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full px-4 py-2 rounded-lg border border-gray-300 text-sm focus:ring-2 focus:ring-brand-teal focus:border-brand-teal"
            placeholder="your@email.com"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-1">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className="w-full px-4 py-2 rounded-lg border border-gray-300 text-sm focus:ring-2 focus:ring-brand-teal focus:border-brand-teal"
            placeholder="+91 "
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-1">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            className="w-full px-4 py-2 rounded-lg border border-gray-300 text-sm focus:ring-2 focus:ring-brand-teal focus:border-brand-teal"
            placeholder="Your message..."
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-full bg-[#800000] text-white font-bold tracking-wide hover:scale-[1.02] hover:brightness-110 transition"
        >
          SEND MESSAGE
        </button>
      </form>
    </div>
  );
}