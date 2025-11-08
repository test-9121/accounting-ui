import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import type { BusinessFilters, Business } from '@/types/business';
import { expandBusinessApi } from '@/api/expand-business';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Building2, MapPin, ArrowRight } from 'lucide-react';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { EmptyState } from '@/components/common/EmptyState';
import { BusinessDetailView } from './BusinessDetailView';

interface MatchingBusinessListProps {
  filters: BusinessFilters;
}

export function MatchingBusinessList({ filters }: MatchingBusinessListProps) {
  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(null);
  const hasFilters = Object.keys(filters).length > 0;

  const { data: businesses, isLoading } = useQuery({
    queryKey: ['matching-businesses', filters],
    queryFn: () => expandBusinessApi.searchMatchingBusinesses(filters),
    enabled: hasFilters,
  });

  if (!hasFilters) {
    return (
      <EmptyState
        title="No search criteria"
        description="Use the search form above to find matching businesses"
      />
    );
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!businesses || businesses.length === 0) {
    return (
      <EmptyState
        title="No matching businesses found"
        description="Try adjusting your search criteria"
      />
    );
  }

  if (selectedBusiness) {
    return (
      <BusinessDetailView
        business={selectedBusiness}
        onBack={() => setSelectedBusiness(null)}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {businesses.map((business) => (
        <Card key={business.id} className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              {business.name}
            </CardTitle>
            <CardDescription>{business.type}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              {business.address.city}, {business.address.state}
            </div>
            <div>
              <p className="text-sm font-medium mb-2">Services</p>
              <div className="flex flex-wrap gap-2">
                {business.servicesProvided.slice(0, 3).map((service) => (
                  <Badge key={service.id} variant="secondary" className="text-xs">
                    {service.name}
                  </Badge>
                ))}
                {business.servicesProvided.length > 3 && (
                  <Badge variant="secondary" className="text-xs">
                    +{business.servicesProvided.length - 3} more
                  </Badge>
                )}
              </div>
            </div>
            <Button
              className="w-full"
              onClick={() => setSelectedBusiness(business)}
            >
              View Details
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

