'use client';

import { useRef, useState, useEffect } from 'react';
import { layerData } from '@/data';
import { useMapStore } from '@/store/useMapStore';
import { useUIStore } from '@/store/useUIStore';
import { AlertTriangle, Droplets, Car, ExternalLink, MapPin, Maximize2, Minimize2, Play, Pause } from 'lucide-react';
import { RiskZone } from '@/lib/types';

function getRiskIcon(riskType?: string) {
  switch (riskType) {
    case 'narrow-road':
      return <Car className="w-5 h-5 text-red-500" />;
    case 'flood':
      return <Droplets className="w-5 h-5 text-blue-500" />;
    default:
      return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
  }
}

function getRiskColor(riskType?: string) {
  switch (riskType) {
    case 'narrow-road':
      return { bg: 'bg-red-500/10', border: 'border-red-500/30', text: 'text-red-400' };
    case 'flood':
      return { bg: 'bg-blue-500/10', border: 'border-blue-500/30', text: 'text-blue-400' };
    default:
      return { bg: 'bg-yellow-500/10', border: 'border-yellow-500/30', text: 'text-yellow-400' };
  }
}

function getRiskTypeName(riskType?: string) {
  switch (riskType) {
    case 'narrow-road':
      return 'Narrow Road Risk';
    case 'flood':
      return 'Flood Risk';
    default:
      return 'Risk Zone';
  }
}

function getRiskLevelColor(level: string) {
  switch (level.toLowerCase()) {
    case 'high':
      return 'text-red-400 bg-red-500/20';
    case 'medium':
      return 'text-yellow-400 bg-yellow-500/20';
    case 'low':
      return 'text-green-400 bg-green-500/20';
    default:
      return 'text-gray-400 bg-gray-500/20';
  }
}

interface RiskZoneCardProps {
  zone: RiskZone;
  isSelected: boolean;
  onClick: () => void;
}

function RiskZoneCard({ zone, isSelected, onClick }: RiskZoneCardProps) {
  const colors = getRiskColor(zone.riskType);

  return (
    <button
      onClick={onClick}
      className={`w-full text-left p-3 rounded-lg border transition-all ${
        isSelected
          ? `${colors.bg} ${colors.border} ring-1 ring-moha-gold/50`
          : 'bg-bg-primary border-border-primary hover:border-moha-gold/30'
      }`}
    >
      <div className="flex items-start gap-3">
        {getRiskIcon(zone.riskType)}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-text-primary">{zone.name}</p>
          <p className="text-xs text-text-muted">{zone.nameJp}</p>
          <div className="flex items-center gap-2 mt-2">
            <span
              className={`text-xs px-2 py-0.5 rounded-full ${getRiskLevelColor(zone.riskLevel)}`}
            >
              {zone.riskLevel.charAt(0).toUpperCase() + zone.riskLevel.slice(1)} Risk
            </span>
            <span className="text-xs text-text-muted">{zone.radiusM}m radius</span>
          </div>
        </div>
      </div>
    </button>
  );
}

// Format time as MM:SS
function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Video Player component for narrow road risk zone with custom controls
function NarrowRoadVideoPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const isVideoExpanded = useUIStore((state) => state.isVideoExpanded);
  const setVideoExpanded = useUIStore((state) => state.setVideoExpanded);
  const rightPanelMode = useUIStore((state) => state.rightPanelMode);
  const isExpanded = rightPanelMode === 'expanded' && isVideoExpanded;

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => setCurrentTime(video.currentTime);
    const handleLoadedMetadata = () => setDuration(video.duration);
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('play', handlePlay);
    video.addEventListener('pause', handlePause);

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('pause', handlePause);
    };
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (isPlaying) {
      video.pause();
    } else {
      video.play();
    }
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const video = videoRef.current;
    const progressBar = progressRef.current;
    if (!video || !progressBar) return;

    const rect = progressBar.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    video.currentTime = percent * duration;
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="relative rounded-lg overflow-hidden bg-black aspect-video group">
      <video
        ref={videoRef}
        src="/videos/narrow_road.mp4"
        className="w-full h-full object-contain cursor-pointer"
        playsInline
        loop
        onClick={togglePlay}
      />

      {/* Custom controls bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent px-3 py-2 opacity-100 transition-opacity">
        {/* Progress bar */}
        <div
          ref={progressRef}
          className="h-1 bg-white/30 rounded-full cursor-pointer mb-2 group/progress"
          onClick={handleProgressClick}
        >
          <div
            className="h-full bg-white rounded-full relative"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-white rounded-full opacity-0 group-hover/progress:opacity-100 transition-opacity" />
          </div>
        </div>

        {/* Controls row */}
        <div className="flex items-center gap-3">
          {/* Play/Pause */}
          <button
            onClick={togglePlay}
            className="p-1 hover:bg-white/20 rounded transition-colors text-white"
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>

          {/* Time display */}
          <span className="text-xs text-white/80 font-mono">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Expand button */}
          <button
            onClick={() => setVideoExpanded(!isVideoExpanded)}
            className="p-1 hover:bg-white/20 rounded transition-colors text-white"
            title={isExpanded ? 'Shrink panel' : 'Expand panel'}
          >
            {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}

