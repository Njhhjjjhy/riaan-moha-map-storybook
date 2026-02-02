'use client';

import Image from 'next/image';

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center h-64 text-center">
      <div className="mb-4 opacity-50">
        <Image src="/logo.svg" alt="Logo" width={48} height={48} />
      </div>
      <h3 className="text-sm font-medium text-text-primary mb-2">
        Select a Region or Landmark
      </h3>
      <p className="text-xs text-text-muted leading-relaxed max-w-[200px]">
        Click on a town region or landmark marker on the map to view detailed statistics.
      </p>
    </div>
  );
}
