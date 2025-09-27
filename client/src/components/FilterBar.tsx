import { Search, Filter, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedIndustry: string;
  onIndustryChange: (value: string) => void;
  selectedStage: string;
  onStageChange: (value: string) => void;
  selectedStatus?: string;
  onStatusChange?: (value: string) => void;
  className?: string;
}

// todo: remove mock functionality
const industries = [
  "All Industries",
  "Technology",
  "Healthcare", 
  "Finance",
  "E-commerce",
  "Education",
  "Real Estate",
  "Energy",
  "Food & Beverage",
];

const stages = [
  "All Stages",
  "Pre-Seed",
  "Seed",
  "Series A",
  "Series B", 
  "Series C",
  "Series D",
];

const statuses = [
  "All Statuses",
  "Draft",
  "Live",
  "Closed",
];

export function FilterBar({
  searchQuery,
  onSearchChange,
  selectedIndustry,
  onIndustryChange,
  selectedStage,
  onStageChange,
  selectedStatus,
  onStatusChange,
  className,
}: FilterBarProps) {
  const activeFilters = [
    selectedIndustry !== "All Industries" ? selectedIndustry : null,
    selectedStage !== "All Stages" ? selectedStage : null,
    selectedStatus && selectedStatus !== "All Statuses" ? selectedStatus : null,
  ].filter(Boolean);

  const clearFilters = () => {
    onIndustryChange("All Industries");
    onStageChange("All Stages");
    onStatusChange?.("All Statuses");
    onSearchChange("");
    console.log('Filters cleared');
  };

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search companies, founders, or keywords..."
            value={searchQuery}
            onChange={(e) => {
              onSearchChange(e.target.value);
              console.log('Search query changed:', e.target.value);
            }}
            className="pl-10"
            data-testid="input-search"
          />
        </div>

        {/* Quick Filters */}
        <div className="flex gap-2">
          <Select value={selectedIndustry} onValueChange={onIndustryChange}>
            <SelectTrigger className="w-[180px]" data-testid="select-industry">
              <SelectValue placeholder="Industry" />
            </SelectTrigger>
            <SelectContent>
              {industries.map((industry) => (
                <SelectItem key={industry} value={industry}>
                  {industry}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedStage} onValueChange={onStageChange}>
            <SelectTrigger className="w-[140px]" data-testid="select-stage">
              <SelectValue placeholder="Stage" />
            </SelectTrigger>
            <SelectContent>
              {stages.map((stage) => (
                <SelectItem key={stage} value={stage}>
                  {stage}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {onStatusChange && (
            <Select value={selectedStatus} onValueChange={onStatusChange}>
              <SelectTrigger className="w-[120px]" data-testid="select-status">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                {statuses.map((status) => (
                  <SelectItem key={status} value={status}>
                    {status}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}

          {/* Advanced Filters */}
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" size="icon" data-testid="button-advanced-filters">
                <SlidersHorizontal className="h-4 w-4" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80">
              <div className="space-y-4">
                <h4 className="font-medium">Advanced Filters</h4>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Funding Range</label>
                  <div className="flex gap-2">
                    <Input placeholder="Min ($)" />
                    <Input placeholder="Max ($)" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Location</label>
                  <Input placeholder="City, State, or Country" />
                </div>
                <Button className="w-full" onClick={() => console.log('Advanced filters applied')}>
                  Apply Filters
                </Button>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </div>

      {/* Active Filters */}
      {(activeFilters.length > 0 || searchQuery) && (
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm text-muted-foreground">Active filters:</span>
          {searchQuery && (
            <Badge variant="secondary" className="gap-1">
              <Search className="h-3 w-3" />
              "{searchQuery}"
            </Badge>
          )}
          {activeFilters.map((filter, index) => (
            <Badge key={index} variant="secondary">
              {filter}
            </Badge>
          ))}
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="text-xs"
            data-testid="button-clear-filters"
          >
            Clear all
          </Button>
        </div>
      )}
    </div>
  );
}