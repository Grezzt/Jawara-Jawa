"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Copy, Check } from "lucide-react";

export default function JavaneseConverter() {
  const [ngokoText, setNgokoText] = useState("");
  const [kramaText, setKramaText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [error, setError] = useState("");
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  const handleConvert = useCallback(async (text: string) => {
    if (!text.trim()) {
      setKramaText("");
      setError("");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/api/gemini/javanese-converter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: text,
        }),
      });

      if (!response.ok) {
        throw new Error("Gagal mengkonversi teks");
      }

      const data = await response.json();
      setKramaText(data.converted);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Terjadi kesalahan saat konversi",
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    if (ngokoText.trim()) {
      debounceTimerRef.current = setTimeout(() => {
        handleConvert(ngokoText);
      }, 3000);
    } else {
      setKramaText("");
      setError("");
    }

    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, [ngokoText, handleConvert]);

  const handleCopy = async () => {
    if (kramaText) {
      await navigator.clipboard.writeText(kramaText);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  const handleClear = () => {
    setNgokoText("");
    setKramaText("");
    setError("");
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        {/* Left Side - Ngoko Input */}
        <div className="bg-white rounded-[2rem] border-4 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12] p-6 md:p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
            <span className="text-9xl font-black text-[#2D1E12]">?</span>
          </div>

          <div className="flex items-center justify-between mb-6 relative z-10">
            <h2 className="text-2xl font-bold font-philosopher text-[#2D1E12]">
              Ngoko (Kasar)
            </h2>
            <span className="px-4 py-1.5 bg-[#FFC857] text-[#2D1E12] border-2 border-[#2D1E12] rounded-full text-sm font-bold shadow-[2px_2px_0px_0px_#2D1E12]">
              Input
            </span>
          </div>

          <div className="relative z-10">
            <textarea
              value={ngokoText}
              onChange={(e) => setNgokoText(e.target.value)}
              placeholder="Ketik ukoro boso jowo ngoko neng kene...&#10;&#10;Contoh: Pak, aku arep nyilih motor kanggo dolan menyang omahe kanca."
              className="w-full h-64 md:h-80 p-6 bg-[#FFF5E4] border-2 border-[#2D1E12] rounded-2xl resize-none focus:outline-none focus:shadow-[4px_4px_0px_0px_#2D1E12] transition-all text-[#2D1E12] placeholder:text-[#2D1E12]/50 font-medium text-lg"
              disabled={isLoading}
            />
            <div className="flex items-center justify-between mt-4">
              <span className="text-sm font-bold text-[#2D1E12]/60">
                {ngokoText.length} karakter
              </span>
              {ngokoText && (
                <button
                  onClick={handleClear}
                  className="px-4 py-2 text-sm font-bold text-[#2D1E12] hover:bg-red-100 rounded-xl transition-colors border-2 border-transparent hover:border-[#2D1E12]"
                >
                  Hapus
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right Side - Krama Output */}
        <div className="bg-[#2D1E12] rounded-[2rem] border-4 border-[#2D1E12] shadow-[8px_8px_0px_0px_#FF7F3F] p-6 md:p-8 relative overflow-hidden text-[#FFF5E4]">
          <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
            <span className="text-9xl font-black text-[#FFF5E4]">!</span>
          </div>

          <div className="flex items-center justify-between mb-6 relative z-10">
            <h2 className="text-2xl font-bold font-philosopher text-[#FFF5E4]">
              Krama (Alus)
            </h2>
            <span className="px-4 py-1.5 bg-[#FF7F3F] text-white border-2 border-white rounded-full text-sm font-bold shadow-[2px_2px_0px_0px_white]">
              Output
            </span>
          </div>

          <div className="relative z-10">
            <div className="relative">
              <textarea
                value={kramaText}
                readOnly
                placeholder="Hasil konversi bakal metu neng kene..."
                className="w-full h-64 md:h-80 p-6 bg-[#2D1E12] border-2 border-[#FFF5E4]/30 rounded-2xl resize-none text-[#FFF5E4] placeholder:text-[#FFF5E4]/30 font-medium text-lg focus:outline-none"
              />
              {isLoading && (
                <div className="absolute inset-0 bg-[#2D1E12] rounded-2xl p-6 flex flex-col gap-4 z-20">
                  <div className="h-4 bg-[#FFF5E4]/20 rounded-full w-3/4 animate-pulse" />
                  <div className="h-4 bg-[#FFF5E4]/20 rounded-full w-full animate-pulse" />
                  <div className="h-4 bg-[#FFF5E4]/20 rounded-full w-5/6 animate-pulse" />
                  <div className="h-4 bg-[#FFF5E4]/20 rounded-full w-4/5 animate-pulse" />
                  <div className="h-4 bg-[#FFF5E4]/20 rounded-full w-2/3 animate-pulse" />
                </div>
              )}
            </div>

            <div className="flex items-center justify-between mt-4">
              <span className="text-sm font-bold text-[#FFF5E4]/60">
                {kramaText.length} karakter
              </span>
              {kramaText && (
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-x-2 px-4 py-2 rounded-xl bg-[#FF7F3F] text-white font-bold border-2 border-white shadow-[2px_2px_0px_0px_white] hover:translate-y-1 hover:shadow-none transition-all"
                >
                  {isCopied ? (
                    <>
                      <Check size={18} />
                      Wes Dicopy!
                    </>
                  ) : (
                    <>
                      <Copy size={18} />
                      Copy Teks
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mt-8 p-4 bg-red-100 border-2 border-red-500 rounded-2xl shadow-[4px_4px_0px_0px_#ef4444]">
          <p className="text-red-700 font-bold text-center flex items-center justify-center gap-2">
            {error}
          </p>
        </div>
      )}
    </div>
  );
}
