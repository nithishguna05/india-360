import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import { motion } from "framer-motion";

import bgImage from "/public/login1.webp";
import tajmahal from "/public/taj.png";
import buildings from "/public/building.png";
import airplane from "/public/eroplane.png";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setEmailError("");
    setPasswordError("");

    if (!email || !password) {
      if (!email) setEmailError("Email is required");
      if (!password) setPasswordError("Password is required");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:8000/api/auth/login",
        { email, password }
      );

      /* ✅ SAVE AUTH STATE */
      login(res.data.user, res.data.token);

      /* optional admin flag */
      localStorage.setItem("isAdmin", res.data.user.isAdmin);

      toast.success("Login successful");

      /* ✅ PAGE-LEVEL NAVIGATION */
      if (res.data.user.isAdmin) {
        navigate("/admin/dashboard");
      } else {
        navigate("/");
      }

    } catch (err) {
      toast.error("Invalid email or password");
      setEmailError("Invalid email or password");
      setPasswordError("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen relative flex items-center justify-center overflow-hidden"
    >
      {/* BACKGROUND */}
      <img
        src={bgImage}
        alt=""
        className="absolute inset-0 w-full h-full object-cover scale-110"
      />

      <div className="absolute inset-0 bg-black/30 backdrop-blur-md" />

      {/* CARD */}
      <div className="relative w-full max-w-5xl grid md:grid-cols-2 rounded-3xl overflow-hidden bg-white shadow-2xl">
        
        {/* LEFT */}
        <div className="hidden md:block relative">
          <img
            src={bgImage}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative z-10 p-10 text-white text-center">
            <h2 className="text-4xl font-bold">Travel Smarter</h2>
            <p className="mt-2 text-sm">
              Explore India like never before
            </p>
          </div>
        </div>

        {/* RIGHT */}
        <div className="relative flex flex-col justify-center px-8 py-12">
          <h1 className="text-4xl font-bold text-green-600 text-center">
            Welcome Back
          </h1>
          <p className="text-gray-500 text-center mb-8">
            Login with Email
          </p>

          <form onSubmit={handleLogin} className="space-y-6">
            <InputField
              label="Email"
              icon={<FaEnvelope />}
              value={email}
              setValue={setEmail}
              error={emailError}
            />

            <InputField
              label="Password"
              type={showPass ? "text" : "password"}
              icon={<FaLock />}
              rightIcon={showPass ? <FaEyeSlash /> : <FaEye />}
              onRightClick={() => setShowPass(!showPass)}
              value={password}
              setValue={setPassword}
              error={passwordError}
            />

            <button
              disabled={loading}
              className="w-full bg-green-600 text-white py-3 rounded-lg
              font-semibold hover:bg-green-700 transition disabled:opacity-60"
            >
              {loading ? "Logging in..." : "LOGIN"}
            </button>

            <p className="text-sm text-center text-black">
              Don’t have an account?{" "}
              <Link
                to="/signup"
                className="text-green-600 font-semibold hover:underline"
              >
                Register
              </Link>
            </p>
          </form>

          <img
            src={tajmahal}
            alt=""
            className="absolute bottom-0 left-0 w-28 opacity-70 hidden md:block"
          />
          <img
            src={buildings}
            alt=""
            className="absolute bottom-0 right-0 w-28 opacity-70 hidden md:block"
          />
        </div>
      </div>

      <img
        src={airplane}
        alt=""
        className="absolute top-10 right-10 w-52 opacity-80 hidden md:block"
      />
    </motion.div>
  );
}

/* INPUT COMPONENT */
function InputField({
  label,
  icon,
  value,
  setValue,
  type = "text",
  error,
  rightIcon,
  onRightClick,
}) {
  return (
    <fieldset
      className={`border rounded-lg px-4 py-3 ${
        error ? "border-red-500" : "border-green-500"
      }`}
    >
      <legend
        className={`px-2 text-sm ${
          error ? "text-red-500" : "text-green-600"
        }`}
      >
        {label}
      </legend>

      <div className="flex items-center gap-3 text-green-600">
        {icon}
        <input
          type={type}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="w-full outline-none bg-transparent text-gray-700"
        />
        {rightIcon && (
          <button type="button" onClick={onRightClick}>
            {rightIcon}
          </button>
        )}
      </div>

      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </fieldset>
  );
}
