interface Props {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  color: string;
}

export default function StatsCard({ icon, label, value, color }: Props) {
  return (
    <div className="
      bg-white border border-gray-200 rounded-2xl
      p-4 sm:p-5
      flex items-center gap-3 sm:gap-4
    ">
      {/* Icon */}
      <div
        className={`
          w-10 h-10 sm:w-12 sm:h-12
          ${color}
          rounded-xl
          flex items-center justify-center
          shrink-0
        `}
      >
        {icon}
      </div>

      {/* Text */}
      <div className="min-w-0">
        <p className="text-sm sm:text-md text-gray-600 truncate">
          {label}
        </p>
        <p className="text-xl sm:text-2xl font-medium text-gray-900 leading-tight">
          {value}
        </p>
      </div>
    </div>
  );
}
