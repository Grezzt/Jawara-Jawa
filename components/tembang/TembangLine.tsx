"use client";

import Image from "next/image";
import SingingPractice from "@/components/SingingPractice";

interface LyricLine {
  id: number;
  imageLine?: string;
  audioLine: string;
  altText: string;
  notation?: string;
  lyrics?: string;
}

interface TembangLineProps {
  line: LyricLine;
  index: number;
  musicId: number;
  isPracticing: boolean;
  onTogglePractice: () => void;
  pitchData: any;
}

const TembangLine = ({
  line,
  index,
  musicId,
  isPracticing,
  onTogglePractice,
  pitchData,
}: TembangLineProps) => {
  const renderContent = () => {
    if (line.notation && line.lyrics) {
      return (
        <div className="w-full mb-3 sm:mb-4 bg-white rounded-lg border-2 border-[#2D1E12] shadow-[3px_3px_0px_0px_#2D1E12] p-4 sm:p-6">
          {/* Notasi Angka */}
          <div className="text-center mb-2">
            <p className="text-lg sm:text-xl md:text-2xl font-bold text-[#2D1E12] tracking-widest font-mono">
              {line.notation}
            </p>
          </div>
          {/* Lirik */}
          <div className="text-center">
            <p className="text-sm sm:text-base md:text-lg text-[#2D1E12] tracking-wide">
              {line.lyrics}
            </p>
          </div>
        </div>
      );
    }
    if (line.imageLine) {
      return (
        <div className="w-full mb-3 sm:mb-4">
          <Image
            src={line.imageLine}
            alt={line.altText}
            width={800}
            height={200}
            className="w-full rounded-lg border-2 border-[#2D1E12] shadow-[3px_3px_0px_0px_#2D1E12]"
          />
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-[#FFF5E4] rounded-xl p-3 sm:p-4 border-2 border-[#2D1E12]/10">
      {/* Nomor Baris */}
      <div className="flex items-center gap-2 mb-3">
        <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#FF7F3F] text-white flex items-center justify-center text-xs sm:text-sm font-semibold">
          {index + 1}
        </div>
        <p className="text-xs sm:text-sm text-[#2D1E12]/70 font-medium">
          Baris {index + 1}
        </p>
      </div>

      {/* Notasi dan Lirik */}
      {renderContent()}

      {/* Audio Player */}
      <div className="w-full flex flex-col gap-3 sm:gap-4">
        <audio controls className="w-full h-8 sm:h-10" preload="none">
          <source src={line.audioLine} type="audio/mpeg" />
          Browser kamu tidak mendukung audio.
        </audio>

        {/* Practice Button & Component */}
        {pitchData && (
          <div className="w-full">
            <button
              onClick={onTogglePractice}
              className={`w-full py-2.5 px-3 sm:py-2 sm:px-4 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2 text-sm sm:text-base ${isPracticing
                ? "bg-[#2D1E12] text-white"
                : "bg-[#FF7F3F] text-white hover:bg-[#e66a2e]"
                }`}
            >
              {isPracticing ? (
                <>
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                  <span className="hidden sm:inline">Tutup Latihan</span>
                  <span className="sm:hidden">Tutup</span>
                </>
              ) : (
                <>
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
                    />
                  </svg>
                  <span className="hidden sm:inline">Mulai Latihan Nyanyi</span>
                  <span className="sm:hidden">Latihan</span>
                </>
              )}
            </button>

            {/* Practice Component Area */}
            <div
              className={`transition-all duration-500 ease-in-out overflow-hidden ${isPracticing
                ? "max-h-[800px] opacity-100 mt-3 sm:mt-4"
                : "max-h-0 opacity-0"
                }`}
            >
              {isPracticing && (
                <div className="bg-white shadow-inner">
                  <SingingPractice
                    audioSrc={line.audioLine}
                    pitchData={pitchData}
                    title={`Latihan: Tembang ${musicId} - Baris ${index + 1}`}
                  />
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TembangLine;
