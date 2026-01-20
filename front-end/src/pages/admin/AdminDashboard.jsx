import { useEffect, useState } from "react";
import axios from "axios";
import AdminLayout from "../../components/admin/AdminLayout";
import StatCard from "../../components/admin/StatCard";
import { Users, BookOpen, IndianRupee } from "lucide-react";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchStats = async () => {
      const res = await axios.get(
        "http://localhost:8000/api/admin/dashboard",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setStats(res.data);
    };

    fetchStats();
  }, [token]);

  if (!stats) {
    return (
      <AdminLayout>
        <div className="p-6 text-gray-500">Loading dashboard...</div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight">
          Dashboard Overview
        </h1>
        <p className="text-gray-500 mt-1">
          Quick insights into your platform performance
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        <StatCard
          title="Total Users"
          value={stats.totalUsers}
          icon={<Users size={22} />}
          color="emerald"
        />

        <StatCard
          title="Total Bookings"
          value={stats.totalBookings}
          icon={<BookOpen size={22} />}
          color="blue"
        />

        <StatCard
          title="Total Revenue"
          value={`₹${stats.totalRevenue}`}
          icon={<IndianRupee size={22} />}
          color="violet"
        />
      </div>
    </AdminLayout>
  );
}
