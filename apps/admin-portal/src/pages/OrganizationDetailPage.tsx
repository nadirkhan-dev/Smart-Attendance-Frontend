import { useParams } from "react-router-dom";
import { Building2, Users, TrendingUp, Clock, Trash2 } from "lucide-react";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatsCard } from "@/components/shared/StatsCard";
import {
  ChartSkeleton,
  StatsCardSkeleton,
  TableSkeleton,
} from "@/components/shared/Skeletons";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  getOrganizationById,
  type OrganizationDTO,
} from "@/api/organization.api";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteUserById } from "@/api/user.api";
import { Button } from "@/components/ui/button";
import { ConfirmActionDialog } from "@/components/shared/ConfirmActionDialog";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { apiClient } from "@/lib/api-client";
import { isAxiosError } from "axios";

const chartData = [
  { month: "Jan", attendance: 92 },
  { month: "Feb", attendance: 95 },
  { month: "Mar", attendance: 88 },
  { month: "Apr", attendance: 96 },
  { month: "May", attendance: 94 },
  { month: "Jun", attendance: 97 },
];

const addHrSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required"),
  lastName: z.string().trim().min(1, "Last name is required"),
  email: z.string().trim().email("Valid HR email is required"),
  phone: z.string().optional(),
  department: z.string().trim().optional(),
});

type AddHrFormValues = z.infer<typeof addHrSchema>;

