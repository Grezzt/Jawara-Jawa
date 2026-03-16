"use client";
// app/tanding-jowo/PlayingScreen.tsx
// Shared quiz UI for AI and Solo modes

import { CheckCircle2, XCircle, Timer, Flame, Shield, Crown, Star, Bot, Zap } from "lucide-react";
import type { GameMode, PlayerState } from "./gameData";
import { TOTAL_QUESTIONS, TIME_PER_QUESTION } from "./gameData";

interface Question {
  question: string;
  options: string[];
  correct: number;
  category: string;
}

interface PlayingScreenProps {
  mode: GameMode;
  q: Question;
  qIndex: number;
  timeLeft: number;
  players: [PlayerState, PlayerState];
  selected: number | null;
  answered: boolean;
  opponentName: string;
  opponentThinking: boolean;
  onAnswer: (idx: number) => void;
}

export default function PlayingScreen({
  mode, q, qIndex, timeLeft, players, selected, answered, opponentName, opponentThinking, onAnswer,
}: PlayingScreenProps) {
  const timerPercent = (timeLeft / TIME_PER_QUESTION) * 100;
  const timerColor = timeLeft <= 5 ? "bg-red-500" : timeLeft <= 10 ? "bg-[#FFC857]" : "bg-[#FF7F3F]";

  function optionClass(idx: number) {
    let cls = "w-full p-5 rounded-2xl font-bold text-lg border-4 border-[#2D1E12] shadow-[6px_6px_0px_0px_#2D1E12] transition-all text-left flex items-center justify-between gap-2 ";
    if (!answered) return cls + "bg-white hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_#2D1E12]";
    if (idx === q.correct) return cls + "bg-green-400 text-white shadow-[6px_6px_0px_0px_#15803d]";
    if (selected === idx && idx !== q.correct) return cls + "bg-red-400 text-white shadow-[6px_6px_0px_0px_#b91c1c]";
    return cls + "bg-gray-100 text-[#2D1E12]/40";
  }

  return (
    <main className="min-h-screen bg-[#FFF5E4] text-[#2D1E12] font-sans">
      <div className="fixed inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(#2D1E12 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
      <div className="container mx-auto px-4 py-24 max-w-4xl relative z-10">

        {/* Score Board */}
        <div className="flex items-center justify-between gap-4 mb-6">
          {/* Player */}
          <div className="flex-1 bg-white rounded-2xl border-4 border-[#2D1E12] shadow-[6px_6px_0px_0px_#2D1E12] p-4 flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#FF7F3F] to-[#FFC857] border-2 border-[#2D1E12] flex items-center justify-center flex-shrink-0">
              <Shield size={20} className="text-white" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#2D1E12]/60">KAMU</p>
              <p className="text-3xl font-bold text-[#FF7F3F]">{players[0].score}</p>
            </div>
            {players[0].streak >= 2 && (
              <div className="ml-auto flex items-center gap-1 bg-[#FFC857] px-2 py-1 rounded-full border border-[#2D1E12]">
                <Flame size={12} className="text-[#2D1E12]" /><span className="text-xs font-bold text-[#2D1E12]">x{players[0].streak}</span>
              </div>
            )}
          </div>
          <div className="flex-shrink-0 text-center">
            <p className="text-xs font-bold text-[#2D1E12]/60">SOAL</p>
            <p className="text-2xl font-bold text-[#2D1E12]">{qIndex + 1}/{TOTAL_QUESTIONS}</p>
          </div>
          {/* Opponent */}
          {mode !== "solo" && (
            <div className="flex-1 bg-white rounded-2xl border-4 border-[#2D1E12] shadow-[6px_6px_0px_0px_#2D1E12] p-4 flex items-center gap-3 flex-row-reverse">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#2D1E12] to-[#8B2E2E] border-2 border-[#2D1E12] flex items-center justify-center flex-shrink-0">
                {mode === "ai" ? <Bot size={20} className="text-[#FFC857]" /> : <Crown size={20} className="text-[#FFC857]" />}
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-[#2D1E12]/60 uppercase">{opponentName}</p>
                <p className="text-3xl font-bold text-[#2D1E12]">{players[1].score}</p>
              </div>
              {players[1].streak >= 2 && (
                <div className="mr-auto flex items-center gap-1 bg-[#FFC857] px-2 py-1 rounded-full border border-[#2D1E12]">
                  <Flame size={12} className="text-[#2D1E12]" /><span className="text-xs font-bold text-[#2D1E12]">x{players[1].streak}</span>
                </div>
              )}
            </div>
          )}
          {mode === "solo" && (
            <div className="flex-1 bg-white rounded-2xl border-4 border-[#2D1E12] shadow-[6px_6px_0px_0px_#2D1E12] p-4 flex items-center gap-3 flex-row-reverse">
              <div className="w-11 h-11 rounded-full bg-blue-100 border-2 border-[#2D1E12] flex items-center justify-center flex-shrink-0">
                <Zap size={20} className="text-blue-600" />
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-[#2D1E12]/60">STREAK</p>
                <p className="text-3xl font-bold text-blue-600">{players[0].streak}</p>
              </div>
            </div>
          )}
        </div>

        {/* Timer */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-bold flex items-center gap-1"><Timer size={14} />Waktu</span>
            <span className={`text-sm font-bold ${timeLeft <= 5 ? "text-red-500" : ""}`}>{timeLeft}s</span>
          </div>
          <div className="w-full h-4 bg-white border-4 border-[#2D1E12] rounded-full overflow-hidden">
            <div className={`h-full ${timerColor} transition-all duration-1000`} style={{ width: `${timerPercent}%` }} />
          </div>
        </div>

        {/* Question */}
        <div className="bg-white rounded-[2rem] p-8 md:p-10 border-4 border-[#2D1E12] shadow-[12px_12px_0px_0px_#2D1E12] mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#FFC857] border-2 border-[#2D1E12] rounded-full mb-6">
            <Star size={14} className="text-[#2D1E12]" />
            <span className="text-sm font-bold text-[#2D1E12]">{q.category}</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-[#2D1E12] mb-8 font-philosopher leading-relaxed">{q.question}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {q.options.map((opt, idx) => (
              <button key={idx} onClick={() => onAnswer(idx)} disabled={answered} className={optionClass(idx)}>
                <span>{opt}</span>
                {answered && idx === q.correct && <CheckCircle2 size={22} className="text-white flex-shrink-0" />}
                {answered && selected === idx && idx !== q.correct && <XCircle size={22} className="text-white flex-shrink-0" />}
              </button>
            ))}
          </div>
        </div>

        {/* Opponent status */}
        {mode !== "solo" && (
          <div className="flex items-center justify-center gap-2 text-sm text-[#2D1E12]/60 font-medium">
            {mode === "ai" ? <Bot size={14} /> : <Crown size={14} />}
            <span>
              {answered && players[1].lastCorrect !== null
                ? players[1].lastCorrect ? `${opponentName} menjawab benar! 💀` : `${opponentName} menjawab salah! 😅`
                : opponentThinking ? `${opponentName} sedang berpikir…` : `Menunggu ${opponentName}…`}
            </span>
          </div>
        )}
      </div>
    </main>
  );
}
