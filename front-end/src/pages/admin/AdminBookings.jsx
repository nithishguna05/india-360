import { useEffect, useState } from "react";
import axios from "axios";
import AdminLayout from "../../components/admin/AdminLayout";
import toast from "react-hot-toast";
import { Trash2 } from "lucide-react";

export default function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await axios.get(
          "http://localhost:8000/api/admin/bookings",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setBookings(res.data);
      } catch {
        toast.error("Failed to load bookings");
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, [token]);

  const updateStatus = async (id, status) => {
    try {
      await axios.put(
        `http://localhost:8000/api/admin/bookings/${id}/status`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setBookings(prev =>
        prev.map(b => (b._id === id ? { ...b, status } : b))
      );
      toast.success("Status updated");
    } catch {
      toast.error("Update failed");
    }
  };

  const statusStyle = (status) => {
    if (status === "confirmed")
      return "bg-emerald-100 text-emerald-700";
    if (status === "cancelled")
      return "bg-red-100 text-red-700";
    if (status === "completed")
      return "bg-blue-100 text-blue-700";
    return "bg-gray-100 text-gray-700";
  };

  return (
    <AdminLayout>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Bookings</h1>
        <p className="text-gray-500 mt-1">
          Manage all customer bookings
        </p>
      </div>

      {loading ? (
        <p className="text-gray-500">Loading bookings...</p>
      ) : (
        <>
          {/* ================= DESKTOP TABLE ================= */}
          <div className="hidden md:block overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#020617] shadow-sm">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 dark:bg-gray-900 text-gray-600 dark:text-gray-400">
                <tr>
                  <th className="p-4 text-left">User</th>
                  <th className="p-4 text-left">Destination</th>
                  <th className="p-4 text-left">Dates</th>
                  <th className="p-4 text-left">Guests</th>
                  <th className="p-4 text-left">Amount</th>
                  <th className="p-4 text-left">Status</th>
                  <th className="p-4 text-center">Action</th>
                </tr>
              </thead>

              <tbody>
                {bookings.map((b) => (
                  <tr
                    key={b._id}
                    className="border-t dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900 transition"
                  >
                    <td className="p-4 font-medium">{b.userEmail}</td>
                    <td className="p-4">{b.destination}</td>
                    <td className="p-4">
                      {b.checkIn}  TO   {b.checkOut}
                    </td>
                    <td className="p-4">
                      {b.adults}A / {b.kids}K
                    </td>
                    <td className="p-4 font-semibold">
                      ₹{b.totalPrice}
                    </td>

                    <td className="p-4">
                      <select
                        value={b.status}
                        onChange={(e) =>
                          updateStatus(b._id, e.target.value)
                        }
                        className={`px-3 py-1 rounded-full text-xs font-medium border outline-none ${statusStyle(
                          b.status
                        )}`}
                      >
                        <option value="confirmed">Confirmed</option>
                        <option value="cancelled">Cancelled</option>
                        <option value="completed">Completed</option>
                      </select>
                    </td>

                    <td className="p-4 text-center">
                      <button
                        className="text-red-500 hover:text-red-600 transition"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* ================= MOBILE CARDS ================= */}
          <div className="md:hidden space-y-4">
            {bookings.map((b) => (
              <div
                key={b._id}
                className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#020617] p-4 shadow-sm hover:shadow-md transition"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold">{b.destination}</h3>
                    <p className="text-sm text-gray-500">
                      {b.userEmail}
                    </p>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyle(
                      b.status
                    )}`}
                  >
                    {b.status}
                  </span>
                </div>

                <div className="mt-3 text-sm space-y-1">
                  <p>{b.checkIn} → {b.checkOut}</p>
                  <p>Guests: {b.adults}A / {b.kids}K</p>
                  <p className="font-semibold">₹{b.totalPrice}</p>
                </div>

                <div className="mt-4 flex justify-between items-center">
                  <select
                    value={b.status}
                    onChange={(e) =>
                      updateStatus(b._id, e.target.value)
                    }
                    className="border rounded-lg px-3 py-1 text-sm"
                  >
                    <option value="confirmed">Confirmed</option>
                    <option value="cancelled">Cancelled</option>
                    <option value="completed">Completed</option>
                  </select>

                  <button className="text-red-500 hover:text-red-600">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </AdminLayout>
  );
}
