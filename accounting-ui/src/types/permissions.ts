import { Role } from './auth';

export type Permission =
  | 'business:read'
  | 'business:create'
  | 'business:update'
  | 'business:delete'
  | 'business:bulk-upload'
  | 'business:export'
  | 'admin:dashboard'
  | 'admin:settings'
  | 'user:expand-business'
  | 'user:recommendations';

export interface RolePermissions {
  role: Role;
  permissions: Permission[];
}

export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  [Role.ADMIN]: [
    'business:read',
    'business:create',
    'business:update',
    'business:delete',
    'business:bulk-upload',
    'business:export',
    'admin:dashboard',
    'admin:settings',
  ],
  [Role.USER]: [
    'business:read',
    'user:expand-business',
    'user:recommendations',
  ],
};

