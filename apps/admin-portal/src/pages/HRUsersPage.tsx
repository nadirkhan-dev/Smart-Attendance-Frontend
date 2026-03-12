import { Plus, MoreHorizontal, Pencil, Trash2, Filter } from "lucide-react";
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

const hrUsers = [
  {
    id: 1,
    name: "Jane Smith",
    email: "jane@acme.com",
    org: "Acme Corp",
    status: "Active",
  },
  {
    id: 2,
    name: "Tom Wilson",
    email: "tom@techstart.io",
    org: "TechStart Inc",
    status: "Active",
  },
  {
    id: 3,
    name: "Sarah Lee",
    email: "sarah@globaltrade.com",
    org: "GlobalTrade LLC",
    status: "Inactive",
  },
  {
    id: 4,
    name: "Mike Johnson",
    email: "mike@innoventures.co",
    org: "InnoVentures",
    status: "Active",
  },
  {
    id: 5,
    name: "Lisa Chen",
    email: "lisa@dataflow.dev",
    org: "DataFlow Systems",
    status: "Active",
  },
];

export default function HRUsersPage() {
  return (
    <AdminLayout>
      <PageHeader
        title="HR Users"
        description="Manage HR administrators across organizations"
        showSearch
        searchPlaceholder="Search HR users..."
        action={
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-1" /> Filter
            </Button>
            {/* <Button size="sm"><Plus className="h-4 w-4 mr-1" /> Create HR User</Button> */}
          </div>
        }
      />
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead className="hidden md:table-cell">Email</TableHead>
                <TableHead className="hidden sm:table-cell">
                  Organization
                </TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-10"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {hrUsers.map((u) => (
                <TableRow key={u.id}>
                  <TableCell className="font-medium">{u.name}</TableCell>
                  <TableCell className="hidden md:table-cell text-muted-foreground">
                    {u.email}
                  </TableCell>
                  <TableCell className="hidden sm:table-cell text-muted-foreground">
                    {u.org}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={u.status === "Active" ? "default" : "secondary"}
                      className={
                        u.status === "Active"
                          ? "bg-success/10 text-success border-0"
                          : ""
                      }
                    >
                      {u.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Pencil className="mr-2 h-4 w-4" /> Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="mr-2 h-4 w-4" /> Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <div className="flex items-center justify-between mt-4">
        <p className="text-sm text-muted-foreground">Showing 1-5 of 12 users</p>
        <div className="flex gap-1">
          <Button variant="outline" size="sm" disabled>
            Previous
          </Button>
          <Button variant="outline" size="sm">
            Next
          </Button>
        </div>
      </div>
    </AdminLayout>
  );
}
