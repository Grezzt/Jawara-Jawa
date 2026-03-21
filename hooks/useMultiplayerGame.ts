// hooks/useMultiplayerGame.ts
"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { io, Socket } from "socket.io-client";

// ─── Types ─────────────────────────────────────────────────────────────────────

export type MultiplayerStatus =
  | "idle"
  | "connecting"
  | "waiting"
  | "countdown"
  | "playing"
  | "revealing"
  | "finished"
  | "disconnected";

export interface PlayerScore {
  socketId: string;
  displayName: string;
  score: number;
  streak: number;
  isWinner?: boolean;
  isDraw?: boolean;
  lastAnswerCorrect?: boolean | null;
}

export interface MultiplayerQuestion {
  questionIndex: number;
  total: number;
  question: string;
  options: string[];
  category: string;
  timeLimit: number;
}

export interface MultiplayerState {
  status: MultiplayerStatus;
  roomId: string | null;
  mySocketId: string | null;
  opponents: { socketId: string; displayName: string }[];
  scores: PlayerScore[];
  currentQuestion: MultiplayerQuestion | null;
  correctAnswer: number | null;
  countdownValue: number;
  finalScores: PlayerScore[];
  error: string | null;
  opponentAnswered: boolean;
}

// ─── Hook ──────────────────────────────────────────────────────────────────────

export function useMultiplayerGame(userId?: string | null, displayName?: string) {
  const socketRef = useRef<Socket | null>(null);
  const [state, setState] = useState<MultiplayerState>({
    status: "idle",
    roomId: null,
    mySocketId: null,
    opponents: [],
    scores: [],
    currentQuestion: null,
    correctAnswer: null,
    countdownValue: 3,
    finalScores: [],
    error: null,
    opponentAnswered: false,
  });
  const mySocketIdRef = useRef<string | null>(null);

  const connect = useCallback(
    (name: string) => {
      if (socketRef.current?.connected) return;

      setState((s) => ({ ...s, status: "connecting", error: null }));

      const socket = io({
        path: "/api/socketio",
        transports: ["websocket", "polling"],
      });

      socketRef.current = socket;

      socket.on("connect", () => {
        mySocketIdRef.current = socket.id ?? null;
        setState((s) => ({ ...s, mySocketId: socket.id ?? null }));

        // Join the queue
        socket.emit("join_queue", {
          userId: userId || null,
          displayName: name,
        });
        setState((s) => ({ ...s, status: "connecting" }));
      });

      socket.on("joined_queue", ({ roomId, waiting }: { roomId: string; position: number; waiting: boolean }) => {
        setState((s) => ({
          ...s,
          status: waiting ? "waiting" : "connecting",
          roomId,
        }));
      });

      socket.on("match_found", ({ players }: { roomId: string; players: { socketId: string; displayName: string }[] }) => {
        const opponents = players.filter((p) => p.socketId !== mySocketIdRef.current);
        setState((s) => ({
          ...s,
          status: "countdown",
          opponents,
          scores: players.map((p) => ({ socketId: p.socketId, displayName: p.displayName, score: 0, streak: 0 })),
        }));
      });

      socket.on("countdown_tick", ({ count }: { count: number }) => {
        setState((s) => ({ ...s, countdownValue: count, status: "countdown" }));
      });

      socket.on("question_start", (q: MultiplayerQuestion) => {
        setState((s) => ({
          ...s,
          status: "playing",
          currentQuestion: q,
          correctAnswer: null,
          opponentAnswered: false,
        }));
      });

      socket.on(
        "player_answered",
        ({ socketId, isCorrect, scores }: { socketId: string; displayName: string; isCorrect: boolean; scores: PlayerScore[] }) => {
          // If this is the opponent who answered
          if (socketId !== mySocketIdRef.current) {
            setState((s) => ({ ...s, opponentAnswered: true, scores }));
          } else {
            setState((s) => ({ ...s, scores }));
          }
        }
      );

      socket.on("question_reveal", ({ correctAnswer, scores }: { correctAnswer: number; scores: PlayerScore[] }) => {
        setState((s) => ({
          ...s,
          status: "revealing",
          correctAnswer,
          scores,
        }));
      });

      socket.on("game_over", ({ scores }: { scores: PlayerScore[] }) => {
        setState((s) => ({
          ...s,
          status: "finished",
          finalScores: scores,
        }));
      });

      socket.on("opponent_disconnected", ({ message }: { message: string }) => {
        setState((s) => ({
          ...s,
          status: "disconnected",
          error: message,
        }));
      });

      socket.on("disconnect", () => {
        setState((s) => ({
          ...s,
          status: s.status !== "finished" ? "disconnected" : s.status,
        }));
      });

      socket.on("connect_error", () => {
        setState((s) => ({
          ...s,
          status: "disconnected",
          error: "Gagal terhubung ke server. Coba lagi.",
        }));
      });
    },
    [userId]
  );

  const submitAnswer = useCallback((answerIndex: number) => {
    socketRef.current?.emit("submit_answer", { answerIndex });
  }, []);

  const disconnect = useCallback(() => {
    socketRef.current?.disconnect();
    socketRef.current = null;
    mySocketIdRef.current = null;
    setState({
      status: "idle",
      roomId: null,
      mySocketId: null,
      opponents: [],
      scores: [],
      currentQuestion: null,
      correctAnswer: null,
      countdownValue: 3,
      finalScores: [],
      error: null,
      opponentAnswered: false,
    });
  }, []);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      socketRef.current?.disconnect();
    };
  }, []);

  return { state, connect, submitAnswer, disconnect };
}
