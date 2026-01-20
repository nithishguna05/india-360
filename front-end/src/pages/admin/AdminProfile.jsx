import { useNavigate } from "react-router-dom";
import AdminLayout from "../../components/admin/AdminLayout";
import { useAuth } from "../../context/AuthContext";
import { LogOut, Shield, Mail } from "lucide-react";

export default function AdminProfile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const initials = user?.name
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  const handleLogout = () => {
    logout();           // clear auth + token
    navigate("/login"); // redirect immediately
  };

  return (
    <AdminLayout>
      {/* ================= PAGE HEADER ================= */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight">Profile</h1>
        <p className="text-gray-500 mt-1">
          Admin Account Information
        </p>
      </div>

      {/* ================= PROFILE CARD ================= */}
      <div className="max-w-2xl">
        <div className="relative overflow-hidden rounded-2xl bg-white dark:bg-[#020617] border border-gray-200 dark:border-gray-800 shadow-lg">

          {/* COVER IMAGE */}
          <div className="h-64 w-full">
            <img
              src="/cover.jpg"
              alt="Admin cover"
              className="h-full w-full object-cover"
            />
          </div>

          {/* CONTENT */}
          <div className="px-6 pb-6">
            {/* Avatar + Name */}
            <div className="-mt-12 flex items-center gap-4">
              <div className="w-24 h-24 rounded-xl bg-emerald-600 text-white flex items-center justify-center text-3xl font-bold shadow-lg border-4 border-white dark:border-[#020617]">
                {initials}
              </div>

              <div>
                <h2 className="text-2xl font-semibold capitalize">
                  {user?.name || "Admin"}
                </h2>
                <p className="text-gray-500">Administrator Account</p>
              </div>
            </div>

            {/* Divider */}
            <div className="my-6 border-t dark:border-gray-800" />

            {/* Info Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <Mail className="text-emerald-600 mt-1" size={20} />
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-medium">
                    {user?.email || "-"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Shield className="text-emerald-600 mt-1" size={20} />
                <div>
                  <p className="text-sm text-gray-500">Role</p>
                  <p className="font-medium">Administrator</p>
                </div>
              </div>
            </div>

            {/* Logout Button */}
            <div className="mt-8 flex justify-end">
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 rounded-lg bg-red-500 px-6 py-2.5 text-white font-medium hover:bg-red-600 transition shadow-md"
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
