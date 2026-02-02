'use client';

import { useState } from 'react';
import { ChevronDown, ChevronRight, LucideIcon } from 'lucide-react';

interface CollapsibleSectionProps {
  title: string;
  icon?: LucideIcon;
  defaultOpen?: boolean;
  isOpen?: boolean; // Controlled mode
  onToggle?: (isOpen: boolean) => void; // Callback when toggled
  children: React.ReactNode;
  className?: string;
  headerClassName?: string;
  accentColor?: 'blue' | 'green' | 'purple' | 'gold' | 'orange';
}

export function CollapsibleSection({
  title,
  icon: Icon,
  defaultOpen = false,
  isOpen: controlledIsOpen,
  onToggle,
  children,
  className = '',
  headerClassName = '',
  accentColor = 'blue',
}: CollapsibleSectionProps) {
  const [internalIsOpen, setInternalIsOpen] = useState(defaultOpen);

  // Use controlled mode if isOpen prop is provided
  const isControlled = controlledIsOpen !== undefined;
  const isOpen = isControlled ? controlledIsOpen : internalIsOpen;

  const handleToggle = () => {
    const newState = !isOpen;
    if (!isControlled) {
      setInternalIsOpen(newState);
    }
    onToggle?.(newState);
  };

  const accentColors = {
    blue: 'text-blue-400 bg-blue-500/20 border-blue-500/30',
    green: 'text-emerald-400 bg-emerald-500/20 border-emerald-500/30',
    purple: 'text-purple-400 bg-purple-500/20 border-purple-500/30',
    gold: 'text-moha-gold bg-moha-gold/20 border-moha-gold/30',
    orange: 'text-orange-400 bg-orange-500/20 border-orange-500/30',
  };

  const accentBorder = {
    blue: 'border-l-blue-500',
    green: 'border-l-emerald-500',
    purple: 'border-l-purple-500',
    gold: 'border-l-moha-gold',
    orange: 'border-l-orange-500',
  };

  return (
    <div className={`bg-bg-tertiary border border-border-primary rounded-lg overflow-hidden ${className}`}>
      <button
        onClick={handleToggle}
        className={`w-full flex items-center justify-between p-3 hover:bg-bg-secondary transition-colors ${headerClassName}`}
      >
        <div className="flex items-center gap-2">
          {Icon && (
            <div className={`p-1.5 rounded-md border ${accentColors[accentColor]}`}>
              <Icon className="w-4 h-4" />
            </div>
          )}
          <span className="text-sm font-semibold text-white">{title}</span>
        </div>
        <div className="text-text-muted">
          {isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </div>
      </button>

      {isOpen && (
        <div className={`border-t border-border-primary border-l-2 ${accentBorder[accentColor]} animate-fade-in`}>
          {children}
        </div>
      )}
    </div>
  );
}
