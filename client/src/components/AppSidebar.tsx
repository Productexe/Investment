import { 
  BarChart3, 
  Building2, 
  Heart, 
  Home, 
  Settings, 
  Users, 
  FileText,
  TrendingUp,
  Shield,
  Bell
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { UserAvatar } from "./UserAvatar";
import { Badge } from "@/components/ui/badge";

// Mock current user - todo: remove mock functionality
const currentUser = {
  firstName: "John",
  lastName: "Doe", 
  role: "founder" as "founder" | "investor" | "admin",
  profilePicture: null,
};

const founderMenuItems = [
  { title: "Dashboard", url: "/", icon: Home },
  { title: "My Raises", url: "/raises", icon: TrendingUp },
  { title: "Documents", url: "/documents", icon: FileText },
  { title: "Notifications", url: "/notifications", icon: Bell },
  { title: "Settings", url: "/settings", icon: Settings },
];

const investorMenuItems = [
  { title: "Dashboard", url: "/", icon: Home },
  { title: "Browse Startups", url: "/browse", icon: Building2 },
  { title: "My Portfolio", url: "/portfolio", icon: BarChart3 },
  { title: "Wishlist", url: "/wishlist", icon: Heart },
  { title: "Notifications", url: "/notifications", icon: Bell },
  { title: "Settings", url: "/settings", icon: Settings },
];

const adminMenuItems = [
  { title: "Dashboard", url: "/", icon: Home },
  { title: "Manage Users", url: "/admin/users", icon: Users },
  { title: "Manage Raises", url: "/admin/raises", icon: TrendingUp },
  { title: "Record Investment", url: "/admin/investments", icon: BarChart3 },
  { title: "Platform Settings", url: "/admin/settings", icon: Shield },
  { title: "Notifications", url: "/notifications", icon: Bell },
];

interface AppSidebarProps {
  currentPath?: string;
}

export function AppSidebar({ currentPath = "/" }: AppSidebarProps) {
  const getMenuItems = () => {
    switch (currentUser.role) {
      case "founder": return founderMenuItems;
      case "investor": return investorMenuItems;
      case "admin": return adminMenuItems;
      default: return founderMenuItems;
    }
  };

  const getRoleLabel = () => {
    switch (currentUser.role) {
      case "founder": return "Founder";
      case "investor": return "Investor"; 
      case "admin": return "Admin";
      default: return "User";
    }
  };

  const menuItems = getMenuItems();

  return (
    <Sidebar data-testid="sidebar-main">
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-md bg-primary flex items-center justify-center">
            <TrendingUp className="h-4 w-4 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-bold text-lg">FundFlow</h1>
            <p className="text-xs text-muted-foreground">Investment Platform</p>
          </div>
        </div>
      </SidebarHeader>
      
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild
                    data-active={currentPath === item.url}
                    data-testid={`link-sidebar-${item.title.toLowerCase().replace(/\\s+/g, '-')}`}
                  >
                    <a href={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      
      <SidebarFooter className="p-4">
        <div className="flex items-center gap-3 p-2 rounded-md bg-sidebar-accent">
          <UserAvatar user={currentUser} size="sm" />
          <div className="flex-1 min-w-0">
            <p className="font-medium text-sm truncate">
              {currentUser.firstName} {currentUser.lastName}
            </p>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="text-xs">
                {getRoleLabel()}
              </Badge>
            </div>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}