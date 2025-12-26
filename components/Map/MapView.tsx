'use client';

import { useEffect, useRef, useState } from 'react';
import { Bus } from '@/types';
import { cn } from '@/utils/cn';

interface MapViewProps {
  buses: Bus[];
  selectedBus: Bus | null;
  onBusSelect?: (bus: Bus) => void;
  className?: string;
}

// Simple map placeholder component
// In production, this would use Mapbox GL JS or Google Maps API
export function MapView({ buses, selectedBus, onBusSelect, className }: MapViewProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  useEffect(() => {
    // Simulate map loading
    const timer = setTimeout(() => setMapLoaded(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      ref={mapRef}
      className={cn(
        'relative w-full h-full min-h-[300px] bg-[#E8F0FF] rounded-lg overflow-hidden',
        className
      )}
    >
      {/* Map placeholder background */}
      <div className="absolute inset-0 bg-[#E8F0FF]">
        {/* Grid pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-20">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="#003DA5"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* Vadodara city placeholder */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <p className="text-[#003DA5] font-medium mb-2">Vadodara City Map</p>
            <p className="text-sm text-[#666666]">Interactive map would load here</p>
            <p className="text-xs text-[#999999] mt-1">
              Integrate Mapbox GL JS or Google Maps API
            </p>
          </div>
        </div>

        {/* Bus markers simulation */}
        {mapLoaded && buses.map((bus) => (
          <button
            key={bus.id}
            onClick={() => onBusSelect?.(bus)}
            className={cn(
              'absolute transform -translate-x-1/2 -translate-y-1/2',
              'transition-transform duration-200',
              selectedBus?.id === bus.id ? 'scale-125 z-10' : 'scale-100 z-0'
            )}
            style={{
              left: `${30 + (bus.currentLocation.lng - 73.16) * 500}%`,
              top: `${30 + (22.35 - bus.currentLocation.lat) * 500}%`,
            }}
          >
            <div
              className={cn(
                'w-10 h-10 rounded-full flex items-center justify-center',
                'text-white font-bold text-sm shadow-lg',
                'hover:scale-110 transition-transform',
                bus.status === 'delayed' ? 'bg-[#FF9500]' : 'bg-[#2ECC71]'
              )}
            >
              {bus.routeNumber}
            </div>
            {selectedBus?.id === bus.id && (
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-8 border-transparent border-t-[#1A1A1A]" />
            )}
          </button>
        ))}

        {/* User location marker */}
        <div
          className="absolute"
          style={{
            left: '50%',
            top: '50%',
          }}
        >
          <div className="relative">
            <div className="w-4 h-4 bg-[#003DA5] rounded-full border-2 border-white shadow-md" />
            <div className="absolute inset-0 w-4 h-4 bg-[#003DA5] rounded-full animate-ping opacity-50" />
          </div>
        </div>
      </div>

      {/* Map controls */}
      <div className="absolute bottom-4 right-4 flex flex-col gap-2">
        <button className="w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center hover:bg-[#F5F5F5] transition-colors">
          <span className="text-xl font-medium text-[#1A1A1A]">+</span>
        </button>
        <button className="w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center hover:bg-[#F5F5F5] transition-colors">
          <span className="text-xl font-medium text-[#1A1A1A]">−</span>
        </button>
      </div>

      {/* Map attribution */}
      <div className="absolute bottom-2 left-2 text-xs text-[#999999]">
        Vadodara City Bus • Live Tracking
      </div>
    </div>
  );
}

// Bus marker component for map
interface BusMarkerProps {
  bus: Bus;
  isSelected: boolean;
  onClick: () => void;
}

export function BusMarker({ bus, isSelected, onClick }: BusMarkerProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'absolute transform -translate-x-1/2 -translate-y-1/2',
        'transition-transform duration-200',
        isSelected ? 'scale-125 z-10' : 'scale-100 z-0'
      )}
    >
      <div
        className={cn(
          'w-10 h-10 rounded-full flex items-center justify-center',
          'text-white font-bold text-sm shadow-lg',
          'hover:scale-110 transition-transform',
          bus.status === 'delayed' ? 'bg-[#FF9500]' : 'bg-[#2ECC71]'
        )}
      >
        {bus.routeNumber}
      </div>
      {isSelected && (
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-8 border-transparent border-t-[#1A1A1A]" />
      )}
    </button>
  );
}
