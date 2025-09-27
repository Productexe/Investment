import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, DollarSign, Users, Target } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon: React.ReactNode;
}

function StatsCard({ title, value, change, changeType = "neutral", icon }: StatsCardProps) {
  const getChangeColor = () => {
    switch (changeType) {
      case "positive": return "text-green-600";
      case "negative": return "text-red-600";
      default: return "text-muted-foreground";
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold" data-testid={`stat-${title.toLowerCase().replace(/\\s+/g, '-')}`}>
          {value}
        </div>
        {change && (
          <p className={`text-xs ${getChangeColor()}`}>
            {change}
          </p>
        )}
      </CardContent>
    </Card>
  );
}

interface DashboardStatsProps {
  userRole: "founder" | "investor" | "admin";
}

export function DashboardStats({ userRole }: DashboardStatsProps) {
  // todo: remove mock functionality
  const getStatsForRole = () => {
    switch (userRole) {
      case "founder":
        return [
          {
            title: "Active Raises",
            value: "2",
            change: "+1 this month",
            changeType: "positive" as const,
            icon: <Target className="h-4 w-4 text-muted-foreground" />,
          },
          {
            title: "Total Committed",
            value: "$875K",
            change: "+$125K this month",
            changeType: "positive" as const,
            icon: <DollarSign className="h-4 w-4 text-muted-foreground" />,
          },
          {
            title: "Investors",
            value: "12",
            change: "+3 this month",
            changeType: "positive" as const,
            icon: <Users className="h-4 w-4 text-muted-foreground" />,
          },
          {
            title: "Success Rate",
            value: "75%",
            change: "+5% vs last quarter",
            changeType: "positive" as const,
            icon: <TrendingUp className="h-4 w-4 text-muted-foreground" />,
          },
        ];
      case "investor":
        return [
          {
            title: "Portfolio Companies",
            value: "8",
            change: "+2 this quarter",
            changeType: "positive" as const,
            icon: <Target className="h-4 w-4 text-muted-foreground" />,
          },
          {
            title: "Total Invested",
            value: "$450K",
            change: "+$75K this month",
            changeType: "positive" as const,
            icon: <DollarSign className="h-4 w-4 text-muted-foreground" />,
          },
          {
            title: "Active Deals",
            value: "5",
            change: "2 pending verification",
            changeType: "neutral" as const,
            icon: <TrendingUp className="h-4 w-4 text-muted-foreground" />,
          },
          {
            title: "Wishlist",
            value: "15",
            change: "+3 this week",
            changeType: "positive" as const,
            icon: <Users className="h-4 w-4 text-muted-foreground" />,
          },
        ];
      case "admin":
        return [
          {
            title: "Total Users",
            value: "1,247",
            change: "+85 this month",
            changeType: "positive" as const,
            icon: <Users className="h-4 w-4 text-muted-foreground" />,
          },
          {
            title: "Platform Volume",
            value: "$12.5M",
            change: "+$2.1M this month",
            changeType: "positive" as const,
            icon: <DollarSign className="h-4 w-4 text-muted-foreground" />,
          },
          {
            title: "Active Raises",
            value: "47",
            change: "+8 this week",
            changeType: "positive" as const,
            icon: <Target className="h-4 w-4 text-muted-foreground" />,
          },
          {
            title: "Success Rate",
            value: "68%",
            change: "+3% vs last quarter",
            changeType: "positive" as const,
            icon: <TrendingUp className="h-4 w-4 text-muted-foreground" />,
          },
        ];
      default:
        return [];
    }
  };

  const stats = getStatsForRole();

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <StatsCard key={index} {...stat} />
      ))}
    </div>
  );
}