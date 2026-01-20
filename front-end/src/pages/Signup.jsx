import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";

import bgImage from "/public/signup1.jpg";
import tajmahal from "/public/taj.png";
import buildings from "/public/building.png";
import airplane from "/public/eroplane.png";

export default function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  // 🔒 LOGIC NOT TOUCHED
  const handleSignup = async (e) => {
    e.preventDefault();

    setNameError("");
    setEmailError("");
    setPasswordError("");

    let hasError = false;
    if (!name) {
      setNameError("Please enter your name");
      hasError = true;
    }
    if (!email) {
      setEmailError("Please enter your email");
      hasError = true;
    }
    if (!password) {
      setPasswordError("Please enter your password");
      hasError = true;
    }

    if (hasError) return;

    try {
      const res = await fetch("http://localhost:8000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Signup failed");
        return;
      }

      toast.success("Signup successful 🎉 Please login");
      navigate("/login");
    } catch {
      toast.error("Server error. Try again later");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen relative flex items-center justify-center overflow-hidden"
    >
      {/* 🌄 BACKGROUND IMAGE */}
      <img
        src={bgImage}
        alt=""
        className="absolute inset-0 w-full h-full object-cover scale-110"
      />

      {/* BLUR OVERLAY */}
      <div
        className="
          absolute inset-0
          bg-black/30 md:bg-black/20
          backdrop-blur-[3px] md:backdrop-blur-[4px]
        "
      />

      {/* GLASS CARD */}
      <div
        className="
          relative w-full max-w-5xl min-h-[560px]
          grid grid-cols-1 md:grid-cols-2
          rounded-3xl overflow-hidden
          bg-white/20 backdrop-blur-md
          border border-white/30 shadow-2xl
        "
      >
        {/* ✨ GLASS SHINE */}
        <div className="glass-shine pointer-events-none z-10" />

        {/* ✈️ AIRPLANE */}
        <img
          src={airplane}
          alt="airplane"
          className="absolute top-5 left-60  w-60 opacity-90 hidden md:block z-50 "
        />

        {/* ================= LEFT FORM ================= */}
        <div className="relative bg-white flex flex-col justify-center items-center px-6 sm:px-12 order-1 z-20">
          <h1 className="text-4xl font-bold text-green-600">
            Create Account
          </h1>
          <p className="text-gray-500 mt-1 mb-10">
            Start your journey with us
          </p>

          <form
            onSubmit={handleSignup}
            className="w-full max-w-md space-y-4"
          >
            <OutlineInput
              label="Full Name"
              icon={<FaUser />}
              value={name}
              setValue={(v) => {
                setName(v);
                setNameError("");
              }}
              error={nameError}
            />

            <OutlineInput
              label="Email Id"
              icon={<FaEnvelope />}
              value={email}
              setValue={(v) => {
                setEmail(v);
                setEmailError("");
              }}
              error={emailError}
            />

            <OutlineInput
              label="Password"
              type="password"
              icon={<FaLock />}
              value={password}
              setValue={(v) => {
                setPassword(v);
                setPasswordError("");
              }}
              error={passwordError}
            />

            <button
              className="
                w-full bg-green-600 text-white py-3 rounded-lg
                font-semibold hover:bg-green-700 transition
              "
            >
              SIGN UP
            </button>

            <p className="text-sm text-gray-600 text-center">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-green-600 font-semibold hover:underline"
              >
                Login
              </Link>
            </p>
          </form>

          {/* DECOR */}
          <img
            src={tajmahal}
            alt=""
            className="absolute bottom-0 left-0 w-32 opacity-70 hidden md:block"
          />
          <img
            src={buildings}
            alt=""
            className="absolute bottom-0 right-0 w-32 opacity-70 hidden md:block"
          />
        </div>

        {/* ================= RIGHT IMAGE ================= */}
        <div className="relative hidden md:block order-2">
          <img
            src={bgImage}
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-black/30" />

          <div className="relative z-20 p-10 text-center text-white">
            <h2 className="india">Join India 360</h2>
            <p className="ind mt-2 text-sm opacity-90">
              Create an account and explore India like never before.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ================= OUTLINE INPUT ================= */
function OutlineInput({
  label,
  icon,
  value,
  setValue,
  type = "text",
  error,
}) {
  return (
    <fieldset
      className={`rounded-lg px-4 py-3 border transition
        ${error ? "border-red-500" : "border-green-500"}
        focus-within:border-green-600`}
    >
      <legend
        className={`px-2 text-sm font-medium
          ${error ? "text-red-500" : "text-green-600"}`}
      >
        {label}
      </legend>

      <div className="flex items-center gap-3 text-green-600">
        <span>{icon}</span>

        <input
          type={type}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="w-full outline-none bg-transparent text-gray-700"
        />
      </div>

      {error && (
        <p className="text-xs text-red-500 mt-1">{error}</p>
      )}
    </fieldset>
  );
}
