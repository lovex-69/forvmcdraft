import { Bus, Route } from '@/types';

export function formatTime(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function formatRelativeTime(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffMins = Math.floor(diffMs / 60000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins} min ago`;

  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;

  return formatDate(d);
}

export function calculateETA(nextStopDistance: number, avgSpeedKmH: number = 20): string {
  // Assuming average bus speed of 20 km/h in city
  const timeHours = nextStopDistance / 1000 / avgSpeedKmH;
  const timeMins = Math.round(timeHours * 60);
  return `${timeMins} min`;
}

export function getOccupancyPercentage(current: number, capacity: number): number {
  return Math.round((current / capacity) * 100);
}

export function getOccupancyStatus(percentage: number): 'low' | 'medium' | 'high' | 'full' {
  if (percentage < 30) return 'low';
  if (percentage < 70) return 'medium';
  if (percentage < 100) return 'high';
  return 'full';
}

export function getStatusColor(status: Bus['status']): string {
  switch (status) {
    case 'active':
      return '#2ECC71';
    case 'delayed':
      return '#FF9500';
    case 'completed':
      return '#999999';
    case 'maintenance':
      return '#E74C3C';
    default:
      return '#2ECC71';
  }
}

export function getFareByDistance(distanceKm: number, baseFare: number, distanceBased: Array<{ km: number; fare: number }>): number {
  // Sort by km descending to find the highest threshold that applies
  const sorted = [...distanceBased].sort((a, b) => b.km - a.km);
  for (const tier of sorted) {
    if (distanceKm >= tier.km) {
      return tier.fare;
    }
  }
  return baseFare;
}

export function generateGrievanceId(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `G${timestamp}${random}`;
}

export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function isValidRouteNumber(routeNumber: string): boolean {
  return /^\d+$/.test(routeNumber);
}

export function formatRouteName(source: string, destination: string): string {
  return `${source} → ${destination}`;
}

export function getStopSequenceLabel(sequence: number): string {
  const suffix = ['st', 'nd', 'rd'][sequence - 1] || 'th';
  return `${sequence}${suffix}`;
}
