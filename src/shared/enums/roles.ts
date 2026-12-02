export const ROLES = ['SUPERADMIN', 'ADMIN', 'SUPERVISOR'] as const;
export type StaffRole = typeof ROLES[number];

export const canAccess = (role: StaffRole, allowed: StaffRole[]) => allowed.includes(role);
