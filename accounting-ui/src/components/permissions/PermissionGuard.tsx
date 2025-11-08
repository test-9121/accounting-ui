import type { ReactNode } from 'react';
import { useAuthStore } from '@/stores/authStore';
import type { Permission } from '@/types/permissions';
import { hasPermission } from '@/lib/permissions';

interface PermissionGuardProps {
  permission: Permission;
  children: ReactNode;
  fallback?: ReactNode;
}

export function PermissionGuard({ permission, children, fallback = null }: PermissionGuardProps) {
  const { user } = useAuthStore();
  const hasAccess = hasPermission(user?.role || null, permission);

  if (!hasAccess) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}

