// Bus Types
export interface BusLocation {
  lat: number;
  lng: number;
  timestamp: Date;
}

export interface NextStop {
  name: string;
  eta: Date;
  distance: number; // meters
}

export interface Occupancy {
  current: number;
  capacity: number;
}

export type BusStatus = 'active' | 'delayed' | 'completed' | 'maintenance';

export interface Bus {
  id: string;
  routeId: string;
  routeNumber: string;
  routeName: string;
  currentLocation: BusLocation;
  currentStop: number;
  nextStop: NextStop;
  occupancy: Occupancy;
  status: BusStatus;
  delay: number; // minutes (null if on-time)
  lastUpdated: Date;
}

// Route Types
export interface Stop {
  id: string;
  sequence: number;
  name: string;
  coordinates: { lat: number; lng: number };
  distance: number; // km from start
  estimatedTime: string;
}

export interface OperatingHours {
  firstBus: string; // "06:00"
  lastBus: string; // "23:00"
  frequency: number; // minutes
}

export interface DistanceFare {
  km: number;
  fare: number;
}

export interface Fare {
  base: number;
  distanceBased: DistanceFare[];
}

export interface Route {
  id: string;
  routeNumber: string;
  routeName: string;
  source: string;
  destination: string;
  distance: number;
  polyline: Array<{ lat: number; lng: number }>;
  stops: Stop[];
  operatingHours: OperatingHours;
  fare: Fare;
  activeFleet: number;
}

// Grievance Types
export type GrievanceCategory =
  | 'driver'
  | 'cleanliness'
  | 'route'
  | 'safety'
  | 'amenities'
  | 'other';

export type GrievanceStatus =
  | 'submitted'
  | 'reviewed'
  | 'resolved'
  | 'closed';

export interface GrievanceAttachments {
  photo?: string;
  video?: string;
}

export interface GrievanceContactInfo {
  phone?: string;
  email?: string;
}

export interface GrievanceUpdate {
  timestamp: Date;
  message: string;
}

export interface Grievance {
  id: string;
  createdAt: Date;
  category: GrievanceCategory;
  description: string;
  attachments: GrievanceAttachments;
  busNumber?: string;
  routeNumber?: string;
  contactInfo?: GrievanceContactInfo;
  status: GrievanceStatus;
  updates: GrievanceUpdate[];
}

// User Preferences (No Login MVP)
export interface UserPreferences {
  savedRoutes: string[];
  favoriteStops: string[];
  notificationsEnabled: boolean;
  theme: 'light' | 'dark';
  language: 'gujarati' | 'english' | 'hindi';
}

// Fare Pass Types
export interface PassOption {
  id: string;
  name: string;
  duration: string;
  price: number;
  description: string;
}

// Payment Method Types
export interface PaymentMethod {
  id: string;
  name: string;
  icon: string;
  enabled: boolean;
}
