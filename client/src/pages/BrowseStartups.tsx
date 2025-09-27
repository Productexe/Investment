import { FilterBar } from "@/components/FilterBar";
import { RaiseCard } from "@/components/RaiseCard";
import { Button } from "@/components/ui/button";
import { Grid, List } from "lucide-react";
import { useState } from "react";

// todo: remove mock functionality
const mockRaises = [
  {
    id: "1",
    title: "Series A - AI-Powered Healthcare Platform",
    description: "Revolutionary healthcare platform using AI to diagnose diseases faster and more accurately than traditional methods. Our proprietary algorithms have shown 95% accuracy rates.",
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
    description: "Connecting conscious consumers with sustainable fashion brands through our curated marketplace platform. We're revolutionizing how people shop for eco-friendly fashion.",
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
  {
    id: "3",
    title: "Pre-Seed - EdTech Learning Platform",
    description: "Personalized learning platform for K-12 students using adaptive algorithms to improve educational outcomes. Already used by over 10,000 students.",
    targetAmount: "250000",
    currentAmount: "50000",
    stage: "pre_seed",
    status: "live" as const,
    minimumInvestment: "1000",
    company: {
      name: "LearnSmart",
      industry: "Education",
      location: "Boston, MA",
      logo: undefined,
      founder: {
        firstName: "James",
        lastName: "Wilson",
        profilePicture: null,
      },
    },
  },
  {
    id: "4",
    title: "Series B - FinTech Payment Solutions",
    description: "Next-generation payment infrastructure for global e-commerce. Processing over $1M in transactions daily with 99.9% uptime.",
    targetAmount: "5000000",
    currentAmount: "2100000",
    stage: "series_b",
    status: "live" as const,
    minimumInvestment: "25000",
    company: {
      name: "PayFlow",
      industry: "Finance",
      location: "New York, NY",
      logo: undefined,
      founder: {
        firstName: "Alex",
        lastName: "Thompson",
        profilePicture: null,
      },
    },
  },
  {
    id: "5",
    title: "Seed Round - PropTech Platform",
    description: "AI-powered real estate platform that helps property investors identify the best investment opportunities using machine learning algorithms.",
    targetAmount: "750000",
    currentAmount: "300000",
    stage: "seed",
    status: "live" as const,
    minimumInvestment: "5000",
    company: {
      name: "PropTech AI",
      industry: "Real Estate",
      location: "Miami, FL",
      logo: undefined,
      founder: {
        firstName: "Sarah",
        lastName: "Kim",
        profilePicture: null,
      },
    },
  },
  {
    id: "6",
    title: "Pre-Seed - Food Delivery Innovation",
    description: "Sustainable food delivery using autonomous drones and electric vehicles. Reducing delivery times by 60% while cutting carbon emissions.",
    targetAmount: "400000",
    currentAmount: "85000",
    stage: "pre_seed",
    status: "live" as const,
    minimumInvestment: "2500",
    company: {
      name: "GreenDelivery",
      industry: "Food & Beverage",
      location: "Seattle, WA",
      logo: undefined,
      founder: {
        firstName: "Michael",
        lastName: "Davis",
        profilePicture: null,
      },
    },
  },
];

export default function BrowseStartups() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("All Industries");
  const [selectedStage, setSelectedStage] = useState("All Stages");
  const [selectedStatus, setSelectedStatus] = useState("All Statuses");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [wishlisted, setWishlisted] = useState<Record<string, boolean>>({
    "1": true,
    "4": true,
  });

  // Filter logic
  const filteredRaises = mockRaises.filter((raise) => {
    const matchesSearch = searchQuery === "" || 
      raise.company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      raise.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      raise.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      `${raise.company.founder.firstName} ${raise.company.founder.lastName}`.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesIndustry = selectedIndustry === "All Industries" || 
      raise.company.industry === selectedIndustry;
    
    const matchesStage = selectedStage === "All Stages" || 
      raise.stage.replace('_', ' ').toLowerCase() === selectedStage.replace(' ', '_').toLowerCase();
    
    const matchesStatus = selectedStatus === "All Statuses" || 
      raise.status.toLowerCase() === selectedStatus.toLowerCase();

    return matchesSearch && matchesIndustry && matchesStage && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Browse Startups</h1>
          <p className="text-muted-foreground">
            Discover promising investment opportunities from innovative startups.
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            variant={viewMode === "grid" ? "default" : "outline"}
            size="icon"
            onClick={() => {
              setViewMode("grid");
              console.log('Switched to grid view');
            }}
            data-testid="button-grid-view"
          >
            <Grid className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === "list" ? "default" : "outline"}
            size="icon"
            onClick={() => {
              setViewMode("list");
              console.log('Switched to list view');
            }}
            data-testid="button-list-view"
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <FilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedIndustry={selectedIndustry}
        onIndustryChange={setSelectedIndustry}
        selectedStage={selectedStage}
        onStageChange={setSelectedStage}
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
      />

      <div className="flex justify-between items-center">
        <p className="text-sm text-muted-foreground">
          {filteredRaises.length} startup{filteredRaises.length !== 1 ? 's' : ''} found
        </p>
      </div>

      {filteredRaises.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">No startups match your current filters.</p>
          <Button
            variant="outline"
            onClick={() => {
              setSearchQuery("");
              setSelectedIndustry("All Industries");
              setSelectedStage("All Stages");
              setSelectedStatus("All Statuses");
              console.log('Filters cleared from empty state');
            }}
            data-testid="button-clear-filters-empty"
          >
            Clear all filters
          </Button>
        </div>
      ) : (
        <div className={
          viewMode === "grid" 
            ? "grid gap-6 md:grid-cols-2 lg:grid-cols-3" 
            : "space-y-4"
        }>
          {filteredRaises.map((raise) => (
            <RaiseCard
              key={raise.id}
              raise={raise}
              isWishlisted={wishlisted[raise.id]}
              onToggleWishlist={() => setWishlisted(prev => ({
                ...prev,
                [raise.id]: !prev[raise.id]
              }))}
              onViewDetails={() => console.log('View details for:', raise.company.name)}
              className={viewMode === "list" ? "max-w-none" : ""}
            />
          ))}
        </div>
      )}
    </div>
  );
}