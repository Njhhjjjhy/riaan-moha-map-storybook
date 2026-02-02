'use client';

import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useUIStore } from '@/store/useUIStore';

interface OverlayBackdropProps {
  children: React.ReactNode;
}

export function OverlayBackdrop({ children }: OverlayBackdropProps) {
  const closeOverlay = useUIStore((state) => state.closeOverlay);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeOverlay();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [closeOverlay]);

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 overlay-backdrop animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          closeOverlay();
        }
      }}
    >
      {children}
    </div>,
    document.body
  );
}
