'use client';

import { useEffect, useRef } from 'react';

interface AdBannerProps {
  slot?: string;
  format?: 'leaderboard' | 'rectangle' | 'halfpage' | 'mobile-banner' | 'in-feed';
  className?: string;
  label?: string;
  sticky?: boolean;
}

const formatSizes: Record<string, { w: string; h: string; label: string }> = {
  'leaderboard': { w: '728px', h: '90px', label: '728 x 90' },
  'rectangle': { w: '300px', h: '250px', label: '300 x 250' },
  'halfpage': { w: '300px', h: '600px', label: '300 x 600' },
  'mobile-banner': { w: '320px', h: '50px', label: '320 x 50' },
  'in-feed': { w: '100%', h: '250px', label: 'Native In-Feed' },
};

export default function AdBanner({
  slot = 'default',
  format = 'leaderboard',
  className = '',
  label,
  sticky = false,
}: AdBannerProps) {
  const adRef = useRef<HTMLDivElement>(null);
  const size = formatSizes[format];

  useEffect(() => {
    // Initialize AdTerra ad when component mounts
    // Replace with actual AdTerra initialization code when available
    try {
      if (typeof window !== 'undefined') {
        // Placeholder for AdTerra script injection
        // window.atOptions = { key: slot, format: format, ... };
      }
    } catch (e) {
      // Ad loading error - silent fail to avoid breaking UI
    }
  }, [slot, format]);

  return (
    <div
      ref={adRef}
      className={`relative ${sticky ? 'lg:sticky lg:top-24' : ''} ${className}`}
      aria-label="Publicidad"
    >
      {/* Ad Placeholder - will be replaced by AdTerra ad */}
      <div
        className="mx-auto rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/50 flex flex-col items-center justify-center overflow-hidden transition-colors hover:border-slate-300"
        style={{
          minWidth: size.w === '100%' ? undefined : size.w,
          maxWidth: format === 'leaderboard' ? '728px' : format === 'halfpage' ? '300px' : format === 'rectangle' ? '300px' : undefined,
          height: size.h === '100%' ? 'auto' : size.h,
          minHeight: format === 'in-feed' ? '250px' : undefined,
        }}
      >
        <span className="text-[10px] font-semibold tracking-widest uppercase text-slate-400">
          {label || 'Publicidad'}
        </span>
        <span className="text-[10px] text-slate-300 mt-0.5">
          {size.label}
        </span>
        {/* AdTerra ad will be injected here */}
      </div>
    </div>
  );
}
