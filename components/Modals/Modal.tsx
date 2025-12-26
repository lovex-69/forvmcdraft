'use client';

import { useEffect } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/utils/cn';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export function Modal({
  isOpen,
  onClose,
  children,
  title,
  className,
  size = 'md',
}: ModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const sizes = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 transition-opacity"
        onClick={onClose}
      />

      {/* Modal content */}
      <div
        className={cn(
          'relative w-full mx-4 bg-white rounded-xl shadow-xl',
          'animate-in fade-in zoom-in duration-200',
          sizes[size],
          className
        )}
      >
        {/* Header */}
        {title && (
          <div className="flex items-center justify-between p-4 border-b border-[#E0E0E0]">
            <h2 className="text-lg font-semibold text-[#1A1A1A]">{title}</h2>
            <button
              onClick={onClose}
              className="p-1 rounded-full hover:bg-[#F5F5F5] transition-colors"
            >
              <X className="h-5 w-5 text-[#999999]" />
            </button>
          </div>
        )}

        {/* Body */}
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
}

// Bottom sheet modal for mobile
interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  className?: string;
}

export function BottomSheet({
  isOpen,
  onClose,
  children,
  title,
  className,
}: BottomSheetProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 transition-opacity"
        onClick={onClose}
      />

      {/* Sheet content */}
      <div
        className={cn(
          'relative w-full bg-white rounded-t-2xl md:rounded-xl shadow-xl',
          'animate-in slide-in-from-bottom duration-300',
          'max-h-[85vh] overflow-auto',
          className
        )}
      >
        {/* Drag handle (mobile) */}
        <div className="hidden md:flex justify-center py-2">
          <div className="w-12 h-1 bg-[#E0E0E0] rounded-full" />
        </div>

        {/* Header */}
        {title && (
          <div className="flex items-center justify-between p-4 border-b border-[#E0E0E0]">
            <h2 className="text-lg font-semibold text-[#1A1A1A]">{title}</h2>
            <button
              onClick={onClose}
              className="p-1 rounded-full hover:bg-[#F5F5F5] transition-colors md:hidden"
            >
              <X className="h-5 w-5 text-[#999999]" />
            </button>
          </div>
        )}

        {/* Body */}
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
}
