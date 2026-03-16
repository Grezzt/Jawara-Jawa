"use client";
// app/tanding-jowo/ResultScreen.tsx
// End-of-game result for AI, Solo, and Multiplayer modes

import { Crown, Shield, Swords, Trophy, Flame, Star, Users, RotateCcw, ChevronRight, Bot, Zap, Medal } from "lucide-react";
import type { GameMode, PlayerState } from "./gameData";
import { TOTAL_QUESTIONS } from "./gameData";
import type { PlayerScore } from "@/hooks/useMultiplayerGame";

interface ResultScreenProps {
  mode: GameMode;
  // For AI / Solo
  players?: [PlayerState, PlayerState];
  opponentName?: string;
  // For Multiplayer
  finalScores?: PlayerScore[];
  mySocketId?: string | null;
  // Callbacks
  onPlayAgain: () => void;
  onLobby: () => void;
}

export default function ResultScreen({
  mode, players, opponentName, finalScores, mySocketId, onPlayAgain, onLobby,
}: ResultScreenProps) {

  // ── Multiplayer result ────────────────────────────────────────────
  if (mode === "multiplayer" && finalScores) {
    const me = finalScores.find((s) => s.socketId === mySocketId);
    const opp = finalScores.find((s) => s.socketId !== mySocketId);
    const iWon = me?.isWinner;
    const isDraw = me?.isDraw;

    return (
      <main className="min-h-screen bg-[#FFF5E4] text-[#2D1E12] font-sans">
        <div className="fixed inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(#2D1E12 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        <div className="container mx-auto px-4 py-32 max-w-2xl relative z-10">
          <div className="bg-white rounded-[2.5rem] border-4 border-[#2D1E12] shadow-[12px_12px_0px_0px_#2D1E12] p-8 md:p-12 text-center mb-8">
            <div className={`w-24 h-24 rounded-full border-4 border-[#2D1E12] flex items-center justify-center mx-auto mb-6 shadow-[6px_6px_0px_0px_#2D1E12] ${iWon ? "bg-gradient-to-br from-[#FFC857] to-[#FF7F3F]" : isDraw ? "bg-[#FFF5E4]" : "bg-gradient-to-br from-[#2D1E12] to-[#8B2E2E]"}`}>
              {iWon ? <Crown size={44} className="text-white" /> : isDraw ? <Swords size={44} className="text-[#FF7F3F]" /> : <Shield size={44} className="text-[#FFC857]" />}
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#2D1E12] mb-3 font-philosopher">
              {iWon ? "Kamu Menang! 🎉" : isDraw ? "Seri! 🤝" : "Lawan Menang! 😔"}
            </h2>
            <p className="text-[#2D1E12]/70 text-lg mb-10">
              {iWon ? "Luar biasa! Kamu Jawara Jawa sejati!" : isDraw ? "Sama kuat! Coba lagi buat nentuin pemenang." : "Jangan menyerah, latihan lagi!"}
            </p>
            <div className="flex items-center justify-center gap-6 mb-10">
              <ScoreBox icon={Shield} label="KAMU" score={me?.score ?? 0} color="text-[#FF7F3F]" gradient="from-[#FF7F3F] to-[#FFC857]" />
              <span className="text-2xl font-bold text-[#2D1E12]">VS</span>
              <ScoreBox icon={Crown} label={opp?.displayName?.toUpperCase() ?? "LAWAN"} score={opp?.score ?? 0} color="text-[#2D1E12]" gradient="from-[#2D1E12] to-[#8B2E2E]" iconColor="text-[#FFC857]" />
            </div>
            <ActionButtons onPlayAgain={onPlayAgain} onLobby={onLobby} />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard icon={Trophy} label="Poinmu" value={me?.score ?? 0} accent />
            <StatCard icon={Flame} label="Streak" value={me?.streak ?? 0} />
            <StatCard icon={Star} label="Total Soal" value={TOTAL_QUESTIONS} />
            <StatCard icon={Medal} label="Poin Lawan" value={opp?.score ?? 0} />
          </div>
        </div>
      </main>
    );
  }

  // ── AI / Solo result ──────────────────────────────────────────────
  const p = players!;
  const isAI = mode === "ai";
  const isSolo = mode === "solo";
  const playerWon = isAI && p[0].score > p[1].score;
  const draw = isAI && p[0].score === p[1].score;

  return (
    <main className="min-h-screen bg-[#FFF5E4] text-[#2D1E12] font-sans">
      <div className="fixed inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(#2D1E12 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
      <div className="container mx-auto px-4 py-32 max-w-2xl relative z-10">
        <div className="bg-white rounded-[2.5rem] border-4 border-[#2D1E12] shadow-[12px_12px_0px_0px_#2D1E12] p-8 md:p-12 text-center mb-8">
          <div className={`w-24 h-24 rounded-full border-4 border-[#2D1E12] flex items-center justify-center mx-auto mb-6 shadow-[6px_6px_0px_0px_#2D1E12] ${isSolo ? "bg-gradient-to-br from-blue-400 to-blue-600" : playerWon ? "bg-gradient-to-br from-[#FFC857] to-[#FF7F3F]" : draw ? "bg-[#FFF5E4]" : "bg-gradient-to-br from-[#2D1E12] to-[#8B2E2E]"}`}>
            {isSolo ? <Zap size={44} className="text-white" /> : playerWon ? <Crown size={44} className="text-white" /> : draw ? <Swords size={44} className="text-[#FF7F3F]" /> : <Shield size={44} className="text-[#FFC857]" />}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#2D1E12] mb-3 font-philosopher">
            {isSolo ? "Tantangan Selesai! ✅" : playerWon ? "Kamu Menang! 🎉" : draw ? "Seri! 🤝" : "Lawan Menang! 😔"}
          </h2>
          <p className="text-[#2D1E12]/70 text-lg mb-10">
            {isSolo ? `Kamu menjawab ${p[0].score} dari ${TOTAL_QUESTIONS} soal dengan benar!` : playerWon ? "Mantap! Kamu Jawara Jawa sejati!" : draw ? "Sama kuat! Coba lagi buat nentuin pemenang." : "Latihan terus, kamu bisa lebih baik!"}
          </p>
          {isAI && (
            <div className="flex items-center justify-center gap-6 mb-10">
              <ScoreBox icon={Shield} label="KAMU" score={p[0].score} color="text-[#FF7F3F]" gradient="from-[#FF7F3F] to-[#FFC857]" />
              <span className="text-2xl font-bold text-[#2D1E12]">VS</span>
              <ScoreBox icon={Bot} label={opponentName?.toUpperCase() ?? "AI BOT"} score={p[1].score} color="text-[#2D1E12]" gradient="from-[#2D1E12] to-[#8B2E2E]" iconColor="text-[#FFC857]" />
            </div>
          )}
          {isSolo && (
            <div className="flex items-center justify-center mb-10">
              <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl border-4 border-[#2D1E12] min-w-[140px]">
                <p className="text-7xl font-bold text-blue-600 font-philosopher">{p[0].score}</p>
                <p className="text-sm text-[#2D1E12]/60 mt-1">dari {TOTAL_QUESTIONS} soal</p>
              </div>
            </div>
          )}
          <ActionButtons onPlayAgain={onPlayAgain} onLobby={onLobby} />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard icon={Trophy} label="Poinmu" value={p[0].score} accent />
          <StatCard icon={Flame} label="Streak Max" value={p[0].streak} />
          <StatCard icon={Star} label="Total Soal" value={TOTAL_QUESTIONS} />
          {isAI && <StatCard icon={Bot} label="Poin AI" value={p[1].score} />}
          {isSolo && <StatCard icon={Zap} label="Akurasi" value={`${Math.round(p[0].score / TOTAL_QUESTIONS * 100)}%`} />}
        </div>
      </div>
    </main>
  );
}

// ── Shared sub-components ────────────────────────────────────────────────────

function ScoreBox({ icon: Icon, label, score, color, gradient, iconColor }: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string; score: number; color: string; gradient: string; iconColor?: string;
}) {
  return (
    <div className="flex-1 text-center p-5 rounded-2xl border-4 border-[#2D1E12] bg-white/50">
      <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${gradient} border-2 border-[#2D1E12] flex items-center justify-center mx-auto mb-2`}>
        <Icon size={22} className={iconColor ?? "text-white"} />
      </div>
      <p className="text-xs font-bold text-[#2D1E12]/60 mb-1">{label}</p>
      <p className={`text-5xl font-bold ${color}`}>{score}</p>
      <p className="text-sm text-[#2D1E12]/60 mt-1">dari {TOTAL_QUESTIONS} soal</p>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, accent }: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string; value: string | number; accent?: boolean;
}) {
  return (
    <div className={`flex flex-col items-center gap-1 px-4 py-4 rounded-2xl border-4 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] ${accent ? "bg-[#FF7F3F] text-white" : "bg-white text-[#2D1E12]"}`}>
      <Icon size={22} className={accent ? "text-white" : "text-[#FF7F3F]"} />
      <span className="text-2xl font-bold">{value}</span>
      <span className={`text-xs font-semibold ${accent ? "text-white/80" : "text-[#2D1E12]/60"}`}>{label}</span>
    </div>
  );
}

function ActionButtons({ onPlayAgain, onLobby }: { onPlayAgain: () => void; onLobby: () => void }) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center">
      <button onClick={onPlayAgain} className="bg-[#FF7F3F] text-white px-8 py-4 rounded-2xl font-bold text-lg border-4 border-[#2D1E12] shadow-[6px_6px_0px_0px_#2D1E12] hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_#2D1E12] transition-all flex items-center justify-center gap-2">
        <RotateCcw size={22} />Main Lagi
      </button>
      <button onClick={onLobby} className="bg-white text-[#2D1E12] px-8 py-4 rounded-2xl font-bold text-lg border-4 border-[#2D1E12] shadow-[6px_6px_0px_0px_#2D1E12] hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_#2D1E12] transition-all flex items-center justify-center gap-2">
        <ChevronRight size={22} />Ke Lobby
      </button>
    </div>
  );
}
