
export default function StatCard({
  title,
  value,
  icon: Icon,
  color = "text-blue-600",
}) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm">
      <div className={`mb-3 ${color}`}>
        {Icon && <Icon size={26} />}
      </div>

      <p className="text-sm text-gray-500">{title}</p>

      <h2 className="mt-2 text-3xl font-bold text-gray-900">
        {value}
      </h2>
    </div>
  );
}
