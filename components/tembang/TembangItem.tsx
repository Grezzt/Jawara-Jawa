"use client";

import { MusicItem } from "@/data/music";
import TembangLine from "./TembangLine";

interface TembangItemProps {
  music: MusicItem;
  isExpanded: boolean;
  onToggleExpand: (id: number, isLocked: boolean) => void;
  practicingLineId: string | null;
  onTogglePractice: (songId: number, lineId: number) => void;
  pitchDataMap: Record<string, any>;
}

const TembangItem = ({
  music,
  isExpanded,
  onToggleExpand,
  practicingLineId,
  onTogglePractice,
  pitchDataMap,
}: TembangItemProps) => {
  const isLocked = !music.lyrics;

  return (
    <div className="bg-white border-2 border-[#2D1E12] rounded-2xl shadow-[6px_6px_0px_0px_#2D1E12] overflow-hidden transition-all duration-300">
      {/* Title Button */}
      <button
        onClick={() => onToggleExpand(music.id, isLocked)}
        disabled={isLocked}
        className={`w-full p-4 sm:p-6 flex items-center justify-between transition-colors duration-200 ${isLocked
            ? "cursor-not-allowed opacity-60"
            : "hover:bg-[#FFF5E4] cursor-pointer"
          }`}
      >
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Nomor dengan Ikon Kunci jika terkunci */}
          <div
            className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full text-white flex items-center justify-center font-semibold relative text-sm sm:text-base ${isLocked ? "bg-gray-400" : "bg-[#FF7F3F]"
              }`}
          >
            {music.id}
            {/* Ikon Gembok untuk tembang yang terkunci */}
            {isLocked && (
              <div className="absolute -top-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 bg-[#2D1E12] rounded-full flex items-center justify-center">
                <svg
                  className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            )}
          </div>
          <h3
            className={`text-lg sm:text-xl font-semibold text-left ${isLocked ? "text-gray-400" : ""
              }`}
          >
            {music.title}
          </h3>
        </div>

        {/* Chevron Icon - hanya untuk yang tidak terkunci */}
        {!isLocked && (
          <svg
            className={`w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-300 flex-shrink-0 ${isExpanded ? "rotate-180" : ""
              }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        )}
      </button>

      {/* Expanded Content - hanya untuk yang tidak terkunci */}
      {!isLocked && (
        <div
          className={`overflow-hidden transition-all duration-300 ${isExpanded ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"
            }`}
        >
          <div className="px-4 sm:px-6 pb-4 sm:pb-6 pt-2 border-t-2 border-[#2D1E12]/10">
            {/* Jika ada lyrics (Gambuh & Pocung) */}
            {music.lyrics && (
              <div className="space-y-6">
                {music.lyrics.map((line, index) => (
                  <TembangLine
                    key={line.id}
                    line={line}
                    index={index}
                    musicId={music.id}
                    isPracticing={practicingLineId === `${music.id}-${line.id}`}
                    onTogglePractice={() =>
                      onTogglePractice(music.id, line.id)
                    }
                    pitchData={pitchDataMap[`${music.id}-${line.id}`]}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TembangItem;
