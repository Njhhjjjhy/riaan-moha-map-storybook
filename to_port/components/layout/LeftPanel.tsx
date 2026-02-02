'use client';

import { ChatContainer } from '@/components/chat/ChatContainer';
import { LayerToggle } from '@/components/ui/LayerToggle';
import { useUIStore } from '@/store/useUIStore';

export function LeftPanel() {
  const isLeftPanelCollapsed = useUIStore((state) => state.isLeftPanelCollapsed);

  return (
    <aside
      className={`bg-bg-secondary border-r border-border-primary flex flex-col overflow-hidden transition-all duration-300 ease-in-out ${
        isLeftPanelCollapsed ? 'w-0 border-r-0' : 'w-[300px]'
      }`}
    >
      <div className={`flex-1 overflow-hidden ${isLeftPanelCollapsed ? 'opacity-0' : 'opacity-100'} transition-opacity duration-200`}>
        <ChatContainer />
      </div>
      <div className={`border-t border-border-primary ${isLeftPanelCollapsed ? 'opacity-0' : 'opacity-100'} transition-opacity duration-200`}>
        <LayerToggle />
      </div>
    </aside>
  );
}

export function LeftPanelToggle() {
  const { isLeftPanelCollapsed, toggleLeftPanel } = useUIStore();

  return (
    <button
      onClick={toggleLeftPanel}
      className={`absolute top-1/2 -translate-y-1/2 z-20 bg-bg-secondary border border-border-primary rounded-r-md p-1.5 hover:bg-bg-tertiary transition-all duration-300 shadow-md ${
        isLeftPanelCollapsed ? 'left-0' : 'left-[300px]'
      }`}
      aria-label={isLeftPanelCollapsed ? 'Expand panel' : 'Collapse panel'}
    >
      <svg
        className={`w-4 h-4 text-text-secondary transition-transform duration-300 ${isLeftPanelCollapsed ? 'rotate-0' : 'rotate-180'}`}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
      </svg>
    </button>
  );
}
