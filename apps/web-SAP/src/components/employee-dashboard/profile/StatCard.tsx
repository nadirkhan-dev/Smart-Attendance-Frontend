import type { ReactNode } from 'react';

interface Props {
    icon: ReactNode;
    label: string;
    value: string | number;
    progress?: number;
    color?: string;
}

export default function StatCard({ icon, label, value, progress, color = 'bg-primary' }: Props) {
    return (
        <div className=" rounded-xl p-3  w-full bg-gray-50">
            <div className=" flex flex-row justify-between">
                <div className="flex items-center gap-2 mb-1">
                    <div className="w-5 h-5">{icon}</div>
                    <span className="text-sm text-gray-500">{label}</span>
                </div>

                <p className="text-base font-medium text-gray-900">{value}</p>
            </div>
            {progress !== undefined && (
                <div className="mt-2 w-full bg-gray-100 rounded-full h-1.5">
                    <div
                        className={`h-1.5 rounded-full ${color}`}
                        style={{ width: `${progress}%` }}
                    />
                </div>
            )}
        </div>
    );
}