export function RiskZoneDetails() {
  const selectedRiskZone = useMapStore((state) => state.selectedRiskZone);
  const selectRiskZone = useMapStore((state) => state.selectRiskZone);
  const rightPanelMode = useUIStore((state) => state.rightPanelMode);
  const isVideoExpanded = useUIStore((state) => state.isVideoExpanded);
  const zones = layerData.risk?.zones || [];

  const isExpanded = rightPanelMode === 'expanded' && isVideoExpanded;
  const isNarrowRoadSelected = selectedRiskZone?.riskType === 'narrow-road';

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-text-primary">Risk Zones</h2>
        <p className="text-sm text-text-muted mt-1">
          Areas with identified risks for property investment
        </p>
      </div>

      {/* Risk Zone List */}
      <div className="space-y-2">
        {zones.map((zone) => (
          <RiskZoneCard
            key={zone.id}
            zone={zone}
            isSelected={selectedRiskZone?.id === zone.id}
            onClick={() => selectRiskZone(zone)}
          />
        ))}
      </div>

      {/* Selected Zone Details */}
      {selectedRiskZone && (
        <div className="space-y-3">
          <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider">
            Selected Zone Details
          </h3>

          {/* Video Player for Narrow Road Risk */}
          {isNarrowRoadSelected && (
            <div className={`space-y-3 ${isExpanded ? 'mb-4' : ''}`}>
              <div className="flex items-center gap-2 text-sm text-text-secondary">
                <Car className="w-4 h-4 text-red-500" />
                <span>Narrow Road Survey Video</span>
              </div>
              <NarrowRoadVideoPlayer />
              {isExpanded && (
                <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                  <h4 className="text-sm font-semibold text-red-400 mb-2">Risk Assessment</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-xs text-text-muted uppercase mb-1">Road Width</div>
                      <div className="text-text-primary font-medium">~4m (narrow)</div>
                    </div>
                    <div>
                      <div className="text-xs text-text-muted uppercase mb-1">Access Issues</div>
                      <div className="text-text-primary font-medium">Emergency vehicle difficulty</div>
                    </div>
                    <div>
                      <div className="text-xs text-text-muted uppercase mb-1">Impact on Property</div>
                      <div className="text-text-primary font-medium">Development restrictions</div>
                    </div>
                    <div>
                      <div className="text-xs text-text-muted uppercase mb-1">Recommendation</div>
                      <div className="text-yellow-400 font-medium">Proceed with caution</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          <div className={`p-4 rounded-lg ${getRiskColor(selectedRiskZone.riskType).bg} ${getRiskColor(selectedRiskZone.riskType).border} border`}>
            <div className="flex items-center gap-2 mb-3">
              {getRiskIcon(selectedRiskZone.riskType)}
              <span className={`font-medium ${getRiskColor(selectedRiskZone.riskType).text}`}>
                {getRiskTypeName(selectedRiskZone.riskType)}
              </span>
            </div>

            <div className={`space-y-2 text-sm ${isExpanded && isNarrowRoadSelected ? 'grid grid-cols-2 gap-4' : ''}`}>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-text-muted mt-0.5" />
                <div>
                  <p className="text-text-primary">{selectedRiskZone.name}</p>
                  <p className="text-xs text-text-muted">{selectedRiskZone.nameJp}</p>
                </div>
              </div>

              {selectedRiskZone.depth && (
                <div>
                  <span className="text-text-muted">Flood Depth: </span>
                  <span className="text-text-primary">{selectedRiskZone.depth}</span>
                </div>
              )}

              {selectedRiskZone.description && (
                <p className="text-text-muted">{selectedRiskZone.description}</p>
              )}

              <div>
                <span className="text-text-muted">Risk Level: </span>
                <span className={`px-2 py-0.5 rounded-full text-xs ${getRiskLevelColor(selectedRiskZone.riskLevel)}`}>
                  {selectedRiskZone.riskLevel.charAt(0).toUpperCase() + selectedRiskZone.riskLevel.slice(1)}
                </span>
              </div>

              <div>
                <span className="text-text-muted">Coverage: </span>
                <span className="text-text-primary">{selectedRiskZone.radiusM}m radius</span>
              </div>

              <div className="text-xs text-text-muted pt-2 border-t border-border-primary col-span-2">
                Source: {selectedRiskZone.source}
                {selectedRiskZone.ref && (
                  <a
                    href={selectedRiskZone.ref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-2 text-moha-gold hover:text-moha-gold/80 inline-flex items-center gap-0.5"
                  >
                    View source
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="p-3 rounded-lg bg-bg-tertiary border border-border-primary">
        <h4 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">
          Risk Types
        </h4>
        <div className="space-y-2 text-xs">
          <div className="flex items-center gap-2">
            <Droplets className="w-4 h-4 text-blue-500" />
            <span className="text-text-muted">Flood Risk Zone (Blue)</span>
          </div>
          <div className="flex items-center gap-2">
            <Car className="w-4 h-4 text-red-500" />
            <span className="text-text-muted">Narrow Road Risk (Red)</span>
          </div>
        </div>
        <div className="mt-3 pt-2 border-t border-border-primary">
          <h4 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">
            Risk Levels
          </h4>
          <div className="space-y-1 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/50" />
              <span className="text-text-muted">High Risk</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-yellow-500/50" />
              <span className="text-text-muted">Medium Risk</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-green-500/50" />
              <span className="text-text-muted">Low Risk</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
