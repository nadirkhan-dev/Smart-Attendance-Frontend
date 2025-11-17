import type { KeyInsight } from '../types/reportsTypes';

interface Props {
  insights: KeyInsight[];
}

export default function KeyInsights({ insights }: Props) {
  return (
    <div className="bg-linear-to-r from-teal-50 to-cyan-50 p-8 rounded-2xl border border-teal-100">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Key Insights</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {insights.map((insight, index) => (
          <div key={index} className="bg-white p-6 rounded-xl border border-gray-100">
            <p className="text-sm text-gray-600">{insight.title}</p>
            <p className="text-xl font-medium text-gray-900 mt-2">{insight.value}</p>
            <p className="text-sm text-gray-500 mt-1">{insight.subtitle}</p>
          </div>
        ))}
      </div>
    </div>
  );
}