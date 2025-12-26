'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  Map,
  Route,
  DollarSign,
  MessageSquare,
  Settings,
  Menu,
} from 'lucide-react';
import { cn } from '@/utils/cn';

const navItems = [
  { href: '/', icon: Map, label: 'Live' },
  { href: '/routes', icon: Route, label: 'Routes' },
  { href: '/fare', icon: DollarSign, label: 'Fare' },
  { href: '/grievance', icon: MessageSquare, label: 'Help' },
  { href: '/settings', icon: Settings, label: 'Settings' },
];

interface BottomNavigationProps {
  onMenuClick?: () => void;
}

export function BottomNavigation({ onMenuClick }: BottomNavigationProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white border-t border-[#E0E0E0]">
        <div className="flex items-center justify-around h-16">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex flex-col items-center justify-center flex-1 h-full gap-1 transition-colors',
                  isActive ? 'text-[#003DA5]' : 'text-[#999999] hover:text-[#1A1A1A]'
                )}
              >
                <item.icon className={cn('h-5 w-5', isActive && 'fill-current')} />
                <span className="text-xs font-medium">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Desktop/Tablet Sidebar Navigation */}
      <aside className="hidden md:flex flex-col w-64 h-screen bg-white border-r border-[#E0E0E0] sticky top-0">
        <div className="flex items-center gap-3 p-4 border-b border-[#E0E0E0]">
          <div className="flex items-center justify-center w-10 h-10 bg-[#003DA5] rounded-lg">
            <Map className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-xl font-bold text-[#1A1A1A]">Vadodara City Bus</h1>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors',
                  isActive
                    ? 'bg-[#E8F0FF] text-[#003DA5]'
                    : 'text-[#666666] hover:bg-[#F5F5F5] hover:text-[#1A1A1A]'
                )}
              >
                <item.icon className={cn('h-5 w-5', isActive && 'fill-current')} />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[#E0E0E0]">
          <button
            onClick={onMenuClick}
            className="flex items-center gap-3 w-full px-4 py-3 text-left text-[#666666] hover:bg-[#F5F5F5] rounded-lg transition-colors"
          >
            <Menu className="h-5 w-5" />
            <span className="font-medium">More Options</span>
          </button>
        </div>
      </aside>
    </>
  );
}
