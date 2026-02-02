'use client';

import { useUIStore } from '@/store/useUIStore';

export function CompareButton() {
  const openOverlay = useUIStore((state) => state.openOverlay);

  return (
    <button
      onClick={() => openOverlay('comparison')}
      className="w-full py-3 px-4 bg-gradient-to-r from-moha-gold to-moha-orange text-bg-primary font-semibold rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
    >
      <span>📊</span>
      <span>Compare All Regions</span>
    </button>
  );
}
