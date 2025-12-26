'use client';

import { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'main' | 'section';
}

export function Container({
  children,
  className,
  as: Component = 'div',
}: ContainerProps) {
  return (
    <Component className={cn('max-w-7xl mx-auto px-4', className)}>
      {children}
    </Component>
  );
}

// Page wrapper with proper spacing
interface PageWrapperProps {
  children: ReactNode;
  className?: string;
  hasBottomNav?: boolean;
}

export function PageWrapper({
  children,
  className,
  hasBottomNav = true,
}: PageWrapperProps) {
  return (
    <main
      className={cn(
        'min-h-screen bg-[#F5F5F5]',
        hasBottomNav && 'pb-20 md:pb-0 md:ml-64',
        className
      )}
    >
      {children}
    </main>
  );
}
