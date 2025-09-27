import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface UserAvatarProps {
  user: {
    firstName: string;
    lastName: string;
    profilePicture?: string | null;
  };
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeConfig = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm", 
  lg: "h-12 w-12 text-base",
};

export function UserAvatar({ user, size = "md", className }: UserAvatarProps) {
  const initials = `${user.firstName[0]}${user.lastName[0]}`.toUpperCase();
  
  return (
    <Avatar className={cn(sizeConfig[size], className)} data-testid="avatar-user">
      <AvatarImage src={user.profilePicture || undefined} alt={`${user.firstName} ${user.lastName}`} />
      <AvatarFallback className="bg-primary text-primary-foreground">
        {initials}
      </AvatarFallback>
    </Avatar>
  );
}