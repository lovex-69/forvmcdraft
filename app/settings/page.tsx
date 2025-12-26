'use client';

import { useState } from 'react';
import {
  Bell,
  Moon,
  Globe,
  Info,
  ChevronRight,
  ToggleLeft,
  ToggleRight,
} from 'lucide-react';
import { AppProvider, useApp } from '@/context/AppContext';
import { Header, BottomNavigation, PageWrapper } from '@/components/Layout';
import { PageLoading } from '@/components/Common/Loading';
import { cn } from '@/utils/cn';

type Language = 'english' | 'gujarati' | 'hindi';
type Theme = 'light' | 'dark';

interface SettingsItemProps {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  onClick?: () => void;
  rightElement?: React.ReactNode;
  danger?: boolean;
}

function SettingsItem({
  icon,
  title,
  subtitle,
  onClick,
  rightElement,
  danger,
}: SettingsItemProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full flex items-center gap-4 p-4 bg-white border border-[#E0E0E0] rounded-lg',
        'hover:bg-[#F5F5F5] transition-colors text-left',
        danger && 'text-[#E74C3C]'
      )}
    >
      <div
        className={cn(
          'w-10 h-10 rounded-full flex items-center justify-center',
          danger ? 'bg-[#FDECEA]' : 'bg-[#E8F0FF]'
        )}
      >
        <span
          className={cn(danger ? 'text-[#E74C3C]' : 'text-[#003DA5]')}
        >
          {icon}
        </span>
      </div>
      <div className="flex-1">
        <p className={cn('font-medium', danger ? 'text-[#E74C3C]' : 'text-[#1A1A1A]')}>
          {title}
        </p>
        {subtitle && (
          <p className="text-sm text-[#999999]">{subtitle}</p>
        )}
      </div>
      {rightElement || <ChevronRight className="h-5 w-5 text-[#999999]" />}
    </button>
  );
}

