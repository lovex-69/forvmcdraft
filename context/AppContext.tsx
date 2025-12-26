'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Bus, Route, UserPreferences } from '@/types';
import { fetchBuses, fetchRoutes } from '@/utils/mockData';

interface AppContextType {
  // Data
  buses: Bus[];
  routes: Route[];
  isLoading: boolean;
  error: string | null;

  // Selected items
  selectedBus: Bus | null;
  setSelectedBus: (bus: Bus | null) => void;
  selectedRoute: Route | null;
  setSelectedRoute: (route: Route | null) => void;

  // User preferences
  preferences: UserPreferences;
  updatePreferences: (prefs: Partial<UserPreferences>) => void;

  // Search
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  filteredBuses: Bus[];
  filteredRoutes: Route[];

  // Tab state for mobile navigation
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const defaultPreferences: UserPreferences = {
  savedRoutes: [],
  favoriteStops: [],
  notificationsEnabled: true,
  theme: 'light',
  language: 'english',
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [buses, setBuses] = useState<Bus[]>([]);
  const [routes, setRoutes] = useState<Route[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedBus, setSelectedBus] = useState<Bus | null>(null);
  const [selectedRoute, setSelectedRoute] = useState<Route | null>(null);

  const [preferences, setPreferences] = useState<UserPreferences>(defaultPreferences);

  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('tracking');

  // Load initial data
  useEffect(() => {
    async function loadData() {
      try {
        setIsLoading(true);
        const [busesData, routesData] = await Promise.all([
          fetchBuses(),
          fetchRoutes(),
        ]);
        setBuses(busesData);
        setRoutes(routesData);
      } catch (err) {
        setError('Failed to load data');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    }

    loadData();
  }, []);

  // Filter buses based on search query
  const filteredBuses = React.useMemo(() => {
    if (!searchQuery) return buses;
    const query = searchQuery.toLowerCase();
    return buses.filter(
      (bus) =>
        bus.routeNumber.toLowerCase().includes(query) ||
        bus.routeName.toLowerCase().includes(query) ||
        bus.nextStop.name.toLowerCase().includes(query)
    );
  }, [buses, searchQuery]);

  // Filter routes based on search query
  const filteredRoutes = React.useMemo(() => {
    if (!searchQuery) return routes;
    const query = searchQuery.toLowerCase();
    return routes.filter(
      (route) =>
        route.routeNumber.toLowerCase().includes(query) ||
        route.routeName.toLowerCase().includes(query) ||
        route.source.toLowerCase().includes(query) ||
        route.destination.toLowerCase().includes(query)
    );
  }, [routes, searchQuery]);

  // Update preferences
  const updatePreferences = (prefs: Partial<UserPreferences>) => {
    setPreferences((prev) => ({ ...prev, ...prefs }));
  };

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setBuses((prev) =>
        prev.map((bus) => ({
          ...bus,
          // Simulate slight movement
          currentLocation: {
            ...bus.currentLocation,
            lat: bus.currentLocation.lat + (Math.random() - 0.5) * 0.001,
            lng: bus.currentLocation.lng + (Math.random() - 0.5) * 0.001,
          },
          lastUpdated: new Date(),
        }))
      );
    }, 10000); // Update every 10 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <AppContext.Provider
      value={{
        buses,
        routes,
        isLoading,
        error,
        selectedBus,
        setSelectedBus,
        selectedRoute,
        setSelectedRoute,
        preferences,
        updatePreferences,
        searchQuery,
        setSearchQuery,
        filteredBuses,
        filteredRoutes,
        activeTab,
        setActiveTab,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
