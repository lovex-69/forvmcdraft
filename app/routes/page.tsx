'use client';

import { useState } from 'react';
import { AppProvider, useApp } from '@/context/AppContext';
import { Header, BottomNavigation, PageWrapper } from '@/components/Layout';
import { SearchBar } from '@/components/Forms';
import { RouteCard, RouteDetailsCard } from '@/components/Cards';
import { Route } from '@/types';
import { cn } from '@/utils/cn';
import { PageLoading } from '@/components/Common/Loading';

function RoutesContent() {
  const { routes, filteredRoutes, isLoading, searchQuery, setSearchQuery } = useApp();
  const [selectedRoute, setSelectedRoute] = useState<Route | null>(null);
  const [filter, setFilter] = useState<'all' | 'frequent' | 'nearby'>('all');

  // Filter routes
  const displayRoutes = filteredRoutes.filter((route) => {
    if (filter === 'frequent') {
      // Show routes with high frequency (low interval)
      return route.operatingHours.frequency <= 20;
    }
    return true;
  });

  if (isLoading) {
    return <PageLoading />;
  }

  return (
    <>
      <Header title="Routes & Schedule" showSettings={false} />

      <div className="p-4 space-y-4 md:ml-64">
        {/* Search */}
        <SearchBar
          placeholder="Search routes (e.g. 101, GTPL, Sama)..."
          value={searchQuery}
          onChange={setSearchQuery}
        />

        {/* Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {(['all', 'frequent', 'nearby'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                'px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors',
                filter === f
                  ? 'bg-[#003DA5] text-white'
                  : 'bg-white border border-[#E0E0E0] text-[#666666] hover:bg-[#F5F5F5]'
              )}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* Selected route details */}
        {selectedRoute && (
          <div className="bg-white rounded-xl p-4 border border-[#E0E0E0]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-[#1A1A1A]">Route Details</h3>
              <button
                onClick={() => setSelectedRoute(null)}
                className="text-sm text-[#999999] hover:text-[#1A1A1A]"
              >
                Close
              </button>
            </div>
            <RouteDetailsCard route={selectedRoute} />

            {/* Stops list */}
            <div className="mt-4">
              <h4 className="font-semibold text-[#1A1A1A] mb-3">Stops</h4>
              <div className="space-y-2">
                {selectedRoute.stops.slice(0, 5).map((stop, index) => (
                  <div key={stop.id} className="flex items-center gap-3 p-2">
                    <div className="w-6 h-6 rounded-full bg-[#E8F0FF] flex items-center justify-center text-xs font-medium text-[#003DA5]">
                      {stop.sequence}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-[#1A1A1A]">{stop.name}</p>
                      <p className="text-xs text-[#999999]">
                        {stop.distance} km from start
                      </p>
                    </div>
                    <span className="text-sm text-[#666666]">{stop.estimatedTime}</span>
                  </div>
                ))}
                {selectedRoute.stops.length > 5 && (
                  <p className="text-sm text-[#999999] text-center py-2">
                    +{selectedRoute.stops.length - 5} more stops
                  </p>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="mt-4 flex gap-2">
              <button className="flex-1 py-2 bg-[#E8F0FF] text-[#003DA5] rounded-lg font-medium hover:bg-[#D0E0FF] transition-colors">
                Set Reminder
              </button>
              <button className="flex-1 py-2 bg-[#003DA5] text-white rounded-lg font-medium hover:bg-[#002D7A] transition-colors">
                Share
              </button>
            </div>
          </div>
        )}

        {/* Routes list */}
        <div className="space-y-3">
          <h3 className="font-semibold text-[#1A1A1A]">
            All Routes ({displayRoutes.length})
          </h3>

          {displayRoutes.map((route) => (
            <RouteCard
              key={route.id}
              route={route}
              onClick={() => setSelectedRoute(route)}
            />
          ))}

          {displayRoutes.length === 0 && (
            <div className="text-center py-12 bg-white rounded-xl border border-[#E0E0E0]">
              <p className="text-[#999999]">No routes found</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function RoutesPage() {
  return (
    <PageWrapper>
      <RoutesContent />
      <BottomNavigation />
    </PageWrapper>
  );
}

export default function RoutesLayout() {
  return (
    <AppProvider>
      <RoutesPage />
    </AppProvider>
  );
}
