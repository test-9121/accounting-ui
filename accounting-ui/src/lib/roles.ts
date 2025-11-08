import { Role } from '@/types/auth';

export const ROLES = {
  ADMIN: Role.ADMIN,
  USER: Role.USER,
} as const;

export function isAdmin(role: Role | null): boolean {
  return role === Role.ADMIN;
}

export function isUser(role: Role | null): boolean {
  return role === Role.USER;
}

export function getRoleDisplayName(role: Role): string {
  switch (role) {
    case Role.ADMIN:
      return 'Administrator';
    case Role.USER:
      return 'Business User';
    default:
      return 'Unknown';
  }
}

