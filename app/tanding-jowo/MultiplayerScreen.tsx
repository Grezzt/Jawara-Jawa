"use client";
// app/tanding-jowo/MultiplayerScreen.tsx
// Real-time multiplayer game screen via Socket.IO

import { useEffect, useState, useRef } from "react";
import { Shield, Crown, Timer, Star, Flame, CheckCircle2, XCircle, Loader2, Users, Wifi, WifiOff } from "lucide-react";
import type { MultiplayerState } from "@/hooks/useMultiplayerGame";
import { TOTAL_QUESTIONS } from "./gameData";

interface MultiplayerScreenProps {
  mpState: MultiplayerState;
  mySocketId: string | null;
  onSubmitAnswer: (idx: number) => void;
  onLeave: () => void;
}

export default function MultiplayerScreen({ mpState, mySocketId, onSubmitAnswer, onLeave }: MultiplayerScreenProps) {
  const [localTime, setLocalTime] = useState(15);
  const [localAnswered, setLocalAnswered] = useState(false);
  const [localSelected, setLocalSelected] = useState<number | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Reset on new question
  useEffect(() => {
    if (mpState.status === "playing" && mpState.currentQuestion) {
      setLocalAnswered(false);
      setLocalSelected(null);
      setLocalTime(mpState.currentQuestion.timeLimit);

      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        setLocalTime((t) => {
          if (t <= 1) { clearInterval(timerRef.current!); return 0; }
          return t - 1;
        });
      }, 1000);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [mpState.currentQuestion?.questionIndex, mpState.status]);

  function handleAnswer(idx: number) {
    if (localAnswered) return;
    setLocalAnswered(true);
    setLocalSelected(idx);
    onSubmitAnswer(idx);
  }

  const q = mpState.currentQuestion;
  const myScore = mpState.scores.find((s) => s.socketId === mySocketId);
  const opponentScore = mpState.scores.find((s) => s.socketId !== mySocketId);
  const timerPct = (localTime / (q?.timeLimit || 15)) * 100;
  const timerColor = localTime <= 5 ? "bg-red-500" : localTime <= 10 ? "bg-[#FFC857]" : "bg-[#FF7F3F]";

  // ── Waiting for opponent ──────────────────────────────────────────
  if (mpState.status === "connecting" || mpState.status === "waiting") {
    return (
      <main className="min-h-screen bg-[#2D1E12] flex items-center justify-center">
        <div className="text-center">
          <div className="relative w-24 h-24 mx-auto mb-6">
            <div className="absolute inset-0 rounded-full border-4 border-[#FF7F3F]/30 animate-ping" />
            <div className="w-24 h-24 rounded-full bg-[#FF7F3F]/20 border-4 border-[#FF7F3F] flex items-center justify-center">
              <Users size={36} className="text-[#FFC857]" />
            </div>
          </div>
          <p className="text-[#FFC857] font-bold text-xl mb-2">Mencari Lawan…</p>
          <p className="text-white/60 text-sm mb-8">Menunggu pemain lain bergabung ke ruanganmu</p>
          <div className="flex justify-center gap-2 mb-8">
            {[0, 1, 2].map((i) => (
              <div key={i} className="w-2 h-2 bg-[#FF7F3F] rounded-full animate-bounce" style={{ animationDelay: `${i * 0.2}s` }} />
            ))}
          </div>
          <button onClick={onLeave} className="text-white/40 hover:text-white/70 text-sm underline transition-colors">
            Batal
          </button>
        </div>
      </main>
    );
  }

  // ── Countdown ─────────────────────────────────────────────────────
  if (mpState.status === "countdown") {
    return (
      <main className="min-h-screen bg-[#2D1E12] flex items-center justify-center">
        <div className="text-center">
          <p className="text-[#FFC857] font-bold text-xl mb-4 tracking-widest uppercase">Lawan ditemukan!</p>
          {mpState.opponents[0] && (
            <p className="text-white/60 mb-6">Tanding vs <span className="text-white font-bold">{mpState.opponents[0].displayName}</span></p>
          )}
          <div key={mpState.countdownValue} className="text-[12rem] font-bold text-white font-philosopher leading-none animate-bounce">
            {mpState.countdownValue}
          </div>
          <p className="text-white/60 text-lg mt-4">Bersiap!</p>
        </div>
      </main>
    );
  }

  // ── Disconnected ──────────────────────────────────────────────────
  if (mpState.status === "disconnected") {
    return (
      <main className="min-h-screen bg-[#2D1E12] flex items-center justify-center">
        <div className="text-center">
          <WifiOff size={64} className="text-red-400 mx-auto mb-4" />
          <p className="text-white font-bold text-xl mb-2">{mpState.error || "Koneksi terputus."}</p>
          <button onClick={onLeave} className="mt-6 bg-[#FF7F3F] text-white px-8 py-3 rounded-2xl font-bold border-4 border-white/20 hover:scale-105 transition-transform">
            Kembali ke Lobby
          </button>
        </div>
      </main>
    );
  }

  // ── Playing / Revealing ───────────────────────────────────────────
  if ((mpState.status === "playing" || mpState.status === "revealing") && q) {
    function optionClass(idx: number) {
      const base = "w-full p-5 rounded-2xl font-bold text-lg border-4 border-[#2D1E12] shadow-[6px_6px_0px_0px_#2D1E12] transition-all text-left flex items-center justify-between gap-2 ";
      if (mpState.status === "playing" && !localAnswered) return base + "bg-white hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_#2D1E12]";
      if (mpState.status === "revealing") {
        if (idx === mpState.correctAnswer) return base + "bg-green-400 text-white shadow-[6px_6px_0px_0px_#15803d]";
        if (localSelected === idx && idx !== mpState.correctAnswer) return base + "bg-red-400 text-white shadow-[6px_6px_0px_0px_#b91c1c]";
        return base + "bg-gray-100 text-[#2D1E12]/40";
      }
      if (localAnswered) {
        if (idx === localSelected) return base + "bg-[#FFC857]/60 border-[#2D1E12]";
        return base + "bg-gray-100 text-[#2D1E12]/40";
      }
      return base + "bg-white";
    }

    return (
      <main className="min-h-screen bg-[#FFF5E4] text-[#2D1E12] font-sans">
        <div className="fixed inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(#2D1E12 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        <div className="container mx-auto px-4 py-24 max-w-4xl relative z-10">
          {/* Connection indicator */}
          <div className="flex justify-end mb-2">
            <div className="flex items-center gap-1.5 text-xs text-green-600 font-medium">
              <Wifi size={12} /><span>Live</span>
            </div>
          </div>

          {/* Score Board */}
          <div className="flex items-center justify-between gap-4 mb-6">
            <div className="flex-1 bg-white rounded-2xl border-4 border-[#2D1E12] shadow-[6px_6px_0px_0px_#2D1E12] p-4 flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#FF7F3F] to-[#FFC857] border-2 border-[#2D1E12] flex items-center justify-center flex-shrink-0">
                <Shield size={20} className="text-white" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#2D1E12]/60">KAMU</p>
                <p className="text-3xl font-bold text-[#FF7F3F]">{myScore?.score ?? 0}</p>
              </div>
              {(myScore?.streak ?? 0) >= 2 && (
                <div className="ml-auto flex items-center gap-1 bg-[#FFC857] px-2 py-1 rounded-full border border-[#2D1E12]">
                  <Flame size={12} /><span className="text-xs font-bold">x{myScore?.streak}</span>
                </div>
              )}
            </div>

            <div className="flex-shrink-0 text-center">
              <p className="text-xs font-bold text-[#2D1E12]/60">SOAL</p>
              <p className="text-2xl font-bold text-[#2D1E12]">{q.questionIndex + 1}/{TOTAL_QUESTIONS}</p>
            </div>

            <div className="flex-1 bg-white rounded-2xl border-4 border-[#2D1E12] shadow-[6px_6px_0px_0px_#2D1E12] p-4 flex items-center gap-3 flex-row-reverse">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#2D1E12] to-[#8B2E2E] border-2 border-[#2D1E12] flex items-center justify-center flex-shrink-0">
                <Crown size={20} className="text-[#FFC857]" />
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-[#2D1E12]/60">{opponentScore?.displayName?.toUpperCase() ?? "LAWAN"}</p>
                <p className="text-3xl font-bold text-[#2D1E12]">{opponentScore?.score ?? 0}</p>
              </div>
              {(opponentScore?.streak ?? 0) >= 2 && (
                <div className="mr-auto flex items-center gap-1 bg-[#FFC857] px-2 py-1 rounded-full border border-[#2D1E12]">
                  <Flame size={12} /><span className="text-xs font-bold">x{opponentScore?.streak}</span>
                </div>
              )}
            </div>
          </div>

          {/* Timer */}
          <div className="mb-6">
            <div className="flex justify-between mb-2">
              <span className="text-sm font-bold flex items-center gap-1"><Timer size={14} />Waktu</span>
              <span className={`text-sm font-bold ${localTime <= 5 ? "text-red-500" : ""}`}>{localTime}s</span>
            </div>
            <div className="w-full h-4 bg-white border-4 border-[#2D1E12] rounded-full overflow-hidden">
              <div className={`h-full ${timerColor} transition-all duration-1000`} style={{ width: `${timerPct}%` }} />
            </div>
          </div>

          {/* Question Card */}
          <div className="bg-white rounded-[2rem] p-8 border-4 border-[#2D1E12] shadow-[12px_12px_0px_0px_#2D1E12] mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#FFC857] border-2 border-[#2D1E12] rounded-full mb-6">
              <Star size={14} className="text-[#2D1E12]" />
              <span className="text-sm font-bold text-[#2D1E12]">{q.category}</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-[#2D1E12] mb-8 font-philosopher leading-relaxed">{q.question}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {q.options.map((opt, idx) => (
                <button key={idx} onClick={() => handleAnswer(idx)} disabled={localAnswered || mpState.status === "revealing"} className={optionClass(idx)}>
                  <span>{opt}</span>
                  {mpState.status === "revealing" && idx === mpState.correctAnswer && <CheckCircle2 size={22} className="text-white flex-shrink-0" />}
                  {mpState.status === "revealing" && localSelected === idx && idx !== mpState.correctAnswer && <XCircle size={22} className="text-white flex-shrink-0" />}
                </button>
              ))}
            </div>
          </div>

          {/* Opponent status */}
          <div className="flex items-center justify-center gap-2 text-sm text-[#2D1E12]/60 font-medium">
            <Crown size={14} />
            <span>
              {mpState.opponentAnswered
                ? "Lawan sudah menjawab! ⚡"
                : "Lawan sedang berpikir…"}
            </span>
          </div>
        </div>
      </main>
    );
  }

  return null;
}
