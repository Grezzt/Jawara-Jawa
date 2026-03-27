// @/app/tanding-jowo/page.tsx
"use client";

import { useState, useEffect, useCallback } from "react";
import NavbarLanding from "@/components/NavbarLanding";
import Footer from "@/components/Footer";
import { useMultiplayerGame } from "@/hooks/useMultiplayerGame";
import { useAuth } from "@/hooks/useAuth";
import { useAuthStore } from "@/store/authStore";
import dynamic from "next/dynamic";
import ModeSelectScreen from "./ModeSelectScreen";
import PlayingScreen from "./PlayingScreen";
import MultiplayerScreen from "./MultiplayerScreen";
import ResultScreen from "./ResultScreen";
import {
  QUESTIONS, TOTAL_QUESTIONS, TIME_PER_QUESTION,
  shuffle, type GameMode, type GamePhase, type PlayerState,
} from "./gameData";

const AuthModal = dynamic(() => import("@/components/auth/AuthModal"), { ssr: false });

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function TandingJowoPage() {
  // ── Auth ────────────────────────────────────────────────────────────────
  const { user, profile, loading: authLoading, displayName, userId, isGuest } = useAuth();

  // Local auth modal state (for multiplayer gate)
  const [showMultiplayerAuth, setShowMultiplayerAuth] = useState(false);
  const [pendingMultiplayer, setPendingMultiplayer] = useState(false);

  // ── Game state ───────────────────────────────────────────────────────────
  const [phase, setPhase] = useState<GamePhase>("mode-select");
  const [mode, setMode] = useState<GameMode>("ai");
  const [countdown, setCountdown] = useState(3);
  const [questions, setQuestions] = useState<typeof QUESTIONS>([]);
  const [qIndex, setQIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIME_PER_QUESTION);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [players, setPlayers] = useState<[PlayerState, PlayerState]>([
    { score: 0, streak: 0, lastCorrect: null },
    { score: 0, streak: 0, lastCorrect: null },
  ]);
  const [botThinkTime, setBotThinkTime] = useState<number | null>(null);

  // ── Multiplayer ──────────────────────────────────────────────────────────
  const { state: mpState, connect: mpConnect, submitAnswer: mpSubmit, disconnect: mpDisconnect } =
    useMultiplayerGame(userId, displayName);

  // ─── Init Game ────────────────────────────────────────────────────────
  const initGame = useCallback(() => {
    setQuestions(shuffle(QUESTIONS).slice(0, TOTAL_QUESTIONS));
    setQIndex(0);
    setTimeLeft(TIME_PER_QUESTION);
    setSelected(null);
    setAnswered(false);
    setBotThinkTime(null);
    setPlayers([
      { score: 0, streak: 0, lastCorrect: null },
      { score: 0, streak: 0, lastCorrect: null },
    ]);
  }, []);

  // ─── When auth completes after pending multiplayer join ───────────────
  useEffect(() => {
    if (pendingMultiplayer && (user || isGuest) && !authLoading) {
      setPendingMultiplayer(false);
      setShowMultiplayerAuth(false);
      startMultiplayer();
    }
  }, [user, isGuest, authLoading, pendingMultiplayer]);

  function startMultiplayer() {
    setMode("multiplayer");
    setPhase("countdown");
    mpConnect(displayName);
  }

  // ─── Mode Select → Start ──────────────────────────────────────────────
  function handleSelectMode(selectedMode: GameMode) {
    setMode(selectedMode);
    if (selectedMode === "multiplayer") {
      // Gate multiplayer: need to be logged in (real user or guest)
      if (!user && !isGuest) {
        setPendingMultiplayer(true);
        setShowMultiplayerAuth(true);
      } else {
        startMultiplayer();
      }
    } else {
      initGame();
      setCountdown(3);
      setPhase("countdown");
    }
  }

  // ─── Auth modal success ────────────────────────────────────────────────
  function handleAuthSuccess() {
    // User now logged in, pendingMultiplayer effect handles the rest
    setShowMultiplayerAuth(false);
  }

  // ─── Countdown ────────────────────────────────────────────────────────
  useEffect(() => {
    if (phase !== "countdown" || mode === "multiplayer") return;
    if (countdown === 0) { setPhase("playing"); return; }
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [phase, countdown, mode]);

  // ─── Timer during playing ─────────────────────────────────────────────
  useEffect(() => {
    if (phase !== "playing" || answered) return;
    if (timeLeft === 0) { handleAnswer(null); return; }
    const t = setTimeout(() => setTimeLeft((v) => v - 1), 1000);
    return () => clearTimeout(t);
  }, [phase, timeLeft, answered]);

  // ─── Bot logic (AI mode) ──────────────────────────────────────────────
  useEffect(() => {
    if (mode !== "ai" || phase !== "playing" || answered || botThinkTime === null) return;
    const t = setTimeout(() => {
      const q = questions[qIndex];
      if (!q) return;
      const botCorrect = Math.random() < 0.7;
      setPlayers((prev) => {
        const updated: [PlayerState, PlayerState] = [{ ...prev[0] }, { ...prev[1] }];
        if (botCorrect) {
          updated[1] = { score: prev[1].score + 1, streak: prev[1].streak + 1, lastCorrect: true };
        } else {
          updated[1] = { score: prev[1].score, streak: 0, lastCorrect: false };
        }
        return updated;
      });
      setBotThinkTime(null);
    }, botThinkTime);
    return () => clearTimeout(t);
  }, [mode, phase, answered, botThinkTime, questions, qIndex]);

  // ─── Watch multiplayer status for finished state ───────────────────────
  useEffect(() => {
    if (mode === "multiplayer" && mpState.status === "finished") {
      setPhase("result");
      saveMatch("multiplayer", mpState.finalScores.find((s) => s.socketId === mpState.mySocketId)?.score ?? 0, 0,
        mpState.finalScores.find((s) => s.socketId === mpState.mySocketId)?.isWinner ? "win" :
        mpState.finalScores.find((s) => s.socketId === mpState.mySocketId)?.isDraw ? "draw" : "loss");
    }
  }, [mode, mpState.status]);

  // ─── Handle Answer (AI / Solo) ────────────────────────────────────────
  const handleAnswer = (optionIndex: number | null) => {
    if (answered) return;
    const q = questions[qIndex];
    const isCorrect = optionIndex === q?.correct;

    setSelected(optionIndex);
    setAnswered(true);

    setPlayers((prev) => {
      const updated: [PlayerState, PlayerState] = [{ ...prev[0] }, { ...prev[1] }];
      if (isCorrect) {
        updated[0] = { score: prev[0].score + 1, streak: prev[0].streak + 1, lastCorrect: true };
      } else {
        updated[0] = { ...prev[0], streak: 0, lastCorrect: false };
      }
      return updated;
    });

    if (mode === "ai" && botThinkTime === null) {
      setBotThinkTime(500 + Math.random() * 3000);
    }

    setTimeout(() => {
      if (qIndex + 1 >= TOTAL_QUESTIONS) {
        setPhase("result");
        setTimeout(() => {
          const updatedScore = isCorrect ? players[0].score + 1 : players[0].score;
          const oppScore = players[1].score;
          if (mode === "ai") {
            const result = updatedScore > oppScore ? "win" : updatedScore < oppScore ? "loss" : "draw";
            saveMatch("ai", updatedScore, oppScore, result);
          } else {
            saveMatch("solo", updatedScore, 0, "completed");
          }
        }, 100);
      } else {
        setQIndex((i) => i + 1);
        setTimeLeft(TIME_PER_QUESTION);
        setSelected(null);
        setAnswered(false);
        setBotThinkTime(null);
      }
    }, 2000);
  };

  async function saveMatch(matchMode: string, score: number, oppScore: number, result: string) {
    try {
      const response = await fetch("/api/tanding/save-match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: userId,
          mode: matchMode,
          score,
          opponent_score: oppScore,
          total_questions: TOTAL_QUESTIONS,
          result,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        if (data.saved) {
          // Trigger update Jawara title check
          try {
            await fetch("/api/tanding/update-jawara", {
              method: "POST",
              headers: { 
                "Content-Type": "application/json",
                "Authorization": `Bearer ${process.env.NEXT_PUBLIC_API_SECRET || 'default-secret'}`,
              },
            });
          } catch (err) {
            // Jawara update is optional, fail silently
            console.log("[Jawara Update] Optional update failed:", err);
          }
        }
      }
    } catch (e) {
      // Non-blocking: ignore errors
      console.log("[Save Match] Error:", e);
    }
  }

  // ─── Play Again ───────────────────────────────────────────────────────
  function handlePlayAgain() {
    if (mode === "multiplayer") {
      mpDisconnect();
      setPhase("countdown");
      mpConnect(displayName);
    } else {
      initGame();
      setCountdown(3);
      setPhase("countdown");
    }
  }

  // ─── Back to lobby ────────────────────────────────────────────────────
  function handleGoLobby() {
    if (mode === "multiplayer") mpDisconnect();
    setPhase("mode-select");
    setCountdown(3);
  }

  const q = questions[qIndex];

  // ── Render ──────────────────────────────────────────────────────────────
  return (
    <>
      <NavbarLanding />

      {/* Multiplayer Auth Gate Modal */}
      {showMultiplayerAuth && (
        <AuthModal
          onClose={() => { setShowMultiplayerAuth(false); setPendingMultiplayer(false); }}
          onSuccess={handleAuthSuccess}
          context="multiplayer"
        />
      )}

      {/* Mode Select */}
      {phase === "mode-select" && (
        <ModeSelectScreen onSelectMode={handleSelectMode} userId={userId} />
      )}

      {/* Countdown (AI / Solo only) */}
      {phase === "countdown" && mode !== "multiplayer" && (
        <main className="min-h-screen bg-[#2D1E12] flex items-center justify-center font-sans">
          <div className="text-center">
            <p className="text-[#FFC857] font-bold text-xl mb-4 tracking-widest uppercase">
              {mode === "ai" ? "Bersiap lawan AI!" : "Tantangan Solo!"}
            </p>
            <div key={countdown} className="text-[12rem] font-bold text-white font-philosopher leading-none animate-bounce">
              {countdown}
            </div>
            <p className="text-white/60 text-lg mt-4">Tanding Jowo dimulai!</p>
          </div>
        </main>
      )}

      {/* Multiplayer: always show MultiplayerScreen when mode is multiplayer + not result */}
      {mode === "multiplayer" && phase !== "mode-select" && phase !== "result" && (
        <MultiplayerScreen
          mpState={mpState}
          mySocketId={mpState.mySocketId}
          onSubmitAnswer={mpSubmit}
          onLeave={handleGoLobby}
        />
      )}

      {/* AI / Solo Playing */}
      {phase === "playing" && mode !== "multiplayer" && q && (
        <PlayingScreen
          mode={mode}
          q={q}
          qIndex={qIndex}
          timeLeft={timeLeft}
          players={players}
          selected={selected}
          answered={answered}
          opponentName="AI Bot"
          opponentThinking={botThinkTime !== null && !players[1].lastCorrect}
          onAnswer={handleAnswer}
        />
      )}

      {/* Result */}
      {phase === "result" && (
        <ResultScreen
          mode={mode}
          players={mode !== "multiplayer" ? players : undefined}
          opponentName="AI Bot"
          finalScores={mode === "multiplayer" ? mpState.finalScores : undefined}
          mySocketId={mpState.mySocketId}
          onPlayAgain={handlePlayAgain}
          onLobby={handleGoLobby}
        />
      )}

      {phase === "mode-select" && <Footer />}
    </>
  );
}