export default function OrganizationDetailPage() {
  const { id } = useParams();
  const queryClient = useQueryClient();
  const [userToDelete, setUserToDelete] = useState<{
    id?: string;
    name?: string;
  } | null>(null);
  const [isAddHrOpen, setIsAddHrOpen] = useState(false);
  const {
    data: organization,
    isLoading,
    isError,
  } = useQuery<OrganizationDTO>({
    queryKey: ["organization", id],
    queryFn: () => getOrganizationById(id as string),
    enabled: Boolean(id),
  });

  const deleteUserMutation = useMutation({
    mutationFn: (userId: string) => deleteUserById(userId),
    onSuccess: async () => {
      if (id) {
        await queryClient.invalidateQueries({ queryKey: ["organization", id] });
      }
      await queryClient.invalidateQueries({ queryKey: ["organizations"] });
      toast.success("User removed successfully");
    },
    onError: (error: any) => {
      const message = error?.response?.data?.message || "Failed to remove user";
      toast.error(message);
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<AddHrFormValues>({
    resolver: zodResolver(addHrSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      department: "",
    },
  });

  const addHrMutation = useMutation({
    mutationFn: async (values: AddHrFormValues) => {
      if (!id) throw new Error("Missing organization id");
      const payload = {
        name: `${values.firstName} ${values.lastName}`.trim(),
        email: values.email.trim(),
        role: "HR",
        department: values.department?.trim() || undefined,
        contact: values.phone?.trim() || undefined,
        organizationId: id,
      };
      const { data } = await apiClient.post("/api/users/invite", payload);
      return data;
    },
    onSuccess: async () => {
      if (id) {
        await queryClient.invalidateQueries({ queryKey: ["organization", id] });
      }
      await queryClient.invalidateQueries({ queryKey: ["organizations"] });
      toast.success("HR user added successfully");
      reset();
      setIsAddHrOpen(false);
    },
    onError: (error: unknown) => {
      if (isAxiosError(error)) {
        const message =
          error.response?.data?.message || "Failed to add HR user";
        toast.error(message);
        return;
      }
      toast.error("Failed to add HR user");
    },
  });

  useEffect(() => {
    if (isError) {
      toast.error("Failed to load organization details");
    }
  }, [isError]);

  const parsedCreatedDate = useMemo(() => {
    if (!organization?.createdAt) return "-";
    return new Date(organization.createdAt).toLocaleDateString("en-US", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  }, [organization?.createdAt]);

  const hrUsers = organization?.hrUsers ?? [];

  const handleDeleteUser = async (userId?: string, userName?: string) => {
    if (!userId) {
      toast.error("Cannot remove this user: missing user id");
      return;
    }
    await deleteUserMutation.mutateAsync(userId);
    setUserToDelete(null);
  };

  const onSubmitAddHr = async (values: AddHrFormValues) => {
    await addHrMutation.mutateAsync(values);
  };

  return (
    <AdminLayout>
      <PageHeader
        title={organization?.name ?? "Organization Details"}
        description={
          isLoading
            ? "Loading organization details..."
            : "Organization details and management"
        }
      />

      {/* Info Card */}
      <Card className="mb-6">
        <CardContent className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {isLoading ? (
            Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="space-y-2">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-5 w-32" />
              </div>
            ))
          ) : (
            <>
              <div>
                <p className="text-xs text-muted-foreground">Domain</p>
                <p className="text-sm font-medium">
                  {organization?.domain ?? "-"}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Contact Email</p>
                <p className="text-sm font-medium">
                  {organization?.contactEmail ?? "-"}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Created</p>
                <p className="text-sm font-medium">{parsedCreatedDate}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Status</p>
                <Badge className="bg-success/10 text-success border-0">
                  {organization?.status ?? "Active"}
                </Badge>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {isLoading ? (
          Array.from({ length: 4 }).map((_, index) => (
            <StatsCardSkeleton key={index} />
          ))
        ) : (
          <>
            <StatsCard
              title="Total Employees"
              value={organization?.employeeCount ?? 0}
              icon={Users}
              iconClassName="bg-primary/10 text-primary"
            />
            <StatsCard
              title="HR Users"
              value={organization?.hrCount ?? hrUsers.length}
              icon={Building2}
              iconClassName="bg-info/10 text-info"
            />
            <StatsCard
              title="Attendance Rate"
              value="96%"
              icon={TrendingUp}
              iconClassName="bg-success/10 text-success"
            />
            <StatsCard
              title="Avg Check-in Time"
              value="9:02 AM"
              icon={Clock}
              iconClassName="bg-warning/10 text-warning"
            />
          </>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* HR Users Table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">HR Users</CardTitle>
              <Button
                type="button"
                size="sm"
                disabled={isLoading || hrUsers.length > 0 || !id}
                onClick={() => setIsAddHrOpen(true)}
              >
                Add HR
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {isLoading ? (
              <div className="p-6">
                <TableSkeleton rows={5} />
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead className="hidden sm:table-cell">Role</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-20 text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {hrUsers.length === 0 && (
                    <TableRow>
                      <TableCell
                        colSpan={4}
                        className="text-center text-muted-foreground py-8"
                      >
                        No HR users found
                      </TableCell>
                    </TableRow>
                  )}
                  {hrUsers.map((u, index) => (
                    <TableRow key={u.email ?? u.id ?? `hr-${index}`}>
                      <TableCell>
                        <p className="font-medium text-sm">{u.name ?? "-"}</p>
                        <p className="text-xs text-muted-foreground">
                          {u.email ?? "-"}
                        </p>
                      </TableCell>
                      <TableCell className="hidden sm:table-cell text-muted-foreground text-sm">
                        {u.role ?? "-"}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            u.status === "Active" ? "default" : "secondary"
                          }
                          className={
                            u.status === "Active"
                              ? "bg-success/10 text-success border-0"
                              : ""
                          }
                        >
                          {u.status ?? "Active"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-destructive"
                          disabled={deleteUserMutation.isPending}
                          onClick={() =>
                            setUserToDelete({ id: u.id, name: u.name })
                          }
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        {/* Attendance Chart */}
        {isLoading ? (
          <ChartSkeleton />
        ) : (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Attendance Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={chartData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    className="stroke-border"
                  />
                  <XAxis
                    dataKey="month"
                    tick={{ fill: "hsl(220 10% 46%)", fontSize: 12 }}
                  />
                  <YAxis tick={{ fill: "hsl(220 10% 46%)", fontSize: 12 }} />
                  <Tooltip />
                  <Bar
                    dataKey="attendance"
                    fill="hsl(262 80% 50%)"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        )}
      </div>

      <ConfirmActionDialog
        open={Boolean(userToDelete)}
        onOpenChange={(open) => {
          if (!open) setUserToDelete(null);
        }}
        title="Remove User"
        description={`Are you sure you want to remove "${userToDelete?.name ?? "this user"}" from this organization?`}
        confirmLabel="Remove"
        confirmVariant="destructive"
        isLoading={deleteUserMutation.isPending}
        onConfirm={() => handleDeleteUser(userToDelete?.id, userToDelete?.name)}
      />

      <Dialog open={isAddHrOpen} onOpenChange={setIsAddHrOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add HR User</DialogTitle>
            <DialogDescription>
              Enter HR administrator details. They will receive login
              credentials via email.
            </DialogDescription>
          </DialogHeader>
          <form className="space-y-4" onSubmit={handleSubmit(onSubmitAddHr)}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>First Name *</Label>
                <Input placeholder="First name" {...register("firstName")} />
                {errors.firstName && (
                  <p className="text-sm text-destructive">
                    {errors.firstName.message}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label>Last Name *</Label>
                <Input placeholder="Last name" {...register("lastName")} />
                {errors.lastName && (
                  <p className="text-sm text-destructive">
                    {errors.lastName.message}
                  </p>
                )}
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Email *</Label>
                <Input
                  type="email"
                  placeholder="hr@company.com"
                  {...register("email")}
                />
                {errors.email && (
                  <p className="text-sm text-destructive">
                    {errors.email.message}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label>Phone</Label>
                <Input
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  {...register("phone")}
                />
                {errors.phone && (
                  <p className="text-sm text-destructive">
                    {errors.phone.message}
                  </p>
                )}
              </div>
            </div>
            <div className="space-y-2">
              <Label>Department</Label>
              <Input placeholder="e.g. HR" {...register("department")} />
              {errors.department && (
                <p className="text-sm text-destructive">
                  {errors.department.message}
                </p>
              )}
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsAddHrOpen(false)}
                disabled={isSubmitting || addHrMutation.isPending}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting || addHrMutation.isPending}
              >
                {addHrMutation.isPending ? "Adding..." : "Add HR"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
