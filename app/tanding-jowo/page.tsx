// @/app/tanding-jowo/page.tsx
"use client";

import NavbarLanding from "@/components/NavbarLanding";
import Footer from "@/components/Footer";
import {
  Trophy,
  Swords,
  Shield,
  Zap,
  Crown,
  Users,
  Timer,
  Star,
  ChevronRight,
  Play,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Flame,
  Lock,
} from "lucide-react";
import { useState, useEffect, useCallback } from "react";

// ─── Data ─────────────────────────────────────────────────────────────────────

const QUESTIONS = [
  {
    question: "Apa tegese 'sregep' ing basa Jawa?",
    options: ["Pemalas", "Rajin / Tekun", "Ngantuk", "Lapar"],
    correct: 1,
    category: "Kosakata",
  },
  {
    question: "Krama inggile tembung 'mangan' yaiku…",
    options: ["Dhahar", "Ngombe", "Turu", "Mlaku"],
    correct: 0,
    category: "Krama Inggil",
  },
  {
    question: "Aksara Jawa 'HA' bentuke kaya ngapa?",
    options: ["ꦲ", "ꦤ", "ꦕ", "ꦫ"],
    correct: 0,
    category: "Aksara Jawa",
  },
  {
    question: "Ngoko aluse 'lungguh' yaiku…",
    options: ["Linggih", "Sare", "Kondur", "Rawuh"],
    correct: 0,
    category: "Ngoko Alus",
  },
  {
    question: "Apa artine 'nyambet gawe' ing basa Jawa?",
    options: ["Selesai kerja", "Cari makan", "Sambil bekerja", "Pulang kerja"],
    correct: 2,
    category: "Kosakata",
  },
  {
    question: "Krama inggile tembung 'turu' yaiku…",
    options: ["Nedha", "Sare", "Linggih", "Kondur"],
    correct: 1,
    category: "Krama Inggil",
  },
  {
    question: "Apa tegese 'gemi nastiti ngati-ati'?",
    options: [
      "Boros dan tidak peduli",
      "Hemat, cermat, berhati-hati",
      "Kaya dan bangga",
      "Keras dan teguh",
    ],
    correct: 1,
    category: "Peribahasa",
  },
  {
    question: "Ngomong 'sugeng enjing' artine…",
    options: ["Selamat malam", "Selamat siang", "Selamat pagi", "Selamat sore"],
    correct: 2,
    category: "Unggah-Ungguh",
  },
  {
    question: "Krama inggile 'omah' yaiku…",
    options: ["Griya", "Dalem", "Wisma", "Padepokan"],
    correct: 1,
    category: "Krama Inggil",
  },
  {
    question: "Apa tegese tembung 'lembah manah'?",
    options: ["Marah-marah", "Rendah hati", "Tinggi hati", "Tidak peduli"],
    correct: 1,
    category: "Kosakata",
  },
];

const TIME_PER_QUESTION = 15;
const TOTAL_QUESTIONS = 5;
const PLAYER_NAMES = ["Kamu", "Lawan"];

// ─── Types ────────────────────────────────────────────────────────────────────

type GamePhase = "lobby" | "countdown" | "playing" | "result";

