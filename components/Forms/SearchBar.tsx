'use client';

import { Search, X } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { cn } from '@/utils/cn';

interface SearchBarProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onSubmit?: (value: string) => void;
  onClear?: () => void;
  className?: string;
}

export function SearchBar({
  placeholder = 'Search by route number or stop...',
  value: controlledValue,
  onChange,
  onSubmit,
  onClear,
  className,
}: SearchBarProps) {
  const [internalValue, setInternalValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const value = controlledValue ?? internalValue;
  const setValue = onChange ?? setInternalValue;

  useEffect(() => {
    if (controlledValue !== undefined) {
      setInternalValue(controlledValue);
    }
  }, [controlledValue]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.(value);
  };

  const handleClear = () => {
    setValue('');
    onClear?.();
    inputRef.current?.focus();
  };

  return (
    <form onSubmit={handleSubmit} className={cn('relative', className)}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#999999]" />
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          className={cn(
            'w-full h-12 pl-10 pr-10',
            'bg-white border border-[#E0E0E0] rounded-lg',
            'text-[#1A1A1A] placeholder-[#999999]',
            'focus:outline-none focus:ring-2 focus:ring-[#003DA5] focus:border-transparent',
            'transition-all'
          )}
        />
        {value && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-[#F5F5F5] transition-colors"
          >
            <X className="h-4 w-4 text-[#999999]" />
          </button>
        )}
      </div>
    </form>
  );
}

// Mobile search bar (shorter)
export function SearchBarMobile({
  placeholder = 'Search routes, stops...',
  ...props
}: SearchBarProps) {
  return (
    <SearchBar
      placeholder={placeholder}
      className={props.className}
      value={props.value}
      onChange={props.onChange}
      onSubmit={props.onSubmit}
      onClear={props.onClear}
    />
  );
}
