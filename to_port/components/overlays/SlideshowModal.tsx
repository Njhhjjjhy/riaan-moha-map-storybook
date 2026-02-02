'use client';

import { useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { useUIStore } from '@/store/useUIStore';

// Slide metadata with URLs
const slideMeta: Record<string, string[]> = {
  "1.png": [
    "https://www.pref.kumamoto.jp/uploaded/attachment/275073.pdf",
    "https://www.pref.kumamoto.jp/uploaded/attachment/275070.pdf"
  ],
  "2.png": [
    "https://www.meti.go.jp/shingikai/enecho/denryoku_gas/saisei_kano/smart_power_grid_wg/pdf/001_s01_08.pdf"
  ],
  "3.png": [
    "https://www3.boj.or.jp/fukuoka/topics/topics202303.pdf",
    "https://api.lib.kyushu-u.ac.jp/opac_download_md/4771864/4771864.pdf"
  ],
  "4.png": [
    "https://www.sony-semicon.com/ja/news/2021/2021110901.html",
    "https://www.mitsubishielectric.co.jp/ja/pr/2023/pdf/0314-b.pdf",
    "https://www.tel.co.jp/news/ir/2025/20251015_001.html",
    "https://www.fujifilm.com/jp/ja/news/list/10986",
    "https://www.denso.com/jp/ja/news/newsroom/2024/20240206-01/"
  ],
  "6.png": [
    "https://www.kumamoto-airport.co.jp/en/service-int/"
  ],
  "7.png": [
    "https://www.kyushu.meti.go.jp/seisaku/jyoho/oshirase/241007_1_1.pdf",
    "https://www.city.kumamoto.jp/kiji00312353/5_12353_294402_up_RZ4BUJZ6.pdf"
  ],
  "8.png": [
    "https://www.kyushu.meti.go.jp/seisaku/jyoho/oshirase/241007_1_1.pdf",
    "https://www.city.kumamoto.jp/kiji00312353/5_12353_294402_up_RZ4BUJZ6.pdf"
  ],
  "9.png": [
    "https://www.kyushu.meti.go.jp/seisaku/jyoho/oshirase/241007_1_1.pdf",
    "https://www.city.kumamoto.jp/kiji00312353/5_12353_294402_up_RZ4BUJZ6.pdf"
  ],
  "13.png": [
    "https://www.city.kumamoto.jp.e.fm.hp.transer.com/kiji00339800/index.html",
    "https://www.city.kumamoto.jp/kiji00345250/5_45250_319312_up_CHQREU4K.pdf"
  ],
  "14.png": [
    "https://www.city.kumamoto.jp.e.fm.hp.transer.com/kiji00339800/index.html",
    "https://www.city.kumamoto.jp/kiji00345250/5_45250_319312_up_CHQREU4K.pdf"
  ],
  "15.png": [
    "https://www.city.kumamoto.jp.e.fm.hp.transer.com/kiji00339800/index.html",
    "https://www.city.kumamoto.jp/kiji00345250/5_45250_319312_up_CHQREU4K.pdf"
  ],
  "16.png": [
    "https://www.pref.kumamoto.jp/uploaded/attachment/14541.pdf"
  ],
  "17.png": [
    "https://www.pref.kumamoto.jp/uploaded/attachment/14541.pdf"
  ],
  "19.png": [
    "https://kluther-gakuin.jp/info/2022/12/post-192.php",
    "https://www.city.kumamoto.jp/kiji00354297/3_54297_452075_up_kyzyntr8.pdf",
    "https://www.city.kumamoto.jp/kiji00354297/3_54297_462924_up_7ardzqeg.pdf"
  ],
  "20.png": [
    "https://www.reri.or.jp/wp/wp-content/uploads/2024/09/e743c960cc7ebfa21da8e5a64d1df014.pdf",
    "https://www.youtube.com/watch?v=8dbC8tBxMMQ",
    "https://www.bloomberg.com"
  ],
  "21.png": [
    "https://www.mof.go.jp/pri/research/conference/fy2024/7naigai202501_5.pdf"
  ],
  "22.png": [
    "https://www.pref.kumamoto.jp/soshiki/215/127122.html"
  ],
  "23.png": [
    "https://www.pref.kumamoto.jp/soshiki/215/127122.html"
  ]
};

// All slides in order (1-23)
const slides = Array.from({ length: 23 }, (_, i) => `${i + 1}.png`);

export function SlideshowModal() {
  const activeOverlay = useUIStore((state) => state.activeOverlay);
  const closeOverlay = useUIStore((state) => state.closeOverlay);
  const currentSlideIndex = useUIStore((state) => state.currentSlideIndex);
  const setCurrentSlideIndex = useUIStore((state) => state.setCurrentSlideIndex);

  const currentSlide = slides[currentSlideIndex];
  const currentUrls = slideMeta[currentSlide] || [];

  const goToPrevious = useCallback(() => {
    setCurrentSlideIndex(currentSlideIndex === 0 ? slides.length - 1 : currentSlideIndex - 1);
  }, [currentSlideIndex, setCurrentSlideIndex]);

  const goToNext = useCallback(() => {
    setCurrentSlideIndex(currentSlideIndex === slides.length - 1 ? 0 : currentSlideIndex + 1);
  }, [currentSlideIndex, setCurrentSlideIndex]);

  useEffect(() => {
    if (activeOverlay !== 'slideshow') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeOverlay();
      } else if (e.key === 'ArrowLeft') {
        goToPrevious();
      } else if (e.key === 'ArrowRight') {
        goToNext();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [activeOverlay, closeOverlay, goToPrevious, goToNext]);

  if (activeOverlay !== 'slideshow') return null;

  const extractDomain = (url: string) => {
    try {
      const domain = new URL(url).hostname.replace('www.', '');
      return domain.length > 30 ? domain.substring(0, 30) + '...' : domain;
    } catch {
      return url;
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 overlay-backdrop animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          closeOverlay();
        }
      }}
    >
      {/* Modal Container */}
      <div className="relative w-[90vw] h-[90vh] max-w-[1600px] flex flex-col bg-bg-secondary rounded-xl overflow-hidden border border-border-primary">
        {/* Close Button */}
        <button
          onClick={closeOverlay}
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
          aria-label="Close"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {/* Slide Counter */}
        <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-black/50 text-white text-sm font-medium">
          {currentSlideIndex + 1} / {slides.length}
        </div>

        {/* Main Image Area */}
        <div className="flex-1 relative flex items-center justify-center p-4">
          {/* Left Arrow */}
          <button
            onClick={goToPrevious}
            className="absolute left-4 z-10 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            aria-label="Previous slide"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15,18 9,12 15,6" />
            </svg>
          </button>

          {/* Image */}
          <div className="relative w-full h-full flex items-center justify-center">
            <Image
              src={`/slides/${currentSlide}`}
              alt={`Slide ${currentSlideIndex + 1}`}
              fill
              className="object-contain"
              priority
            />
          </div>

          {/* Right Arrow */}
          <button
            onClick={goToNext}
            className="absolute right-4 z-10 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            aria-label="Next slide"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9,6 15,12 9,18" />
            </svg>
          </button>
        </div>

        {/* URL References */}
        {currentUrls.length > 0 && (
          <div className="flex-shrink-0 border-t border-border-primary bg-bg-tertiary px-6 py-3">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-text-muted text-xs font-medium">References:</span>
              {currentUrls.map((url, idx) => (
                <a
                  key={idx}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-blue-400 hover:text-blue-300 underline transition-colors"
                >
                  {extractDomain(url)}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
