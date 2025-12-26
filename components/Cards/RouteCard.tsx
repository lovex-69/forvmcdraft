'use client';

import { Clock, MapPin, Timer } from 'lucide-react';
import { Route } from '@/types';
import { Badge } from '@/components/Common/Badge';
import { formatTime } from '@/utils/helpers';

interface RouteCardProps {
  route: Route;
  onClick?: () => void;
  variant?: 'default' | 'compact';
}

export function RouteCard({ route, onClick, variant = 'default' }: RouteCardProps) {
  const firstBus = route.operatingHours.firstBus;
  const lastBus = route.operatingHours.lastBus;

  if (variant === 'compact') {
    return (
      <div
        onClick={onClick}
        className="flex items-center gap-3 p-3 bg-white border border-[#E0E0E0] rounded-lg cursor-pointer hover:bg-[#F5F5F5] transition-colors"
      >
        <div className="flex items-center justify-center w-10 h-10 bg-[#2ECC71] rounded-lg font-bold text-white">
          {route.routeNumber}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-medium text-[#1A1A1A] truncate">{route.routeName}</p>
          <p className="text-xs text-[#999999]">{route.distance} km • {route.stops.length} stops</p>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={onClick}
      className="bg-white border border-[#E0E0E0] rounded-lg p-4 cursor-pointer hover:shadow-md transition-all active:scale-[0.98]"
    >
      <div className="flex items-start gap-3">
        <div className="flex items-center justify-center w-12 h-12 bg-[#2ECC71] rounded-lg font-bold text-white text-lg">
          {route.routeNumber}
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-[#1A1A1A]">{route.routeName}</h3>

          <div className="mt-3 space-y-2">
            <div className="flex items-center gap-2 text-sm text-[#666666]">
              <Clock className="h-4 w-4 flex-shrink-0" />
              <span>
                First: {formatTime(firstBus)} | Last: {formatTime(lastBus)}
              </span>
            </div>

            <div className="flex items-center gap-2 text-sm text-[#666666]">
              <Timer className="h-4 w-4 flex-shrink-0" />
              <span>Every {route.operatingHours.frequency} min</span>
            </div>

            <div className="flex items-center gap-2 text-sm text-[#666666]">
              <MapPin className="h-4 w-4 flex-shrink-0" />
              <span>{route.distance} km • {route.stops.length} stops</span>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-2">
            <Badge variant="info">{route.activeFleet} buses active</Badge>
            <Badge variant="success">₹{route.fare.base} starting fare</Badge>
          </div>
        </div>
      </div>
    </div>
  );
}

// Detailed route card for route details page
interface RouteDetailsCardProps {
  route: Route;
}

export function RouteDetailsCard({ route }: RouteDetailsCardProps) {
  return (
    <div className="bg-white border border-[#E0E0E0] rounded-lg overflow-hidden">
      <div className="p-4 border-b border-[#E0E0E0]">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-14 h-14 bg-[#2ECC71] rounded-lg font-bold text-white text-xl">
            {route.routeNumber}
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#1A1A1A]">{route.routeName}</h2>
            <p className="text-sm text-[#666666]">
              {route.source} to {route.destination}
            </p>
          </div>
        </div>
      </div>

      <div className="p-4 grid grid-cols-3 gap-4 border-b border-[#E0E0E0]">
        <div className="text-center">
          <p className="text-2xl font-bold text-[#003DA5]">{route.distance}</p>
          <p className="text-xs text-[#999999]">Kilometers</p>
        </div>
        <div className="text-center border-l border-r border-[#E0E0E0]">
          <p className="text-2xl font-bold text-[#003DA5]">{route.stops.length}</p>
          <p className="text-xs text-[#999999]">Stops</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-[#003DA5]">{route.activeFleet}</p>
          <p className="text-xs text-[#999999]">Buses</p>
        </div>
      </div>

      <div className="p-4 space-y-3">
        <h3 className="font-semibold text-[#1A1A1A]">Operating Hours</h3>
        <div className="flex items-center justify-between text-sm">
          <span className="text-[#666666]">First Bus</span>
          <span className="font-medium text-[#1A1A1A]">{formatTime(route.operatingHours.firstBus)}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-[#666666]">Last Bus</span>
          <span className="font-medium text-[#1A1A1A]">{formatTime(route.operatingHours.lastBus)}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-[#666666]">Frequency</span>
          <span className="font-medium text-[#1A1A1A]">Every {route.operatingHours.frequency} minutes</span>
        </div>
      </div>
    </div>
  );
}
