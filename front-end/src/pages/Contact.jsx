import React, { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaWhatsapp,
} from "react-icons/fa";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    toast.success("Message sent successfully 💚", {
      style: {
        borderRadius: "12px",
        background: "#16a34a",
        color: "#fff",
      },
    });

    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="relative bg-gradient-to-br from-green-50 to-emerald-100 dark:from-gray-900 dark:to-gray-800 py-20">
      <Toaster position="top-right" />

      <div className="container mx-auto px-6 lg:px-12">
        {/* Title */}
        <h2 className="text-4xl font-bold text-center mb-14 text-green-700 dark:text-green-400">
          Get in Touch
        </h2>

        <div className="grid md:grid-cols-2 gap-14 items-center">
          {/* FORM */}
          <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl shadow-xl">
            <h3 className="text-2xl font-semibold mb-8 text-gray-800 dark:text-white">
              Send us a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div className="relative">
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="peer w-full p-3 bg-transparent border border-gray-300 dark:border-gray-700 rounded-xl
                  focus:ring-2 focus:ring-green-500 focus:outline-none text-gray-800 dark:text-white"
                />
                <label
                  className="absolute left-3 top-3 text-gray-500 dark:text-gray-400
                  peer-focus:-top-3 peer-focus:text-sm peer-focus:text-green-600
                  peer-valid:-top-3 peer-valid:text-sm bg-white dark:bg-gray-900 px-1 transition-all"
                >
                  Your Name
                </label>
              </div>

              {/* Email */}
              <div className="relative">
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="peer w-full p-3 bg-transparent border border-gray-300 dark:border-gray-700 rounded-xl
                  focus:ring-2 focus:ring-green-500 focus:outline-none text-gray-800 dark:text-white"
                />
                <label
                  className="absolute left-3 top-3 text-gray-500 dark:text-gray-400
                  peer-focus:-top-3 peer-focus:text-sm peer-focus:text-green-600
                  peer-valid:-top-3 peer-valid:text-sm bg-white dark:bg-gray-900 px-1 transition-all"
                >
                  Email Address
                </label>
              </div>

              {/* Message */}
              <div className="relative">
                <textarea
                  rows="5"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  className="peer w-full p-3 bg-transparent border border-gray-300 dark:border-gray-700 rounded-xl
                  focus:ring-2 focus:ring-green-500 focus:outline-none text-gray-800 dark:text-white"
                ></textarea>
                <label
                  className="absolute left-3 top-3 text-gray-500 dark:text-gray-400
                  peer-focus:-top-3 peer-focus:text-sm peer-focus:text-green-600
                  peer-valid:-top-3 peer-valid:text-sm bg-white dark:bg-gray-900 px-1 transition-all"
                >
                  Your Message
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-green-600 text-white font-semibold
                hover:bg-green-700 transition-all shadow-md"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* INFO */}
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold text-gray-800 dark:text-white">
              Contact Information
            </h3>

            <div className="space-y-5">
              {[
                { icon: <FaPhoneAlt />, text: "+91 12345 67890" },
                { icon: <FaEnvelope />, text: "india360@gmail.com" },
                {
                  icon: <FaMapMarkerAlt />,
                  text: "Coimbatore, Tamil Nadu, India",
                },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <span className="p-3 rounded-full bg-green-100 text-green-600">
                    {item.icon}
                  </span>
                  <span className="text-gray-700 dark:text-gray-300">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>

            {/* Social */}
            <div className="flex gap-4 pt-4">
              {[FaFacebook, FaInstagram, FaTwitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="p-4 rounded-full bg-white dark:bg-gray-800 shadow
                  hover:bg-green-600 hover:text-white transition-all hover:-translate-y-1"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* MAP */}
        <div className="mt-16">
          <iframe
            title="map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.959178435823!2d77.59456231482243!3d12.97159879085739!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c1f3f2f1%3A0x4b77d8e90e3f68d9!2sMG%20Road%2C%20Bengaluru!5e0!3m2!1sen!2sin!4v1694367890123!5m2!1sen!2sin"
            width="100%"
            height="400"
            loading="lazy"
            className="rounded-3xl shadow-xl"
          ></iframe>
        </div>
      </div>

      {/* WHATSAPP FLOAT */}
      <a
        href="https://wa.me/911234567890"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-10 right-2 bg-green-600 text-white p-2 rounded-full shadow-lg
        hover:bg-green-700 animate-bounce wh"
      >
        <FaWhatsapp size={28} />
      </a>
    </div>
  );
}
