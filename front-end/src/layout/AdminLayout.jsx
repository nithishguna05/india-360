// import { Link, Outlet } from "react-router-dom";
// import { LayoutDashboard, BookOpen, LogOut } from "lucide-react";

// export default function AdminLayout() {
//   const logout = () => {
//     localStorage.clear();
//     window.location.href = "/login";
//   };

//   return (
//     <div className="min-h-screen flex bg-gray-100">
     
//       <aside className="w-64 bg-emerald-600 text-white p-6 space-y-6">
//         <h1 className="text-2xl font-bold">Admin Panel</h1>

//         <nav className="space-y-3">
//           <Link to="/admin/dashboard" className="flex gap-2 items-center hover:bg-emerald-700 p-2 rounded">
//             <LayoutDashboard size={18} /> Dashboard
//           </Link>

//           <Link to="/admin/bookings" className="flex gap-2 items-center hover:bg-emerald-700 p-2 rounded">
//             <BookOpen size={18} /> Bookings
//           </Link>
//         </nav>

//         <button
//           onClick={logout}
//           className="flex gap-2 items-center bg-red-500 px-3 py-2 rounded mt-10"
//         >
//           <LogOut size={18} /> Logout
//         </button>
//       </aside>

//       <main className="flex-1 p-8">
//         <Outlet />
//       </main>
//     </div>
//   );
// }
