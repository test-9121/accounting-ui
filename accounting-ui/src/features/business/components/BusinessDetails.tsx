import { useQuery } from '@tanstack/react-query';
import { businessApi } from '@/api/business';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Building2, Mail, Phone, MapPin, FileText } from 'lucide-react';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { formatDate, formatDateTime } from '@/lib/utils';
import { formatPhoneNumber } from '@/lib/formatters';

interface BusinessDetailsProps {
  businessId: string;
}

export function BusinessDetails({ businessId }: BusinessDetailsProps) {
  const { data: business, isLoading } = useQuery({
    queryKey: ['business', businessId],
    queryFn: () => businessApi.getBusiness(businessId),
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!business) {
    return <div>Business not found</div>;
  }

  return (
    <Tabs defaultValue="overview" className="w-full">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="address">Address</TabsTrigger>
        <TabsTrigger value="services">Services</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              Business Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm font-medium">Business Name</p>
              <p className="text-sm text-muted-foreground">{business.name}</p>
            </div>
            <div>
              <p className="text-sm font-medium">Registration ID</p>
              <p className="text-sm text-muted-foreground">{business.registrationId}</p>
            </div>
            <div>
              <p className="text-sm font-medium">Business Type</p>
              <Badge>{business.type}</Badge>
            </div>
            <div>
              <p className="text-sm font-medium">Status</p>
              <Badge variant={business.status === 'Active' ? 'default' : 'secondary'}>
                {business.status}
              </Badge>
            </div>
            <div>
              <p className="text-sm font-medium flex items-center gap-2">
                <Mail className="h-4 w-4" />
                Contact Email
              </p>
              <p className="text-sm text-muted-foreground">{business.contactEmail}</p>
            </div>
            <div>
              <p className="text-sm font-medium flex items-center gap-2">
                <Phone className="h-4 w-4" />
                Contact Phone
              </p>
              <p className="text-sm text-muted-foreground">
                {formatPhoneNumber(business.contactPhone)}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium">Contact Person</p>
              <p className="text-sm text-muted-foreground">{business.contactPerson}</p>
            </div>
            <div>
              <p className="text-sm font-medium">Created</p>
              <p className="text-sm text-muted-foreground">
                {formatDateTime(business.createdAt)}
              </p>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="address" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Address Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm font-medium">Street</p>
              <p className="text-sm text-muted-foreground">{business.address.street}</p>
            </div>
            <div>
              <p className="text-sm font-medium">City</p>
              <p className="text-sm text-muted-foreground">{business.address.city}</p>
            </div>
            <div>
              <p className="text-sm font-medium">State</p>
              <p className="text-sm text-muted-foreground">{business.address.state}</p>
            </div>
            <div>
              <p className="text-sm font-medium">Country</p>
              <p className="text-sm text-muted-foreground">{business.address.country}</p>
            </div>
            <div>
              <p className="text-sm font-medium">Postal Code</p>
              <p className="text-sm text-muted-foreground">{business.address.postalCode}</p>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="services" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Services Provided
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {business.servicesProvided.map((service) => (
                <Badge key={service.id} variant="secondary" className="text-sm">
                  {service.name}
                </Badge>
              ))}
            </div>
            {business.servicesProvided.length === 0 && (
              <p className="text-sm text-muted-foreground">No services listed</p>
            )}
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}

