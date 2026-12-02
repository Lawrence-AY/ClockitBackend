export type ClockTransaction = { clockInAt: Date; clockOutAt?: Date; openingMileage: number; closingMileage?: number };

export function calculateShift(transaction: ClockTransaction, standardMinutes = 540) {
  const end = transaction.clockOutAt ?? new Date();
  const totalMinutes = Math.max(0, Math.floor((end.getTime() - transaction.clockInAt.getTime()) / 60000));
  return {
    totalMinutes,
    standardMinutes,
    overtimeMinutes: Math.max(0, totalMinutes - standardMinutes),
    mileage: transaction.closingMileage === undefined ? undefined : transaction.closingMileage - transaction.openingMileage,
  };
}

export function validateMileage(openingMileage: number, closingMileage?: number) {
  if (openingMileage < 0 || (closingMileage !== undefined && closingMileage < openingMileage)) {
    throw new Error('Closing mileage must be greater than or equal to opening mileage.');
  }
}
