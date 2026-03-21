"use client";

import React, { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const messages = [
  {
    id: 1,
    sender: "user",
    text: "Belajar Bahasa Jawa masih relevan nggak sih sekarang?",
  },
  {
    id: 2,
    sender: "bot",
    text: "Justru makin relevan dong! Masa generasi sekarang lupa sama budaya sendiri!",
  },
  {
    id: 3,
    sender: "user",
    text: "Tapi takut ribet nggak sih? Katanya banyak tingkat bahasanya",
  },
  {
    id: 4,
    sender: "bot",
    text: "Tenang, di sini belajarnya santai, gampang dipahami, dan nggak bikin pusing!",
  },
  {
    id: 5,
    sender: "bot",
    text: "Mulai dari kosakata, aksara Jawa, sampai fitur terjemahan ngoko ke krama. Belajar budaya sambil tetap keliatan keren",
  },
];

export default function WhyLearnSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        },
      });

      messages.forEach((msg) => {
        const indicator =
          msg.sender === "user"
            ? ".typing-user"
            : ".typing-bot";

        // Typing indicator muncul
        tl.fromTo(
          indicator,
          { display: "none", opacity: 0, y: 10 },
          { display: "flex", opacity: 1, y: 0, duration: 0.3 }
        );

        // Durasi mengetik
        tl.to({}, { duration: 0.5 });

        // Typing indicator hilang
        tl.to(indicator, {
          opacity: 0,
          y: 10,
          duration: 0.25,
          display: "none",
        });

        // Row muncul
        tl.set(`.chat-row-${msg.id}`, { display: "flex" });

        // Bubble muncul
        tl.from(`.chat-${msg.id}`, {
          opacity: 0,
          y: 30,
          scale: 0.95,
          duration: 0.4,
          ease: "power2.out",
        });

        // Jeda antar pesan
        tl.to({}, { duration: 0.25 });
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      id="alasan"
      ref={containerRef}
      className="py-24 px-4 flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-6xl font-bold text-[#2D1E12] mb-4 font-philosopher">
          Kenapa Harus{" "}
          <span className="text-[#FF7F3F] underline decoration-wavy decoration-2 underline-offset-8">
            JawaraJawa?
          </span>
        </h2>
        <p className="text-[#2D1E12]/80 text-xl font-medium">
          Bukan cuma belajar bahasa, tapi gaya hidup!
        </p>
      </div>

      <div className="w-full max-w-2xl bg-white border-2 border-[#2D1E12] rounded-[2rem] p-6 md:p-8 shadow-[8px_8px_0px_0px_#2D1E12]">
        <div className="flex flex-col gap-8">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`chat-row-${msg.id} hidden flex w-full ${msg.sender === "user" ? "justify-start" : "justify-end"
                }`}
            >
              <div
                className={`chat-bubble chat-${msg.id} max-w-[85%] md:max-w-[70%] p-4 text-lg font-medium border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] ${msg.sender === "user"
                    ? "bg-[#FFF5E4] text-[#2D1E12] rounded-2xl rounded-tl-none"
                    : "bg-[#FF7F3F] text-white rounded-2xl rounded-tr-none"
                  }`}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {/* Typing User */}
          <div className="typing-user hidden justify-start">
            <div className="bg-[#FFF5E4] p-4 rounded-2xl rounded-tl-none flex gap-1 items-center border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12]">
              <span className="w-2 h-2 bg-[#2D1E12] rounded-full animate-bounce"></span>
              <span
                className="w-2 h-2 bg-[#2D1E12] rounded-full animate-bounce"
                style={{ animationDelay: "0.15s" }}
              ></span>
              <span
                className="w-2 h-2 bg-[#2D1E12] rounded-full animate-bounce"
                style={{ animationDelay: "0.3s" }}
              ></span>
            </div>
          </div>

          {/* Typing Bot */}
          <div className="typing-bot hidden justify-end">
            <div className="bg-[#FF7F3F] p-4 rounded-2xl rounded-tr-none flex gap-1 items-center border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12]">
              <span className="w-2 h-2 bg-white rounded-full animate-bounce"></span>
              <span
                className="w-2 h-2 bg-white rounded-full animate-bounce"
                style={{ animationDelay: "0.15s" }}
              ></span>
              <span
                className="w-2 h-2 bg-white rounded-full animate-bounce"
                style={{ animationDelay: "0.3s" }}
              ></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
