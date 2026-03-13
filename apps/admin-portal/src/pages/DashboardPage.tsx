import {
  Building2,
  Users,
  Activity,
  TrendingUp,
  Clock,
  CheckCircle,
} from "lucide-react";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { StatsCard } from "@/components/shared/StatsCard";
import {
  ChartSkeleton,
  StatsCardSkeleton,
} from "@/components/shared/Skeletons";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { getOrganizations } from "@/api/organization.api";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const activityData = [
  { month: "Jan", users: 1200, checkins: 9800 },
  { month: "Feb", users: 1400, checkins: 11200 },
  { month: "Mar", users: 1800, checkins: 14500 },
  { month: "Apr", users: 2100, checkins: 16800 },
  { month: "May", users: 2400, checkins: 19200 },
  { month: "Jun", users: 2847, checkins: 22100 },
];

const systemActivity = [
  { label: "Active Users Today", value: "2,341", icon: Users },
  { label: "Check-ins Today", value: "1,847", icon: Clock },
  { label: "Active Organizations", value: "24", icon: Building2 },
  { label: "System Health", value: "Excellent", icon: Activity },
];

export default function DashboardPage() {
  const { data: organizations = [], isLoading } = useQuery({
    queryKey: ["organizations"],
    queryFn: getOrganizations,
  });

  const { totalOrganizations, totalUsers, recentOrganizations } =
    useMemo(() => {
      const totalOrganizations = organizations.length;

      const totalUsers = organizations.reduce((sum, org) => {
        if (typeof org.employeeCount === "number" && org.employeeCount > 0) {
          return sum + org.employeeCount;
        }

        if (typeof org.hrCount === "number") {
          return sum + org.hrCount;
        }

        return sum + (org.hrUsers?.length ?? 0);
      }, 0);

      const colorPalette = [
        "bg-primary",
        "bg-info",
        "bg-success",
        "bg-warning",
        "bg-destructive",
      ];

      const recentOrganizations = [...organizations]
        .sort((a, b) => {
          const aTime = a.createdAt ? new Date(a.createdAt).getTime() : 0;
          const bTime = b.createdAt ? new Date(b.createdAt).getTime() : 0;
          return bTime - aTime;
        })
        .slice(0, 5)
        .map((org, index) => {
          const name = org.name || "Unnamed Org";
          const employees =
            typeof org.employeeCount === "number"
              ? org.employeeCount
              : typeof org.hrCount === "number"
                ? org.hrCount
                : (org.hrUsers?.length ?? 0);

          return {
            name,
            employees,
            letter: name.trim().charAt(0).toUpperCase() || "O",
            color: colorPalette[index % colorPalette.length],
          };
        });

      return { totalOrganizations, totalUsers, recentOrganizations };
    }, [organizations]);

  return (
    <AdminLayout>
      {/* Capabilities Banner
      <Card className="bg-gradient-to-r from-primary to-primary/70 border-0 mb-6">
        <CardContent className="py-4 px-6">
          <p className="text-sm font-semibold text-primary-foreground mb-2">Your CheckPoint_Admin Capabilities</p>
          <div className="flex flex-wrap gap-4">
            {[
              "Create & Manage Organizations",
              "All HR Admin Capabilities",
              "Cross-Organization Access",
              "System-Wide Reports",
            ].map((cap) => (
              <span key={cap} className="text-xs text-primary-foreground/90 flex items-center gap-1.5">
                <CheckCircle className="h-3.5 w-3.5" /> {cap}
              </span>
            ))}
          </div>
        </CardContent>
      </Card> */}

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {isLoading ? (
          Array.from({ length: 4 }).map((_, index) => (
            <StatsCardSkeleton key={index} />
          ))
        ) : (
          <>
            <StatsCard
              title="Organizations"
              value={totalOrganizations}
              icon={Building2}
              trend="+12% vs last month"
              trendUp
              iconClassName="bg-primary/10 text-primary"
            />
            <StatsCard
              title="Total Users"
              value={totalUsers}
              icon={Users}
              trend="+8% vs last month"
              trendUp
              iconClassName="bg-info/10 text-info"
            />
            <StatsCard
              title="System Uptime"
              value="98.5%"
              icon={Activity}
              trend="Active"
              trendUp
              iconClassName="bg-success/10 text-success"
            />
            <StatsCard
              title="Total Check-ins"
              value="1.2M"
              icon={TrendingUp}
              trend="+15%"
              trendUp
              iconClassName="bg-warning/10 text-warning"
            />
          </>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Recent Organizations */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              {isLoading ? (
                <Skeleton className="h-4 w-40" />
              ) : (
                <>
                  <Building2 className="h-4 w-4 text-primary" />
                  Recent Organizations
                </>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-1">
            {isLoading && (
              <div className="space-y-3 py-2">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between py-3"
                  >
                    <div className="flex items-center gap-3">
                      <Skeleton className="h-9 w-9 rounded-full" />
                      <div className="space-y-2">
                        <Skeleton className="h-4 w-32" />
                        <Skeleton className="h-3 w-24" />
                      </div>
                    </div>
                    <Skeleton className="h-5 w-5 rounded-full" />
                  </div>
                ))}
              </div>
            )}
            {!isLoading && recentOrganizations.length === 0 && (
              <p className="text-sm text-muted-foreground py-6 text-center">
                No organizations yet
              </p>
            )}
            {!isLoading &&
              recentOrganizations.map((org) => (
                <div
                  key={org.name}
                  className="flex items-center justify-between py-3 border-b border-border last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <Avatar className="h-9 w-9">
                      <AvatarFallback
                        className={`${org.color} text-primary-foreground`}
                      >
                        <Building2 className="h-4 w-4" />
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {org.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {org.employees} employees
                      </p>
                    </div>
                  </div>
                  <CheckCircle className="h-5 w-5 text-success" />
                </div>
              ))}
          </CardContent>
        </Card>

        {/* System Activity */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              {isLoading ? (
                <Skeleton className="h-4 w-32" />
              ) : (
                <>
                  <Activity className="h-4 w-4 text-primary" />
                  System Activity
                </>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-1">
            {isLoading
              ? Array.from({ length: 4 }).map((_, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between py-3.5 border-b border-border last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <Skeleton className="h-5 w-5 rounded-full" />
                      <Skeleton className="h-4 w-36" />
                    </div>
                    <Skeleton className="h-4 w-16" />
                  </div>
                ))
              : systemActivity.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between py-3.5 border-b border-border last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <item.icon className="h-5 w-5 text-muted-foreground" />
                      <span className="text-sm text-foreground">
                        {item.label}
                      </span>
                    </div>
                    <span className="text-sm font-semibold text-foreground">
                      {item.value}
                    </span>
                  </div>
                ))}
          </CardContent>
        </Card>
      </div>

      {/* Activity Chart */}
      {isLoading ? (
        <ChartSkeleton />
      ) : (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-base">Growth Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={activityData}>
                <defs>
                  <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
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
                  <linearGradient
                    id="colorCheckins"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="5%"
                      stopColor="hsl(160 84% 39%)"
                      stopOpacity={0.3}
                    />
                    <stop
                      offset="95%"
                      stopColor="hsl(160 84% 39%)"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  className="stroke-border"
                />
                <XAxis
                  dataKey="month"
                  className="text-xs"
                  tick={{ fill: "hsl(220 10% 46%)" }}
                />
                <YAxis
                  className="text-xs"
                  tick={{ fill: "hsl(220 10% 46%)" }}
                />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="users"
                  stroke="hsl(262 80% 50%)"
                  fillOpacity={1}
                  fill="url(#colorUsers)"
                />
                <Area
                  type="monotone"
                  dataKey="checkins"
                  stroke="hsl(160 84% 39%)"
                  fillOpacity={1}
                  fill="url(#colorCheckins)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}

      {/* Coming Soon Banner */}
      {/* <Card className="bg-gradient-to-r from-primary/80 to-info border-0">
        <CardContent className="py-8 text-center">
          <div className="flex justify-center mb-3">
            <TrendingUp className="h-8 w-8 text-primary-foreground" />
          </div>
          <h3 className="text-lg font-semibold text-primary-foreground">More Features Coming Soon</h3>
          <p className="text-sm text-primary-foreground/80 mt-1">
            Advanced analytics, organization management, user provisioning, and system configuration tools
          </p>
        </CardContent>
      </Card> */}
    </AdminLayout>
  );
}
