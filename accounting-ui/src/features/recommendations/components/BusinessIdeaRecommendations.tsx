import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { recommendationsApi } from '@/api/recommendations';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Lightbulb, TrendingUp, MapPin } from 'lucide-react';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { EmptyState } from '@/components/common/EmptyState';

export function BusinessIdeaRecommendations() {
  const [location, setLocation] = useState('');
  const [searchLocation, setSearchLocation] = useState('');

  const { data: recommendations, isLoading } = useQuery({
    queryKey: ['recommendations', searchLocation],
    queryFn: () => recommendationsApi.getRecommendations(searchLocation),
    enabled: !!searchLocation,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (location.trim()) {
      setSearchLocation(location.trim());
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Enter Location
          </CardTitle>
          <CardDescription>
            Get business recommendations based on location analysis
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="flex gap-2">
            <Input
              placeholder="Enter city or state..."
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="flex-1"
            />
            <Button type="submit">Get Recommendations</Button>
          </form>
        </CardContent>
      </Card>

      {isLoading && (
        <div className="flex items-center justify-center p-12">
          <LoadingSpinner size="lg" />
        </div>
      )}

      {!isLoading && !searchLocation && (
        <EmptyState
          title="No location entered"
          description="Enter a location above to get business recommendations"
        />
      )}

      {!isLoading && searchLocation && recommendations && (
        <div className="space-y-4">
          <div>
            <h2 className="text-2xl font-bold mb-2">Top 5 Recommendations</h2>
            <p className="text-muted-foreground">
              Based on analysis of businesses in {searchLocation}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recommendations.slice(0, 5).map((rec, index) => (
              <Card key={rec.id} className="relative">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Lightbulb className="h-5 w-5 text-primary" />
                        {rec.businessType}
                      </CardTitle>
                      <CardDescription>Priority: {rec.priority}</CardDescription>
                    </div>
                    <Badge variant="default" className="text-xs">
                      #{index + 1}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{rec.reason}</p>
                  <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                    <TrendingUp className="h-4 w-4" />
                    High opportunity
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          {recommendations.length > 5 && (
            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-4">Additional Recommendations</h3>
              <div className="space-y-2">
                {recommendations.slice(5).map((rec) => (
                  <Card key={rec.id}>
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-medium">{rec.businessType}</p>
                          <p className="text-sm text-muted-foreground mt-1">{rec.reason}</p>
                        </div>
                        <Badge variant="secondary">Priority {rec.priority}</Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

