import { ResponsivePie } from "@nivo/pie";
import type { DepartmentDistribution } from "../types/reportsTypes";
import { useEffect, useState } from "react";

interface Props {
    data: DepartmentDistribution[];
}

export default function DepartmentDistributionChart({ data }: Props) {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const pieData = data.map((d) => ({
        id: d.department,
        label: d.department,
        value: d.count,
        color: d.color,
    }));

    return (
        <div className="bg-white p-4 sm:p-6 rounded-2xl border border-gray-200 w-full">
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1">
                By Department
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 mb-4">
                Employee distribution
            </p>

            {/* Chart */}
            <div className="h-[220px] sm:h-[300px]">
                <ResponsivePie
                    data={pieData}
                    margin={
                        isMobile
                            ? { top: 10, right: 10, bottom: 10, left: 10 }
                            : { top: 10, right: 80, bottom: 50, left: 80 }
                    }
                    innerRadius={0.6}
                    padAngle={2}
                    cornerRadius={8}
                    activeOuterRadiusOffset={8}
                    colors={{ datum: "data.color" }}
                    borderWidth={1}
                    borderColor={{ from: "color", modifiers: [["darker", 0.2]] }}
                    enableArcLabels={false}
                    enableArcLinkLabels={false}
                />
            </div>

            {/* Legend */}
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-1 gap-2">
                {data.map((d) => (
                    <div
                        key={d.department}
                        className="flex items-center gap-2 text-xs sm:text-sm"
                    >
                        <span
                            className="w-3 h-3 rounded-full shrink-0"
                            style={{ backgroundColor: d.color }}
                        />
                        <span className="truncate text-gray-700">
                            {isMobile ? d.department.slice(0, 10) : d.department}
                        </span>
                        <span className="ml-auto font-medium">{d.count}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
