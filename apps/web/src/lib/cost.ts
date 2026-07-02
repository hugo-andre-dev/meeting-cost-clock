export interface CostInput {
  attendees: number;
  hourlyRate: number;
}

export function costPerSecond({ attendees, hourlyRate }: CostInput): number {
  return (attendees * hourlyRate) / 3600;
}

export function costForDuration(input: CostInput, elapsedSeconds: number): number {
  return costPerSecond(input) * elapsedSeconds;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
}

export function formatDuration(totalSeconds: number): string {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safeSeconds / 3600);
  const minutes = Math.floor((safeSeconds % 3600) / 60);
  const seconds = safeSeconds % 60;
  const parts = [hours, minutes, seconds].map((value) => String(value).padStart(2, '0'));
  return hours > 0 ? parts.join(':') : parts.slice(1).join(':');
}

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export function validateSetup(attendees: number, hourlyRate: number): ValidationResult {
  if (!Number.isFinite(attendees) || attendees < 1) {
    return { valid: false, error: 'Attendees must be at least 1.' };
  }
  if (!Number.isFinite(hourlyRate) || hourlyRate <= 0) {
    return { valid: false, error: 'Hourly rate must be greater than 0.' };
  }
  return { valid: true };
}
