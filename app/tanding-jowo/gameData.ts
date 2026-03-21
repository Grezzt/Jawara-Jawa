// app/tanding-jowo/gameData.ts
// Shared constants, types, and questions for Tanding Jowo

export const QUESTIONS = [
  { question: "Apa tegese 'sregep' ing basa Jawa?", options: ["Pemalas", "Rajin / Tekun", "Ngantuk", "Lapar"], correct: 1, category: "Kosakata" },
  { question: "Krama inggile tembung 'mangan' yaiku…", options: ["Dhahar", "Ngombe", "Turu", "Mlaku"], correct: 0, category: "Krama Inggil" },
  { question: "Aksara Jawa 'HA' bentuke kaya ngapa?", options: ["ꦲ", "ꦤ", "ꦕ", "ꦫ"], correct: 0, category: "Aksara Jawa" },
  { question: "Ngoko aluse 'lungguh' yaiku…", options: ["Linggih", "Sare", "Kondur", "Rawuh"], correct: 0, category: "Ngoko Alus" },
  { question: "Apa artine 'nyambet gawe' ing basa Jawa?", options: ["Selesai kerja", "Cari makan", "Sambil bekerja", "Pulang kerja"], correct: 2, category: "Kosakata" },
  { question: "Krama inggile tembung 'turu' yaiku…", options: ["Nedha", "Sare", "Linggih", "Kondur"], correct: 1, category: "Krama Inggil" },
  { question: "Apa tegese 'gemi nastiti ngati-ati'?", options: ["Boros dan tidak peduli", "Hemat, cermat, berhati-hati", "Kaya dan bangga", "Keras dan teguh"], correct: 1, category: "Peribahasa" },
  { question: "Ngomong 'sugeng enjing' artine…", options: ["Selamat malam", "Selamat siang", "Selamat pagi", "Selamat sore"], correct: 2, category: "Unggah-Ungguh" },
  { question: "Krama inggile 'omah' yaiku…", options: ["Griya", "Dalem", "Wisma", "Padepokan"], correct: 1, category: "Krama Inggil" },
  { question: "Apa tegese tembung 'lembah manah'?", options: ["Marah-marah", "Rendah hati", "Tinggi hati", "Tidak peduli"], correct: 1, category: "Kosakata" },
  { question: "Basa kramane 'weruh' yaiku…", options: ["Pirsa", "Mireng", "Mangertos", "Nyipeng"], correct: 0, category: "Krama Inggil" },
  { question: "Apa tegese 'aja dumeh'?", options: ["Jangan sombong", "Jangan takut", "Jangan pergi", "Jangan sedih"], correct: 0, category: "Peribahasa" },
  { question: "Aksara Jawa 'NA' bentuke yaiku…", options: ["ꦤ", "ꦲ", "ꦕ", "ꦥ"], correct: 0, category: "Aksara Jawa" },
  { question: "Krama inggile 'mlaku' yaiku…", options: ["Tindak", "Kondur", "Rawuh", "Mlebet"], correct: 0, category: "Krama Inggil" },
  { question: "Apa artine 'gotong royong'?", options: ["Berdebat bersama", "Kerja bersama-sama", "Berlomba-lomba", "Beristirahat"], correct: 1, category: "Budaya Jawa" },
];

export const TIME_PER_QUESTION = 15;
export const TOTAL_QUESTIONS = 5;

export type GameMode = "ai" | "solo" | "multiplayer";
export type GamePhase = "mode-select" | "name-input" | "countdown" | "playing" | "result";

export interface PlayerState {
  score: number;
  streak: number;
  lastCorrect: boolean | null;
}

export interface MatchHistoryItem {
  id: string;
  mode: string;
  score: number;
  opponent_score: number;
  total_questions: number;
  result: string;
  xp_earned: number;
  played_at: string;
}

export interface LeaderboardItem {
  user_id: string;
  username: string;
  display_name: string;
  avatar_url: string | null;
  total_wins: number;
  total_losses: number;
  total_draws: number;
  total_matches: number;
  win_rate: number;
  rank: number;
}

export function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

export function getModeLabel(mode: string) {
  if (mode === "ai") return "vs AI";
  if (mode === "solo") return "Solo";
  return "Multiplayer";
}

export function getResultLabel(result: string) {
  if (result === "win") return "Menang 🏆";
  if (result === "loss") return "Kalah 😔";
  if (result === "draw") return "Seri 🤝";
  return "Selesai ✅";
}

export function getResultColor(result: string) {
  if (result === "win") return "text-green-600";
  if (result === "loss") return "text-red-500";
  if (result === "draw") return "text-yellow-500";
  return "text-blue-500";
}
