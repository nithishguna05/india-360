import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  BarChart2,
  X,
} from "lucide-react";

export default function AdminSidebar({ open, onClose, collapsed }) {
  return (
    <>
      {/* Mobile Overlay */}
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50
          ${collapsed ? "w-20" : "w-64"}
          bg-gradient-to-b from-[#020617] to-[#020617]/95
          border-r border-gray-800
          transform transition-all duration-300
          ${open ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        {/* Header */}
        <div className="h-16 px-4 flex items-center justify-between border-b border-gray-800">
          {!collapsed && (
            <div className="flex items-center gap-2">
              {/* <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center font-bold">
                I
              </div> */}
              <span className="font-semibold tracking-wide text-gray-400">
                India-360
              </span>
            </div>
          )}

          <button onClick={onClose} className="md:hidden text-gray-400">
            <X />
          </button>
        </div>

        {/* Nav */}
        <nav className="p-3 space-y-1">
          <NavItem
            to="/admin/dashboard"
            icon={LayoutDashboard}
            label="Dashboard"
            collapsed={collapsed}
          />
          <NavItem
            to="/admin/bookings"
            icon={BookOpen}
            label="Bookings"
            collapsed={collapsed}
          />
          <NavItem
            to="/admin/users"
            icon={Users}
            label="Users"
            collapsed={collapsed}
          />
          <NavItem
            to="/admin/charts"
            icon={BarChart2}
            label="Analytics"
            collapsed={collapsed}
          />
        </nav>
      </aside>
    </>
  );
}

/* ================= NAV ITEM ================= */

function NavItem({ to, icon: Icon, label, collapsed }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `
        group relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
        transition-all duration-200
        ${
          isActive
            ? "bg-emerald-600/10 text-emerald-400"
            : "text-gray-400 hover:bg-gray-800 hover:text-white"
        }
      `
      }
    >
      {/* Active Indicator */}
      <span
        className={`
          absolute left-0 top-1/2 -translate-y-1/2 h-6 w-1 rounded-r
          bg-emerald-500
          opacity-0 group-[.active]:opacity-100
        `}
      />

      {/* Icon */}
      <div
        className={`
          flex items-center justify-center w-9 h-9 rounded-lg
          ${
            collapsed
              ? "mx-auto"
              : ""
          }
          bg-gray-800/60 group-hover:bg-gray-700
          transition
        `}
      >
        <Icon size={18} />
      </div>

      {!collapsed && (
        <span className="truncate">{label}</span>
      )}
    </NavLink>
  );
}
