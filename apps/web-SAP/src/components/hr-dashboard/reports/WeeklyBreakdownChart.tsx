import { ResponsiveBar } from '@nivo/bar';
import type { BarDatum } from '@nivo/bar';
import type { WeeklyBreakdown } from '../types/reportsTypes';

interface Props {
    data: WeeklyBreakdown[];
}

export default function WeeklyBreakdownChart({ data }: Props) {
    const chartData: BarDatum[] = data.map((d) => ({
        day: d.day,
        present: d.present,
        late: d.late,
        absent: d.absent,
    }));

    return (
        <div className="bg-white p-6 rounded-2xl border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Weekly Breakdown
            </h3>
            <p className="text-sm text-gray-500 mb-6">
                Present, absent, and late arrivals
            </p>
            <div style={{ height: '370px' }}>
                <ResponsiveBar
                    data={chartData}
                    keys={['present', 'late', 'absent']}
                    indexBy="day"
                    groupMode="grouped"
                    margin={{ top: 20, right: 30, bottom: 50, left: 60 }}
                    padding={0.3}
                    colors={['#00aa87', '#f59e0b', '#9ca3af']}
                    borderRadius={4}
                    axisTop={null}
                    axisRight={null}
                    axisBottom={{
                        tickSize: 5,
                        tickPadding: 5,
                        legendPosition: 'middle',
                        legendOffset: 36,
                    }}
                    axisLeft={{
                        tickSize: 5,
                        tickPadding: 5,
                        tickValues: [0, 65, 130, 195, 260],
                    }}
                    enableLabel={false}
                    legends={[]}
                    animate={false}
                />
            </div>
            <div className="mt-6 flex justify-center gap-8">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-primary" />
                    <span className="text-sm text-gray-700">Present</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-amber-500" />
                    <span className="text-sm text-gray-700">Late</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-gray-400" />
                    <span className="text-sm text-gray-700">Absent</span>
                </div>
            </div>
        </div>
    );
}