interface PlayerState {
  score: number;
  streak: number;
  lastCorrect: boolean | null;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

// ─── Sub-components ───────────────────────────────────────────────────────────

const StatCard = ({
  icon: Icon,
  label,
  value,
  accent = false,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  value: string | number;
  accent?: boolean;
}) => (
  <div
    className={`flex flex-col items-center gap-1 px-6 py-4 rounded-2xl border-4 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] ${accent ? "bg-[#FF7F3F] text-white" : "bg-white text-[#2D1E12]"
      }`}
  >
    <Icon size={24} className={accent ? "text-white" : "text-[#FF7F3F]"} />
    <span className="text-2xl font-bold">{value}</span>
    <span className={`text-xs font-semibold ${accent ? "text-white/80" : "text-[#2D1E12]/60"}`}>
      {label}
    </span>
  </div>
);

// ─── Main Page ────────────────────────────────────────────────────────────────

const TandingJowoPage = () => {
  const [phase, setPhase] = useState<GamePhase>("lobby");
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

  // Shuffle questions once on mount
  const initGame = useCallback(() => {
    setQuestions(shuffle(QUESTIONS).slice(0, TOTAL_QUESTIONS));
    setQIndex(0);
    setTimeLeft(TIME_PER_QUESTION);
    setSelected(null);
    setAnswered(false);
    setPlayers([
      { score: 0, streak: 0, lastCorrect: null },
      { score: 0, streak: 0, lastCorrect: null },
    ]);
  }, []);

  // Countdown
  useEffect(() => {
    if (phase !== "countdown") return;
    if (countdown === 0) {
      setPhase("playing");
      return;
    }
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [phase, countdown]);

  // Timer during playing
  useEffect(() => {
    if (phase !== "playing" || answered) return;
    if (timeLeft === 0) {
      handleAnswer(null);
      return;
    }
    const t = setTimeout(() => setTimeLeft((v) => v - 1), 1000);
    return () => clearTimeout(t);
  }, [phase, timeLeft, answered]);

  // Bot "thinks" and answers after random delay
  useEffect(() => {
    if (phase !== "playing" || answered || botThinkTime === null) return;
    const t = setTimeout(() => {
      const q = questions[qIndex];
      if (!q) return;
      // Bot has 70% chance to get it right, but it's simulated
      const botCorrect = Math.random() < 0.7;
      setPlayers((prev) => {
        const updated: [PlayerState, PlayerState] = [{ ...prev[0] }, { ...prev[1] }];
        if (botCorrect) {
          updated[1] = {
            score: prev[1].score + 1,
            streak: prev[1].streak + 1,
            lastCorrect: true,
          };
        } else {
          updated[1] = { score: prev[1].score, streak: 0, lastCorrect: false };
        }
        return updated;
      });
      setBotThinkTime(null);
    }, botThinkTime);
    return () => clearTimeout(t);
  }, [phase, answered, botThinkTime, questions, qIndex]);

  const startGame = () => {
    initGame();
    setCountdown(3);
    setPhase("countdown");
  };

  const handleAnswer = (optionIndex: number | null) => {
    if (answered) return;
    const q = questions[qIndex];
    const isCorrect = optionIndex === q?.correct;

    setSelected(optionIndex);
    setAnswered(true);

    setPlayers((prev) => {
      const updated: [PlayerState, PlayerState] = [{ ...prev[0] }, { ...prev[1] }];
      if (isCorrect) {
        updated[0] = {
          score: prev[0].score + 1,
          streak: prev[0].streak + 1,
          lastCorrect: true,
        };
      } else {
        updated[0] = { ...prev[0], streak: 0, lastCorrect: false };
      }
      return updated;
    });

    // Schedule bot answer (if not already answered by bot timer)
    if (botThinkTime === null) {
      const delay = 500 + Math.random() * 3000;
      setBotThinkTime(delay);
    }

    // Auto advance after 2s
    setTimeout(() => {
      if (qIndex + 1 >= TOTAL_QUESTIONS) {
        setPhase("result");
      } else {
        setQIndex((i) => i + 1);
        setTimeLeft(TIME_PER_QUESTION);
        setSelected(null);
        setAnswered(false);
        setBotThinkTime(null);
      }
    }, 2000);
  };

  const q = questions[qIndex];
  const timerPercent = (timeLeft / TIME_PER_QUESTION) * 100;
  const timerColor =
    timeLeft <= 5
      ? "bg-red-500"
      : timeLeft <= 10
        ? "bg-[#FFC857]"
        : "bg-[#FF7F3F]";

  const playerWon =
    phase === "result" && players[0].score > players[1].score;
  const draw = phase === "result" && players[0].score === players[1].score;

  // ── Lobby Screen ─────────────────────────────────────────────────────────

  if (phase === "lobby") {
    return (
      <main className="min-h-screen bg-[#FFF5E4] text-[#2D1E12] font-sans selection:bg-[#FF7F3F] selection:text-white">
        <NavbarLanding />

        {/* Background Pattern */}
        <div
          className="fixed inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#2D1E12 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        <div className="container mx-auto px-4 py-32 relative z-10">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-x-2 px-4 py-2 bg-[#FFC857] border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] rounded-full mb-6 transform hover:-translate-y-1 transition-transform">
              <Swords size={16} className="text-[#2D1E12]" />
              <span className="text-[#2D1E12] font-bold text-sm">PVP Mode</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold font-philosopher text-[#2D1E12] mb-6">
              Tanding{" "}
              <span className="text-[#FF7F3F] underline decoration-wavy decoration-4 underline-offset-8">
                Jowo
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-[#2D1E12]/80 max-w-2xl mx-auto font-medium leading-relaxed">
              Adu keahlian bahasa Jawa kamu melawan lawan! Siapa paling jago, dialah{" "}
              <span className="font-bold text-[#FF7F3F]">Jawara Jawa</span>!
            </p>
          </div>

          {/* VS Card */}
          <div className="max-w-4xl mx-auto mb-12">
            <div className="bg-white rounded-[2.5rem] border-4 border-[#2D1E12] shadow-[12px_12px_0px_0px_#2D1E12] p-8 md:p-12">
              <div className="flex items-center justify-between gap-4 mb-10">
                {/* Player 1 */}
                <div className="flex-1 text-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#FF7F3F] to-[#FFC857] border-4 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] flex items-center justify-center mx-auto mb-3">
                    <Shield size={36} className="text-white" />
                  </div>
                  <p className="font-bold text-xl text-[#2D1E12]">Kamu</p>
                  <p className="text-sm text-[#2D1E12]/60 font-medium">
                    Pemain 1
                  </p>
                </div>

                {/* VS Badge */}
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-full bg-[#2D1E12] border-4 border-[#FF7F3F] flex items-center justify-center shadow-[4px_4px_0px_0px_#FF7F3F]">
                    <span className="text-white font-bold text-lg">VS</span>
                  </div>
                </div>

                {/* Player 2 (Bot) */}
                <div className="flex-1 text-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#2D1E12] to-[#8B2E2E] border-4 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] flex items-center justify-center mx-auto mb-3">
                    <Crown size={36} className="text-[#FFC857]" />
                  </div>
                  <p className="font-bold text-xl text-[#2D1E12]">Lawan</p>
                  <p className="text-sm text-[#2D1E12]/60 font-medium">AI Bot</p>
                </div>
              </div>

              {/* Game Rules */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
                {[
                  { icon: Timer, label: "Waktu per Soal", value: `${TIME_PER_QUESTION} detik` },
                  { icon: Star, label: "Jumlah Soal", value: `${TOTAL_QUESTIONS} soal` },
                  { icon: Trophy, label: "Pemenang", value: "Skor Tertinggi" },
                ].map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="flex flex-col items-center gap-2 p-4 bg-[#FFF5E4] rounded-2xl border-2 border-[#2D1E12]"
                  >
                    <Icon size={20} className="text-[#FF7F3F]" />
                    <span className="font-bold text-[#2D1E12] text-sm text-center">
                      {value}
                    </span>
                    <span className="text-xs text-[#2D1E12]/60 text-center">
                      {label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Start Button */}
              <button
                onClick={startGame}
                className="w-full bg-[#FF7F3F] text-white py-5 rounded-2xl font-bold text-xl border-4 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12] hover:-translate-y-1 hover:shadow-[10px_10px_0px_0px_#2D1E12] transition-all flex items-center justify-center gap-3"
              >
                <Play size={28} />
                Mulai Tanding!
              </button>
            </div>
          </div>

          {/* Info Cards */}
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-[2rem] p-8 border-4 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12] hover:-translate-y-2 transition-transform">
              <div className="w-14 h-14 bg-[#FFC857] rounded-2xl border-2 border-[#2D1E12] flex items-center justify-center mb-6 shadow-[4px_4px_0px_0px_#2D1E12]">
                <Flame className="text-[#2D1E12]" size={28} />
              </div>
              <h3 className="font-bold text-2xl text-[#2D1E12] mb-3 font-philosopher">
                Streak Combo
              </h3>
              <p className="text-[#2D1E12]/70 font-medium">
                Jawab soal berturut-turut tanpa salah buat ngebangun streak. Semakin panjang, semakin kamu mendominasi!
              </p>
            </div>

            <div className="bg-[#FF7F3F] rounded-[2rem] p-8 border-4 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12] hover:-translate-y-2 transition-transform text-white">
              <div className="w-14 h-14 bg-[#2D1E12] rounded-2xl border-2 border-white flex items-center justify-center mb-6 shadow-[4px_4px_0px_0px_white]">
                <Timer className="text-[#FFC857]" size={28} />
              </div>
              <h3 className="font-bold text-2xl text-white mb-3 font-philosopher">
                Kecepatan Kunci
              </h3>
              <p className="text-white/90 font-medium">
                Jawab sebelum waktu habis! Setiap soal punya batas {TIME_PER_QUESTION} detik. Gak jawab = poin hilang!
              </p>
            </div>

            <div className="bg-white rounded-[2rem] p-8 border-4 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12] hover:-translate-y-2 transition-transform">
              <div className="w-14 h-14 bg-[#FFC857] rounded-2xl border-2 border-[#2D1E12] flex items-center justify-center mb-6 shadow-[4px_4px_0px_0px_#2D1E12]">
                <Trophy className="text-[#2D1E12]" size={28} />
              </div>
              <h3 className="font-bold text-2xl text-[#2D1E12] mb-3 font-philosopher">
                Jadi Jawara
              </h3>
              <p className="text-[#2D1E12]/70 font-medium">
                Kumpulkan poin lebih banyak dari lawan dan jadilah satu-satunya Jawara Jawa sejati!
              </p>
            </div>
          </div>
        </div>

        <Footer />
      </main>
    );
  }

  // ── Countdown Screen ───────────────────────────────────────────────────────

  if (phase === "countdown") {
    return (
      <main className="min-h-screen bg-[#2D1E12] flex items-center justify-center font-sans">
        <div className="text-center">
          <p className="text-[#FFC857] font-bold text-xl mb-4 tracking-widest uppercase">
            Bersiap…
          </p>
          <div
            key={countdown}
            className="text-[12rem] font-bold text-white font-philosopher leading-none animate-bounce"
          >
            {countdown}
          </div>
          <p className="text-white/60 text-lg mt-4">
            Tanding Jowo dimulai!
          </p>
        </div>
      </main>
    );
  }

  // ── Playing Screen ─────────────────────────────────────────────────────────

  if (phase === "playing" && q) {
    return (
      <main className="min-h-screen bg-[#FFF5E4] text-[#2D1E12] font-sans selection:bg-[#FF7F3F] selection:text-white">
        <NavbarLanding />

        {/* Background Pattern */}
        <div
          className="fixed inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#2D1E12 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        <div className="container mx-auto px-4 py-32 max-w-4xl relative z-10">
          {/* Score Board */}
          <div className="flex items-center justify-between gap-4 mb-8">
            {/* Player 1 Score */}
            <div className="flex-1 bg-white rounded-2xl border-4 border-[#2D1E12] shadow-[6px_6px_0px_0px_#2D1E12] p-4 flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#FF7F3F] to-[#FFC857] border-2 border-[#2D1E12] flex items-center justify-center flex-shrink-0">
                <Shield size={22} className="text-white" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#2D1E12]/60">KAMU</p>
                <p className="text-3xl font-bold text-[#FF7F3F]">
                  {players[0].score}
                </p>
              </div>
              {players[0].streak >= 2 && (
                <div className="ml-auto flex items-center gap-1 bg-[#FFC857] px-2 py-1 rounded-full border border-[#2D1E12]">
                  <Flame size={12} className="text-[#2D1E12]" />
                  <span className="text-xs font-bold text-[#2D1E12]">
                    x{players[0].streak}
                  </span>
                </div>
              )}
            </div>

            {/* Question Counter */}
            <div className="flex-shrink-0 text-center">
              <p className="text-xs font-bold text-[#2D1E12]/60">SOAL</p>
              <p className="text-2xl font-bold text-[#2D1E12]">
                {qIndex + 1}/{TOTAL_QUESTIONS}
              </p>
            </div>

            {/* Player 2 Score */}
            <div className="flex-1 bg-white rounded-2xl border-4 border-[#2D1E12] shadow-[6px_6px_0px_0px_#2D1E12] p-4 flex items-center gap-3 flex-row-reverse">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#2D1E12] to-[#8B2E2E] border-2 border-[#2D1E12] flex items-center justify-center flex-shrink-0">
                <Crown size={22} className="text-[#FFC857]" />
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-[#2D1E12]/60">LAWAN</p>
                <p className="text-3xl font-bold text-[#2D1E12]">
                  {players[1].score}
                </p>
              </div>
              {players[1].streak >= 2 && (
                <div className="mr-auto flex items-center gap-1 bg-[#FFC857] px-2 py-1 rounded-full border border-[#2D1E12]">
                  <Flame size={12} className="text-[#2D1E12]" />
                  <span className="text-xs font-bold text-[#2D1E12]">
                    x{players[1].streak}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Timer Bar */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-bold flex items-center gap-1 text-[#2D1E12]">
                <Timer size={14} />
                Waktu
              </span>
              <span
                className={`text-sm font-bold ${timeLeft <= 5 ? "text-red-500" : "text-[#2D1E12]"
                  }`}
              >
                {timeLeft}s
              </span>
            </div>
            <div className="w-full h-4 bg-white border-4 border-[#2D1E12] rounded-full overflow-hidden">
              <div
                className={`h-full ${timerColor} transition-all duration-1000`}
                style={{ width: `${timerPercent}%` }}
              />
            </div>
          </div>

          {/* Question Card */}
          <div className="bg-white rounded-[2rem] p-8 md:p-10 border-4 border-[#2D1E12] shadow-[12px_12px_0px_0px_#2D1E12] mb-6">
            {/* Category badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#FFC857] border-2 border-[#2D1E12] rounded-full mb-6">
              <Star size={14} className="text-[#2D1E12]" />
              <span className="text-sm font-bold text-[#2D1E12]">
                {q.category}
              </span>
            </div>

            <h2 className="text-2xl md:text-3xl font-bold text-[#2D1E12] mb-8 font-philosopher leading-relaxed">
              {q.question}
            </h2>

            {/* Options */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {q.options.map((option, idx) => {
                const isSelected = selected === idx;
                const isCorrectOpt = idx === q.correct;

                let cls =
                  "w-full p-5 rounded-2xl font-bold text-lg border-4 border-[#2D1E12] shadow-[6px_6px_0px_0px_#2D1E12] transition-all text-left flex items-center justify-between gap-2 ";

                if (!answered) {
                  cls +=
                    "bg-white hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_#2D1E12]";
                } else {
                  if (isCorrectOpt) {
                    cls += "bg-green-400 text-white shadow-[6px_6px_0px_0px_#15803d]";
                  } else if (isSelected && !isCorrectOpt) {
                    cls += "bg-red-400 text-white shadow-[6px_6px_0px_0px_#b91c1c]";
                  } else {
                    cls += "bg-gray-100 text-[#2D1E12]/40";
                  }
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(idx)}
                    disabled={answered}
                    className={cls}
                  >
                    <span>{option}</span>
                    {answered && isCorrectOpt && (
                      <CheckCircle2 size={22} className="text-white flex-shrink-0" />
                    )}
                    {answered && isSelected && !isCorrectOpt && (
                      <XCircle size={22} className="text-white flex-shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Lawan Status */}
          <div className="flex items-center justify-center gap-2 text-sm text-[#2D1E12]/60 font-medium">
            <Crown size={14} className="text-[#2D1E12]" />
            <span>
              {answered && players[1].lastCorrect !== null
                ? players[1].lastCorrect
                  ? "Lawan menjawab benar! 💀"
                  : "Lawan menjawab salah! 😅"
                : "Lawan sedang berpikir…"}
            </span>
          </div>
        </div>
      </main>
    );
  }

  // ── Result Screen ──────────────────────────────────────────────────────────

  if (phase === "result") {
    return (
      <main className="min-h-screen bg-[#FFF5E4] text-[#2D1E12] font-sans selection:bg-[#FF7F3F] selection:text-white">
        <NavbarLanding />

        {/* Background Pattern */}
        <div
          className="fixed inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#2D1E12 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        <div className="container mx-auto px-4 py-32 max-w-3xl relative z-10">
          {/* Result Card */}
          <div className="bg-white rounded-[2.5rem] border-4 border-[#2D1E12] shadow-[12px_12px_0px_0px_#2D1E12] p-8 md:p-12 text-center mb-8">
            {/* Trophy / Result Icon */}
            <div
              className={`w-24 h-24 rounded-full border-4 border-[#2D1E12] flex items-center justify-center mx-auto mb-6 shadow-[6px_6px_0px_0px_#2D1E12] ${playerWon
                ? "bg-gradient-to-br from-[#FFC857] to-[#FF7F3F]"
                : draw
                  ? "bg-[#FFF5E4]"
                  : "bg-gradient-to-br from-[#2D1E12] to-[#8B2E2E]"
                }`}
            >
              {playerWon ? (
                <Crown size={44} className="text-white" />
              ) : draw ? (
                <Swords size={44} className="text-[#FF7F3F]" />
              ) : (
                <Shield size={44} className="text-[#FFC857]" />
              )}
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-[#2D1E12] mb-3 font-philosopher">
              {playerWon ? "Kamu Menang!" : draw ? "Seri!" : "Lawan Menang!"}
            </h2>
            <p className="text-[#2D1E12]/70 text-lg mb-10">
              {playerWon
                ? "Mantap! Kamu adalah Jawara Jawa sejati! 🎉"
                : draw
                  ? "Wah, sama kuatnya nih! Coba lagi buat nentuin pemenangnya."
                  : "Sabar ya, lawan kali ini lebih jago. Coba latihan lagi!"}
            </p>

            {/* Score Grid */}
            <div className="flex items-center justify-center gap-6 mb-10">
              <div className="flex-1 text-center p-5 bg-gradient-to-br from-[#FF7F3F]/10 to-[#FFC857]/10 rounded-2xl border-4 border-[#2D1E12]">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#FF7F3F] to-[#FFC857] border-2 border-[#2D1E12] flex items-center justify-center mx-auto mb-2">
                  <Shield size={22} className="text-white" />
                </div>
                <p className="text-xs font-bold text-[#2D1E12]/60 mb-1">KAMU</p>
                <p className="text-5xl font-bold text-[#FF7F3F]">
                  {players[0].score}
                </p>
                <p className="text-sm text-[#2D1E12]/60 mt-1">
                  dari {TOTAL_QUESTIONS} soal
                </p>
              </div>

              <div className="text-2xl font-bold text-[#2D1E12] flex-shrink-0">
                VS
              </div>

              <div className="flex-1 text-center p-5 bg-[#2D1E12]/5 rounded-2xl border-4 border-[#2D1E12]">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#2D1E12] to-[#8B2E2E] border-2 border-[#2D1E12] flex items-center justify-center mx-auto mb-2">
                  <Crown size={22} className="text-[#FFC857]" />
                </div>
                <p className="text-xs font-bold text-[#2D1E12]/60 mb-1">
                  LAWAN
                </p>
                <p className="text-5xl font-bold text-[#2D1E12]">
                  {players[1].score}
                </p>
                <p className="text-sm text-[#2D1E12]/60 mt-1">
                  dari {TOTAL_QUESTIONS} soal
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={startGame}
                className="bg-[#FF7F3F] text-white px-8 py-4 rounded-2xl font-bold text-lg border-4 border-[#2D1E12] shadow-[6px_6px_0px_0px_#2D1E12] hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_#2D1E12] transition-all flex items-center justify-center gap-2"
              >
                <RotateCcw size={22} />
                Main Lagi
              </button>
              <button
                onClick={() => setPhase("lobby")}
                className="bg-white text-[#2D1E12] px-8 py-4 rounded-2xl font-bold text-lg border-4 border-[#2D1E12] shadow-[6px_6px_0px_0px_#2D1E12] hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_#2D1E12] transition-all flex items-center justify-center gap-2"
              >
                <ChevronRight size={22} />
                Ke Lobby
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard
              icon={Trophy}
              label="Poinmu"
              value={players[0].score}
              accent
            />
            <StatCard
              icon={Flame}
              label="Streak Max"
              value={players[0].streak}
            />
            <StatCard
              icon={Star}
              label="Total Soal"
              value={TOTAL_QUESTIONS}
            />
            <StatCard
              icon={Users}
              label="Poin Lawan"
              value={players[1].score}
            />
          </div>
        </div>

        <Footer />
      </main>
    );
  }

  return null;
};

export default TandingJowoPage;
