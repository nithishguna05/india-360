import { useEffect, useState } from "react";
import axios from "axios";
import AdminLayout from "../../components/admin/AdminLayout";
import toast from "react-hot-toast";
import {
  Trash2,
  ShieldPlus,
  ShieldMinus,
  X,
} from "lucide-react";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteUser, setDeleteUser] = useState(null);
  const [demoteUser, setDemoteUser] = useState(null);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8000/api/admin/users",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setUsers(res.data);
    } catch {
      toast.error("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  const promoteUser = async (id) => {
    try {
      await axios.put(
        `http://localhost:8000/api/admin/users/${id}/promote`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("User promoted to admin");
      fetchUsers();
    } catch {
      toast.error("Promotion failed");
    }
  };

  const demoteAdmin = async () => {
    try {
      await axios.put(
        `http://localhost:8000/api/admin/users/${demoteUser._id}/demote`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("Admin demoted");
      setDemoteUser(null);
      fetchUsers();
    } catch {
      toast.error("Demotion failed");
    }
  };

  const confirmDelete = async () => {
    try {
      await axios.delete(
        `http://localhost:8000/api/admin/users/${deleteUser._id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("User deleted");
      setDeleteUser(null);
      fetchUsers();
    } catch {
      toast.error("Delete failed");
    }
  };

  return (
    <AdminLayout>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Users</h1>
        <p className="text-gray-500 mt-1">
          Manage user roles and permissions
        </p>
      </div>

      {loading ? (
        <p className="text-gray-500">Loading users...</p>
      ) : (
        <>
          {/* ================= DESKTOP TABLE ================= */}
          <div className="hidden md:block rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#020617] shadow-sm overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 dark:bg-gray-900 text-gray-600 dark:text-gray-400">
                <tr>
                  <th className="p-4 text-left">User</th>
                  <th className="p-4 text-left">Email</th>
                  <th className="p-4 text-left">Role</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>

              <tbody>
                {users.map((u) => (
                  <tr
                    key={u._id}
                    className="border-t dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900 transition group"
                  >
                    <td className="p-4 font-medium">{u.name}</td>
                    <td className="p-4">{u.email}</td>

                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          u.isAdmin
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {u.isAdmin ? "Administrator" : "User"}
                      </span>
                    </td>

                    <td className="p-4 text-right">
                      <div className="inline-flex gap-2 opacity-0 group-hover:opacity-100 transition">
                        {!u.isAdmin && (
                          <>
                            <ActionButton
                              color="blue"
                              icon={<ShieldPlus size={16} />}
                              onClick={() => promoteUser(u._id)}
                            />
                            <ActionButton
                              color="red"
                              icon={<Trash2 size={16} />}
                              onClick={() => setDeleteUser(u)}
                            />
                          </>
                        )}

                        {u.isAdmin && (
                          <ActionButton
                            color="orange"
                            icon={<ShieldMinus size={16} />}
                            onClick={() => setDemoteUser(u)}
                          />
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* ================= MOBILE CARDS ================= */}
          <div className="md:hidden space-y-4">
            {users.map((u) => (
              <div
                key={u._id}
                className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#020617] p-4 shadow-sm hover:shadow-md transition"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold">{u.name}</h3>
                    <p className="text-sm text-gray-500">{u.email}</p>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      u.isAdmin
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {u.isAdmin ? "Admin" : "User"}
                  </span>
                </div>

                <div className="mt-4 flex gap-4">
                  {!u.isAdmin && (
                    <>
                      <MobileAction
                        color="blue"
                        icon={<ShieldPlus size={14} />}
                        label="Promote"
                        onClick={() => promoteUser(u._id)}
                      />
                      <MobileAction
                        color="red"
                        icon={<Trash2 size={14} />}
                        label="Delete"
                        onClick={() => setDeleteUser(u)}
                      />
                    </>
                  )}

                  {u.isAdmin && (
                    <MobileAction
                      color="orange"
                      icon={<ShieldMinus size={14} />}
                      label="Demote"
                      onClick={() => setDemoteUser(u)}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* DELETE MODAL */}
      {deleteUser && (
        <ConfirmModal
          title="Delete user?"
          description={`Delete ${deleteUser.email} permanently.`}
          onClose={() => setDeleteUser(null)}
          onConfirm={confirmDelete}
          confirmLabel="Delete"
          type="danger"
        />
      )}

      {/* DEMOTE MODAL */}
      {demoteUser && (
        <ConfirmModal
          title="Demote admin?"
          description={`Remove admin access from ${demoteUser.email}.`}
          onClose={() => setDemoteUser(null)}
          onConfirm={demoteAdmin}
          confirmLabel="Demote"
          type="warning"
        />
      )}
    </AdminLayout>
  );
}

/* ================= UI HELPERS ================= */

function ActionButton({ icon, onClick, color }) {
  const map = {
    blue: "bg-blue-100 text-blue-600 hover:bg-blue-200",
    red: "bg-red-100 text-red-600 hover:bg-red-200",
    orange: "bg-orange-100 text-orange-600 hover:bg-orange-200",
  };

  return (
    <button
      onClick={onClick}
      className={`p-2 rounded-lg transition ${map[color]}`}
    >
      {icon}
    </button>
  );
}

function MobileAction({ icon, label, onClick, color }) {
  const map = {
    blue: "text-blue-600",
    red: "text-red-600",
    orange: "text-orange-600",
  };

  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1 text-sm font-medium ${map[color]}`}
    >
      {icon}
      {label}
    </button>
  );
}

function ConfirmModal({
  title,
  description,
  onClose,
  onConfirm,
  confirmLabel,
  type,
}) {
  const styles = {
    danger: "bg-red-600 hover:bg-red-700",
    warning: "bg-orange-600 hover:bg-orange-700",
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-[#020617] rounded-2xl p-6 w-[90%] max-w-md relative shadow-xl">
        <button onClick={onClose} className="absolute top-4 right-4">
          <X />
        </button>

        <h2 className="text-xl font-bold mb-2">{title}</h2>
        <p className="text-gray-600 dark:text-gray-400">
          {description}
        </p>

        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-800"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className={`px-4 py-2 rounded-lg text-white ${styles[type]}`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
