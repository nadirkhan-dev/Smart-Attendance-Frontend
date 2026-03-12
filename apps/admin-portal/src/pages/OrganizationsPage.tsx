import {
  Plus,
  MoreHorizontal,
  Eye,
  Pencil,
  Trash2,
  Filter,
} from "lucide-react";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useNavigate } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import {
  deleteOrganization,
  getOrganizations,
  type OrganizationDTO,
  updateOrganization,
} from "@/api/organization.api";
import toast from "react-hot-toast";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { ConfirmActionDialog } from "@/components/shared/ConfirmActionDialog";
import { TableSkeleton } from "@/components/shared/Skeletons";

export default function OrganizationsPage() {
  const navigate = useNavigate();
  const [isUpdatingId, setIsUpdatingId] = useState<string | null>(null);
  const [isDeletingId, setIsDeletingId] = useState<string | null>(null);
  const [organizationToDelete, setOrganizationToDelete] =
    useState<OrganizationDTO | null>(null);
  const queryClient = useQueryClient();

  const {
    data: organizations = [],
    isLoading,
    isError,
    refetch,
  } = useQuery<OrganizationDTO[]>({
    queryKey: ["organizations"],
    queryFn: getOrganizations,
  });

  const updateMutation = useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: { name: string; domain: string };
    }) => updateOrganization(id, payload),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteOrganization(id),
  });

  const rowsLabel = useMemo(() => {
    if (organizations.length === 0) return "No organizations found";
    return `Showing 1-${organizations.length} of ${organizations.length} organizations`;
  }, [organizations.length]);

  useEffect(() => {
    if (isError) {
      toast.error("Failed to load organizations");
    }
  }, [isError]);

  const handleDelete = async (id: string) => {
    try {
      setIsDeletingId(id);
      await deleteMutation.mutateAsync(id);
      queryClient.setQueryData<OrganizationDTO[]>(
        ["organizations"],
        (prev = []) => prev.filter((org) => org.id !== id),
      );
      toast.success("Organization deleted successfully");
    } catch (error) {
      const backendMessage = isAxiosError<{ message?: string }>(error)
        ? error.response?.data?.message
        : undefined;
      toast.error(backendMessage || "Failed to delete organization");
    } finally {
      setIsDeletingId(null);
      setOrganizationToDelete(null);
    }
  };

  const handleQuickEdit = async (org: OrganizationDTO) => {
    const nextName = window
      .prompt("Update organization name", org.name)
      ?.trim();
    if (!nextName) return;

    const nextDomain = window
      .prompt("Update organization domain", org.domain)
      ?.trim();
    if (!nextDomain) return;

    try {
      setIsUpdatingId(org.id);
      const updated = await updateMutation.mutateAsync({
        id: org.id,
        payload: { name: nextName, domain: nextDomain },
      });
      queryClient.setQueryData<OrganizationDTO[]>(
        ["organizations"],
        (prev = []) =>
          prev.map((item) => (item.id === org.id ? updated : item)),
      );
      queryClient.setQueryData(["organization", org.id], updated);
      toast.success("Organization updated successfully");
    } catch {
      toast.error("Failed to update organization");
    } finally {
      setIsUpdatingId(null);
    }
  };

  return (
    <AdminLayout>
      <PageHeader
        title="Organizations"
        description="Manage all registered organizations"
        showSearch
        searchPlaceholder="Search organizations..."
        action={
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-1" /> Filter
            </Button>
            <Button size="sm" onClick={() => navigate("/organizations/create")}>
              <Plus className="h-4 w-4 mr-1" /> Create Organization
            </Button>
          </div>
        }
      />

      <Card>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-6">
              <TableSkeleton rows={6} />
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Organization</TableHead>
                  <TableHead className="hidden md:table-cell">Domain</TableHead>
                  <TableHead className="hidden lg:table-cell">
                    Created
                  </TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="hidden sm:table-cell">
                    HR Users
                  </TableHead>
                  <TableHead className="hidden sm:table-cell">
                    Employees
                  </TableHead>
                  <TableHead className="w-10"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {organizations.length === 0 && (
                  <TableRow>
                    <TableCell
                      colSpan={7}
                      className="text-center text-muted-foreground py-8"
                    >
                      No organizations found
                    </TableCell>
                  </TableRow>
                )}
                {organizations.map((org) => (
                  <TableRow
                    key={org.id}
                    className="cursor-pointer hover:bg-muted/50"
                    onClick={() => navigate(`/organizations/${org.id}`)}
                  >
                    <TableCell className="font-medium">{org.name}</TableCell>
                    <TableCell className="hidden md:table-cell text-muted-foreground">
                      {org.domain}
                    </TableCell>
                    <TableCell className="hidden lg:table-cell text-muted-foreground">
                      {org.createdAt
                        ? new Date(org.createdAt).toLocaleDateString()
                        : "-"}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          org.status === "Active"
                            ? "default"
                            : org.status === "Pending"
                              ? "secondary"
                              : "destructive"
                        }
                        className={
                          org.status === "Active"
                            ? "bg-success/10 text-success border-0"
                            : ""
                        }
                      >
                        {org.status ?? "Active"}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      {org.hrCount ?? 0}
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      {org.employeeCount ?? 0}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          asChild
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                          >
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate(`/organizations/${org.id}`);
                            }}
                          >
                            <Eye className="mr-2 h-4 w-4" /> View
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            disabled={isUpdatingId === org.id}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleQuickEdit(org);
                            }}
                          >
                            <Pencil className="mr-2 h-4 w-4" />{" "}
                            {isUpdatingId === org.id ? "Updating..." : "Edit"}
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            className="text-destructive"
                            disabled={isDeletingId === org.id}
                            onClick={(e) => {
                              e.stopPropagation();
                              setOrganizationToDelete(org);
                            }}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />{" "}
                            {isDeletingId === org.id ? "Deleting..." : "Delete"}
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-4">
        <p className="text-sm text-muted-foreground">{rowsLabel}</p>
        <div className="flex gap-1">
          <Button variant="outline" size="sm" disabled>
            Previous
          </Button>
          <Button variant="outline" size="sm" onClick={() => refetch()}>
            Refresh
          </Button>
        </div>
      </div>

      <ConfirmActionDialog
        open={Boolean(organizationToDelete)}
        onOpenChange={(open) => {
          if (!open) setOrganizationToDelete(null);
        }}
        title="Delete Organization"
        description={`Are you sure you want to delete "${organizationToDelete?.name ?? ""}"? This action cannot be undone.`}
        confirmLabel="Delete"
        confirmVariant="destructive"
        isLoading={Boolean(isDeletingId)}
        onConfirm={() => {
          if (organizationToDelete) {
            handleDelete(organizationToDelete.id);
          }
        }}
      />
    </AdminLayout>
  );
}
