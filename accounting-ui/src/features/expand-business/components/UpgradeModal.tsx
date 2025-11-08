import type { Business } from '@/types/business';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle, BookOpen, TrendingUp } from 'lucide-react';
import { userApi } from '@/api/user';
import { useQuery } from '@tanstack/react-query';

interface UpgradeModalProps {
  business: Business;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function UpgradeModal({ business, open, onOpenChange }: UpgradeModalProps) {
  const { data: profile } = useQuery({
    queryKey: ['user-profile'],
    queryFn: () => userApi.getProfile(),
  });

  const userServices = profile?.business?.servicesProvided.map((s) => s.id) || [];
  const newServices = business.servicesProvided.filter(
    (service) => !userServices.includes(service.id)
  );

  const trainingMaterials = [
    { id: '1', title: 'Introduction to Accounting Services', category: 'Financial' },
    { id: '2', title: 'Tax Preparation Basics', category: 'Financial' },
    { id: '3', title: 'Payroll Management Guide', category: 'HR' },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Upgrade Your Services</DialogTitle>
          <DialogDescription>
            Explore new services offered by {business.name}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-6">
          {newServices.length > 0 ? (
            <>
              <div>
                <h3 className="text-sm font-medium mb-3 flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  New Services Available
                </h3>
                <div className="space-y-2">
                  {newServices.map((service) => (
                    <div
                      key={service.id}
                      className="flex items-center gap-2 p-2 border rounded"
                    >
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">{service.name}</p>
                        {service.description && (
                          <p className="text-xs text-muted-foreground">
                            {service.description}
                          </p>
                        )}
                      </div>
                      <Badge variant="secondary">{service.category}</Badge>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-sm font-medium mb-3 flex items-center gap-2">
                  <BookOpen className="h-4 w-4" />
                  Training Materials
                </h3>
                <div className="space-y-2">
                  {trainingMaterials.map((material) => (
                    <div
                      key={material.id}
                      className="p-3 border rounded hover:bg-accent cursor-pointer"
                    >
                      <p className="text-sm font-medium">{material.title}</p>
                      <p className="text-xs text-muted-foreground">{material.category}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => onOpenChange(false)}>
                  Cancel
                </Button>
                <Button onClick={() => onOpenChange(false)}>
                  Bookmark for Later
                </Button>
                <Button onClick={() => onOpenChange(false)}>
                  Start Learning Path
                </Button>
              </div>
            </>
          ) : (
            <div className="text-center py-8">
              <p className="text-sm text-muted-foreground">
                You already have access to all services offered by this business.
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

