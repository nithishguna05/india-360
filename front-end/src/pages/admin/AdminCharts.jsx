import { useEffect, useState } from "react";
import axios from "axios";
import AdminLayout from "../../components/admin/AdminLayout";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
} from "recharts";

export default function AdminCharts() {
  const [data, setData] = useState([]);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [mode, setMode] = useState("daily");

  const token = localStorage.getItem("token");

  const fetchAnalytics = async () => {
    const url =
      mode === "monthly"
        ? "http://localhost:8000/api/admin/analytics/monthly"
        : "http://localhost:8000/api/admin/analytics";

    const res = await axios.get(url, {
      headers: { Authorization: `Bearer ${token}` },
      params: mode === "daily" ? { from, to } : {},
    });

    setData(res.data);
  };

  useEffect(() => {
    fetchAnalytics();
  }, [mode]);

  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold mb-6">Analytics</h1>

      {/* FILTERS */}
      <div className="flex flex-col md:flex-row gap-3 mb-6">
        {mode === "daily" && (
          <>
            <input
              type="date"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="border px-3 py-2 rounded"
            />
            <input
              type="date"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="border px-3 py-2 rounded"
            />
          </>
        )}
        <button
          onClick={fetchAnalytics}
          className="bg-emerald-600 text-white px-4 py-2 rounded"
        >
          Apply
        </button>
      </div>

      {/* MODE */}
      <div className="flex gap-3 mb-8">
        {["daily", "monthly"].map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`px-4 py-2 rounded ${
              mode === m
                ? "bg-emerald-600 text-white"
                : "bg-gray-200"
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      {/* CHARTS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Bookings">
          <LineChart data={data}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="bookings"
              stroke="#10b981"
              strokeWidth={3}
            />
          </LineChart>
        </ChartCard>

        <ChartCard title="Revenue">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="revenue" fill="#059669" />
          </BarChart>
        </ChartCard>
      </div>
    </AdminLayout>
  );
}

function ChartCard({ title, children }) {
  return (
    <div className="bg-white rounded-xl shadow p-4">
      <h2 className="font-semibold mb-3">{title}</h2>
      <ResponsiveContainer width="100%" height={280}>
        {children}
      </ResponsiveContainer>
    </div>
  );
}
