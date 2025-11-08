import { useAuthStore } from '@/stores/authStore';
import type { Permission } from '@/types/permissions';
import { hasPermission, hasAnyPermission, hasAllPermissions } from '@/lib/permissions';

export function usePermissions() {
  const { user } = useAuthStore();

  return {
    hasPermission: (permission: Permission) => hasPermission(user?.role || null, permission),
    hasAnyPermission: (permissions: Permission[]) => hasAnyPermission(user?.role || null, permissions),
    hasAllPermissions: (permissions: Permission[]) => hasAllPermissions(user?.role || null, permissions),
    role: user?.role,
  };
}

