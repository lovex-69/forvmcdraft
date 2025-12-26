'use client';

import { Menu, Settings, Bus } from 'lucide-react';
import { Button } from '@/components/Common/Button';

interface HeaderProps {
  title?: string;
  showMenu?: boolean;
  showSettings?: boolean;
  onMenuClick?: () => void;
  onSettingsClick?: () => void;
}

export function Header({
  title = 'Vadodara City Bus',
  showMenu = false,
  showSettings = false,
  onMenuClick,
  onSettingsClick,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 h-14 bg-white border-b border-[#E0E0E0]">
      <div className="flex items-center justify-between h-full px-4">
        <div className="flex items-center gap-3">
          {showMenu && (
            <Button variant="ghost" size="sm" onClick={onMenuClick}>
              <Menu className="h-5 w-5" />
            </Button>
          )}
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-8 h-8 bg-[#003DA5] rounded-lg">
              <Bus className="h-5 w-5 text-white" />
            </div>
            <h1 className="text-lg font-bold text-[#1A1A1A]">{title}</h1>
          </div>
        </div>

        {showSettings && (
          <Button variant="ghost" size="sm" onClick={onSettingsClick}>
            <Settings className="h-5 w-5" />
          </Button>
        )}
      </div>
    </header>
  );
}
