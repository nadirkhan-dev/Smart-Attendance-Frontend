import { ResponsivePie } from '@nivo/pie';
import type { DepartmentDistribution } from '../types/reportsTypes';

interface Props {
    data: DepartmentDistribution[];
}

export default function DepartmentDistributionChart({ data }: Props) {
    const pieData = data.map(d => ({
        id: d.department,
        label: d.department,
        value: d.count,
        color: d.color,
    }));

    return (
        <div className="bg-white p-6 rounded-2xl border border-gray-200 ">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">By Department</h3>
            <p className="text-sm text-gray-500 mb-6">Employee distribution</p>
            <div style={{ height: '300px' }}>

                <ResponsivePie
                    data={pieData}
                    margin={{ top: 10, right: 80, bottom: 50, left: 80 }}
                    innerRadius={0.6}
                    padAngle={2}
                    cornerRadius={8}
                    activeOuterRadiusOffset={8}
                    colors={{ datum: 'data.color' }}
                    borderWidth={1}
                    borderColor={{ from: 'color', modifiers: [['darker', 0.2]] }}
                    enableArcLabels={false}
                    enableArcLinkLabels={false}
                    legends={[

                    ]}
                />
            </div>

            <div className="  ">
                {data.map(d => (
                    <div key={d.department} className="flex items-center gap-3">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: d.color }} />
                        <span className="text-sm text-gray-700">{d.department}</span>
                        <span className="ml-auto font-medium">{d.count}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}