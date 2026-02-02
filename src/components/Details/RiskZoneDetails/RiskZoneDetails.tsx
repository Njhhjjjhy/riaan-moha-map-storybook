'use client';

import React, { forwardRef, useRef, useState, useEffect } from 'react';
import { AlertTriangle, Droplets, Car, ExternalLink, MapPin, Maximize2, Minimize2, Play, Pause } from 'lucide-react';
import './RiskZoneDetails.css';

/* ==================== Types ==================== */

export type RiskType = 'narrow-road' | 'flood' | 'general';
export type RiskLevel = 'high' | 'medium' | 'low';

export interface RiskZone {
  id: string;
  name: string;
  nameJp: string;
  riskType: RiskType;
  riskLevel: RiskLevel;
  radiusM: number;
  description?: string;
  depth?: string;
  source?: string;
  ref?: string;
}

export interface RiskZoneDetailsProps {
  /** List of risk zones */
  zones: RiskZone[];
  /** Currently selected zone */
  selectedZone?: RiskZone | null;
  /** Callback when a zone is selected */
  onSelectZone?: (zone: RiskZone) => void;
  /** Whether to show the video player for narrow road risk */
  showVideo?: boolean;
  /** Video source URL */
  videoSrc?: string;
  /** Whether the panel is in expanded mode */
  isExpanded?: boolean;
  /** Callback when expand button is clicked */
  onExpandClick?: () => void;
  /** Custom class name */
  className?: string;
}

/* ==================== Helper Functions ==================== */

function getRiskIcon(riskType: RiskType) {
  switch (riskType) {
    case 'narrow-road':
      return <Car className="risk-zone__icon risk-zone__icon--red" />;
    case 'flood':
      return <Droplets className="risk-zone__icon risk-zone__icon--blue" />;
    default:
      return <AlertTriangle className="risk-zone__icon risk-zone__icon--yellow" />;
  }
}

function getRiskColorClass(riskType: RiskType) {
  switch (riskType) {
    case 'narrow-road':
      return 'risk-zone--red';
    case 'flood':
      return 'risk-zone--blue';
    default:
      return 'risk-zone--yellow';
  }
}

function getRiskTypeName(riskType: RiskType) {
  switch (riskType) {
    case 'narrow-road':
      return 'Narrow road risk';
    case 'flood':
      return 'Flood risk';
    default:
      return 'Risk zone';
  }
}

function getRiskLevelClass(level: RiskLevel) {
  switch (level) {
    case 'high':
      return 'risk-zone__level--high';
    case 'medium':
      return 'risk-zone__level--medium';
    case 'low':
      return 'risk-zone__level--low';
    default:
      return '';
  }
}

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

/* ==================== Sub-Components ==================== */

interface RiskZoneCardProps {
  zone: RiskZone;
  isSelected: boolean;
  onClick: () => void;
}

function RiskZoneCard({ zone, isSelected, onClick }: RiskZoneCardProps) {
  const colorClass = getRiskColorClass(zone.riskType);

  return (
    <button
      onClick={onClick}
      className={`risk-zone__card ${colorClass} ${isSelected ? 'risk-zone__card--selected' : ''}`}
    >
      <div className="risk-zone__card-content">
        {getRiskIcon(zone.riskType)}
        <div className="risk-zone__card-info">
          <p className="risk-zone__card-name">{zone.name}</p>
          <p className="risk-zone__card-name-jp">{zone.nameJp}</p>
          <div className="risk-zone__card-meta">
            <span className={`risk-zone__level-badge ${getRiskLevelClass(zone.riskLevel)}`}>
              {zone.riskLevel.charAt(0).toUpperCase() + zone.riskLevel.slice(1)} risk
            </span>
            <span className="risk-zone__radius">{zone.radiusM}m radius</span>
          </div>
        </div>
      </div>
    </button>
  );
}

interface VideoPlayerProps {
  src: string;
  isExpanded: boolean;
  onExpandClick?: () => void;
}

