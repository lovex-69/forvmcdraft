'use client';

import { useState, useEffect } from 'react';
import { Map, List, Filter } from 'lucide-react';
import { AppProvider, useApp } from '@/context/AppContext';
import { Header, BottomNavigation, PageWrapper } from '@/components/Layout';
import { SearchBar } from '@/components/Forms';
import { MapView, BusMarker } from '@/components/Map';
import { BusCard, BusDetailsCard } from '@/components/Cards';
import { Button } from '@/components/Common/Button';
import { PageLoading } from '@/components/Common/Loading';
import { cn } from '@/utils/cn';

function LiveTrackingContent() {
  const {
    buses,
    filteredBuses,
    isLoading,
    selectedBus,
    setSelectedBus,
    searchQuery,
    setSearchQuery,
  } = useApp();

  const [showBusList, setShowBusList] = useState(true);
  const [filter, setFilter] = useState<'all' | 'active' | 'delayed'>('all');

  // Filter buses
  const displayBuses = filteredBuses.filter((bus) => {
    if (filter === 'active') return bus.status === 'active';
    if (filter === 'delayed') return bus.status === 'delayed';
    return true;
  });

  if (isLoading) {
    return <PageLoading />;
  }

  return (
    <>
      <Header title="Live Tracking" showMenu={false} showSettings={false} />

      <div className="flex flex-col h-[calc(100vh-56px)] md:h-screen md:ml-64">
        {/* Top section - Map */}
        <div className="flex-1 relative min-h-[50vh]">
          <MapView
            buses={buses}
            selectedBus={selectedBus}
            onBusSelect={setSelectedBus}
            className="w-full h-full"
          />

          {/* Search bar overlay */}
          <div className="absolute top-4 left-4 right-4 z-10">
            <SearchBar
              placeholder="Search by route or stop..."
              value={searchQuery}
              onChange={setSearchQuery}
            />
          </div>
        </div>

        {/* Bottom section - Bus list */}
        <div
          className={cn(
            'bg-white border-t border-[#E0E0E0] transition-all duration-300',
            showBusList ? 'h-[40vh]' : 'h-14'
          )}
        >
          {/* Toggle handle */}
          <button
            onClick={() => setShowBusList(!showBusList)}
            className="w-full py-2 flex items-center justify-center border-b border-[#E0E0E0]"
          >
            <div className="w-12 h-1 bg-[#E0E0E0] rounded-full" />
          </button>

          {showBusList && (
            <div className="h-[calc(100%-8px)] overflow-auto p-4 space-y-3">
              {/* Filters */}
              <div className="flex items-center gap-2 mb-2">
                <Filter className="h-4 w-4 text-[#666666]" />
                <div className="flex gap-2">
                  {(['all', 'active', 'delayed'] as const).map((f) => (
                    <button
                      key={f}
                      onClick={() => setFilter(f)}
                      className={cn(
                        'px-3 py-1 rounded-full text-sm font-medium transition-colors',
                        filter === f
                          ? 'bg-[#003DA5] text-white'
                          : 'bg-[#F5F5F5] text-[#666666] hover:bg-[#E0E0E0]'
                      )}
                    >
                      {f.charAt(0).toUpperCase() + f.slice(1)}
                    </button>
                  ))}
                </div>
                <span className="text-sm text-[#999999] ml-auto">
                  {displayBuses.length} buses
                </span>
              </div>

              {/* Bus cards */}
              <div className="space-y-3">
                {displayBuses.map((bus) => (
                  <BusCard
                    key={bus.id}
                    bus={bus}
                    onClick={() => setSelectedBus(bus)}
                    isSelected={selectedBus?.id === bus.id}
                  />
                ))}

                {displayBuses.length === 0 && (
                  <div className="text-center py-8">
                    <p className="text-[#999999]">No buses found</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bus details bottom sheet */}
      {selectedBus && (
        <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden">
          <div className="mx-4 mb-4">
            <BusDetailsCard
              bus={selectedBus}
              onClose={() => setSelectedBus(null)}
            />
          </div>
        </div>
      )}

      {/* Desktop bus details panel */}
      {selectedBus && (
        <div className="hidden md:block fixed bottom-4 right-4 z-40 w-80">
          <BusDetailsCard
            bus={selectedBus}
            onClose={() => setSelectedBus(null)}
          />
        </div>
      )}
    </>
  );
}

function LiveTrackingPage() {
  return (
    <PageWrapper hasBottomNav={false}>
      <LiveTrackingContent />
      <BottomNavigation />
    </PageWrapper>
  );
}

export default function HomePage() {
  return (
    <AppProvider>
      <LiveTrackingPage />
    </AppProvider>
  );
}
