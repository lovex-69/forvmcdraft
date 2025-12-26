import { Bus, Route, PassOption, PaymentMethod } from '@/types';

// Fetch mock buses data
export async function fetchBuses(): Promise<Bus[]> {
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 100));

  const response = await fetch('/data/buses.json');
  const data = await response.json();
  return data.buses;
}

// Fetch mock routes data
export async function fetchRoutes(): Promise<Route[]> {
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 100));

  const response = await fetch('/data/routes.json');
  const data = await response.json();
  return data.routes;
}

// Get single route by ID
export async function fetchRouteById(id: string): Promise<Route | null> {
  const routes = await fetchRoutes();
  return routes.find((r) => r.id === id) || null;
}

// Get buses by route
export async function fetchBusesByRoute(routeId: string): Promise<Bus[]> {
  const buses = await fetchBuses();
  return buses.filter((b) => b.routeId === routeId);
}

// Pass options
export const passOptions: PassOption[] = [
  {
    id: 'daily',
    name: 'Daily Pass',
    duration: '24 hours',
    price: 100,
    description: 'Unlimited trips in 24 hours',
  },
  {
    id: 'weekly',
    name: 'Weekly Pass',
    duration: '7 days',
    price: 500,
    description: 'Valid for the entire week',
  },
  {
    id: 'monthly',
    name: 'Monthly Pass',
    duration: '30 days',
    price: 1500,
    description: 'Perfect for daily commuters',
  },
];

// Payment methods
export const paymentMethods: PaymentMethod[] = [
  {
    id: 'upi',
    name: 'UPI',
    icon: 'smartphone',
    enabled: true,
  },
  {
    id: 'card',
    name: 'Debit/Credit Card',
    icon: 'credit-card',
    enabled: true,
  },
  {
    id: 'wallet',
    name: 'Wallet',
    icon: 'wallet',
    enabled: true,
  },
  {
    id: 'cash',
    name: 'Cash',
    icon: 'dollar-sign',
    enabled: true,
  },
];

// Fare chart by distance
export const fareChart = [
  { distance: '1-5 km', fare: 10 },
  { distance: '6-10 km', fare: 15 },
  { distance: '11-15 km', fare: 20 },
  { distance: '16+ km', fare: 25 },
];

// Grievance categories
export const grievanceCategories = [
  { value: 'driver', label: 'Driver behavior' },
  { value: 'cleanliness', label: 'Bus cleanliness' },
  { value: 'route', label: 'Route/Schedule issue' },
  { value: 'safety', label: 'Safety concern' },
  { value: 'amenities', label: 'Amenities complaint' },
  { value: 'other', label: 'Other' },
];

// Generate grievance ID
export function generateGrievanceId(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `G${timestamp}${random}`;
}
