import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Heart, Eye, Building2, MapPin, Calendar, DollarSign } from "lucide-react";
import { StatusBadge } from "./StatusBadge";
import { UserAvatar } from "./UserAvatar";
import { cn } from "@/lib/utils";

interface RaiseCardProps {
  raise: {
    id: string;
    title: string;
    description: string;
    targetAmount: string;
    currentAmount: string;
    stage: string;
    status: "draft" | "live" | "closed";
    minimumInvestment?: string;
    company: {
      name: string;
      industry: string;
      location?: string;
      logo?: string;
      founder: {
        firstName: string;
        lastName: string;
        profilePicture?: string;
      };
    };
  };
  isWishlisted?: boolean;
  onToggleWishlist?: () => void;
  onViewDetails?: () => void;
  className?: string;
}

export function RaiseCard({ 
  raise, 
  isWishlisted = false, 
  onToggleWishlist, 
  onViewDetails,
  className 
}: RaiseCardProps) {
  const progressPercentage = (parseFloat(raise.currentAmount) / parseFloat(raise.targetAmount)) * 100;
  
  const formatAmount = (amount: string) => {
    const num = parseFloat(amount);
    if (num >= 1000000) return `$${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `$${(num / 1000).toFixed(0)}K`;
    return `$${num.toLocaleString()}`;
  };

  return (
    <Card className={cn("hover-elevate transition-all duration-200", className)} data-testid={`card-raise-${raise.id}`}>
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            {raise.company.logo ? (
              <img 
                src={raise.company.logo} 
                alt={raise.company.name}
                className="h-10 w-10 rounded-md object-cover"
              />
            ) : (
              <div className="h-10 w-10 rounded-md bg-muted flex items-center justify-center">
                <Building2 className="h-5 w-5 text-muted-foreground" />
              </div>
            )}
            <div>
              <h3 className="font-semibold text-lg leading-tight" data-testid="text-company-name">
                {raise.company.name}
              </h3>
              <p className="text-sm text-muted-foreground">{raise.title}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <StatusBadge status={raise.status} />
            {onToggleWishlist && (
              <Button
                variant="ghost"
                size="icon"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleWishlist();
                  console.log('Wishlist toggled for raise:', raise.id);
                }}
                data-testid="button-toggle-wishlist"
              >
                <Heart className={cn("h-4 w-4", isWishlisted && "fill-current text-red-500")} />
              </Button>
            )}
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground line-clamp-2">
          {raise.description}
        </p>
        
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Badge variant="outline" className="text-xs">
              {raise.stage.replace('_', ' ').toUpperCase()}
            </Badge>
          </div>
          <div className="flex items-center gap-1">
            <Badge variant="outline" className="text-xs">
              {raise.company.industry}
            </Badge>
          </div>
          {raise.company.location && (
            <div className="flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              <span>{raise.company.location}</span>
            </div>
          )}
        </div>
        
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Funding Progress</span>
            <span className="text-sm text-muted-foreground">
              {formatAmount(raise.currentAmount)} / {formatAmount(raise.targetAmount)}
            </span>
          </div>
          
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${Math.min(progressPercentage, 100)}%` }}
            />
          </div>
          
          <div className="flex justify-between items-center text-sm">
            <span className="text-muted-foreground">
              {progressPercentage.toFixed(1)}% raised
            </span>
            {raise.minimumInvestment && (
              <span className="text-muted-foreground">
                Min: {formatAmount(raise.minimumInvestment)}
              </span>
            )}
          </div>
        </div>
        
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2">
            <UserAvatar user={raise.company.founder} size="sm" />
            <span className="text-sm font-medium">
              {raise.company.founder.firstName} {raise.company.founder.lastName}
            </span>
          </div>
          
          {onViewDetails && (
            <Button 
              variant="outline" 
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                onViewDetails();
                console.log('View details clicked for raise:', raise.id);
              }}
              data-testid="button-view-details"
            >
              <Eye className="h-4 w-4 mr-2" />
              View Details
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}