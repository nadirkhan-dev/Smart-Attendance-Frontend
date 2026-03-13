import {
  LayoutDashboard,
  Building2,
  Settings,
  CheckCircle,
  LogOut,
  User,
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/context/AuthContext";
import toast from "react-hot-toast";

const menuItems = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Organizations", url: "/organizations", icon: Building2 },
];

export function AdminSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const handleLogout = () => {
    logout();
    toast.success("Logged out");
    navigate("/login", { replace: true });
  };

  return (
    <Sidebar collapsible="icon" className="border-r border-border">
      <div
        className={`h-16 px-3 flex items-center border-b border-border ${
          collapsed ? "justify-center" : "gap-3"
        }`}
      >
        <div className="h-9 w-9 rounded-lg bg-primary flex items-center justify-center shrink-0">
          <CheckCircle className="h-5 w-5 text-primary-foreground" />
        </div>
        {!collapsed && (
          <div>
            <h2 className="text-sm font-semibold text-foreground">
              CheckPoint
            </h2>
            <p className="text-xs text-muted-foreground">Attendance System</p>
          </div>
        )}
      </div>
      <SidebarContent className="pt-2">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={
                      item.url === "/"
                        ? location.pathname === "/"
                        : location.pathname.startsWith(item.url)
                    }
                    tooltip={item.title}
                  >
                    <NavLink
                      to={item.url}
                      end={item.url === "/"}
                      className="hover:bg-accent"
                      activeClassName="bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      <item.icon className="h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className={`p-4 ${collapsed ? "px-2" : ""}`}>
        <Separator className="mb-3" />
        <NavLink
          to="/settings"
          className={`flex items-center rounded-md px-2 py-2 text-sm hover:bg-accent ${
            collapsed ? "justify-center" : "gap-2"
          }`}
          activeClassName="bg-primary text-primary-foreground hover:bg-primary/90"
        >
          <Settings className="h-4 w-4" />
          {!collapsed && <span>System Settings</span>}
        </NavLink>
        <Separator className="my-3" />
        <div
          className={`flex items-center ${
            collapsed ? "justify-center" : "gap-3"
          }`}
        >
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-primary text-primary-foreground text-xs">
              <User className="h-4 w-4" />
            </AvatarFallback>
          </Avatar>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">
                {user?.name || "Super Admin"}
              </p>
              <p className="text-xs text-muted-foreground truncate">
                {user?.email || "Super Admin"}
              </p>
            </div>
          )}
        </div>
        <button
          onClick={handleLogout}
          className={`mt-2 bg-gray-100 p-2 rounded-sm flex items-center text-sm text-destructive hover:bg-red-500 hover:text-white w-full ${
            collapsed ? "justify-center" : "pl-3 gap-2"
          }`}
        >
          <LogOut className="h-5 w-5" />
          {!collapsed && <p className="text-[16px]">Logout</p>}
        </button>
      </SidebarFooter>
    </Sidebar>
  );
}
