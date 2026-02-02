'use client';

import { MohaMap } from '@/components/map/MohaMap';
import { LayerIndicator } from '@/components/map/LayerIndicator';
import { EmploymentTimeToggle } from '@/components/map/EmploymentTimeToggle';
import { InfraTimeToggle } from '@/components/map/InfraTimeToggle';
import { useLayerStore } from '@/store/useLayerStore';

export function MapContainer() {
  const activeLayer = useLayerStore((state) => state.activeLayer);

  return (
    <main className="relative flex-1 bg-bg-primary overflow-hidden">
      <MohaMap />
      {activeLayer !== 'none' && <LayerIndicator />}
      <EmploymentTimeToggle />
      <InfraTimeToggle />
    </main>
  );
}
