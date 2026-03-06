"use client";

import { useState, useEffect, useRef } from "react";
import { Play, Pause, SkipForward, Music, Volume2, VolumeX, ListMusic, ChevronUp, ChevronDown } from "lucide-react";
import { Howl, Howler } from "howler";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
// import { musicPlaylist } from "@/data/music";
import { musicPlaylist } from "@/data/gendhing";

type ViewState = 'compact' | 'player' | 'playlist';

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [viewState, setViewState] = useState<ViewState>('compact');
  
  const soundRef = useRef<Howl | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const playlistRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  const chevronRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);

  const currentTrack = musicPlaylist[currentTrackIndex];

  useGSAP(() => {
    const mm = gsap.matchMedia();
    const tl = gsap.timeline();

    mm.add({
        isMobile: "(max-width: 639px)",
        isDesktop: "(min-width: 640px)",
    }, (context) => {
        const { isMobile } = context.conditions as any;
        
        // Video sizes
        const videoSizeNormal = isMobile ? 64 : 80; // w-16 / w-20
        const videoSizeCompact = isMobile ? 80 : 96; // w-20 / w-24

        // Widths:
        // Compact: p-2 (8px*2=16px) + videoSizeCompact (80px) = 96px (Mobile)
        // Compact: p-2 (8px*2=16px) + videoSizeCompact (96px) = 112px (Desktop)
        const compactWidth = isMobile ? 96 : 112;
        const expandedWidth = isMobile ? "calc(100vw - 32px)" : 475;

        if (viewState === 'compact') {
            // To Compact
            tl.to(playlistRef.current, { 
                height: 0, 
                opacity: 0, 
                marginBottom: 0,
                display: 'none', 
                duration: 0.3 
            })
            .to(controlsRef.current, { 
                width: 0, 
                opacity: 0, 
                duration: 0.3 
            }, "<")
            .to(videoContainerRef.current, {
                width: videoSizeCompact,
                height: videoSizeCompact,
                duration: 0.4,
                ease: "power3.inOut"
            }, "<")
            .to(containerRef.current, { 
                width: compactWidth,
                padding: "8px",
                borderRadius: "24px",
                duration: 0.4, 
                ease: "power3.inOut" 
            }, "<");
        } else if (viewState === 'player') {
            // To Player
            tl.to(containerRef.current, { 
                width: expandedWidth,
                padding: "16px",
                borderRadius: "16px",
                duration: 0.4, 
                ease: "power3.inOut" 
            })
            .to(videoContainerRef.current, {
                width: videoSizeNormal,
                height: videoSizeNormal,
                duration: 0.4,
                ease: "power3.inOut"
            }, "<")
            .to(controlsRef.current, { 
                width: "auto", 
                opacity: 1, 
                duration: 0.3 
            }, "-=0.2")
            .to(playlistRef.current, { 
                height: 0, 
                opacity: 0, 
                marginBottom: 0,
                display: 'none', 
                duration: 0.3 
            }, "<");
        } else if (viewState === 'playlist') {
            // To Playlist
            tl.to(containerRef.current, { 
                width: expandedWidth,
                padding: "16px",
                borderRadius: "16px",
                duration: 0.4, 
                ease: "power3.inOut" 
            })
            .to(videoContainerRef.current, {
                width: videoSizeNormal,
                height: videoSizeNormal,
                duration: 0.4,
                ease: "power3.inOut"
            }, "<")
            .to(controlsRef.current, { 
                width: "auto", 
                opacity: 1, 
                duration: 0.3 
            }, "<")
            .to(playlistRef.current, { 
                height: "auto", 
                opacity: 1, 
                marginBottom: 16,
                display: 'block', 
                duration: 0.4, 
                ease: "power3.out" 
            }, "-=0.2");
        }        // Chevron rotation
        if (viewState === 'playlist') {
             gsap.to(chevronRef.current, { rotation: 180, duration: 0.3 });
        } else {
             gsap.to(chevronRef.current, { rotation: 0, duration: 0.3 });
        }
    });

  }, { scope: containerRef, dependencies: [viewState] });

  useEffect(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.play().catch((e) => console.error("Video play failed", e));
      } else {
        videoRef.current.pause();
      }
    }
  }, [isPlaying]);

  useEffect(() => {
    // Initialize Howler
    if (soundRef.current) {
      soundRef.current.unload();
    }

    const sound = new Howl({
      src: [currentTrack.src],
      html5: true, // Force HTML5 Audio to allow streaming and large files
      volume: 0.3, // Soft volume
      onend: () => {
        handleNext();
      },
    });

    soundRef.current = sound;

    if (isPlaying) {
      sound.play();
    }

    return () => {
      // Cleanup
    };
  }, [currentTrackIndex]);

  // Handle Play/Pause
  const togglePlay = () => {
    if (!soundRef.current) return;

    if (isPlaying) {
      soundRef.current.pause();
    } else {
      soundRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  // Handle Next Track
  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % musicPlaylist.length);
    if (!isPlaying) setIsPlaying(true);
  };

  // Handle Mute
  const toggleMute = () => {
    if (isMuted) {
      Howler.mute(false);
    } else {
      Howler.mute(true);
    }
    setIsMuted(!isMuted);
  };

  // Handle Track Selection
  const handleTrackSelect = (index: number) => {
    setCurrentTrackIndex(index);
    if (!isPlaying) setIsPlaying(true);
  };

  // Handle Click Outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        if (viewState === 'playlist') {
            setViewState('player');
        } else if (viewState === 'player') {
            setViewState('compact');
        }
      }
    };

    if (viewState !== 'compact') {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [viewState]);

  const handleVideoClick = () => {
      if (viewState === 'compact') {
          setViewState('player');
      } else {
          setViewState('compact');
      }
  };

  const handleChevronClick = () => {
      if (viewState === 'player') {
          setViewState('playlist');
      } else {
          setViewState('player');
      }
  };

  return (
    <div ref={containerRef} className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 bg-[#2D1E12]/95 backdrop-blur-md border border-[#FF7F3F]/30 rounded-2xl shadow-2xl flex flex-col overflow-hidden p-4 w-20 sm:w-24"> {/* Initial width set to compact-ish to prevent FOUC, GSAP will take over */}
      
      {/* Playlist Section */}
      <div ref={playlistRef} className="hidden h-0 opacity-0">
        <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-2">
            <h3 className="text-[#FFC857] font-bold text-lg font-philosopher">Gendhing Chill</h3>
            <button onClick={() => setViewState('player')} className="text-white/50 hover:text-white transition-colors">
                <ChevronDown size={20} />
            </button>
        </div>
        <div className="max-h-60 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
            {musicPlaylist.map((track, index) => (
                <button 
                    key={track.id}
                    onClick={() => handleTrackSelect(index)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center gap-3 group ${currentTrackIndex === index ? 'bg-[#FF7F3F] text-white' : 'hover:bg-white/10 text-white/80'}`}
                >
                    <span className={`text-xs w-4 ${currentTrackIndex === index ? 'text-white/70' : 'text-white/30'}`}>{index + 1}</span>
                    <span className="truncate font-medium flex-1">{track.title}</span>
                    {currentTrackIndex === index && isPlaying && (
                        <div className="flex gap-0.5 h-3 items-end">
                            <div className="w-0.5 bg-white animate-music-bar" style={{animationDelay: '0s'}}></div>
                            <div className="w-0.5 bg-white animate-music-bar" style={{animationDelay: '0.2s'}}></div>
                            <div className="w-0.5 bg-white animate-music-bar" style={{animationDelay: '0.4s'}}></div>
                        </div>
                    )}
                    {currentTrackIndex !== index && (
                        <Play size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    )}
                </button>
            ))}
        </div>
      </div>

      {/* Player Controls Bar */}
      <div className="flex items-center w-full">
        <div 
            ref={videoContainerRef}
            className="w-16 h-16 sm:w-20 sm:h-20 bg-[#FF7F3F] rounded-2xl flex items-center justify-center shrink-0 relative overflow-hidden group cursor-pointer border-2 border-[#2D1E12] shadow-[2px_2px_0px_0px_#2D1E12]"
            onClick={handleVideoClick}
        >
            <div className="w-full h-full">
                <video
                    ref={videoRef}
                    src="/gendhing/gending_preview.webm"
                    className="w-full h-full object-cover"
                    loop
                    muted
                    playsInline
                />
            </div>
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-20">
                <ListMusic size={24} className="text-white" />
            </div>
        </div>
        
        {/* Expandable Controls Area */}
        <div ref={controlsRef} className="flex items-center flex-1 overflow-hidden w-0 opacity-0">
            <div className="flex items-center w-full pl-3 sm:pl-4 gap-3 sm:gap-4 min-w-[280px]"> {/* min-w to prevent squashing during anim */}
                <div className="flex-1 min-w-0">
                    <div className="overflow-hidden relative w-full">
                        <p className={`text-white text-base sm:text-lg font-bold whitespace-nowrap font-philosopher ${isPlaying ? 'animate-marquee' : ''}`}>
                            {currentTrack.title}
                        </p>
                    </div>
                    <p className="text-[#FFC857] text-[10px] sm:text-xs font-bold uppercase tracking-wider mt-1">Gendhing Chill</p>
                </div>

                <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                    <button 
                        onClick={toggleMute} 
                        className="text-white/70 hover:text-[#FFC857] transition-colors p-1.5 sm:p-2 hover:bg-white/10 rounded-full"
                        title={isMuted ? "Unmute" : "Mute"}
                    >
                        {isMuted ? <VolumeX size={18} className="sm:w-5 sm:h-5" /> : <Volume2 size={18} className="sm:w-5 sm:h-5" />}
                    </button>

                    <button 
                        onClick={togglePlay} 
                        className="w-10 h-10 sm:w-12 sm:h-12 bg-white text-[#2D1E12] rounded-full flex items-center justify-center hover:bg-[#FFC857] transition-colors shadow-lg border-2 border-transparent hover:border-[#2D1E12]"
                    >
                    {isPlaying ? <Pause size={18} className="sm:w-5 sm:h-5" fill="currentColor" /> : <Play size={18} className="sm:w-5 sm:h-5 ml-0.5" fill="currentColor" />}
                    </button>
                    
                    <button 
                        onClick={handleNext} 
                        className="text-white hover:text-[#FFC857] transition-colors p-1.5 sm:p-2 hover:bg-white/10 rounded-full"
                    >
                    <SkipForward size={20} className="sm:w-6 sm:h-6" />
                    </button>

                    <button 
                        ref={chevronRef}
                        onClick={handleChevronClick} 
                        className="text-white/70 hover:text-[#FFC857] ml-0.5 sm:ml-1 p-1"
                    >
                        <ChevronUp size={20} className="sm:w-6 sm:h-6" />
                    </button>
                </div>
            </div>
        </div>
      </div>
      
      {/* Visualizer Bars (Only visible when collapsed/player mode) */}
      <div ref={(el) => {
          if (el) {
            if (viewState === 'playlist' || viewState === 'compact') {
                gsap.set(el, { opacity: 0, height: 0 });
            } else {
                gsap.set(el, { opacity: 0.3, height: 'auto' });
            }
          }
      }} className="absolute bottom-0 left-0 w-full h-1 flex items-end justify-center gap-1 opacity-30 pointer-events-none">
            {[...Array(20)].map((_, i) => {
                // Deterministic values to avoid hydration mismatch
                const randomDuration = 0.5 + ((i * 7) % 5) / 10; // 0.5s - 1.0s
                
                return (
                <div 
                    key={i} 
                    className={`w-1 bg-[#FF7F3F] rounded-t-full transition-all duration-300 ${isPlaying ? 'animate-music-bar' : 'h-0'}`}
                    style={{ 
                        height: isPlaying ? '50%' : '0%',
                        animationDelay: `${i * 0.05}s`,
                        animationDuration: `${randomDuration}s`
                    }} 
                />
                );
            })}
        </div>
    </div>
  );
}
