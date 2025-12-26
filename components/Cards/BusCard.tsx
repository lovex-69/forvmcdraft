'use client';

import { ChevronRight, Clock, MapPin, Users } from 'lucide-react';
import { Bus } from '@/types';
import { RouteBadge } from '@/components/Common/Badge';
import { formatTime, getOccupancyPercentage } from '@/utils/helpers';
import { cn } from '@/utils/cn';

interface BusCardProps {
  bus: Bus;
  onClick?: () => void;
  isSelected?: boolean;
}

export function BusCard({ bus, onClick, isSelected }: BusCardProps) {
  const occupancyPercentage = getOccupancyPercentage(
    bus.occupancy.current,
    bus.occupancy.capacity
  );

  return (
    <div
      onClick={onClick}
      className={cn(
        'bg-white border rounded-lg p-4 cursor-pointer transition-all',
        'hover:shadow-md',
        isSelected ? 'border-[#003DA5] ring-2 ring-[#003DA5] ring-opacity-20' : 'border-[#E0E0E0]',
        'active:scale-[0.98]'
      )}
    >
      <div className="flex items-start gap-3">
        <RouteBadge
          routeNumber={bus.routeNumber}
          status={bus.status === 'delayed' ? 'delayed' : 'active'}
        />

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-[#1A1A1A] truncate">{bus.routeName}</h3>
            <ChevronRight className="h-5 w-5 text-[#999999] flex-shrink-0" />
          </div>

          <div className="mt-2 space-y-1">
            <div className="flex items-center gap-2 text-sm text-[#666666]">
              <Clock className="h-4 w-4 flex-shrink-0" />
              <span>
                {bus.status === 'delayed' ? (
                  <span className="text-[#FF9500]">Delayed by {bus.delay} min</span>
                ) : (
                  <span>ETA: {formatTime(bus.nextStop.eta)}</span>
                )}
              </span>
            </div>

            <div className="flex items-center gap-2 text-sm text-[#666666]">
              <MapPin className="h-4 w-4 flex-shrink-0" />
              <span className="truncate">Next: {bus.nextStop.name}</span>
            </div>

            <div className="flex items-center gap-2 text-sm text-[#666666]">
              <Users className="h-4 w-4 flex-shrink-0" />
              <span>
                {occupancyPercentage}% occupied ({bus.occupancy.current}/{bus.occupancy.capacity})
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Compact version for lists
interface BusCardCompactProps {
  bus: Bus;
  onClick?: () => void;
}

export function BusCardCompact({ bus, onClick }: BusCardCompactProps) {
  return (
    <div
      onClick={onClick}
      className="flex items-center gap-3 p-3 bg-white border border-[#E0E0E0] rounded-lg cursor-pointer hover:bg-[#F5F5F5] transition-colors"
    >
      <RouteBadge routeNumber={bus.routeNumber} />

      <div className="flex-1 min-w-0">
        <p className="font-medium text-[#1A1A1A] truncate">{bus.routeNumber}</p>
        <p className="text-xs text-[#999999] truncate">{bus.routeName}</p>
      </div>

      <div className="text-right">
        <p className="text-sm font-medium text-[#1A1A1A]">{formatTime(bus.nextStop.eta)}</p>
        <p className="text-xs text-[#999999]">{bus.nextStop.name}</p>
      </div>
    </div>
  );
}
