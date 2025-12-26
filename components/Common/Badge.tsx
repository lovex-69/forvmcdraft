'use client';

import { cn } from '@/utils/cn';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
  size?: 'sm' | 'md';
  className?: string;
}

export function Badge({
  children,
  variant = 'default',
  size = 'md',
  className,
}: BadgeProps) {
  const variants = {
    default: 'bg-[#F5F5F5] text-[#1A1A1A]',
    success: 'bg-[#E8F5E9] text-[#1B7D3F]',
    warning: 'bg-[#FFF3E0] text-[#CC7700]',
    error: 'bg-[#FDECEA] text-[#E74C3C]',
    info: 'bg-[#E8F0FF] text-[#003DA5]',
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center font-medium rounded-full',
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </span>
  );
}

// Route badge component
interface RouteBadgeProps {
  routeNumber: string;
  status?: 'active' | 'delayed';
  className?: string;
}

export function RouteBadge({ routeNumber, status = 'active', className }: RouteBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center justify-center',
        'w-10 h-10 rounded-lg font-bold text-sm',
        status === 'delayed' ? 'bg-[#FFF3E0] text-[#FF9500]' : 'bg-[#2ECC71] text-white',
        className
      )}
    >
      {routeNumber}
    </span>
  );
}
