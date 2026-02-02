'use client';

import Image from 'next/image';
import { getCurrentDate } from '@/lib/utils';
import { useUIStore } from '@/store/useUIStore';

export function Header() {
  const openOverlay = useUIStore((state) => state.openOverlay);
  const currentSlideIndex = useUIStore((state) => state.currentSlideIndex);

  // Use the last viewed slide for the thumbnail
  const thumbnailSlide = `${currentSlideIndex + 1}.png`;

  return (
    <header className="h-14 bg-bg-secondary border-b border-border-primary flex items-center justify-between px-5">
      <div className="flex items-center gap-3">
        <Image
          src="/logo.svg"
          alt="More Harvest Logo"
          width={56}
          height={24}
          priority
        />
        <span className="text-text-primary text-lg font-bold tracking-wide">
          MOHA Map
        </span>
        <button
          onClick={() => openOverlay('slideshow')}
          className="ml-2 relative w-10 h-10 rounded-lg overflow-hidden border-2 border-border-primary hover:border-moha-gold transition-colors group"
          title="View Slides"
        >
          <Image
            src={`/slides/${thumbnailSlide}`}
            alt="View Slides"
            fill
            className="object-cover group-hover:scale-105 transition-transform"
          />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
        </button>
      </div>
      <div className="text-text-muted text-xs">
        Last Updated: {getCurrentDate()}
      </div>
    </header>
  );
}
