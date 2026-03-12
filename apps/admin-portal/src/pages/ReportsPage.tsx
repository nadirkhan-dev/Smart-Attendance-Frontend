import { AdminLayout } from "@/components/layout/AdminLayout";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const growthData = [
  { month: "Jan", orgs: 12 },
  { month: "Feb", orgs: 15 },
  { month: "Mar", orgs: 18 },
  { month: "Apr", orgs: 20 },
  { month: "May", orgs: 22 },
  { month: "Jun", orgs: 24 },
];
const attendanceData = [
  { month: "Jan", rate: 91 },
  { month: "Feb", rate: 93 },
  { month: "Mar", rate: 89 },
  { month: "Apr", rate: 95 },
  { month: "May", rate: 94 },
  { month: "Jun", rate: 97 },
];
const wfhData = [
  { month: "Jan", requests: 120 },
  { month: "Feb", requests: 145 },
  { month: "Mar", requests: 180 },
  { month: "Apr", requests: 160 },
  { month: "May", requests: 200 },
  { month: "Jun", requests: 190 },
];
const usageData = [
  { month: "Jan", api: 4500 },
  { month: "Feb", api: 5200 },
  { month: "Mar", api: 6800 },
  { month: "Apr", api: 7100 },
  { month: "May", api: 8900 },
  { month: "Jun", api: 10200 },
];

const tick = { fill: "hsl(220 10% 46%)", fontSize: 12 };

export default function ReportsPage() {
  return (
    <AdminLayout>
      <PageHeader
        title="Reports"
        description="System-wide analytics and insights"
      />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Organization Growth</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={growthData}>
                <defs>
                  <linearGradient id="gOrg" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="5%"
                      stopColor="hsl(262 80% 50%)"
                      stopOpacity={0.3}
                    />
                    <stop
                      offset="95%"
                      stopColor="hsl(262 80% 50%)"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  className="stroke-border"
                />
                <XAxis dataKey="month" tick={tick} />
                <YAxis tick={tick} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="orgs"
                  stroke="hsl(262 80% 50%)"
                  fill="url(#gOrg)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Attendance Analytics</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={attendanceData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  className="stroke-border"
                />
                <XAxis dataKey="month" tick={tick} />
                <YAxis tick={tick} domain={[80, 100]} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="rate"
                  stroke="hsl(160 84% 39%)"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">WFH Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={wfhData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  className="stroke-border"
                />
                <XAxis dataKey="month" tick={tick} />
                <YAxis tick={tick} />
                <Tooltip />
                <Bar
                  dataKey="requests"
                  fill="hsl(210 100% 52%)"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">
              System Usage (API Calls)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={usageData}>
                <defs>
                  <linearGradient id="gApi" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="5%"
                      stopColor="hsl(38 92% 50%)"
                      stopOpacity={0.3}
                    />
                    <stop
                      offset="95%"
                      stopColor="hsl(38 92% 50%)"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  className="stroke-border"
                />
                <XAxis dataKey="month" tick={tick} />
                <YAxis tick={tick} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="api"
                  stroke="hsl(38 92% 50%)"
                  fill="url(#gApi)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
