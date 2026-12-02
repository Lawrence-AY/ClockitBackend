import { calculateShift, validateMileage } from './clocking.rules.js';

export type ClockInInput = { driverCode: string; vehicleId: string; openingMileage: number; location?: string };
export type AttendanceRecord = ClockInInput & { id: string; clockInAt: string; clockOutAt?: string; closingMileage?: number; status: 'OPEN' | 'COMPLETED' };

const records: AttendanceRecord[] = [];

export const clockIn = (input: ClockInInput): AttendanceRecord => {
  if (records.some((record) => record.driverCode === input.driverCode && record.status === 'OPEN')) throw new Error('Driver is already clocked in.');
  validateMileage(input.openingMileage);
  const record = { ...input, id: crypto.randomUUID(), clockInAt: new Date().toISOString(), status: 'OPEN' as const };
  records.push(record);
  return record;
};

export const clockOut = (id: string, closingMileage: number) => {
  const record = records.find((item) => item.id === id);
  if (!record || record.status !== 'OPEN') throw new Error('Open attendance record not found.');
  validateMileage(record.openingMileage, closingMileage);
  record.closingMileage = closingMileage;
  record.clockOutAt = new Date().toISOString();
  record.status = 'COMPLETED';
  return { record, calculation: calculateShift({ clockInAt: new Date(record.clockInAt), clockOutAt: new Date(record.clockOutAt), openingMileage: record.openingMileage, closingMileage }) };
};

export const listAttendance = () => records;
