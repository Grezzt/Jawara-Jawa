"use client";

import { useState } from "react";
import { MusicItem } from "@/data/music";
import TembangItem from "./TembangItem";

interface TembangListProps {
  playlist: MusicItem[];
  pitchDataMap: Record<string, any>;
}

const TembangList = ({ playlist, pitchDataMap }: TembangListProps) => {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [practicingLineId, setPracticingLineId] = useState<string | null>(null);

  const toggleExpand = (id: number, isLocked: boolean) => {
    if (isLocked) return; // Tidak bisa expand jika terkunci
    setExpandedId(expandedId === id ? null : id);
    setPracticingLineId(null); // Reset practice when changing song
  };

  const togglePractice = (songId: number, lineId: number) => {
    const key = `${songId}-${lineId}`;
    setPracticingLineId(practicingLineId === key ? null : key);
  };

  return (
    <div className="max-w-full sm:max-w-2xl lg:max-w-3xl mx-auto mt-8 sm:mt-10 md:mt-12 space-y-3 sm:space-y-4 px-2 sm:px-0">
      {playlist.map((music) => (
        <TembangItem
          key={music.id}
          music={music}
          isExpanded={expandedId === music.id}
          onToggleExpand={toggleExpand}
          practicingLineId={practicingLineId}
          onTogglePractice={togglePractice}
          pitchDataMap={pitchDataMap}
        />
      ))}
    </div>
  );
};

export default TembangList;
