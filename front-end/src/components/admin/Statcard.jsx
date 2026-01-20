export default function StatCard({ title, value, icon, color }) {
  const colors = {
    emerald: "from-emerald-500 to-emerald-600 text-emerald-600",
    blue: "from-blue-500 to-blue-600 text-blue-600",
    violet: "from-violet-500 to-violet-600 text-violet-600",
  };

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#020617] p-6 shadow-sm hover:shadow-xl transition-all">
      
      {/* Accent line */}
      <div
        className={`absolute top-0 left-0 h-1 w-full bg-gradient-to-r ${colors[color]}`}
      />

      {/* Content */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500 mb-1">{title}</p>
          <h2 className="text-3xl font-bold">{value}</h2>
        </div>

        {/* Icon */}
        <div
          className={`w-12 h-12 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center ${colors[color]}`}
        >
          {icon}
        </div>
      </div>

      {/* Hover glow */}
      <div
        className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition bg-gradient-to-br ${colors[color]}`}
      />
    </div>
  );
}
