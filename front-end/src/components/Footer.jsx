import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaMapMarkedAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

export default function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300">
      <div className="container mx-auto px-6 py-14">

        {/* TOP GRID */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* BRAND */}
          <div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
              India 360
            </h2>
            <p className="mt-4 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              Discover India’s beauty with curated destinations, guided tours,
              and unforgettable travel experiences.
            </p>
          </div>

          {/* NAVIGATION */}
          <div>
            <h3 className="font-semibold text-gray-800 dark:text-white mb-4">
              Explore
            </h3>
            <ul className="space-y-3 text-sm">
              <li
                onClick={() => navigate("/destinations")}
                className="cursor-pointer hover:text-green-600 transition"
              >
                Destinations
              </li>
              <li
                onClick={() => navigate("/tours")}
                className="cursor-pointer hover:text-green-600 transition"
              >
                Tours
              </li>
              <li
                onClick={() => navigate("/services")}
                className="cursor-pointer hover:text-green-600 transition"
              >
                Services
              </li>
              <li
                onClick={() => navigate("/contact")}
                className="cursor-pointer hover:text-green-600 transition"
              >
                Contact
              </li>
            </ul>
          </div>

          {/* CONTACT INFO */}
          <div>
            <h3 className="font-semibold text-gray-800 dark:text-white mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <FaMapMarkedAlt className="text-green-600" />
                Coimbatore, Tamil Nadu
              </li>
              <li className="flex items-center gap-3">
                <FaPhoneAlt className="text-green-600" />
                +91 12345 67890
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-green-600" />
                india360@gmail.com
              </li>
            </ul>
          </div>

          {/* SOCIAL */}
          <div>
            <h3 className="font-semibold text-gray-800 dark:text-white mb-4">
              Follow Us
            </h3>
            <div className="flex gap-4">
              {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map(
                (Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-10 h-10 flex items-center justify-center rounded-full
                    bg-white dark:bg-gray-800 shadow
                    hover:bg-green-600 hover:text-white
                    transition-all duration-300"
                  >
                    <Icon />
                  </a>
                )
              )}
            </div>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="border-t border-gray-300 dark:border-gray-700 my-10"></div>

        {/* BOTTOM BAR */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm gap-4">
          <p className="text-center md:text-left">
            © {new Date().getFullYear()} India 360. All rights reserved.
          </p>

          <div className="flex gap-6">
            <span
              onClick={() => navigate("/privacy")}
              className="cursor-pointer hover:text-green-600 transition"
            >
              Privacy Policy
            </span>
            <span
              onClick={() => navigate("/terms")}
              className="cursor-pointer hover:text-green-600 transition"
            >
              Terms
            </span>
            <span
              onClick={() => navigate("/support")}
              className="cursor-pointer hover:text-green-600 transition"
            >
              Support
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
