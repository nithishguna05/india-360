import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaBars,
  FaTimes,
  FaSun,
  FaMoon,
  FaFire,
  FaSignOutAlt,
  FaHeart,
  FaBookmark,
} from "react-icons/fa";

import { destinations } from "../data/destination";
import packages from "../data/packages";
import { useWishlist } from "../context/WishlistContext";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const [dark, setDark] = useState(true);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [search, setSearch] = useState("");
  const [scrolled, setScrolled] = useState(false);

  const navigate = useNavigate();

  /* ================= CONTEXT ================= */
  const { wishlist } = useWishlist();
  const { user, logout } = useAuth();

  const wishlistCount = wishlist.length;

  const avatarLetter = user
    ? (user.name || user.email || "U").charAt(0).toUpperCase()
    : "";

  /* ================= DARK MODE ================= */
  useEffect(() => {
    const root = document.documentElement;
    dark ? root.classList.add("dark") : root.classList.remove("dark");
  }, [dark]);

  /* ================= SCROLL BG ================= */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ================= DATA ================= */
  const regions = [...new Set(destinations.map((d) => d.region))];
  const popularPlaces = packages.slice(0, 6);

  const filteredStates = useMemo(
    () =>
      destinations.filter((d) =>
        d.title.toLowerCase().includes(search.toLowerCase())
      ),
    [search]
  );

  const filteredPlaces = useMemo(
    () =>
      packages.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase())
      ),
    [search]
  );

  return (
    <nav
      className={`
        fixed top-0 inset-x-0 z-50 transition-all duration-300
        ${scrolled ? "bg-white dark:bg-gray-900 shadow" : "" }
      `}
    >
      <div className="max-w-[1400px] mx-auto px-6 h-[92px] flex items-center justify-between">

        {/* LOGO */}
        <Link to="/" className="flex items-center gap-1">
          <img src="/logo.png" alt="logo" className="w-17 h-16" />
          <span className="font-bold text-lg">India 360</span>
        </Link>

        {/* ================= DESKTOP MENU ================= */}
        <div className="hidden lg:flex items-center gap-8">
          <Link to="/" className="hover:text-emerald-500">Home</Link>

          {/* DESTINATIONS (UNCHANGED DESIGN) */}
          <div
            className="relative"
            onMouseEnter={() => setMega(true)}
            onMouseLeave={() => setMega(false)}
          >
            <button className="hover:text-emerald-500">Destinations</button>

            {mega && (
              <div className="absolute top-full left-1/2 -translate-x-[41%] z-50">
                <div className="w-[1400px] max-w-[96vw] mt-8 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-10">

                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search states or places..."
                    className="w-full mb-5 px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-900 focus:ring-2 focus:ring-emerald-500"
                  />

                  <div className="grid grid-cols-[1.3fr_1fr_1fr] gap-8">

                    {/* REGIONS */}
                    <div>
                      <h4 className="font-semibold mb-3">Regions</h4>
                      {regions.map((region) => (
                        <button
                          key={region}
                          onClick={() => {
                            navigate(`/destinations?region=${encodeURIComponent(region)}`);
                            setMega(false);
                          }}
                          className="block w-full text-left px-3 py-2 rounded-lg hover:bg-emerald-100 dark:hover:bg-gray-700"
                        >
                          {region}
                        </button>
                      ))}
                    </div>

                    {/* STATES */}
                    <div className="dropdown-scroll">
                      <h4 className="font-semibold mb-3">States</h4>
                      {filteredStates.map((state) => (
                        <Link
                          key={state.slug}
                          to={`/state/${state.slug}`}
                          onClick={() => setMega(false)}
                          className="block px-3 py-2 rounded-lg hover:bg-emerald-100 dark:hover:bg-gray-700"
                        >
                          {state.title}
                        </Link>
                      ))}
                    </div>

                    {/* PACKAGES */}
                    <div className="dropdown-scroll">
                      <h4 className="font-semibold mb-3">Packages</h4>
                      {filteredPlaces.map((place) => {
                        const popular = popularPlaces.some(p => p.id === place.id);
                        return (
                          <Link
                            key={place.id}
                            to={`/package/${place.id}`}
                            onClick={() => setMega(false)}
                            className="flex justify-between px-3 py-2 rounded-lg hover:bg-emerald-100 dark:hover:bg-gray-700"
                          >
                            {place.title}
                            {popular && <FaFire className="text-red-500 text-xs" />}
                          </Link>
                        );
                      })}
                    </div>

                  </div>
                </div>
              </div>
            )}
          </div>

          <Link to="/gallery" className="hover:text-emerald-500">Gallery</Link>
          <Link to="/about" className="hover:text-emerald-500">About</Link>
          <Link to="/services" className="hover:text-emerald-500">Services</Link>
          <Link to="/contact" className="hover:text-emerald-500">Contact</Link>
        </div>

        {/* ================= RIGHT (DESKTOP) ================= */}
        <div className="hidden lg:flex items-center gap-4">

          {/* DARK MODE */}
          <button onClick={() => setDark(!dark)}>
            {dark ? <FaSun className="text-emerald-400" /> : <FaMoon />}
          </button>

          {/* MY BOOKINGS */}
          <button onClick={() => navigate("/my-bookings")}>
            <FaBookmark className="text-xl hover:text-emerald-500 transition" />
          </button>

          {/* WISHLIST */}
          <button onClick={() => navigate("/wishlist")} className="relative">
            <FaHeart className="text-xl hover:text-emerald-500 transition" />
            {wishlistCount > 0 && (
              <span className="absolute -top-2 -right-2 w-5 h-5 bg-emerald-600 text-white text-xs rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* AVATAR → PROFILE PAGE */}
          {!user ? (
            <button
              onClick={() => navigate("/login")}
              className="px-4 py-2 border rounded-full"
            >
              Login
            </button>
          ) : (
            <button
              onClick={() => navigate("/profile")}
              className="w-10 h-10 rounded-full overflow-hidden
              bg-emerald-500 text-white font-bold flex items-center justify-center"
            >
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt="avatar"
                  className="w-full h-full object-cover"
                />
              ) : (
                avatarLetter
              )}
            </button>
          )}
        </div>

        {/* ================= MOBILE TOP BAR ================= */}
        <div className="lg:hidden flex items-center gap-4">
          <button onClick={() => setDark(!dark)}>
            {dark ? <FaSun className="text-emerald-400" /> : <FaMoon />}
          </button>

          <button onClick={() => navigate("/my-bookings")}>
            <FaBookmark />
          </button>

          <button onClick={() => navigate("/wishlist")} className="relative">
            <FaHeart />
            {wishlistCount > 0 && (
              <span className="absolute -top-2 -right-2 w-4 h-4 bg-emerald-600 text-white text-[10px] rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </button>

          <button onClick={() => setOpen(true)}>
            <FaBars />
          </button>
        </div>
      </div>

      {/* ================= MOBILE SIDE MENU (LEFT → RIGHT) ================= */}
      {open && (
        <div className="fixed inset-0 z-50 bg-black/50 lg:hidden">
          <div
            className="absolute left-0 top-0 h-full w-[100%] max-w-xs
            bg-white dark:bg-gray-900 p-6 shadow-2xl
            animate-[slideInLeft_0.35s_ease-out]"
          >
            <div className="flex items-center justify-between mb-8">
              <span className="text-lg font-semibold">Menu</span>
              <button onClick={() => setOpen(false)}>
                <FaTimes />
              </button>
            </div>

            <div className="flex flex-col gap-5 text-lg">
              <Link to="/" onClick={() => setOpen(false)}>Home</Link>
              <Link to="/destinations" onClick={() => setOpen(false)}>Destinations</Link>
              <Link to="/gallery" onClick={() => setOpen(false)}>Gallery</Link>
              <Link to="/about" onClick={() => setOpen(false)}>About</Link>
              <Link to="/services" onClick={() => setOpen(false)}>Services</Link>
              <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>

              <hr className="border-gray-200 dark:border-gray-700 my-3" />

             

              {user ? (
                <button
                  onClick={() => { logout(); setOpen(false); }}
                  className="flex items-center gap-3 text-red-500"
                >
                  <FaSignOutAlt /> Logout
                </button>
              ) : (
                <button
                  onClick={() => { navigate("/login"); setOpen(false); }}
                  className="flex items-center gap-3"
                >
                  Login
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SCROLLBAR (UNCHANGED) */}
      <style>{`
        .dropdown-scroll {
          max-height: 280px;
          overflow-y: auto;
          scrollbar-width: thin;
          scrollbar-color: #10b981 transparent;
        }
        .dropdown-scroll::-webkit-scrollbar { width: 6px; }
        .dropdown-scroll::-webkit-scrollbar-thumb {
          background-color: #10b981;
          border-radius: 10px;
        }

        @keyframes slideInLeft {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </nav>
  );
}
