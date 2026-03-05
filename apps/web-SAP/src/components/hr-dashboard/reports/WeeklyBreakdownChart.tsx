import { ResponsiveBar } from "@nivo/bar";
import type { BarDatum } from "@nivo/bar";
import type { WeeklyBreakdown } from "../types/reportsTypes";
import { useEffect, useState } from "react";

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

    const [isMobile, setIsMobile] = useState(false);

    // 🔹 Detect screen size
    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <div className="bg-white p-4 sm:p-6 rounded-2xl border border-gray-200 w-full">
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1">
                Weekly Breakdown
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 mb-4">
                Present, absent, and late arrivals
            </p>

            <div className="h-[250px] md:h-[370px]">
                <ResponsiveBar
                    data={chartData}
                    keys={["present", "late", "absent"]}
                    indexBy="day"
                    groupMode="grouped"
                    margin={{
                        top: 20,
                        right: 10,
                        bottom: isMobile ? 28 : 50,
                        left: 40,
                    }}
                    padding={0.25}
                    colors={["#00aa87", "#f59e0b", "#9ca3af"]}
                    borderRadius={4}
                    axisTop={null}
                    axisRight={null}
                    axisBottom={{
                        tickSize: 4,
                        tickPadding: 5,
                        legendPosition: "middle",
                        legendOffset: 32,
                        format: (value) =>
                            isMobile
                                ? String(value).charAt(0).toUpperCase()
                                : String(value).split(" ")[0],
                    }}
                    tooltip={({ indexValue, value, id }) => (
                        <div className="bg-black text-white px-3 py-1 rounded text-xs">
                            <strong>{indexValue}</strong>
                            <div>
                                {id}: {value}
                            </div>
                        </div>
                    )}
                    enableLabel={false}
                    legends={[]}
                    animate={false}
                />
            </div>

            {/* Legend */}
            <div className="mt-4 sm:mt-6 flex flex-wrap justify-center gap-4 sm:gap-8">
                <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#00aa87]" />
                    <span className="text-xs sm:text-sm text-gray-700">Present</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#f59e0b]" />
                    <span className="text-xs sm:text-sm text-gray-700">Late</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#9ca3af]" />
                    <span className="text-xs sm:text-sm text-gray-700">Absent</span>
                </div>
            </div>
        </div>
    );
}
