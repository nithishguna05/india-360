import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import {
  FaUser,
  FaEnvelope,
  FaCamera,
  FaSave,
  FaSignOutAlt,
  FaArrowLeft,
} from "react-icons/fa";

export default function Profile() {
  const { user, logout, updateUser, loading } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState("");
  const [saving, setSaving] = useState(false);

  /* WAIT FOR AUTH */
  useEffect(() => {
    if (loading) return;

    if (!user) {
      navigate("/login");
      return;
    }

    setName(user.name || "");
    setAvatar(user.avatar || "");
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  /* AVATAR CHANGE */
  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => setAvatar(reader.result);
    reader.readAsDataURL(file);
  };

  /* SAVE PROFILE – INSTANT */
  const handleSave = () => {
    if (!name.trim()) {
      toast.error("Name cannot be empty");
      return;
    }

    setSaving(true);

    updateUser({
      ...user,
      name,
      avatar,
    });

    setSaving(false);
    toast.success("Profile updated");
  };

  const hasChanges =
    name !== (user?.name || "") || avatar !== (user?.avatar || "");

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#020617] py-20 px-4">
      <div className="max-w-4xl mx-auto">

        {/* TOP BAR */}
        <div className="flex items-center justify-between mb-10">
          <h1 className="text-4xl font-bold text-emerald-500">
            My Profile
          </h1>

          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-sm
            px-4 py-2 rounded-full border
            hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          >
            <FaArrowLeft /> Back to Home
          </button>
        </div>

        <div className="grid md:grid-cols-[280px_1fr] gap-10">

          {/* AVATAR */}
          <div className="bg-white dark:bg-gray-900 rounded-3xl
          border border-gray-200 dark:border-slate-800
          p-8 flex flex-col items-center">

            <div className="relative group">
              <div className="w-36 h-36 rounded-full overflow-hidden
              bg-emerald-500 text-white text-5xl font-bold
              flex items-center justify-center">
                {avatar ? (
                  <img src={avatar} alt="avatar" className="w-full h-full object-cover" />
                ) : (
                  name.charAt(0).toUpperCase()
                )}
              </div>

              <label className="absolute inset-0 bg-black/50 rounded-full
              opacity-0 group-hover:opacity-100 transition
              flex items-center justify-center cursor-pointer">
                <FaCamera className="text-white text-xl" />
                <input type="file" hidden accept="image/*" onChange={handleAvatarChange} />
              </label>
            </div>

            <p className="mt-4 text-sm text-gray-500">Change avatar</p>
          </div>

          {/* DETAILS */}
          <div className="bg-white dark:bg-gray-900 rounded-3xl
          border border-gray-200 dark:border-slate-800 p-8">

            <div className="mb-6">
              <label className="flex items-center gap-2 mb-2 text-sm">
                <FaUser className="text-emerald-500" /> Name
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl
                bg-gray-100 dark:bg-gray-800
                focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>

            <div className="mb-10">
              <label className="flex items-center gap-2 mb-2 text-sm">
                <FaEnvelope className="text-emerald-500" /> Email
              </label>
              <input
                value={user.email}
                disabled
                className="w-full px-4 py-3 rounded-xl
                bg-gray-200 dark:bg-gray-700 cursor-not-allowed"
              />
            </div>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={handleSave}
                disabled={!hasChanges || saving}
                className={`px-6 py-3 rounded-full font-semibold
                flex items-center gap-2 transition
                ${
                  hasChanges
                    ? "bg-emerald-500 text-black hover:bg-emerald-400 hover:scale-105"
                    : "bg-gray-300 text-gray-600 cursor-not-allowed"
                }`}
              >
                <FaSave /> Save Changes
              </button>

              <button
                onClick={() => {
                  logout();
                  navigate("/login");
                }}
                className="px-6 py-3 rounded-full border border-red-500
                text-red-500 flex items-center gap-2
                hover:bg-red-500 hover:text-white transition"
              >
                <FaSignOutAlt /> Logout
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
