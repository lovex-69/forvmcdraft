'use client';

import { useState } from 'react';
import { X, Bell, Share2, MessageSquare, MapPin, Clock, Users, AlertTriangle } from 'lucide-react';
import { Bus } from '@/types';
import { RouteBadge } from '@/components/Common/Badge';
import { Button } from '@/components/Common/Button';
import { formatTime, getOccupancyPercentage } from '@/utils/helpers';

interface BusDetailsCardProps {
  bus: Bus;
  onClose?: () => void;
  onSetAlert?: () => void;
  onShare?: () => void;
  onFeedback?: () => void;
}

export function BusDetailsCard({
  bus,
  onClose,
  onSetAlert,
  onShare,
  onFeedback,
}: BusDetailsCardProps) {
  const [showNextStops, setShowNextStops] = useState(true);
  const occupancyPercentage = getOccupancyPercentage(
    bus.occupancy.current,
    bus.occupancy.capacity
  );

  return (
    <div className="bg-white rounded-t-2xl md:rounded-xl shadow-xl overflow-hidden">
      {/* Drag handle (mobile) */}
      <div className="md:hidden flex justify-center py-2">
        <div className="w-12 h-1 bg-[#E0E0E0] rounded-full" />
      </div>

      <div className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <RouteBadge
              routeNumber={bus.routeNumber}
              status={bus.status === 'delayed' ? 'delayed' : 'active'}
            />
            <div>
              <h3 className="font-semibold text-[#1A1A1A]">{bus.routeName}</h3>
              <p className="text-sm text-[#999999]">Bus: {bus.id}</p>
            </div>
          </div>
          {onClose && (
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-5 w-5" />
            </Button>
          )}
        </div>

        {/* Status */}
        {bus.status === 'delayed' && (
          <div className="mt-3 flex items-center gap-2 p-3 bg-[#FFF3E0] rounded-lg">
            <AlertTriangle className="h-5 w-5 text-[#FF9500]" />
            <span className="text-sm text-[#CC7700]">
              Running {bus.delay} minutes behind schedule
            </span>
          </div>
        )}

        {/* Current Info */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="p-3 bg-[#F5F5F5] rounded-lg">
            <div className="flex items-center gap-2 text-[#666666] mb-1">
              <MapPin className="h-4 w-4" />
              <span className="text-xs">Current Location</span>
            </div>
            <p className="font-medium text-[#1A1A1A] text-sm">LIC Crossing</p>
          </div>

          <div className="p-3 bg-[#F5F5F5] rounded-lg">
            <div className="flex items-center gap-2 text-[#666666] mb-1">
              <Clock className="h-4 w-4" />
              <span className="text-xs">ETA to Next Stop</span>
            </div>
            <p className="font-medium text-[#1A1A1A] text-sm">
              {bus.nextStop.distance < 1000
                ? `${bus.nextStop.distance}m`
                : `${(bus.nextStop.distance / 1000).toFixed(1)}km`}
            </p>
          </div>
        </div>

        {/* Occupancy */}
        <div className="mt-4 p-3 bg-[#F5F5F5] rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 text-[#666666]">
              <Users className="h-4 w-4" />
              <span className="text-sm">Occupancy</span>
            </div>
            <span className="text-sm font-medium text-[#1A1A1A]">
              {bus.occupancy.current} / {bus.occupancy.capacity}
            </span>
          </div>
          <div className="w-full h-2 bg-[#E0E0E0] rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${
                occupancyPercentage >= 90
                  ? 'bg-[#E74C3C]'
                  : occupancyPercentage >= 70
                  ? 'bg-[#FF9500]'
                  : 'bg-[#2ECC71]'
              }`}
              style={{ width: `${occupancyPercentage}%` }}
            />
          </div>
        </div>

        {/* Next Stops */}
        <div className="mt-4">
          <button
            onClick={() => setShowNextStops(!showNextStops)}
            className="flex items-center justify-between w-full py-2 text-left"
          >
            <h4 className="font-semibold text-[#1A1A1A]">Next Stops</h4>
            <span className="text-sm text-[#666666]">
              {showNextStops ? 'Hide' : 'Show'}
            </span>
          </button>

          {showNextStops && (
            <div className="space-y-2 mt-2">
              {/* Current stop */}
              <div className="flex items-center gap-3 p-2 bg-[#E8F5E9] rounded-lg">
                <div className="w-6 h-6 rounded-full bg-[#2ECC71] flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-white" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-[#1B7D3F]">Current Stop</p>
                  <p className="text-xs text-[#666666]">
                    #{bus.currentStop} on route
                  </p>
                </div>
              </div>

              {/* Next stops */}
              <div className="flex items-center gap-3 p-2">
                <div className="flex flex-col items-center">
                  <div className="w-2 h-2 rounded-full bg-[#999999]" />
                  <div className="w-0.5 h-4 bg-[#E0E0E0]" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-[#1A1A1A]">{bus.nextStop.name}</p>
                  <p className="text-xs text-[#666666]">
                    ETA: {formatTime(bus.nextStop.eta)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-2">
                <div className="w-6 h-6 rounded-full border-2 border-[#999999] flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#999999]" />
                </div>
                <p className="text-sm text-[#666666]">More stops ahead...</p>
              </div>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="mt-4 flex gap-2">
          <Button
            variant="primary"
            size="lg"
            className="flex-1"
            leftIcon={<Bell className="h-4 w-4" />}
            onClick={onSetAlert}
          >
            Set Alert
          </Button>
          <Button
            variant="outline"
            size="lg"
            leftIcon={<Share2 className="h-4 w-4" />}
            onClick={onShare}
          >
            Share
          </Button>
          <Button
            variant="ghost"
            size="lg"
            leftIcon={<MessageSquare className="h-4 w-4" />}
            onClick={onFeedback}
          >
            Feedback
          </Button>
        </div>
      </div>
    </div>
  );
}
