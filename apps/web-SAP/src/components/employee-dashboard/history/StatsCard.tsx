
interface Props {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  color: string;
}

export default function StatsCard({ icon, label, value, color }: Props) {
  return (
    <div className="bg-white rounded-2xl px-6 py-8  flex items-center gap-4 border border-gray-200">
      <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center`}>
        {icon}
      </div>
      <div>
        <p className="text-md text-gray-600">{label}</p>
        <p className="text-2xl font-medium text-gray-900 mt-2">{value}</p>
      </div>
    </div>
  );
}