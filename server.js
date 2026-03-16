// server.js — Custom Next.js server with Socket.IO
// Run with: node server.js
// Or: npm run dev (after updating package.json scripts)

const { createServer } = require("http");
const { parse } = require("url");
const next = require("next");
const { Server } = require("socket.io");

const dev = process.env.NODE_ENV !== "production";
const hostname = "localhost";
const port = parseInt(process.env.PORT || "3000", 10);

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

// ─── Questions Pool ────────────────────────────────────────────────────────────
const QUESTIONS = [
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

const TOTAL_QUESTIONS = 5;
const TIME_PER_QUESTION = 15;

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

// ─── Room Manager ──────────────────────────────────────────────────────────────
// rooms: Map<roomId, RoomState>
const rooms = new Map();

function createRoom(roomId) {
  return {
    id: roomId,
    players: [], // [{ socketId, userId, displayName, score, streak, answered }]
    questions: shuffle(QUESTIONS).slice(0, TOTAL_QUESTIONS),
    currentQuestion: 0,
    status: "waiting", // waiting | countdown | playing | finished
    questionTimer: null,
    answers: {}, // { socketId: answerIndex }
  };
}

function getRoomForPlayer(socketId) {
  for (const [roomId, room] of rooms.entries()) {
    if (room.players.some((p) => p.socketId === socketId)) {
      return { roomId, room };
    }
  }
  return null;
}

// ─── App Ready ────────────────────────────────────────────────────────────────
app.prepare().then(() => {
  const httpServer = createServer((req, res) => {
    const parsedUrl = parse(req.url, true);
    handle(req, res, parsedUrl);
  });

  const io = new Server(httpServer, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
    },
    path: "/api/socketio",
  });

  io.on("connection", (socket) => {
    console.log(`[Socket] Connected: ${socket.id}`);

    // ── Join Queue ──────────────────────────────────────────────────────
    socket.on("join_queue", ({ userId, displayName }) => {
      // Find a waiting room with 1 player
      let targetRoomId = null;
      for (const [roomId, room] of rooms.entries()) {
        if (room.status === "waiting" && room.players.length === 1) {
          targetRoomId = roomId;
          break;
        }
      }

      // Create a new room if no waiting room found
      if (!targetRoomId) {
        targetRoomId = `room_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;
        rooms.set(targetRoomId, createRoom(targetRoomId));
      }

      const room = rooms.get(targetRoomId);
      const player = {
        socketId: socket.id,
        userId: userId || null,
        displayName: displayName || `Pemain_${socket.id.substr(0, 4)}`,
        score: 0,
        streak: 0,
        answered: false,
        lastAnswerCorrect: null,
      };

      room.players.push(player);
      socket.join(targetRoomId);

      socket.emit("joined_queue", {
        roomId: targetRoomId,
        position: room.players.length,
        waiting: room.players.length < 2,
      });

      console.log(`[Room ${targetRoomId}] Player joined: ${displayName} (${socket.id}). Players: ${room.players.length}`);

      // Start game if 2 players
      if (room.players.length === 2) {
        room.status = "countdown";

        // Notify both players
        io.to(targetRoomId).emit("match_found", {
          roomId: targetRoomId,
          players: room.players.map((p) => ({
            socketId: p.socketId,
            displayName: p.displayName,
          })),
        });

        // Countdown 3 seconds then start
        let count = 3;
        const countdownInterval = setInterval(() => {
          io.to(targetRoomId).emit("countdown_tick", { count });
          count--;
          if (count < 0) {
            clearInterval(countdownInterval);
            startQuestion(io, targetRoomId);
          }
        }, 1000);
      }
    });

    // ── Submit Answer ───────────────────────────────────────────────────
    socket.on("submit_answer", ({ answerIndex }) => {
      const result = getRoomForPlayer(socket.id);
      if (!result) return;
      const { roomId, room } = result;
      if (room.status !== "playing") return;

      const player = room.players.find((p) => p.socketId === socket.id);
      if (!player || player.answered) return;

      const q = room.questions[room.currentQuestion];
      const isCorrect = answerIndex === q.correct;

      player.answered = true;
      player.lastAnswerCorrect = isCorrect;
      room.answers[socket.id] = answerIndex;

      if (isCorrect) {
        player.score += 1;
        player.streak += 1;
      } else {
        player.streak = 0;
      }

      // Notify the room about this player's answer
      io.to(roomId).emit("player_answered", {
        socketId: socket.id,
        displayName: player.displayName,
        isCorrect,
        scores: room.players.map((p) => ({
          socketId: p.socketId,
          displayName: p.displayName,
          score: p.score,
          streak: p.streak,
        })),
      });

      // Check if both players answered
      const allAnswered = room.players.every((p) => p.answered);
      if (allAnswered) {
        if (room.questionTimer) {
          clearTimeout(room.questionTimer);
          room.questionTimer = null;
        }
        revealAndAdvance(io, roomId);
      }
    });

    // ── Disconnect ──────────────────────────────────────────────────────
    socket.on("disconnect", () => {
      console.log(`[Socket] Disconnected: ${socket.id}`);
      const result = getRoomForPlayer(socket.id);
      if (!result) return;
      const { roomId, room } = result;

      if (room.status === "waiting") {
        // Remove the room if only 1 player was waiting
        rooms.delete(roomId);
        return;
      }

      if (room.status !== "finished") {
        // Notify the other player
        io.to(roomId).emit("opponent_disconnected", {
          message: "Lawan keluar dari permainan.",
        });
        room.status = "finished";
        if (room.questionTimer) clearTimeout(room.questionTimer);
      }

      rooms.delete(roomId);
    });
  });

  // ── Start Question ──────────────────────────────────────────────────────
  function startQuestion(io, roomId) {
    const room = rooms.get(roomId);
    if (!room) return;

    room.status = "playing";
    // Reset answered state for this question
    room.players.forEach((p) => {
      p.answered = false;
      p.lastAnswerCorrect = null;
    });
    room.answers = {};

    const q = room.questions[room.currentQuestion];
    io.to(roomId).emit("question_start", {
      questionIndex: room.currentQuestion,
      total: TOTAL_QUESTIONS,
      question: q.question,
      options: q.options,
      category: q.category,
      timeLimit: TIME_PER_QUESTION,
    });

    // Auto-advance when time is up
    room.questionTimer = setTimeout(() => {
      revealAndAdvance(io, roomId);
    }, TIME_PER_QUESTION * 1000 + 500); // slight buffer
  }

  function revealAndAdvance(io, roomId) {
    const room = rooms.get(roomId);
    if (!room) return;

    const q = room.questions[room.currentQuestion];

    // Send the correct answer reveal
    io.to(roomId).emit("question_reveal", {
      correctAnswer: q.correct,
      scores: room.players.map((p) => ({
        socketId: p.socketId,
        displayName: p.displayName,
        score: p.score,
        streak: p.streak,
        lastAnswerCorrect: p.lastAnswerCorrect,
      })),
    });

    // Move to next question after 2.5s
    setTimeout(() => {
      room.currentQuestion += 1;
      if (room.currentQuestion >= TOTAL_QUESTIONS) {
        endGame(io, roomId);
      } else {
        startQuestion(io, roomId);
      }
    }, 2500);
  }

  function endGame(io, roomId) {
    const room = rooms.get(roomId);
    if (!room || room.status === "finished") return;

    room.status = "finished";
    if (room.questionTimer) clearTimeout(room.questionTimer);

    const [p1, p2] = room.players;
    let winnerId = null;
    if (p1 && p2) {
      if (p1.score > p2.score) winnerId = p1.socketId;
      else if (p2.score > p1.score) winnerId = p2.socketId;
    }

    io.to(roomId).emit("game_over", {
      scores: room.players.map((p) => ({
        socketId: p.socketId,
        userId: p.userId,
        displayName: p.displayName,
        score: p.score,
        streak: p.streak,
        isWinner: p.socketId === winnerId,
        isDraw: winnerId === null,
      })),
    });

    // Clean up room after a delay
    setTimeout(() => {
      rooms.delete(roomId);
    }, 30000);
  }

  httpServer.listen(port, () => {
    console.log(`> Ready on http://${hostname}:${port}`);
    console.log(`> Socket.IO path: /api/socketio`);
  });
});
