// @/components/SingingPractice.tsx
"use client";
import React, { useState, useRef, useEffect } from "react";
import useSingingRecorder, { PitchData } from "@/hooks/useSingingRecorder";
import { Play, Square, Mic, Loader2, RefreshCw, Volume2 } from "lucide-react";

interface SingingPracticeProps {
  audioSrc: string;
  pitchData: PitchData[];
  title?: string;
}

const SingingPractice: React.FC<SingingPracticeProps> = ({
  audioSrc,
  pitchData,
  title = "Latihan Nembang",
}) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.5);

  const {
    startRecording,
    stopRecording,
    processingState,
    score,
    feedbackMessage,
    error,
    recordedAudioUrl
  } = useSingingRecorder({
    targetSequence: pitchData,
    tolerance: 20,
  });

  // Handle Audio Events
  const handlePlay = async () => {
    if (audioRef.current) {
      try {
        await audioRef.current.play();
        await startRecording();
        setIsPlaying(true);
      } catch (e) {
        console.error("Playback/Recording failed", e);
      }
    }
  };

  const handleStop = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      stopRecording();
      setIsPlaying(false);
      setCurrentTime(0);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleEnded = () => {
    handleStop();
  };

  // Sync volume with audio element
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl sm:rounded-3xl border-3 sm:border-4 border-[#2D1E12] shadow-[6px_6px_0px_0px_#2D1E12] sm:shadow-[8px_8px_0px_0px_#2D1E12] overflow-hidden p-4 sm:p-6 md:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 sm:gap-0 mb-6 sm:mb-8">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold font-philosopher text-[#2D1E12]">
            {title}
          </h2>
          <p className="text-[#2D1E12]/60 text-xs sm:text-sm">
            Rekam suaramu dan dapatkan penilaian
          </p>
        </div>
        {processingState === "completed" && (
          <div className="flex items-center gap-2 bg-[#FFF5E4] px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border-2 border-[#2D1E12] self-start sm:self-auto">
            <span className="text-xs sm:text-sm font-bold text-[#2D1E12]">Skor:</span>
            <span className="text-lg sm:text-xl font-black text-[#FF7F3F]">
              {score}
            </span>
          </div>
        )}
      </div>

      {/* Main Display Area */}
      <div className="relative w-full h-48 sm:h-56 md:h-64 bg-[#FFF5E4] rounded-2xl border-2 border-[#2D1E12] mb-6 sm:mb-8 flex flex-col items-center justify-center overflow-hidden p-4 sm:p-6 text-center">

        {processingState === "idle" && (
          <div className="flex flex-col items-center gap-3 sm:gap-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#FF7F3F] rounded-full flex items-center justify-center text-white shadow-lg animate-bounce">
              <Mic className="w-8 h-8 sm:w-10 sm:h-10" />
            </div>
            <p className="text-base sm:text-lg font-bold text-[#2D1E12]">Siap Bernyanyi?</p>
            <p className="text-xs sm:text-sm text-[#2D1E12]/60">Tekan tombol Play untuk mulai merekam</p>
          </div>
        )}

        {processingState === "recording" && (
          <div className="flex flex-col items-center gap-3 sm:gap-4">
            <div className="w-20 h-20 sm:w-24 sm:h-24 bg-red-500 rounded-full flex items-center justify-center text-white shadow-[0_0_20px_rgba(239,68,68,0.6)] animate-pulse">
              <Mic className="w-8 h-8 sm:w-10 sm:h-10" />
            </div>
            <p className="text-base sm:text-lg font-bold text-red-500">Merekam...</p>
            <p className="text-xs sm:text-sm text-[#2D1E12]/60">Nyanyikan sesuai nada!</p>
          </div>
        )}

        {processingState === "processing" && (
          <div className="flex flex-col items-center gap-3 sm:gap-4">
            <Loader2 className="w-12 h-12 sm:w-16 sm:h-16 text-[#FF7F3F] animate-spin" />
            <p className="text-base sm:text-lg font-bold text-[#2D1E12]">Menganalisis Suara...</p>
            <p className="text-xs sm:text-sm text-[#2D1E12]/60">Mohon tunggu sebentar</p>
          </div>
        )}

        {processingState === "completed" && (
          <div className="flex flex-col items-center gap-3 sm:gap-4 w-full">
            <p className="text-xl sm:text-2xl font-bold text-[#FF7F3F]">{score}/100</p>
            <p className="text-base sm:text-lg font-medium text-[#2D1E12]">{feedbackMessage}</p>

            {recordedAudioUrl && (
              <div className="w-full max-w-xs mt-2">
                <p className="text-xs text-left mb-1 font-bold text-[#2D1E12]/60">Rekaman Anda:</p>
                <audio controls src={recordedAudioUrl} className="w-full h-7 sm:h-8" />
              </div>
            )}
          </div>
        )}

        {error && (
          <p className="text-red-500 font-bold mt-4">{error}</p>
        )}
      </div>

      {/* Audio Controls */}
      <div className="space-y-4">
        <audio
          ref={audioRef}
          src={audioSrc}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={handleEnded}
          className="hidden"
        />

        {/* Progress Bar */}
        <div className="w-full h-3 bg-[#2D1E12]/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#FF7F3F] transition-all duration-100 ease-linear will-change-transform"
            style={{ width: `${(currentTime / duration) * 100 || 0}%` }}
          />
        </div>

        {/* Volume Control - Custom UI */}
        <div className="bg-[#FFF5E4] rounded-xl sm:rounded-2xl border-2 border-[#2D1E12] p-3 sm:p-4">
          <div className="flex items-center justify-between mb-2 sm:mb-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 sm:w-8 sm:h-8 bg-[#FF7F3F] rounded-lg border-2 border-[#2D1E12] flex items-center justify-center shadow-[2px_2px_0px_0px_#2D1E12]">
                <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
              </div>
              <span className="text-xs sm:text-sm font-bold text-[#2D1E12]">Volume</span>
            </div>
            <div className="bg-white px-2.5 py-1 sm:px-3 sm:py-1 rounded-lg border-2 border-[#2D1E12] shadow-[2px_2px_0px_0px_#2D1E12]">
              <span className="text-xs sm:text-sm font-black text-[#FF7F3F]">
                {Math.round(volume * 100)}%
              </span>
            </div>
          </div>

          {/* Custom Slider Track */}
          <div className="relative w-full h-10 sm:h-8 flex items-center">
            <div className="absolute w-full h-4 sm:h-3 bg-white rounded-full border-2 border-[#2D1E12] overflow-hidden">
              {/* Filled portion */}
              <div
                className="h-full bg-[#FF7F3F] transition-all duration-150"
                style={{ width: `${volume * 100}%` }}
              />
            </div>

            {/* Invisible input for interaction */}
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={handleVolumeChange}
              className="absolute w-full h-10 sm:h-8 opacity-0 cursor-pointer z-10"
            />

            {/* Custom Thumb */}
            <div
              className="absolute w-7 h-7 sm:w-6 sm:h-6 bg-[#FFC857] rounded-full border-2 border-[#2D1E12] shadow-[3px_3px_0px_0px_#2D1E12] pointer-events-none transition-all duration-150 -ml-3.5 sm:-ml-3"
              style={{ left: `${volume * 100}%` }}
            />
          </div>
        </div>

        {/* Custom Audio Controls */}
        <div className="bg-[#FFF5E4] rounded-xl sm:rounded-2xl border-2 border-[#2D1E12] p-4 sm:p-6">
          {/* Time Display */}
          <div className="flex justify-between items-center mb-3 sm:mb-4">
            <div className="bg-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl border-2 border-[#2D1E12] shadow-[2px_2px_0px_0px_#2D1E12]">
              <span className="text-xs sm:text-sm font-bold text-[#2D1E12]">
                {Math.floor(currentTime / 60)}:{String(Math.floor(currentTime % 60)).padStart(2, '0')}
              </span>
            </div>
            <div className="text-xs sm:text-sm font-bold text-[#2D1E12]/60">
              {Math.floor(duration / 60)}:{String(Math.floor(duration % 60)).padStart(2, '0')}
            </div>
          </div>

          {/* Main Control Button */}
          <div className="flex justify-center">
            {processingState === "recording" ? (
              <button
                onClick={handleStop}
                className="group relative"
              >
                <div className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 sm:px-8 sm:py-4 rounded-xl sm:rounded-2xl border-3 sm:border-4 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] sm:shadow-[6px_6px_0px_0px_#2D1E12] transition-all active:translate-x-[2px] active:translate-y-[2px] sm:active:translate-x-[3px] sm:active:translate-y-[3px] active:shadow-[2px_2px_0px_0px_#2D1E12] sm:active:shadow-[3px_3px_0px_0px_#2D1E12] flex items-center gap-2 sm:gap-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white/20 rounded-lg flex items-center justify-center">
                    <Square className="w-5 h-5 sm:w-6 sm:h-6 fill-current" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs font-bold opacity-80">Sedang Merekam</div>
                    <div className="text-base sm:text-lg font-black">STOP</div>
                  </div>
                </div>
              </button>
            ) : (
              <button
                onClick={handlePlay}
                disabled={processingState === "processing"}
                className="group relative"
              >
                <div className={`px-6 py-3 sm:px-8 sm:py-4 rounded-xl sm:rounded-2xl border-3 sm:border-4 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] sm:shadow-[6px_6px_0px_0px_#2D1E12] transition-all flex items-center gap-2 sm:gap-3 ${processingState === "processing"
                  ? "bg-gray-300 cursor-not-allowed opacity-50"
                  : "bg-[#FF7F3F] hover:bg-[#ff6b26] active:translate-x-[2px] active:translate-y-[2px] sm:active:translate-x-[3px] sm:active:translate-y-[3px] active:shadow-[2px_2px_0px_0px_#2D1E12] sm:active:shadow-[3px_3px_0px_0px_#2D1E12] text-white"
                  }`}>
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white/20 rounded-lg flex items-center justify-center">
                    {processingState === "completed" ? (
                      <RefreshCw className="w-5 h-5 sm:w-6 sm:h-6" />
                    ) : (
                      <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-current ml-1" />
                    )}
                  </div>
                  <div className="text-left">
                    <div className="text-xs font-bold opacity-80">
                      {processingState === "completed" ? "Coba Lagi" : "Mulai Latihan"}
                    </div>
                    <div className="text-base sm:text-lg font-black">
                      {processingState === "completed" ? "ULANGI" : "PLAY"}
                    </div>
                  </div>
                </div>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingingPractice;
