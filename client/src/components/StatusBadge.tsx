import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: "draft" | "live" | "closed" | "committed" | "received" | "verified" | "pending" | "approved" | "suspended";
  className?: string;
}

const statusConfig = {
  // Raise statuses
  draft: { label: "Draft", variant: "secondary" as const },
  live: { label: "Live", variant: "default" as const },
  closed: { label: "Closed", variant: "outline" as const },
  
  // Investment statuses
  committed: { label: "Committed", variant: "secondary" as const },
  received: { label: "Received", variant: "default" as const },
  verified: { label: "Verified", variant: "default" as const },
  
  // User statuses
  pending: { label: "Pending", variant: "secondary" as const },
  approved: { label: "Approved", variant: "default" as const },
  suspended: { label: "Suspended", variant: "destructive" as const },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];
  
  return (
    <Badge 
      variant={config.variant} 
      className={cn("text-xs", className)}
      data-testid={`badge-status-${status}`}
    >
      {config.label}
    </Badge>
  );
}