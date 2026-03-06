"use client";

import { useState, useCallback, useEffect } from "react";
import { Flashcard } from "@/components/Flashcard";
import type { KataJawa } from "@/data/kosaKataJawa";
import { ChevronLeft, ChevronRight, Shuffle } from "lucide-react";

interface FlashcardControllerProps {
  data: KataJawa[];
}

export default function FlashcardController({ data }: FlashcardControllerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [shuffledData, setShuffledData] = useState<KataJawa[]>(data);
  const [isLoading, setIsLoading] = useState(false);

  // Shuffle data on mount to ensure client-side randomness
  useEffect(() => {
    setShuffledData([...data].sort(() => Math.random() - 0.5));
  }, [data]);

  const currentCard = shuffledData[currentIndex];
  const total = shuffledData.length;

  const changeCard = useCallback((action: () => void) => {
    setIsLoading(true);
    setTimeout(() => {
      action();
      setIsLoading(false);
    }, 500);
  }, []);

  const nextCard = useCallback(() => {
    if (isLoading) return;
    changeCard(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    });
  }, [total, isLoading, changeCard]);

  const prevCard = useCallback(() => {
    if (isLoading) return;
    changeCard(() => {
      setCurrentIndex((prev) => (prev - 1 + total) % total);
    });
  }, [total, isLoading, changeCard]);

  const reshuffle = useCallback(() => {
    if (isLoading) return;
    changeCard(() => {
      setShuffledData([...data].sort(() => Math.random() - 0.5));
      setCurrentIndex(0);
    });
  }, [data, isLoading, changeCard]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isLoading) return;
      if (e.key === "ArrowRight") nextCard();
      if (e.key === "ArrowLeft") prevCard();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextCard, prevCard, isLoading]);

  return (
    <div className="flex flex-col items-center w-full max-w-5xl gap-8">
      {/* Progress & Controls */}
      <div className="flex items-center justify-between w-full max-w-3xl px-4">
        <div className="text-[#2D1E12] font-bold font-philosopher text-xl">
          Kartu {currentIndex + 1} / {total}
        </div>
        <button
          onClick={reshuffle}
          disabled={isLoading}
          className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-[#2D1E12] bg-[#FFC857] rounded-xl border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#2D1E12] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Shuffle size={16} />
          Acak Ulang
        </button>
      </div>

      <div className="flex items-center gap-4 w-full">
        {/* Tombol Kiri */}
        <button
          type="button"
          onClick={prevCard}
          disabled={isLoading}
          className="hidden md:flex p-4 rounded-full bg-white border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#2D1E12] transition-all text-[#2D1E12] disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Previous Card"
        >
          <ChevronLeft size={32} />
        </button>

        {/* Kartu Area */}
        <div className="flex-1 w-full">
            <Flashcard data={currentCard} isLoading={isLoading} />
        </div>

        {/* Tombol Kanan */}
        <button
          type="button"
          onClick={nextCard}
          disabled={isLoading}
          className="hidden md:flex p-4 rounded-full bg-[#FF7F3F] border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#2D1E12] transition-all text-white disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Next Card"
        >
          <ChevronRight size={32} />
        </button>
      </div>

      {/* Mobile Navigation */}
      <div className="flex md:hidden items-center gap-4 w-full justify-center mt-4">
        <button
          type="button"
          onClick={prevCard}
          disabled={isLoading}
          className="p-4 rounded-full bg-white border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_#2D1E12] transition-all text-[#2D1E12] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          type="button"
          onClick={nextCard}
          disabled={isLoading}
          className="p-4 rounded-full bg-[#FF7F3F] border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_#2D1E12] transition-all text-white disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
}
