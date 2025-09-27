import { RaiseCard } from '../RaiseCard';
import { useState } from 'react';

export default function RaiseCardExample() {
  const [wishlisted, setWishlisted] = useState<Record<string, boolean>>({
    "1": true,
    "2": false,
    "3": false,
  });

  // todo: remove mock functionality
  const mockRaises = [
    {
      id: "1",
      title: "Series A - AI-Powered Healthcare Platform",
      description: "Revolutionary healthcare platform using AI to diagnose diseases faster and more accurately than traditional methods.",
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
      description: "Connecting conscious consumers with sustainable fashion brands through our curated marketplace platform.",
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
      description: "Personalized learning platform for K-12 students using adaptive algorithms to improve educational outcomes.",
      targetAmount: "250000",
      currentAmount: "50000",
      stage: "pre_seed",
      status: "draft" as const,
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
  ];

  return (
    <div className="grid gap-6 p-4 max-w-4xl">
      {mockRaises.map((raise) => (
        <RaiseCard
          key={raise.id}
          raise={raise}
          isWishlisted={wishlisted[raise.id]}
          onToggleWishlist={() => setWishlisted(prev => ({
            ...prev,
            [raise.id]: !prev[raise.id]
          }))}
          onViewDetails={() => console.log('View details for:', raise.company.name)}
        />
      ))}
    </div>
  );
}