"use client";

import { useState, useEffect } from "react";
import NavbarLanding from "@/components/NavbarLanding";
import Footer from "@/components/Footer";
import { Trophy, Loader2, Crown, Medal, Shield } from "lucide-react";

interface LeaderboardItem {
  user_id: string;
  username: string;
  display_name: string;
  avatar_url: string | null;
  title: string | null;
  total_plays: number;
  total_wins: number;
  avg_score: number;
  highest_score: number;
  win_rate: number;
  total_xp_from_pepak: number;
  last_played: string;
  rank: number;
}

export default function PepakBattleLeaderboardPage() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  async function fetchLeaderboard() {
    setLoading(true);
    try {
      const res = await fetch("/api/pepak-battle/leaderboard");
      const data = await res.json();
      setLeaderboard(data.leaderboard || []);
    } catch (err) {
      console.error("Error fetching leaderboard:", err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <NavbarLanding />

      <main className="min-h-screen bg-[#FFF5E4] pt-36 pb-20 px-4">
        {/* Dot pattern */}
        <div
          className="fixed inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#2D1E12 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        <div className="max-w-5xl mx-auto relative z-10">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-x-2 px-4 py-2 bg-[#FFC857] border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] rounded-full mb-6">
              <Trophy size={16} className="text-[#2D1E12]" />
              <span className="text-[#2D1E12] font-bold text-sm">Pepak Battle</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold font-philosopher text-[#2D1E12] mb-6">
              Leaderboard <span className="text-[#FF7F3F]">Pepak Battle</span>
            </h1>
            <p className="text-xl text-[#2D1E12]/70 max-w-2xl mx-auto">
              Lihat siapa Jawara Jawa yang paling lihai dalam menguasai Pepak Battle!
            </p>
          </div>

          {/* Leaderboard Card */}
          <div className="bg-white rounded-[2rem] border-4 border-[#2D1E12] shadow-[12px_12px_0px_0px_#2D1E12] overflow-hidden">
            <div className="bg-[#2D1E12] px-8 py-6 flex items-center gap-3">
              <Trophy size={28} className="text-[#FFC857]" />
              <h2 className="text-2xl font-bold text-white font-philosopher">Top Players</h2>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-20">
                <Loader2 size={40} className="animate-spin text-[#FF7F3F]" />
              </div>
            ) : leaderboard.length === 0 ? (
              <div className="text-center py-20 text-[#2D1E12]/40 px-6">
                <Trophy size={56} className="mx-auto mb-4 opacity-40" />
                <p className="text-lg font-medium">Belum ada data leaderboard.</p>
                <p className="text-base mt-2">Mainkan Pepak Battle untuk masuk peringkat!</p>
              </div>
            ) : (
              <div className="divide-y divide-[#2D1E12]/10">
                {leaderboard.map((player, idx) => {
                  const isJawara = player.title === "Jawara Jawa";

                  return (
                    <div
                      key={player.user_id}
                      className={`flex items-center gap-4 px-6 md:px-8 py-4 transition-colors ${
                        isJawara
                          ? "bg-gradient-to-r from-[#FFD700]/20 to-[#FFC857]/20 hover:from-[#FFD700]/30 hover:to-[#FFC857]/30"
                          : "hover:bg-[#FFF5E4]"
                      }`}
                    >
                      {/* Rank */}
                      <div className="w-10 text-center flex-shrink-0">
                        {idx === 0 ? (
                          <div className="text-2xl">👑</div>
                        ) : idx === 1 ? (
                          <Medal size={20} className="text-gray-400 mx-auto" />
                        ) : idx === 2 ? (
                          <Medal size={20} className="text-amber-600 mx-auto" />
                        ) : (
                          <span className="font-bold text-[#2D1E12]/40 text-sm">#{idx + 1}</span>
                        )}
                      </div>

                      {/* Avatar */}
                      <div className="w-12 h-12 rounded-full border-3 border-[#2D1E12] flex items-center justify-center flex-shrink-0 overflow-hidden shadow-[2px_2px_0px_0px_#2D1E12]">
                        {player.avatar_url ? (
                          <img src={player.avatar_url} alt={player.display_name} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-[#FF7F3F] to-[#FFC857] flex items-center justify-center text-[#2D1E12] font-bold text-sm">
                            {(player.display_name || player.username).charAt(0).toUpperCase()}
                          </div>
                        )}
                      </div>

                      {/* Player Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="font-bold text-[#2D1E12] truncate max-w-xs">{player.display_name || player.username}</p>
                          {isJawara && (
                            <span className="inline-block px-3 py-1 bg-gradient-to-r from-[#FFD700] to-[#FFC857] text-[#2D1E12] text-xs font-bold rounded-full border-2 border-[#2D1E12] shadow-[2px_2px_0px_0px_#2D1E12]">
                              {player.title} 👑
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#2D1E12]/50 mt-1">
                          {player.total_plays} pertandingan • {player.total_wins} kemenangan • {Math.round(player.win_rate)}% win rate
                        </p>
                      </div>

                      {/* Stats */}
                      <div className="text-right flex-shrink-0 flex gap-4 md:gap-6">
                        <div>
                          <p className="font-bold text-[#FF7F3F] text-lg md:text-xl">{Math.round(player.avg_score * 10) / 10}</p>
                          <p className="text-xs text-[#2D1E12]/50">rata-rata</p>
                        </div>
                        <div className="hidden md:block">
                          <p className="font-bold text-[#2D1E12] text-lg md:text-xl">{player.highest_score}</p>
                          <p className="text-xs text-[#2D1E12]/50">tertinggi</p>
                        </div>
                        <div className="hidden md:block">
                          <p className="font-bold text-[#FFC857] text-lg md:text-xl">{player.total_xp_from_pepak}</p>
                          <p className="text-xs text-[#2D1E12]/50">XP</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Info Section */}
          {leaderboard.length > 0 && (
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-[2rem] p-6 border-4 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12]">
                <div className="w-12 h-12 bg-[#FFC857] rounded-xl border-2 border-[#2D1E12] flex items-center justify-center mb-4 shadow-[2px_2px_0px_0px_#2D1E12]">
                  <Trophy size={24} className="text-[#2D1E12]" />
                </div>
                <h3 className="font-bold text-lg text-[#2D1E12] mb-2 font-philosopher">Kriteria Ranking</h3>
                <p className="text-sm text-[#2D1E12]/70">
                  Ranking didasarkan pada jumlah kemenangan, rata-rata skor, dan total XP yang dikumpulkan.
                </p>
              </div>

              <div className="bg-white rounded-[2rem] p-6 border-4 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12]">
                <div className="w-12 h-12 bg-gradient-to-r from-[#FFD700] to-[#FFC857] rounded-xl border-2 border-[#2D1E12] flex items-center justify-center mb-4 shadow-[2px_2px_0px_0px_#2D1E12]">
                  <span className="text-xl">👑</span>
                </div>
                <h3 className="font-bold text-lg text-[#2D1E12] mb-2 font-philosopher">Jawara Jawa</h3>
                <p className="text-sm text-[#2D1E12]/70">
                  Pemain dengan kemenangan terbanyak akan mendapatkan gelar "Jawara Jawa"!
                </p>
              </div>

              <div className="bg-white rounded-[2rem] p-6 border-4 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12]">
                <div className="w-12 h-12 bg-[#FF7F3F] rounded-xl border-2 border-[#2D1E12] flex items-center justify-center mb-4 shadow-[2px_2px_0px_0px_#2D1E12]">
                  <span className="text-xl">⚡</span>
                </div>
                <h3 className="font-bold text-lg text-[#2D1E12] mb-2 font-philosopher">Dapatkan XP</h3>
                <p className="text-sm text-[#2D1E12]/70">
                  Setiap permainan memberikan XP. Lebih banyak menang, semakin banyak XP!
                </p>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