function VideoPlayer({ src, isExpanded, onExpandClick }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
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
    <div className="risk-zone__video-container">
      <video
        ref={videoRef}
        src={src}
        className="risk-zone__video"
        playsInline
        loop
        onClick={togglePlay}
      />
      <div className="risk-zone__video-controls">
        <div
          ref={progressRef}
          className="risk-zone__video-progress"
          onClick={handleProgressClick}
        >
          <div
            className="risk-zone__video-progress-bar"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="risk-zone__video-controls-row">
          <button
            onClick={togglePlay}
            className="risk-zone__video-button"
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <Pause className="risk-zone__video-icon" /> : <Play className="risk-zone__video-icon" />}
          </button>
          <span className="risk-zone__video-time">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>
          <div className="risk-zone__video-spacer" />
          {onExpandClick && (
            <button
              onClick={onExpandClick}
              className="risk-zone__video-button"
              title={isExpanded ? 'Shrink panel' : 'Expand panel'}
            >
              {isExpanded ? <Minimize2 className="risk-zone__video-icon" /> : <Maximize2 className="risk-zone__video-icon" />}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ==================== Main Component ==================== */

export const RiskZoneDetails = forwardRef<HTMLDivElement, RiskZoneDetailsProps>(
  ({
    zones,
    selectedZone,
    onSelectZone,
    showVideo = false,
    videoSrc = '/videos/narrow_road.mp4',
    isExpanded = false,
    onExpandClick,
    className = ''
  }, ref) => {
    const isNarrowRoadSelected = selectedZone?.riskType === 'narrow-road';

    return (
      <div ref={ref} className={`risk-zone ${className}`}>
        {/* Header */}
        <div className="risk-zone__header">
          <h2 className="risk-zone__title">Risk zones</h2>
          <p className="risk-zone__subtitle">
            Areas with identified risks for property investment
          </p>
        </div>

        {/* Risk Zone List */}
        <div className="risk-zone__list">
          {zones.map((zone) => (
            <RiskZoneCard
              key={zone.id}
              zone={zone}
              isSelected={selectedZone?.id === zone.id}
              onClick={() => onSelectZone?.(zone)}
            />
          ))}
        </div>

        {/* Selected Zone Details */}
        {selectedZone && (
          <div className="risk-zone__details">
            <h3 className="risk-zone__section-title">Selected zone details</h3>

            {/* Video Player for Narrow Road Risk */}
            {isNarrowRoadSelected && showVideo && (
              <div className={`risk-zone__video-section ${isExpanded ? 'risk-zone__video-section--expanded' : ''}`}>
                <div className="risk-zone__video-header">
                  <Car className="risk-zone__icon risk-zone__icon--red" />
                  <span>Narrow road survey video</span>
                </div>
                <VideoPlayer
                  src={videoSrc}
                  isExpanded={isExpanded}
                  onExpandClick={onExpandClick}
                />
                {isExpanded && (
                  <div className="risk-zone__assessment">
                    <h4 className="risk-zone__assessment-title">Risk assessment</h4>
                    <div className="risk-zone__assessment-grid">
                      <div className="risk-zone__assessment-item">
                        <div className="risk-zone__assessment-label">Road width</div>
                        <div className="risk-zone__assessment-value">~4m (narrow)</div>
                      </div>
                      <div className="risk-zone__assessment-item">
                        <div className="risk-zone__assessment-label">Access issues</div>
                        <div className="risk-zone__assessment-value">Emergency vehicle difficulty</div>
                      </div>
                      <div className="risk-zone__assessment-item">
                        <div className="risk-zone__assessment-label">Impact on property</div>
                        <div className="risk-zone__assessment-value">Development restrictions</div>
                      </div>
                      <div className="risk-zone__assessment-item">
                        <div className="risk-zone__assessment-label">Recommendation</div>
                        <div className="risk-zone__assessment-value risk-zone__assessment-value--warning">Proceed with caution</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Zone Info Card */}
            <div className={`risk-zone__info-card ${getRiskColorClass(selectedZone.riskType)}`}>
              <div className="risk-zone__info-header">
                {getRiskIcon(selectedZone.riskType)}
                <span className="risk-zone__info-type">
                  {getRiskTypeName(selectedZone.riskType)}
                </span>
              </div>

              <div className={`risk-zone__info-content ${isExpanded && isNarrowRoadSelected ? 'risk-zone__info-content--grid' : ''}`}>
                <div className="risk-zone__info-row">
                  <MapPin className="risk-zone__info-icon" />
                  <div>
                    <p className="risk-zone__info-name">{selectedZone.name}</p>
                    <p className="risk-zone__info-name-jp">{selectedZone.nameJp}</p>
                  </div>
                </div>

                {selectedZone.depth && (
                  <div className="risk-zone__info-item">
                    <span className="risk-zone__info-label">Flood depth: </span>
                    <span>{selectedZone.depth}</span>
                  </div>
                )}

                {selectedZone.description && (
                  <p className="risk-zone__info-description">{selectedZone.description}</p>
                )}

                <div className="risk-zone__info-item">
                  <span className="risk-zone__info-label">Risk level: </span>
                  <span className={`risk-zone__level-badge ${getRiskLevelClass(selectedZone.riskLevel)}`}>
                    {selectedZone.riskLevel.charAt(0).toUpperCase() + selectedZone.riskLevel.slice(1)}
                  </span>
                </div>

                <div className="risk-zone__info-item">
                  <span className="risk-zone__info-label">Coverage: </span>
                  <span>{selectedZone.radiusM}m radius</span>
                </div>

                {selectedZone.source && (
                  <div className="risk-zone__info-source">
                    Source: {selectedZone.source}
                    {selectedZone.ref && (
                      <a
                        href={selectedZone.ref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="risk-zone__ref-link"
                      >
                        View source
                        <ExternalLink className="risk-zone__external-icon" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Legend */}
        <div className="risk-zone__legend">
          <h4 className="risk-zone__legend-title">Risk types</h4>
          <div className="risk-zone__legend-items">
            <div className="risk-zone__legend-item">
              <Droplets className="risk-zone__icon risk-zone__icon--blue" />
              <span className="risk-zone__legend-label">Flood risk zone (blue)</span>
            </div>
            <div className="risk-zone__legend-item">
              <Car className="risk-zone__icon risk-zone__icon--red" />
              <span className="risk-zone__legend-label">Narrow road risk (red)</span>
            </div>
          </div>
          <div className="risk-zone__legend-divider" />
          <h4 className="risk-zone__legend-title">Risk levels</h4>
          <div className="risk-zone__legend-items">
            <div className="risk-zone__legend-item">
              <span className="risk-zone__legend-dot risk-zone__legend-dot--high" />
              <span className="risk-zone__legend-label">High risk</span>
            </div>
            <div className="risk-zone__legend-item">
              <span className="risk-zone__legend-dot risk-zone__legend-dot--medium" />
              <span className="risk-zone__legend-label">Medium risk</span>
            </div>
            <div className="risk-zone__legend-item">
              <span className="risk-zone__legend-dot risk-zone__legend-dot--low" />
              <span className="risk-zone__legend-label">Low risk</span>
            </div>
          </div>
        </div>
      </div>
    );
  }
);

RiskZoneDetails.displayName = 'RiskZoneDetails';
