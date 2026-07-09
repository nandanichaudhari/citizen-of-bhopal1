/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize2, RotateCcw, Radio } from 'lucide-react';
import { VideoReport, Language } from '../types';
import { PremiumImage } from './PremiumImage';

interface VideoPlayerProps {
  video: VideoReport;
  lang: Language;
}

export default function VideoPlayer({ video, lang }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Convert duration string "1:14" to total seconds
  const parseDuration = (durStr: string) => {
    const parts = durStr.split(':').map(Number);
    if (parts.length === 2) {
      return parts[0] * 60 + parts[1];
    }
    return 60; // fallback
  };

  const totalSeconds = parseDuration(video.duration);

  // Simulate active playback progress
  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
  }, [video.id]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= totalSeconds) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, totalSeconds]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handlePlayToggle = () => {
    setIsPlaying(!isPlaying);
  };

  const handleMuteToggle = () => {
    setIsMuted(!isMuted);
  };

  const handleFullscreenToggle = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  const handleScrub = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentTime(Number(e.target.value));
  };

  return (
    <div 
      ref={containerRef}
      id={`custom-video-player-${video.id}`}
      className="relative aspect-video w-full rounded-xl overflow-hidden bg-black border border-white/10 flex flex-col group select-none shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
    >
      
      {/* Dynamic Animated Media Simulator Stage */}
      <div className="relative flex-1 w-full bg-richblack overflow-hidden flex items-center justify-center">
        
        {/* Animated Background Canvas Simulation */}
        {isPlaying ? (
          <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-richblack to-[#1a1505] flex items-center justify-center overflow-hidden">
            
            {/* Visual audio waves to make it feel extremely active */}
            <div className="absolute flex items-center gap-1.5 opacity-20">
              {[...Array(12)].map((_, i) => (
                <div 
                  key={i} 
                  className="w-1.5 bg-gold rounded-full animate-pulse"
                  style={{ 
                    height: `${Math.random() * 80 + 20}px`,
                    animationDuration: `${0.5 + Math.random() * 0.8}s`
                  }} 
                />
              ))}
            </div>

            {/* Glowing red live badge */}
            <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5 bg-black/60 px-2.5 py-1 rounded border border-breaking/30">
              <span className="w-2 h-2 rounded-full bg-breaking animate-ping" />
              <Radio className="w-3.5 h-3.5 text-breaking shrink-0" />
              <span className="text-[10px] font-bold font-poppins text-white tracking-widest uppercase">
                {lang === 'en' ? 'PLAYING REPORT' : 'प्रसारित समाचार'}
              </span>
            </div>

            {/* Simulated News Broadcast Lower-Third Banner */}
            <div className="absolute bottom-4 left-4 right-4 z-20 bg-[#0A0A0A]/95 border-l-4 border-gold p-3 rounded-r shadow-2xl animate-fade-in font-poppins">
              <span className="text-[9px] font-bold text-gold uppercase tracking-widest block mb-0.5">
                CITIZEN OF BHOPAL — {video.views}
              </span>
              <h4 className="font-devanagari font-bold text-xs md:text-sm text-white line-clamp-1">
                {lang === 'en' ? video.title.en : video.title.hi}
              </h4>
            </div>

            {/* Center Pulsing Speaker Graphic */}
            <div className="relative z-10 w-16 h-16 rounded-full bg-[#1C1C1C] border border-gold/30 flex items-center justify-center text-gold shadow-lg cursor-pointer hover:scale-105 active:scale-95 transition-transform" onClick={handlePlayToggle}>
              <Pause className="w-7 h-7 fill-currentColor" />
            </div>

          </div>
        ) : (
          /* Thumbnail preview state with large gold play button overlay */
          <div className="absolute inset-0 w-full h-full cursor-pointer bg-black" onClick={handlePlayToggle}>
            <PremiumImage 
              src={video.thumbnailUrl} 
              alt={lang === 'en' ? video.title.en : video.title.hi}
              fallbackType="video"
              className="w-full h-full object-cover brightness-[0.4]"
            />
            {/* Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-gold hover:bg-[#F4E4BC] text-black flex items-center justify-center transition-all duration-300 shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:scale-110 active:scale-95">
                <Play className="w-7 h-7 fill-currentColor translate-x-0.5" />
              </div>
            </div>

            {/* Mini duration tag */}
            <span className="absolute bottom-4 right-4 bg-black/80 border border-white/10 px-2 py-0.5 rounded text-xs font-mono">
              {video.duration}
            </span>
          </div>
        )}

      </div>

      {/* Gold Controls Bar */}
      <div className="bg-[#101010] px-4 py-3 border-t border-white/5 flex flex-col gap-2">
        
        {/* Scrubbing timeline */}
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-mono text-white/50">{formatTime(currentTime)}</span>
          <input 
            type="range"
            min={0}
            max={totalSeconds}
            value={currentTime}
            onChange={handleScrub}
            className="flex-1 accent-gold h-1 rounded-full cursor-pointer bg-white/10"
          />
          <span className="text-[10px] font-mono text-white/50">{video.duration}</span>
        </div>

        {/* Action controls row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={handlePlayToggle}
              className="text-white/80 hover:text-gold transition-colors cursor-pointer"
              title={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause className="w-5 h-5 fill-currentColor" /> : <Play className="w-5 h-5 fill-currentColor" />}
            </button>
            <button
              onClick={() => setCurrentTime(0)}
              className="text-white/80 hover:text-gold transition-colors cursor-pointer"
              title="Reset Video"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              onClick={handleMuteToggle}
              className="text-white/80 hover:text-gold transition-colors cursor-pointer"
              title={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] text-white/40 uppercase tracking-widest font-mono hidden sm:inline">
              Citizen of Bhopal Broadcast
            </span>
            <button
              onClick={handleFullscreenToggle}
              className="text-white/80 hover:text-gold transition-colors cursor-pointer"
              title="Toggle Fullscreen"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
