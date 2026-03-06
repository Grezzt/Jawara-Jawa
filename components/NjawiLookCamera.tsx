"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Camera, RefreshCw, Save, AlertCircle, Upload, Image as ImageIcon } from "lucide-react";

type Mode = "camera" | "upload";

const NjawiLookCamera = () => {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("camera");
  const [stream, setStream] = useState<MediaStream | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    if (mode === "camera" && !stream && !capturedImage) {
      startCamera();
    }
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, [mode]);

  const startCamera = async () => {
    setIsLoading(true);
    try {
      setError(null);
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 } },
      });
      setStream(mediaStream);
      streamRef.current = mediaStream;
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      setError("Tidak dapat mengakses kamera. Pastikan Anda memberikan izin kamera.");
    } finally {
      setIsLoading(false);
    }
  };

  const capturePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (video && canvas) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      const ctx = canvas.getContext("2d");
      if (ctx) {
        // Mirror the image to match the preview
        ctx.translate(canvas.width, 0);
        ctx.scale(-1, 1);

        ctx.drawImage(video, 0, 0);

        // Reset transform
        ctx.setTransform(1, 0, 0, 1, 0, 0);

        const imageData = canvas.toDataURL("image/jpeg", 0.8);
        setCapturedImage(imageData);

        if (stream) {
          stream.getTracks().forEach((track) => track.stop());
          setStream(null);
          streamRef.current = null;
        }
      }
    }
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);

    const file = event.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const processFile = (file: File) => {
    // Validate file type
    if (!file.type.startsWith("image/")) {
      setError("File harus berupa gambar (JPG, PNG, atau WEBP)");
      return;
    }

    // Validate file size (5MB)
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      setError("Ukuran file maksimal 5MB");
      return;
    }

    setError(null);
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setCapturedImage(result);
    };
    reader.readAsDataURL(file);
  };

  const retakePhoto = () => {
    setCapturedImage(null);
    setError(null);
    if (mode === "camera") {
      startCamera();
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const switchMode = (newMode: Mode) => {
    if (newMode === mode) return;

    // Stop camera when switching away
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
      streamRef.current = null;
    }

    setCapturedImage(null);
    setError(null);
    setMode(newMode);
  };

  const generatePhoto = async () => {
    if (capturedImage) {
      setIsGenerating(true);
      try {
        const response = await fetch("/api/njawi-look/generate", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ imageBase64: capturedImage }),
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || "Gagal memproses foto");
        }

        if (result.success && result.data) {
          router.push(`/njawi-look/${result.data._id}`);
        } else {
          throw new Error("Respon tidak valid dari server");
        }
      } catch (err: any) {
        console.error("Error generating photo:", err);
        alert(`Gagal memproses foto: ${err.message}`);
        setIsGenerating(false);
      }
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Mode Selector */}
      <div className="mb-6 flex gap-3 sm:gap-4 justify-center">
        <button
          onClick={() => switchMode("camera")}
          className={`flex-1 sm:flex-none px-6 py-3 rounded-xl border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] font-bold transition-all flex items-center justify-center gap-2 ${mode === "camera"
              ? "bg-[#FF7F3F] text-white"
              : "bg-white text-[#2D1E12] hover:translate-y-1 hover:shadow-none"
            }`}
        >
          <Camera size={20} />
          <span>Kamera</span>
        </button>
        <button
          onClick={() => switchMode("upload")}
          className={`flex-1 sm:flex-none px-6 py-3 rounded-xl border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] font-bold transition-all flex items-center justify-center gap-2 ${mode === "upload"
              ? "bg-[#FF7F3F] text-white"
              : "bg-white text-[#2D1E12] hover:translate-y-1 hover:shadow-none"
            }`}
        >
          <Upload size={20} />
          <span>Upload Foto</span>
        </button>
      </div>

      {/* Camera/Upload Frame */}
      <div className="relative bg-white rounded-[2.5rem] border-4 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12] overflow-hidden p-4 sm:p-6">

        {/* Viewport */}
        <div className="relative aspect-video w-full bg-[#2D1E12]/5 rounded-2xl overflow-hidden border-2 border-[#2D1E12] border-dashed flex items-center justify-center">
          {!capturedImage ? (
            <>
              {mode === "camera" ? (
                <>
                  {error ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center gap-2">
                      <AlertCircle className="text-red-500" size={32} />
                      <p className="text-red-500 font-bold">{error}</p>
                      <button
                        onClick={startCamera}
                        className="mt-2 px-4 py-2 bg-[#FF7F3F] text-white rounded-lg font-bold text-sm hover:bg-[#e66a2e] transition-colors"
                      >
                        Coba Lagi
                      </button>
                    </div>
                  ) : (
                    <>
                      <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        muted
                        className="w-full h-full object-cover transform -scale-x-100"
                      />
                      {/* Loading State */}
                      {isLoading && (
                        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 z-10">
                          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#FF7F3F]"></div>
                        </div>
                      )}

                      {/* Overlay Guide (Silhouette) */}
                      {!isLoading && (
                        <div className="absolute inset-0 pointer-events-none opacity-40 flex items-center justify-center">
                          <svg viewBox="0 0 200 200" className="h-3/4 text-white drop-shadow-md">
                            <path
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeDasharray="4 4"
                              d="M100,20 C60,20 30,60 30,100 C30,160 60,200 100,200 C140,200 170,160 170,100 C170,60 140,20 100,20 Z M100,140 C80,140 60,120 60,100 C60,80 80,60 100,60 C120,60 140,80 140,100 C140,120 120,140 100,140 Z"
                            />
                            <ellipse cx="100" cy="80" rx="30" ry="40" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
                            <path d="M60,200 Q60,140 100,140 Q140,140 140,200" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
                          </svg>
                        </div>
                      )}
                    </>
                  )}
                </>
              ) : (
                // Upload Mode
                <div
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  className={`absolute inset-0 flex flex-col items-center justify-center p-6 sm:p-8 text-center transition-colors ${isDragging ? "bg-[#FF7F3F]/10 border-[#FF7F3F]" : ""
                    }`}
                >
                  {error ? (
                    <div className="flex flex-col items-center gap-2">
                      <AlertCircle className="text-red-500" size={32} />
                      <p className="text-red-500 font-bold">{error}</p>
                      <button
                        onClick={() => setError(null)}
                        className="mt-2 px-4 py-2 bg-[#FF7F3F] text-white rounded-lg font-bold text-sm hover:bg-[#e66a2e] transition-colors"
                      >
                        Coba Lagi
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="w-16 h-16 sm:w-20 sm:h-20 mb-4 rounded-full bg-[#FF7F3F]/10 flex items-center justify-center">
                        <ImageIcon size={32} className="text-[#FF7F3F]" />
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-[#2D1E12] mb-2">
                        {isDragging ? "Lepaskan file di sini" : "Upload Foto Kamu"}
                      </h3>
                      <p className="text-sm text-[#2D1E12]/60 mb-4">
                        Drag & drop atau klik tombol di bawah
                      </p>
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="px-6 py-3 rounded-xl bg-[#FF7F3F] text-white border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] hover:translate-y-1 hover:shadow-none transition-all font-bold flex items-center gap-2"
                      >
                        <Upload size={20} />
                        Pilih Foto
                      </button>
                      <p className="text-xs text-[#2D1E12]/40 mt-4">
                        Format: JPG, PNG, WEBP • Maksimal 5MB
                      </p>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handleFileSelect}
                        className="hidden"
                      />
                    </>
                  )}
                </div>
              )}
            </>
          ) : (
            <>
              <img
                src={capturedImage}
                alt="Captured"
                className="w-full h-full object-cover"
              />
              {isGenerating && (
                <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center z-20 backdrop-blur-sm">
                  <div className="w-16 h-16 border-4 border-white border-t-[#FF7F3F] rounded-full animate-spin mb-4"></div>
                  <p className="text-white font-bold text-lg animate-pulse">Sedang Menyulap...</p>
                  <p className="text-white/80 text-sm">Mohon tunggu sebentar ya</p>
                </div>
              )}
            </>
          )}
        </div>

        {/* Controls */}
        <div className="mt-6 flex justify-center items-center gap-6">
          {!capturedImage ? (
            mode === "camera" && (
              <button
                onClick={capturePhoto}
                disabled={!!error || isLoading}
                className="group relative w-20 h-20 rounded-full bg-[#FF7F3F] border-4 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] hover:translate-y-1 hover:shadow-none transition-all flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Ambil Foto"
              >
                <div className="w-16 h-16 rounded-full border-2 border-white/30 flex items-center justify-center">
                  <Camera size={32} className="text-white" />
                </div>
              </button>
            )
          ) : (
            <div className="flex gap-4 w-full sm:w-auto">
              <button
                onClick={retakePhoto}
                disabled={isGenerating}
                className="flex-1 sm:flex-none px-6 py-3 rounded-xl bg-white border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] hover:translate-y-1 hover:shadow-none transition-all font-bold text-[#2D1E12] flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <RefreshCw size={20} />
                <span>Ulangi</span>
              </button>
              <button
                onClick={generatePhoto}
                disabled={isGenerating}
                className="flex-1 sm:flex-none px-6 py-3 rounded-xl bg-[#FFC857] border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] hover:translate-y-1 hover:shadow-none transition-all font-bold text-[#2D1E12] flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Save size={20} />
                <span>Proses AI</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Hidden Canvas for Capture */}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};

export default NjawiLookCamera;