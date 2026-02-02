'use client';

import { DetailsPanel } from '@/components/details/DetailsPanel';
import { CompareButton } from '@/components/ui/CompareButton';
import { Legend } from '@/components/ui/Legend';
import { useUIStore } from '@/store/useUIStore';
import { PanelRightClose, PanelRightOpen, Shrink } from 'lucide-react';

// Panel widths
const NORMAL_WIDTH = 340;
const EXPANDED_WIDTH = 800; // ~3x normal width

export function RightPanel() {
  const rightPanelMode = useUIStore((state) => state.rightPanelMode);
  const isRightPanelCollapsed = useUIStore((state) => state.isRightPanelCollapsed);

  const getWidth = () => {
    if (rightPanelMode === 'collapsed') return 'w-0';
    if (rightPanelMode === 'expanded') return 'w-[800px]';
    return 'w-[340px]';
  };

  return (
    <aside
      className={`bg-bg-secondary border-l border-border-primary flex flex-col overflow-hidden transition-all duration-300 ease-in-out ${
        rightPanelMode === 'collapsed' ? 'border-l-0' : ''
      } ${getWidth()}`}
    >
      <div className={`flex-1 overflow-y-auto p-4 ${rightPanelMode === 'collapsed' ? 'opacity-0' : 'opacity-100'} transition-opacity duration-200`}>
        <DetailsPanel />
      </div>
      <div className={`p-4 border-t border-border-primary ${rightPanelMode === 'collapsed' ? 'opacity-0' : 'opacity-100'} transition-opacity duration-200`}>
        <CompareButton />
      </div>
      <div className={`border-t border-border-primary ${rightPanelMode === 'collapsed' ? 'opacity-0' : 'opacity-100'} transition-opacity duration-200`}>
        <Legend />
      </div>
    </aside>
  );
}

export function RightPanelToggle() {
  const { rightPanelMode, toggleRightPanel } = useUIStore();

  const getButtonPosition = () => {
    if (rightPanelMode === 'collapsed') return 'right-0';
    if (rightPanelMode === 'expanded') return 'right-[800px]';
    return 'right-[340px]';
  };

  const getIcon = () => {
    if (rightPanelMode === 'collapsed') {
      return <PanelRightOpen className="w-5 h-5 text-moha-gold group-hover:text-moha-orange transition-colors" />;
    }
    if (rightPanelMode === 'expanded') {
      return <Shrink className="w-5 h-5 text-moha-gold group-hover:text-moha-orange transition-colors" />;
    }
    return <PanelRightClose className="w-5 h-5 text-text-secondary group-hover:text-moha-gold transition-colors" />;
  };

  const getLabel = () => {
    if (rightPanelMode === 'collapsed') return 'Expand details panel';
    if (rightPanelMode === 'expanded') return 'Shrink details panel';
    return 'Collapse details panel';
  };

  return (
    <button
      onClick={toggleRightPanel}
      className={`absolute top-1/2 -translate-y-1/2 z-20 flex items-center gap-1 px-2 py-3
        bg-gradient-to-r from-bg-secondary to-bg-tertiary
        border border-border-primary rounded-l-lg
        hover:from-bg-tertiary hover:to-bg-secondary hover:border-moha-gold/50
        transition-all duration-300 shadow-lg hover:shadow-moha-gold/20
        group ${getButtonPosition()}`}
      aria-label={getLabel()}
    >
      {getIcon()}
    </button>
  );
}
