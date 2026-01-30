import type { KeyInsight } from "../types/reportsTypes";

interface Props {
  insights: KeyInsight[];
}

export default function KeyInsights({ insights }: Props) {
  return (
    <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-4 sm:p-8 rounded-2xl border border-teal-100">
      <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-4 sm:mb-6">
        Key Insights
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
        {insights.map((insight, index) => (
          <div
            key={index}
            className="bg-white p-4 sm:p-6 rounded-xl border border-gray-100 shadow-sm"
          >
            <p className="text-xs sm:text-sm text-gray-600 truncate">
              {insight.title}
            </p>

            <p className="text-lg sm:text-xl font-semibold text-gray-900 mt-1 sm:mt-2">
              {insight.value}
            </p>

            <p className="text-xs sm:text-sm text-gray-500 mt-1 truncate">
              {insight.subtitle}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
