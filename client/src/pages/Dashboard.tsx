import { DashboardStats } from "@/components/DashboardStats";
import { RaiseCard } from "@/components/RaiseCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, TrendingUp, Eye, Bell } from "lucide-react";
import { useState } from "react";

// todo: remove mock functionality
const currentUser = {
  role: "founder" as "founder" | "investor" | "admin",
  firstName: "John",
  lastName: "Doe",
};

// todo: remove mock functionality  
const mockRecentRaises = [
  {
    id: "1",
    title: "Series A - AI-Powered Healthcare Platform",
    description: "Revolutionary healthcare platform using AI to diagnose diseases faster and more accurately.",
    targetAmount: "2000000",
    currentAmount: "750000",
    stage: "series_a",
    status: "live" as const,
    minimumInvestment: "10000",
    company: {
      name: "MedAI",
      industry: "Healthcare",
      location: "San Francisco, CA",
      logo: undefined,
      founder: {
        firstName: "Dr. Emily",
        lastName: "Chen",
        profilePicture: null,
      },
    },
  },
  {
    id: "2",
    title: "Seed Round - Sustainable Fashion Marketplace", 
    description: "Connecting conscious consumers with sustainable fashion brands through our curated marketplace.",
    targetAmount: "500000",
    currentAmount: "125000",
    stage: "seed",
    status: "live" as const,
    minimumInvestment: "5000",
    company: {
      name: "EcoStyle",
      industry: "E-commerce",
      location: "Austin, TX",
      logo: undefined,
      founder: {
        firstName: "Maria",
        lastName: "Rodriguez",
        profilePicture: null,
      },
    },
  },
];

// todo: remove mock functionality
const mockNotifications = [
  {
    id: "1",
    title: "New Investor Added",
    message: "Sarah Johnson committed $25K to your Series A round",
    time: "2 hours ago",
    isRead: false,
  },
  {
    id: "2", 
    title: "Raise Status Updated",
    message: "Your Healthcare AI raise is now live and accepting investments",
    time: "1 day ago",
    isRead: true,
  },
  {
    id: "3",
    title: "Document Uploaded",
    message: "New financial statement uploaded to your data room",
    time: "3 days ago",
    isRead: true,
  },
];

export default function Dashboard() {
  const [wishlisted, setWishlisted] = useState<Record<string, boolean>>({});

  const getDashboardContent = () => {
    switch (currentUser.role) {
      case "founder":
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                <p className="text-muted-foreground">
                  Welcome back, {currentUser.firstName}. Here's what's happening with your raises.
                </p>
              </div>
              <Button data-testid="button-create-raise">
                <Plus className="h-4 w-4 mr-2" />
                Create New Raise
              </Button>
            </div>

            <DashboardStats userRole="founder" />

            <div className="grid gap-6 md:grid-cols-3">
              <div className="md:col-span-2 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5" />
                      Active Raises
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {mockRecentRaises.map((raise) => (
                      <RaiseCard
                        key={raise.id}
                        raise={raise}
                        onViewDetails={() => console.log('View details:', raise.id)}
                      />
                    ))}
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bell className="h-5 w-5" />
                      Recent Activity
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {mockNotifications.map((notification) => (
                      <div key={notification.id} className={`p-3 rounded-md border ${!notification.isRead ? 'bg-muted/50' : ''}`}>
                        <h4 className="font-medium text-sm">{notification.title}</h4>
                        <p className="text-xs text-muted-foreground mt-1">{notification.message}</p>
                        <p className="text-xs text-muted-foreground mt-2">{notification.time}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        );

      case "investor":
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                <p className="text-muted-foreground">
                  Welcome back, {currentUser.firstName}. Discover your next investment opportunity.
                </p>
              </div>
              <Button data-testid="button-browse-startups">
                <Eye className="h-4 w-4 mr-2" />
                Browse Startups
              </Button>
            </div>

            <DashboardStats userRole="investor" />

            <div className="grid gap-6 md:grid-cols-3">
              <div className="md:col-span-2 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5" />
                      Featured Opportunities
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {mockRecentRaises.map((raise) => (
                      <RaiseCard
                        key={raise.id}
                        raise={raise}
                        isWishlisted={wishlisted[raise.id]}
                        onToggleWishlist={() => setWishlisted(prev => ({
                          ...prev,
                          [raise.id]: !prev[raise.id]
                        }))}
                        onViewDetails={() => console.log('View details:', raise.id)}
                      />
                    ))}
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bell className="h-5 w-5" />
                      Recent Activity
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {mockNotifications.map((notification) => (
                      <div key={notification.id} className={`p-3 rounded-md border ${!notification.isRead ? 'bg-muted/50' : ''}`}>
                        <h4 className="font-medium text-sm">{notification.title}</h4>
                        <p className="text-xs text-muted-foreground mt-1">{notification.message}</p>
                        <p className="text-xs text-muted-foreground mt-2">{notification.time}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        );

      case "admin":
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
                <p className="text-muted-foreground">
                  Platform overview and management tools.
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" data-testid="button-manage-users">
                  <Plus className="h-4 w-4 mr-2" />
                  Manage Users
                </Button>
                <Button data-testid="button-record-investment">
                  <Plus className="h-4 w-4 mr-2" />
                  Record Investment
                </Button>
              </div>
            </div>

            <DashboardStats userRole="admin" />

            <div className="grid gap-6 md:grid-cols-3">
              <div className="md:col-span-2 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5" />
                      Recent Platform Activity
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {mockRecentRaises.map((raise) => (
                      <RaiseCard
                        key={raise.id}
                        raise={raise}
                        onViewDetails={() => console.log('View details:', raise.id)}
                      />
                    ))}
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bell className="h-5 w-5" />
                      System Notifications
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {mockNotifications.map((notification) => (
                      <div key={notification.id} className={`p-3 rounded-md border ${!notification.isRead ? 'bg-muted/50' : ''}`}>
                        <h4 className="font-medium text-sm">{notification.title}</h4>
                        <p className="text-xs text-muted-foreground mt-1">{notification.message}</p>
                        <p className="text-xs text-muted-foreground mt-2">{notification.time}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        );

      default:
        return <div>Invalid user role</div>;
    }
  };

  return (
    <div className="space-y-6">
      {getDashboardContent()}
    </div>
  );
}