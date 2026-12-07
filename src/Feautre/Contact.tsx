
import { useState } from "react";
import { motion } from "motion/react";
import {
  LuArrowUpRight,
  LuMail,
  LuMapPin,
  LuPhone,
  LuSend,
} from "react-icons/lu";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const whatsappMessage = `Hello, I want to know more about your services.

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Service: ${formData.service}
Message: ${formData.message}`;

    const whatsappURL = `https://wa.me/YOUR_WHATSAPP_NUMBER?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappURL, "_blank");
  };

  return (
    <section id="contact" className="bg-[#d6e2f0e7] py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-9 text-center"
        >
          <span className="mb-3 inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#B58A45]">
            Get In Touch
          </span>

          <h2 className="text-3xl font-semibold tracking-tight text-[#172B45] md:text-4xl">
            Let's Plan Your Next <span className="text-[#B58A45]">Journey</span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-500 md:text-base">
            Have a travel plan in mind? Get in touch with our team and let us
            help you make your journey simple and stress-free.
          </p>
        </motion.div>

        {/* Contact Content */}
        <div className="grid overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-[0_8px_35px_rgba(0,0,0,0.04)] lg:grid-cols-[0.85fr_1.15fr]">

          {/* Left Information */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-[#F1F5F9] p-6 md:p-9"
          >
            <h3 className="text-2xl font-semibold text-[#172B45]">
              Let's Talk
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Our travel experts are ready to answer your questions and guide
              you through your travel plans.
            </p>

            <div className="mt-8 space-y-6">

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#B58A45] shadow-sm">
                  <LuPhone size={19} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#172B45]">
                    Phone Number
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    +880 1XXX-XXXXXX
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#B58A45] shadow-sm">
                  <LuMail size={19} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#172B45]">
                    Email Address
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    info@yourtravel.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#B58A45] shadow-sm">
                  <LuMapPin size={19} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#172B45]">
                    Our Location
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    Dhaka, Bangladesh
                  </p>
                </div>
              </div>

            </div>

            <div className="mt-9 rounded-xl bg-[#172B45] p-5 text-white">
              <p className="text-base font-semibold">
                Need quick assistance?
              </p>
              <p className="mt-1 text-xs leading-5 text-gray-300">
                Talk to our team and get the support you need for your next
                journey.
              </p>
              <a
                href="https://wa.me/YOUR_WHATSAPP_NUMBER"
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#D6B477] transition hover:gap-3"
              >
                Chat on WhatsApp <LuArrowUpRight size={17} />
              </a>
            </div>
          </motion.div>

          {/* Right Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-6 md:p-9"
          >
            <h3 className="text-xl font-semibold text-[#172B45]">
              Send Us a Message
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Fill out the form below and we'll get back to you.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-semibold text-gray-700">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    required
                    className="w-full rounded-lg border border-gray-200 bg-[#F9FAFB] px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#B58A45] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold text-gray-700">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    className="w-full rounded-lg border border-gray-200 bg-[#F9FAFB] px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#B58A45] focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-semibold text-gray-700">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+880 1XXX-XXXXXX"
                    required
                    className="w-full rounded-lg border border-gray-200 bg-[#F9FAFB] px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#B58A45] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold text-gray-700">
                    Interested Service
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-gray-200 bg-[#F9FAFB] px-4 py-3 text-sm text-gray-600 outline-none transition focus:border-[#B58A45] focus:bg-white"
                  >
                    <option value="">Select a service</option>
                    <option value="Visa Assistance">Visa Assistance</option>
                    <option value="Flight Booking">Flight Booking</option>
                    <option value="International Tour">International Tour</option>
                    <option value="Domestic Tour">Domestic Tour</option>
                    <option value="Hotel Booking">Hotel Booking</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-gray-700">
                  Your Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your travel plans..."
                  rows={4}
                  required
                  className="w-full resize-none rounded-lg border border-gray-200 bg-[#F9FAFB] px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#B58A45] focus:bg-white"
                />
              </div>

              <button
                type="submit"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#172B45] px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:bg-[#B58A45]"
              >
                Send Message
                <LuSend
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>

            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
