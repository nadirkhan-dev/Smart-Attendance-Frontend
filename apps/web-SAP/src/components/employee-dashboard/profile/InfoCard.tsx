import type { ReactNode } from 'react';

interface InfoItem {
  icon: ReactNode;
  label: string;
  value: string;
}

interface Props {
  title: string;
  items: InfoItem[];
}

export default function InfoSection({ title, items }: Props) {
  return (
    <>
      <h3 className="text-sm font-semibold text-gray-900 mb-4">{title}</h3>
      <div className="space-y-4">
        {items.map((item, index) => (
          <div key={index} className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center flex-shrink-0">
              {item.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-500 mb-0.5">{item.label}</p>
              <p className="text-sm font-medium text-gray-900">{item.value}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}