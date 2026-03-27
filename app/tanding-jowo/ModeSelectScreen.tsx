"use client";
// app/tanding-jowo/ModeSelectScreen.tsx
// Lobby screen: 3 mode cards + leaderboard + history tabs

import { useState, useEffect } from "react";
import {
  Trophy, Swords, Shield, Crown, Users, Star, Zap,
  Timer, History, ChevronRight, Bot, Loader2, Medal, User
} from "lucide-react";
import type { GameMode, LeaderboardItem, MatchHistoryItem } from "./gameData";
import { getModeLabel, getResultLabel, getResultColor } from "./gameData";
import { useAuth } from "@/hooks/useAuth";

interface ModeSelectScreenProps {
  onSelectMode: (mode: GameMode) => void;
  userId?: string | null;
}

type LobbyTab = "modes" | "leaderboard" | "history";

export default function ModeSelectScreen({ onSelectMode, userId }: ModeSelectScreenProps) {
  const { profile, displayName, isGuest, user } = useAuth();
  const [tab, setTab] = useState<LobbyTab>("modes");
  const [leaderboard, setLeaderboard] = useState<LeaderboardItem[]>([]);
  const [history, setHistory] = useState<MatchHistoryItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedMatch, setSelectedMatch] = useState<MatchHistoryItem | null>(null);

  useEffect(() => {
    if (tab === "leaderboard") fetchLeaderboard();
    if (tab === "history" && userId) fetchHistory();
  }, [tab, userId]);

  async function fetchLeaderboard() {
    setLoading(true);
    try {
      const res = await fetch("/api/tanding/leaderboard");
      const data = await res.json();
      setLeaderboard(data.leaderboard || []);
    } finally {
      setLoading(false);
    }
  }

  async function fetchHistory() {
    setLoading(true);
    try {
      const res = await fetch(`/api/tanding/history?user_id=${userId}`);
      const data = await res.json();
      setHistory(data.history || []);
    } finally {
      setLoading(false);
    }
  }

  const modes = [
    {
      id: "ai" as GameMode,
      icon: Bot,
      title: "VS AI Bot",
      desc: "Tantang kecerdasan buatan! Bot punya 70% akurasi. Cocok buat pemanasan.",
      badge: "Pemula",
      badgeColor: "bg-green-400",
      bg: "bg-white",
      accent: "#FF7F3F",
    },
    {
      id: "solo" as GameMode,
      icon: Zap,
      title: "Solo Practice",
      desc: "Uji kemampuanmu sendiri! Jawab secepat mungkin dan kumpulkan skor tertinggi.",
      badge: "Latihan",
      badgeColor: "bg-blue-400",
      bg: "bg-[#FF7F3F]",
      accent: "white",
    },
    {
      id: "multiplayer" as GameMode,
      icon: Users,
      title: "Multiplayer",
      desc: "Tanding langsung melawan pemain lain secara real-time! Buktikan siapa Jawara Jawa!",
      badge: "PVP",
      badgeColor: "bg-[#FFC857]",
      bg: "bg-white",
      accent: "#FF7F3F",
    },
  ];

  const avatarUrl = profile?.avatar_url;
  const initials = displayName.charAt(0).toUpperCase();

  return (
    <div className="min-h-screen bg-[#FFF5E4] text-[#2D1E12] font-sans">
      {/* Background */}
      <div
        className="fixed inset-0 opacity-10 pointer-events-none"
        style={{ backgroundImage: "radial-gradient(#2D1E12 1px, transparent 1px)", backgroundSize: "24px 24px" }}
      />

      {/* User identity badge (visible during game lobby) */}
      {user && (
        <div className="fixed bottom-6 right-6 z-20 flex items-center gap-2.5 bg-[#2D1E12] text-white px-4 py-2.5 rounded-full border-2 border-[#FF7F3F] shadow-[4px_4px_0px_0px_#FF7F3F]">
          <div className="w-7 h-7 rounded-full overflow-hidden border border-[#FF7F3F] flex-shrink-0">
            {avatarUrl ? (
              <img src={avatarUrl} alt={displayName} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#FF7F3F] to-[#FFC857] flex items-center justify-center text-[#2D1E12] font-bold text-xs">
                {initials}
              </div>
            )}
          </div>
          <div className="leading-tight">
            <p className="font-bold text-sm">{displayName}</p>
            {isGuest && <p className="text-[#FFC857] text-[10px] font-medium">Mode Tamu</p>}
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 py-32 relative z-10 max-w-5xl">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-x-2 px-4 py-2 bg-[#FFC857] border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] rounded-full mb-6">
            <Swords size={16} className="text-[#2D1E12]" />
            <span className="text-[#2D1E12] font-bold text-sm">Tanding Jowo</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold font-philosopher text-[#2D1E12] mb-4">
            Pilih <span className="text-[#FF7F3F] underline decoration-wavy decoration-4 underline-offset-8">Mode</span>
          </h1>
          <p className="text-xl text-[#2D1E12]/70 max-w-xl mx-auto">
            Adu keahlian Bahasa Jawa! Pilih cara bertanding yang kamu suka.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 mb-8 bg-white border-4 border-[#2D1E12] rounded-2xl p-2 shadow-[4px_4px_0px_0px_#2D1E12] max-w-md mx-auto">
          {[
            { id: "modes", icon: Swords, label: "Mode" },
            { id: "leaderboard", icon: Trophy, label: "Leaderboard" },
            { id: "history", icon: History, label: "Histori" },
          ].map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => setTab(id as LobbyTab)}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-sm transition-all ${
                tab === id
                  ? "bg-[#FF7F3F] text-white shadow-[2px_2px_0px_0px_#2D1E12]"
                  : "text-[#2D1E12]/60 hover:text-[#2D1E12]"
              }`}
            >
              <Icon size={16} />
              {label}
            </button>
          ))}
        </div>

        {/* ── Tab: Modes ─────────────────────────────────────────── */}
        {tab === "modes" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {modes.map(({ id, icon: Icon, title, desc, badge, badgeColor, bg, accent }) => (
              <button
                key={id}
                onClick={() => onSelectMode(id)}
                className={`
                  ${bg} rounded-[2rem] p-8 border-4 border-[#2D1E12]
                  shadow-[8px_8px_0px_0px_#2D1E12] hover:-translate-y-2
                  hover:shadow-[12px_12px_0px_0px_#2D1E12] transition-all text-left
                  flex flex-col gap-4 group
                `}
              >
                <div className="flex items-start justify-between">
                  <div
                    className="w-14 h-14 rounded-2xl border-2 border-[#2D1E12] flex items-center justify-center shadow-[4px_4px_0px_0px_#2D1E12]"
                    style={{ backgroundColor: id === "solo" ? "#2D1E12" : "#FFC857" }}
                  >
                    <Icon size={28} style={{ color: id === "solo" ? "#FFC857" : "#2D1E12" }} />
                  </div>
                  <span className={`${badgeColor} text-[#2D1E12] text-xs font-bold px-3 py-1 rounded-full border border-[#2D1E12]`}>
                    {badge}
                  </span>
                </div>
                <div>
                  <h3
                    className="font-bold text-2xl font-philosopher mb-2"
                    style={{ color: id === "solo" ? "white" : "#2D1E12" }}
                  >
                    {title}
                  </h3>
                  <p className={`text-sm font-medium leading-relaxed ${id === "solo" ? "text-white/90" : "text-[#2D1E12]/70"}`}>
                    {desc}
                  </p>
                </div>
                <div
                  className={`flex items-center gap-2 font-bold text-sm mt-auto ${id === "solo" ? "text-white" : "text-[#FF7F3F]"}`}
                >
                  Mulai <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            ))}
          </div>
        )}

        {/* ── Tab: Leaderboard ────────────────────────────────────── */}
        {tab === "leaderboard" && (
          <div className="bg-white rounded-[2rem] border-4 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12] overflow-hidden">
            <div className="bg-[#2D1E12] px-8 py-5 flex items-center gap-3">
              <Trophy size={24} className="text-[#FFC857]" />
              <h2 className="text-xl font-bold text-white font-philosopher">Leaderboard Tanding Jowo</h2>
            </div>
            {loading ? (
              <div className="flex items-center justify-center py-16">
                <Loader2 size={32} className="animate-spin text-[#FF7F3F]" />
              </div>
            ) : leaderboard.length === 0 ? (
              <div className="text-center py-16 text-[#2D1E12]/40">
                <Trophy size={48} className="mx-auto mb-4 opacity-40" />
                <p className="font-medium">Belum ada data leaderboard.</p>
                <p className="text-sm mt-1">Mainkan pertandingan untuk masuk peringkat!</p>
              </div>
            ) : (
              <div className="divide-y divide-[#2D1E12]/10">
                {leaderboard.map((player, idx) => (
                  <div key={player.user_id} className="flex items-center gap-4 px-8 py-4 hover:bg-[#FFF5E4] transition-colors">
                    <div className="w-8 text-center">
                      {idx === 0 ? <Crown size={20} className="text-[#FFC857] mx-auto" /> :
                       idx === 1 ? <Medal size={20} className="text-gray-400 mx-auto" /> :
                       idx === 2 ? <Medal size={20} className="text-amber-600 mx-auto" /> :
                       <span className="font-bold text-[#2D1E12]/40 text-sm">{idx + 1}</span>}
                    </div>
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FF7F3F] to-[#FFC857] border-2 border-[#2D1E12] flex items-center justify-center flex-shrink-0">
                      {player.avatar_url
                        ? <img src={player.avatar_url} alt="" className="w-full h-full rounded-full object-cover" />
                        : <Shield size={18} className="text-white" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-bold text-[#2D1E12] truncate">{player.display_name || player.username}</p>
                        {player.title && (
                          <span className="inline-block px-2 py-1 bg-gradient-to-r from-[#FFD700] to-[#FFC857] text-[#2D1E12] text-xs font-bold rounded-full border-2 border-[#2D1E12] shadow-[2px_2px_0px_0px_#2D1E12]">
                            {player.title} 👑
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#2D1E12]/50 mt-1">{player.total_matches} match · {player.win_rate ?? 0}% win rate</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-[#FF7F3F]">{player.total_wins} 🏆</p>
                      <p className="text-xs text-[#2D1E12]/50">kemenangan</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── Tab: History ─────────────────────────────────────────── */}
        {tab === "history" && (
          <div className="bg-white rounded-[2rem] border-4 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12] overflow-hidden">
            <div className="bg-[#2D1E12] px-8 py-5 flex items-center gap-3">
              <History size={24} className="text-[#FFC857]" />
              <h2 className="text-xl font-bold text-white font-philosopher">Histori Pertandinganmu</h2>
            </div>
            {!userId ? (
              <div className="text-center py-16 text-[#2D1E12]/40">
                <Shield size={48} className="mx-auto mb-4 opacity-40" />
                <p className="font-medium">Login untuk melihat histori pertandingan.</p>
              </div>
            ) : loading ? (
              <div className="flex items-center justify-center py-16">
                <Loader2 size={32} className="animate-spin text-[#FF7F3F]" />
              </div>
            ) : history.length === 0 ? (
              <div className="text-center py-16 text-[#2D1E12]/40">
                <History size={48} className="mx-auto mb-4 opacity-40" />
                <p className="font-medium">Belum ada histori pertandingan.</p>
                <p className="text-sm mt-1">Mulai bertanding untuk melihat riwayatmu!</p>
              </div>
            ) : (
              <div className="divide-y divide-[#2D1E12]/10">
                {history.map((item) => {
                  const scoreDiff = item.score - item.opponent_score;
                  const isDraw = scoreDiff === 0;
                  const isWin = scoreDiff > 0;
                  
                  return (
                    <button
                      key={item.id}
                      onClick={() => setSelectedMatch(item)}
                      className="w-full text-left flex items-center gap-4 px-8 py-4 hover:bg-[#FFF5E4] transition-colors group"
                    >
                      <div className={`w-10 h-10 rounded-full border-2 border-[#2D1E12] flex items-center justify-center flex-shrink-0 ${
                        item.mode === "ai" ? "bg-[#FFC857]" : item.mode === "solo" ? "bg-blue-100" : "bg-green-100"
                      }`}>
                        {item.mode === "ai" ? <Bot size={18} className="text-[#2D1E12]" /> :
                         item.mode === "solo" ? <Zap size={18} className="text-blue-600" /> :
                         <Users size={18} className="text-green-600" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-[#2D1E12]">{getModeLabel(item.mode)}</p>
                        <p className="text-xs text-[#2D1E12]/50">
                          {new Date(item.played_at).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="font-bold text-[#2D1E12]">{item.score}/{item.total_questions}</p>
                        <p className="text-xs text-[#2D1E12]/50">skormu</p>
                      </div>
                      <div className="text-center">
                        <p className={`font-bold text-sm ${isWin ? "text-green-600" : isDraw ? "text-amber-600" : "text-red-500"}`}>
                          {isDraw ? "=" : isWin ? "+" : "-"}{Math.abs(scoreDiff)}
                        </p>
                        <p className="text-xs text-[#2D1E12]/50">selisih</p>
                      </div>
                      <div className="text-right min-w-[80px]">
                        <p className={`font-bold text-sm ${getResultColor(item.result)}`}>{getResultLabel(item.result)}</p>
                        <p className="text-xs text-[#FFC857] font-medium">+{item.xp_earned} XP</p>
                      </div>
                      <div className="text-[#2D1E12]/30 group-hover:text-[#2D1E12] transition-colors">
                        <ChevronRight size={20} />
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Info Cards */}
        {tab === "modes" && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            {[
              { icon: Timer, label: `${15} detik/soal`, sub: "Batas Waktu" },
              { icon: Star, label: `5 soal`, sub: "Per Sesi" },
              { icon: Trophy, label: "Skor Tertinggi", sub: "Pemenang" },
            ].map(({ icon: Icon, label, sub }) => (
              <div key={sub} className="flex items-center gap-3 p-4 bg-white border-2 border-[#2D1E12] rounded-2xl shadow-[4px_4px_0px_0px_#2D1E12]">
                <Icon size={20} className="text-[#FF7F3F] flex-shrink-0" />
                <div className="text-left">
                  <p className="font-bold text-[#2D1E12] text-sm">{label}</p>
                  <p className="text-xs text-[#2D1E12]/50">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Match Detail Modal */}
      {selectedMatch && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-end md:items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-[2rem] border-4 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12] max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="bg-[#2D1E12] px-6 py-5 flex items-center justify-between sticky top-0 z-10">
              <div className="flex items-center gap-2">
                {selectedMatch.mode === "ai" ? <Bot size={20} className="text-[#FFC857]" /> :
                 selectedMatch.mode === "solo" ? <Zap size={20} className="text-blue-400" /> :
                 <Users size={20} className="text-green-400" />}
                <h3 className="font-bold text-white font-philosopher">{getModeLabel(selectedMatch.mode)}</h3>
              </div>
              <button
                onClick={() => setSelectedMatch(null)}
                className="text-white hover:bg-[#FF7F3F] p-2 rounded-lg transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-6">
              {/* Scores Comparison */}
              <div className="grid grid-cols-2 gap-4">
                {/* Your Score */}
                <div className="bg-blue-50 rounded-2xl border-2 border-blue-200 p-4 text-center">
                  <p className="text-xs text-blue-600 font-semibold mb-1 uppercase">Skormu</p>
                  <p className="text-4xl font-bold text-blue-600">{selectedMatch.score}</p>
                  <p className="text-xs text-blue-500 mt-1">dari {selectedMatch.total_questions} soal</p>
                </div>

                {/* Opponent Score */}
                <div className="bg-amber-50 rounded-2xl border-2 border-amber-200 p-4 text-center">
                  <p className="text-xs text-amber-600 font-semibold mb-1 uppercase">Lawan</p>
                  <p className="text-4xl font-bold text-amber-600">{selectedMatch.opponent_score}</p>
                  <p className="text-xs text-amber-500 mt-1">dari {selectedMatch.total_questions} soal</p>
                </div>
              </div>

              {/* Score Differential Highlight */}
              <div className={`rounded-2xl border-3 p-4 text-center font-bold ${
                selectedMatch.score > selectedMatch.opponent_score 
                  ? "bg-green-100 border-green-400 text-green-700"
                  : selectedMatch.score === selectedMatch.opponent_score
                    ? "bg-amber-100 border-amber-400 text-amber-700"
                    : "bg-red-100 border-red-400 text-red-700"
              }`}>
                <p className="text-sm opacity-75 mb-1">PERBEDAAN SKOR</p>
                <p className="text-3xl">
                  {selectedMatch.score === selectedMatch.opponent_score
                    ? "≈ SERI"
                    : selectedMatch.score > selectedMatch.opponent_score
                      ? `+${selectedMatch.score - selectedMatch.opponent_score} (MENANG)`
                      : `${selectedMatch.score - selectedMatch.opponent_score} (KALAH)`}
                </p>
              </div>

              {/* Match Result & XP */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#FFF5E4] rounded-xl border-2 border-[#2D1E12] p-3 text-center">
                  <p className="text-xs text-[#2D1E12]/50 font-semibold mb-1">HASIL</p>
                  <p className={`font-bold text-lg ${getResultColor(selectedMatch.result)}`}>
                    {getResultLabel(selectedMatch.result)}
                  </p>
                </div>
                <div className="bg-[#FFC857]/20 rounded-xl border-2 border-[#FFC857] p-3 text-center">
                  <p className="text-xs text-[#2D1E12]/50 font-semibold mb-1">XP EARNED</p>
                  <p className="font-bold text-lg text-[#FFC857]">+{selectedMatch.xp_earned}</p>
                </div>
              </div>

              {/* Match Info */}
              <div className="border-t-2 border-[#2D1E12]/10 pt-4 space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#2D1E12]/60">Tanggal & Waktu</span>
                  <span className="font-semibold text-[#2D1E12]">
                    {new Date(selectedMatch.played_at).toLocaleDateString("id-ID", { 
                      day: "numeric", 
                      month: "short", 
                      year: "numeric", 
                      hour: "2-digit", 
                      minute: "2-digit" 
                    })}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#2D1E12]/60">Mode Bermain</span>
                  <span className="font-semibold text-[#2D1E12]">{getModeLabel(selectedMatch.mode)}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#2D1E12]/60">Akurasi Jawaban</span>
                  <span className="font-semibold text-[#2D1E12]">
                    {Math.round((selectedMatch.score / selectedMatch.total_questions) * 100)}%
                  </span>
                </div>
              </div>

              {/* Close Button */}
              <button
                onClick={() => setSelectedMatch(null)}
                className="w-full bg-[#FF7F3F] hover:bg-[#FF6D2F] text-white font-bold py-3 rounded-xl border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] transition-all active:shadow-none active:translate-x-1 active:translate-y-1"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
