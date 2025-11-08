import type { Business } from '@/types/business';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Building2, MapPin, Mail, Phone } from 'lucide-react';
import { UpgradeModal } from './UpgradeModal';
import { useState } from 'react';
import { formatPhoneNumber } from '@/lib/formatters';

interface BusinessDetailViewProps {
  business: Business;
  onBack: () => void;
}

export function BusinessDetailView({ business, onBack }: BusinessDetailViewProps) {
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  return (
    <>
      <div className="space-y-4">
        <Button variant="ghost" onClick={onBack}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Results
        </Button>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              {business.name}
            </CardTitle>
            <CardDescription>{business.type}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm font-medium mb-2">Overview</p>
              <div className="space-y-2 text-sm">
                <p>
                  <span className="font-medium">Registration ID:</span>{' '}
                  {business.registrationId}
                </p>
                <p>
                  <span className="font-medium">Status:</span>{' '}
                  <Badge variant={business.status === 'Active' ? 'default' : 'secondary'}>
                    {business.status}
                  </Badge>
                </p>
              </div>
            </div>
            <div>
              <p className="text-sm font-medium mb-2 flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Address
              </p>
              <p className="text-sm text-muted-foreground">
                {business.address.street}
                <br />
                {business.address.city}, {business.address.state} {business.address.postalCode}
                <br />
                {business.address.country}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium mb-2 flex items-center gap-2">
                <Mail className="h-4 w-4" />
                Contact
              </p>
              <div className="space-y-1 text-sm text-muted-foreground">
                <p>{business.contactEmail}</p>
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  {formatPhoneNumber(business.contactPhone)}
                </p>
                <p>Contact: {business.contactPerson}</p>
              </div>
            </div>
            <div>
              <p className="text-sm font-medium mb-2">Services Provided</p>
              <div className="flex flex-wrap gap-2">
                {business.servicesProvided.map((service) => (
                  <Badge key={service.id} variant="secondary">
                    {service.name}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="pt-4 border-t">
              <Button className="w-full" onClick={() => setShowUpgradeModal(true)}>
                Do you want to upgrade?
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
      {showUpgradeModal && (
        <UpgradeModal
          business={business}
          open={showUpgradeModal}
          onOpenChange={setShowUpgradeModal}
        />
      )}
    </>
  );
}

