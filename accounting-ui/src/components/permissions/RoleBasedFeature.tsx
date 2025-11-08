import type { ReactNode } from 'react';
import { useAuthStore } from '@/stores/authStore';
import { Role } from '@/types/auth';

interface RoleBasedFeatureProps {
  allowedRoles: Role[];
  children: ReactNode;
  fallback?: ReactNode;
}

export function RoleBasedFeature({ allowedRoles, children, fallback = null }: RoleBasedFeatureProps) {
  const { user } = useAuthStore();
  const hasAccess = user && allowedRoles.includes(user.role);

  if (!hasAccess) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}

