import {
  Bell,
  User,
  Menu,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

export default function AdminTopbar({ onMenu, collapsed, onToggleCollapse }) {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem("token");
  const ref = useRef(null);

  const [notifications, setNotifications] = useState([]);
  const [openNotif, setOpenNotif] = useState(false);

  const crumbs = location.pathname
    .replace("/admin", "")
    .split("/")
    .filter(Boolean);

  const fetchNotifications = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8000/api/admin/bookings",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNotifications(res.data.slice(0, 5));
    } catch {}
  };

  useEffect(() => {
    fetchNotifications();
    const i = setInterval(fetchNotifications, 20000);
    return () => clearInterval(i);
  }, []);

  useEffect(() => {
    const close = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpenNotif(false);
      }
    };
    window.addEventListener("click", close);
    return () => window.removeEventListener("click", close);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-gray-200">
      <div className="h-16 px-4 sm:px-6 flex items-center justify-between">
        {/* LEFT */}
        <div className="flex items-center gap-3">
          <button
            onClick={onMenu}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            <Menu size={18} />
          </button>

          <button
            onClick={onToggleCollapse}
            className="hidden md:flex p-2 rounded-lg hover:bg-gray-100 text-gray-600"
          >
            {collapsed ? (
              <ChevronsRight size={18} />
            ) : (
              <ChevronsLeft size={18} />
            )}
          </button>

          {/* Breadcrumb */}
          <div className="hidden sm:flex items-center gap-2 text-sm">
            <span className="text-gray-500">Admin</span>
            {crumbs.map((c, i) => (
              <span
                key={i}
                className="px-2 py-1 rounded-md bg-gray-100 text-gray-600 capitalize"
              >
                {c}
              </span>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div
          className="flex items-center gap-3 relative"
          ref={ref}
        >
          {/* Notifications */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setOpenNotif((p) => !p);
            }}
            className="relative p-2 rounded-lg hover:bg-gray-100"
          >
            <Bell size={18} />
            {notifications.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
            )}
          </button>

          {openNotif && (
            <div className="absolute right-0 top-12 w-80 rounded-xl bg-white border border-gray-200 shadow-xl overflow-hidden">
              <div className="px-4 py-3 font-semibold border-b">
                Notifications
              </div>

              {notifications.length === 0 ? (
                <p className="p-4 text-sm text-gray-500">
                  No new bookings
                </p>
              ) : (
                notifications.map((b) => (
                  <div
                    key={b._id}
                    className="px-4 py-3 text-sm border-b last:border-b-0 hover:bg-gray-50 transition"
                  >
                    <p className="font-medium">New Booking</p>
                    <p className="text-gray-600">
                      {b.destination} • ₹{b.totalPrice}
                    </p>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Profile */}
          <button
            onClick={() => navigate("/admin/profile")}
            className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full hover:bg-gray-100 transition"
          >
            <span className="w-8 h-8 bg-emerald-600 text-white rounded-full flex items-center justify-center">
              <User size={14} />
            </span>
            <span className="hidden sm:block text-sm font-medium">
              Admin
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