function SettingsContent() {
  const { preferences, updatePreferences } = useApp();
  const isLoading = false; // Add loading state if needed

  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState(false);

  const languages = [
    { value: 'english', label: 'English' },
    { value: 'gujarati', label: 'Gujarati' },
    { value: 'hindi', label: 'Hindi' },
  ];

  if (isLoading) {
    return <PageLoading />;
  }

  return (
    <>
      <Header title="Settings" showSettings={false} />

      <div className="p-4 space-y-4 md:ml-64">
        {/* Notifications */}
        <div className="bg-white rounded-xl p-4 border border-[#E0E0E0]">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="h-5 w-5 text-[#003DA5]" />
            <h2 className="text-lg font-semibold text-[#1A1A1A]">Notifications</h2>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between py-2">
              <div>
                <p className="font-medium text-[#1A1A1A]">Push Notifications</p>
                <p className="text-sm text-[#999999]">
                  Receive alerts for bus arrivals and delays
                </p>
              </div>
              <button
                onClick={() =>
                  updatePreferences({
                    notificationsEnabled: !preferences.notificationsEnabled,
                  })
                }
              >
                {preferences.notificationsEnabled ? (
                  <ToggleRight className="h-8 w-8 text-[#2ECC71]" />
                ) : (
                  <ToggleLeft className="h-8 w-8 text-[#999999]" />
                )}
              </button>
            </div>

            <div className="flex items-center justify-between py-2 border-t border-[#E0E0E0]">
              <div>
                <p className="font-medium text-[#1A1A1A]">Delay Alerts</p>
                <p className="text-sm text-[#999999]">
                  Get notified when your bus is delayed
                </p>
              </div>
              <ToggleRight className="h-8 w-8 text-[#2ECC71]" />
            </div>

            <div className="flex items-center justify-between py-2 border-t border-[#E0E0E0]">
              <div>
                <p className="font-medium text-[#1A1A1A]">Service Updates</p>
                <p className="text-sm text-[#999999]">
                  News about routes and schedules
                </p>
              </div>
              <ToggleRight className="h-8 w-8 text-[#2ECC71]" />
            </div>
          </div>
        </div>

        {/* Appearance */}
        <div className="bg-white rounded-xl p-4 border border-[#E0E0E0]">
          <div className="flex items-center gap-2 mb-4">
            <Moon className="h-5 w-5 text-[#003DA5]" />
            <h2 className="text-lg font-semibold text-[#1A1A1A]">Appearance</h2>
          </div>

          <div className="space-y-3">
            <button
              onClick={() =>
                updatePreferences({
                  theme: preferences.theme === 'dark' ? 'light' : 'dark',
                })
              }
              className="w-full flex items-center justify-between p-3 bg-[#F5F5F5] rounded-lg"
            >
              <div className="flex items-center gap-3">
                <Moon className="h-5 w-5 text-[#666666]" />
                <span className="font-medium text-[#1A1A1A]">Dark Mode</span>
              </div>
              <span className="text-sm text-[#666666] capitalize">
                {preferences.theme}
              </span>
            </button>
          </div>
        </div>

        {/* Language */}
        <div className="bg-white rounded-xl p-4 border border-[#E0E0E0]">
          <div className="flex items-center gap-2 mb-4">
            <Globe className="h-5 w-5 text-[#003DA5]" />
            <h2 className="text-lg font-semibold text-[#1A1A1A]">Language</h2>
          </div>

          <div className="space-y-2">
            {languages.map((lang) => (
              <button
                key={lang.value}
                onClick={() =>
                  updatePreferences({ language: lang.value as Language })
                }
                className={cn(
                  'w-full flex items-center justify-between p-3 rounded-lg transition-colors',
                  preferences.language === lang.value
                    ? 'bg-[#E8F0FF] border border-[#003DA5]'
                    : 'bg-[#F5F5F5] hover:bg-[#E0E0E0]'
                )}
              >
                <span
                  className={cn(
                    'font-medium',
                    preferences.language === lang.value
                      ? 'text-[#003DA5]'
                      : 'text-[#1A1A1A]'
                  )}
                >
                  {lang.label}
                </span>
                {preferences.language === lang.value && (
                  <div className="w-4 h-4 rounded-full bg-[#003DA5]" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* About */}
        <div className="bg-white rounded-xl p-4 border border-[#E0E0E0]">
          <div className="flex items-center gap-2 mb-4">
            <Info className="h-5 w-5 text-[#003DA5]" />
            <h2 className="text-lg font-semibold text-[#1A1A1A]">About</h2>
          </div>

          <div className="space-y-3">
            <SettingsItem
              icon={<Info className="h-5 w-5" />}
              title="About App"
              subtitle="Version 1.0.0"
              onClick={() => setShowAboutModal(true)}
            />

            <SettingsItem
              icon={<Globe className="h-5 w-5" />}
              title="Privacy Policy"
              onClick={() => {}}
            />

            <SettingsItem
              icon={<Info className="h-5 w-5" />}
              title="Terms of Service"
              onClick={() => {}}
            />

            <SettingsItem
              icon={<Info className="h-5 w-5" />}
              title="Open Source Licenses"
              onClick={() => {}}
            />
          </div>
        </div>

        {/* App info */}
        <div className="text-center py-4 text-sm text-[#999999]">
          <p>Vadodara City Bus MVP</p>
          <p className="mt-1">Designed for daily commuters</p>
        </div>
      </div>

      {/* About modal */}
      <div
        className={cn(
          'fixed inset-0 z-50 flex items-center justify-center bg-black/50',
          showAboutModal ? '' : 'pointer-events-none opacity-0'
        )}
        onClick={() => setShowAboutModal(false)}
      >
        <div
          className={cn(
            'bg-white rounded-xl p-6 mx-4 max-w-sm w-full transform transition-all',
            showAboutModal ? 'scale-100' : 'scale-95'
          )}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="text-center">
            <div className="w-16 h-16 bg-[#003DA5] rounded-xl flex items-center justify-center mx-auto mb-4">
              <Globe className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-[#1A1A1A]">
              Vadodara City Bus
            </h3>
            <p className="text-sm text-[#999999] mt-1">Version 1.0.0</p>

            <p className="text-sm text-[#666666] mt-4">
              An official application for tracking Vadodara city buses in
              real-time. Built for daily commuters.
            </p>

            <div className="mt-6 pt-4 border-t border-[#E0E0E0]">
              <p className="text-xs text-[#999999]">
                Powered by GSRTC (Gujarat State Road Transport Corporation)
              </p>
            </div>

            <button
              onClick={() => setShowAboutModal(false)}
              className="mt-4 w-full py-2 bg-[#003DA5] text-white rounded-lg font-medium hover:bg-[#002D7A] transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

function SettingsPage() {
  return (
    <PageWrapper>
      <SettingsContent />
      <BottomNavigation />
    </PageWrapper>
  );
}

export default function SettingsLayout() {
  return (
    <AppProvider>
      <SettingsPage />
    </AppProvider>
  );
}
