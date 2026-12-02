import type { RequestHandler } from 'express';
import { canAccess, type StaffRole } from '../shared/enums/roles.js';

export const authorize = (...roles: StaffRole[]): RequestHandler => (req, res, next) => {
  const role = req.header('x-role') as StaffRole | undefined;
  if (!role || !canAccess(role, roles)) return res.status(403).json({ message: 'Insufficient permissions.' });
  next();
};
