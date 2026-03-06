// @/components/PracticeContent.tsx
"use client";
import { useState, useRef, useEffect } from "react";
import {
  ArrowLeft,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import AksaraCanvas, { AksaraCanvasRef } from "@/components/CanvasAksara";
import { characters } from "@/data/characters";

interface Character {
  latin: string;
  svgPath: string;
}

interface PredictionResult {
  isCorrect: boolean;
  predicted: string;
  expected: string;
  confidence?: number;
}

const PracticeContent = () => {
  const canvasRef = useRef<AksaraCanvasRef>(null);
  const cardContainerRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isChecking, setIsChecking] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [predictionResult, setPredictionResult] =
    useState<PredictionResult | null>(null);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  // Grid scroll state
  const [isGridDragging, setIsGridDragging] = useState(false);
  const [gridDragStart, setGridDragStart] = useState<{
    x: number;
    y: number;
  } | null>(null);
  const [gridScrollStart, setGridScrollStart] = useState(0);

  const currentCharacter = characters[currentIndex];

  useEffect(() => {
    scrollToCurrentCharacter();
  }, [currentIndex]);

  const scrollToCurrentCharacter = () => {
    if (cardContainerRef.current) {
      const container = cardContainerRef.current;
      const grid = container.firstElementChild;
      if (!grid) return;

      const activeCard = grid.children[currentIndex] as HTMLElement;
      if (!activeCard) return;

      const containerRect = container.getBoundingClientRect();
      const cardRect = activeCard.getBoundingClientRect();

      const relativeTop =
        cardRect.top - containerRect.top + container.scrollTop;
      const containerHeight = container.clientHeight;
      const cardHeight = activeCard.clientHeight;

      const targetScrollTop =
        relativeTop - containerHeight / 2 + cardHeight / 2;

      container.scrollTo({
        top: targetScrollTop,
        behavior: "smooth",
      });
    }
  };

  const nextCharacter = () => {
    setCurrentIndex((prev) => (prev + 1) % characters.length);
    canvasRef.current?.clear();
  };

  const prevCharacter = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + characters.length) % characters.length,
    );
    canvasRef.current?.clear();
  };

  const selectCharacter = (index: number) => {
    setCurrentIndex(index);
    canvasRef.current?.clear();
  };

  // Touch handling for swipe gestures
  const minSwipeDistance = 50;

  // Calculate centered position for the current character
  const getCenteredTransform = () => {
    const mobileCardSpacing = 96; // 80px + 16px
    return `translateX(calc(50% - ${currentIndex * mobileCardSpacing}px - 40px))`;
  };

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
    if (Math.abs((touchStart || 0) - e.targetTouches[0].clientX) > 10) {
      e.preventDefault();
    }
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      nextCharacter();
    } else if (isRightSwipe) {
      prevCharacter();
    }
  };

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prevCharacter();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      nextCharacter();
    }
  };

  // Grid scroll functions
  const handleGridMouseDown = (e: React.MouseEvent) => {
    if (!cardContainerRef.current) return;

    setIsGridDragging(true);
    setGridDragStart({ x: e.clientX, y: e.clientY });
    setGridScrollStart(cardContainerRef.current.scrollTop);
    e.preventDefault();
  };

  const handleGridMouseMove = (e: React.MouseEvent) => {
    if (!isGridDragging || !gridDragStart || !cardContainerRef.current) return;

    const deltaY = e.clientY - gridDragStart.y;
    const newScrollTop = gridScrollStart - deltaY;
    cardContainerRef.current.scrollTop = Math.max(0, newScrollTop);
    e.preventDefault();
  };

  const handleGridMouseUp = () => {
    setIsGridDragging(false);
    setGridDragStart(null);
    setGridScrollStart(0);
  };

  const handleGridTouchStart = (e: React.TouchEvent) => {
    if (!cardContainerRef.current) return;

    const touch = e.touches[0];
    setGridDragStart({ x: touch.clientX, y: touch.clientY });
    setGridScrollStart(cardContainerRef.current.scrollTop);
  };

  const handleGridTouchMove = (e: React.TouchEvent) => {
    if (!gridDragStart || !cardContainerRef.current) return;

    const touch = e.touches[0];
    const deltaY = touch.clientY - gridDragStart.y;
    const newScrollTop = gridScrollStart - deltaY;
    cardContainerRef.current.scrollTop = Math.max(0, newScrollTop);
    e.preventDefault();
  };

  const handleGridTouchEnd = () => {
    setGridDragStart(null);
    setGridScrollStart(0);
  };

  // Global mouse events for grid drag
  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (!isGridDragging || !gridDragStart || !cardContainerRef.current)
        return;

      const deltaY = e.clientY - gridDragStart.y;
      const newScrollTop = gridScrollStart - deltaY;
      cardContainerRef.current.scrollTop = Math.max(0, newScrollTop);
    };

    const handleGlobalMouseUp = () => {
      setIsGridDragging(false);
      setGridDragStart(null);
      setGridScrollStart(0);
    };

    if (isGridDragging) {
      document.addEventListener("mousemove", handleGlobalMouseMove);
      document.addEventListener("mouseup", handleGlobalMouseUp);
    }

    return () => {
      document.removeEventListener("mousemove", handleGlobalMouseMove);
      document.removeEventListener("mouseup", handleGlobalMouseUp);
    };
  }, [isGridDragging, gridDragStart, gridScrollStart]);

  const checkDrawing = async () => {
    if (!canvasRef.current) return;

    setIsChecking(true);

    try {
      const imageDataURL = canvasRef.current.getImageData();
      if (!imageDataURL) return;

      const response = await fetch(
        "https://serverless.roboflow.com/myprojects-r9aq9/workflows/custom-workflow-2",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            api_key: "aTpSgd57HyDKrJagHwUQ",
            inputs: {
              image: { type: "base64", value: imageDataURL },
            },
          }),
        },
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      let predictedClass = "";
      let confidence = 0;

      if (result.outputs && result.outputs.length > 0) {
        const output = result.outputs[0];
        if (output.predictions) {
          predictedClass = output.predictions.top || "";
          confidence = output.predictions.confidence || 0;
        } else if (output.model_predictions?.top) {
          predictedClass = output.model_predictions.top;
          confidence = output.model_predictions.confidence || 0;
        } else if (output.top) {
          predictedClass = output.top;
          confidence = output.confidence || 0;
        } else if (
          output.predicted_classes &&
          output.predicted_classes.length > 0
        ) {
          predictedClass = output.predicted_classes[0];
          confidence = output.predictions?.[predictedClass] || 0;
        }
      } else if (result.predictions) {
        const predictions = result.predictions;
        if (predictions.length > 0) {
          predictedClass = predictions[0].class || predictions[0].top || "";
          confidence = predictions[0].confidence || 0;
        }
      }

      const isCorrect =
        predictedClass.toUpperCase() === currentCharacter.latin.toUpperCase();

      setPredictionResult({
        isCorrect,
        predicted: predictedClass,
        expected: currentCharacter.latin,
        confidence: Math.round(confidence * 100),
      });

      setShowResult(true);
    } catch (error) {
      console.error("Error checking drawing:", error);
      setPredictionResult({
        isCorrect: false,
        predicted: "Error",
        expected: currentCharacter.latin,
      });
      setShowResult(true);
    } finally {
      setIsChecking(false);
    }
  };

  const closeResult = () => {
    setShowResult(false);
    setPredictionResult(null);
  };

  return (
    <div className="w-full h-full overflow-hidden bg-[#FFF5E4]">
      <div className="w-full px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        {/* Result Modal */}
        {showResult && predictionResult && (
          <div
            className="fixed inset-0 bg-[#2D1E12]/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={closeResult}
          >
            <div
              className="bg-white rounded-[2rem] border-4 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12] px-4 sm:px-8 py-8 w-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col md:flex-row items-center relative z-10 gap-8">
                {/* Character Illustration */}
                <div className="flex justify-center">
                  <Image
                    src={
                      predictionResult.isCorrect
                        ? "/tryon/correct.webp"
                        : "/tryon/wrong.webp"
                    }
                    alt={predictionResult.isCorrect ? "Correct" : "Wrong"}
                    width={400}
                    height={400}
                    className="w-56 h-48 md:w-80 md:h-64 object-cover"
                  />
                </div>

                <div className="flex flex-col gap-y-4 md:gap-y-6 w-full">
                  <div className="flex flex-col md:flex-row gap-4 items-center md:items-center justify-between w-full">
                    <div className="flex flex-col gap-2 flex-1 text-center md:text-left">
                      {/* Main Message */}
                      <h3 className="text-3xl md:text-5xl font-bold font-philosopher text-[#2D1E12]">
                        {predictionResult.isCorrect ? "Mantap Jiwa!" : "Waduh, Sik Salah!"}
                      </h3>

                      {/* Subheading */}
                      <p className="text-[#2D1E12]/80 text-base md:text-lg font-medium">
                        {predictionResult.isCorrect
                          ? `Tulisan aksara ${predictionResult.expected}-mu wis apik tenan.`
                          : `Tulisanmu kok malah mirip ${predictionResult.predicted}? Kudune ${predictionResult.expected}. Jajal maneh yuk!`}
                      </p>
                    </div>

                    {predictionResult.isCorrect && (
                      <div className="p-4 bg-[#FFC857] rounded-xl border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] flex flex-col items-center justify-center min-w-[120px]">
                        <p className="text-5xl font-bold text-[#2D1E12]">{predictionResult.confidence}%</p>
                        <p className="text-sm font-bold text-[#2D1E12] mt-1">Skor Kemiripan</p>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4 w-full mt-4">
                    <button
                      onClick={closeResult}
                      className="flex-1 px-6 py-3 rounded-xl bg-white border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] hover:translate-y-1 hover:shadow-none transition-all font-bold text-[#2D1E12] flex items-center justify-center gap-2"
                    >
                      <ArrowLeft size={20} />
                      Kembali
                    </button>
                    <button
                      onClick={() => {
                        closeResult();
                        if (predictionResult.isCorrect) {
                          nextCharacter();
                        } else {
                          canvasRef.current?.clear();
                        }
                      }}
                      className="flex-1 px-6 py-3 rounded-xl bg-[#FF7F3F] border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] hover:translate-y-1 hover:shadow-none transition-all font-bold text-white flex items-center justify-center gap-2"
                    >
                      {predictionResult.isCorrect ? (
                        <>
                          Lanjut <ChevronRight size={20} />
                        </>
                      ) : (
                        <>
                          <RefreshCw size={20} /> Coba Lagi
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Header Section - Always at top */}
        <div className="flex items-center justify-between mb-6 lg:mb-0 mt-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#2D1E12] transition-all font-bold text-[#2D1E12]"
          >
            <ArrowLeft size={20} />
            Kembali
          </Link>
        </div>

        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-8 lg:gap-16 lg:items-center lg:min-h-[600px]">
          {/* Left Side - Character Selection */}
          <div className="w-full flex flex-col justify-center space-y-4 lg:space-y-8 order-3 lg:order-1">
            {/* Title - Desktop Only */}
            <div className="hidden lg:block space-y-4 lg:space-y-6 px-2 sm:px-4">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold font-philosopher text-[#2D1E12] leading-tight">
                Aksara <span className="text-[#FF7F3F]">Lab</span>
              </h1>
              <p className="text-base sm:text-lg lg:text-xl text-[#2D1E12]/80 font-medium leading-relaxed max-w-full">
                Pilih aksara sing arep mbok sinaoni. Terus jajal tulis neng kanvas sebelah tengen kuwi ya!
              </p>
            </div>
            
            {/* Character Selection - Mobile/Tablet Horizontal Slider */}
            <div className="block lg:hidden px-4 sm:px-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold font-philosopher text-[#2D1E12]">
                  Pilih Aksara
                </h2>
                <div className="bg-[#FFC857] border-2 border-[#2D1E12] px-3 py-1 rounded-full text-sm font-bold text-[#2D1E12] shadow-[2px_2px_0px_0px_#2D1E12]">
                  {currentIndex + 1} / {characters.length}
                </div>
              </div>

              <div className="relative py-2">
                {/* Navigation Buttons */}
                <button
                  onClick={prevCharacter}
                  className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white border-2 border-[#2D1E12] shadow-[2px_2px_0px_0px_#2D1E12] rounded-full p-2 hover:scale-110 transition-transform -ml-2"
                >
                  <ChevronLeft size={20} className="text-[#2D1E12]" />
                </button>

                <button
                  onClick={nextCharacter}
                  className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white border-2 border-[#2D1E12] shadow-[2px_2px_0px_0px_#2D1E12] rounded-full p-2 hover:scale-110 transition-transform -mr-2"
                >
                  <ChevronRight size={20} className="text-[#2D1E12]" />
                </button>

                {/* Character Cards - Horizontal Scroll */}
                <section
                  className="overflow-hidden px-8 py-4 touch-pan-y select-none focus:outline-none rounded-lg relative"
                  onTouchStart={onTouchStart}
                  onTouchMove={onTouchMove}
                  onTouchEnd={onTouchEnd}
                  onKeyDown={handleKeyDown}
                  tabIndex={0}
                >
                  <div
                    ref={sliderRef}
                    className="flex transition-transform duration-300 ease-in-out gap-4 relative z-0"
                    style={{
                      transform: getCenteredTransform(),
                    }}
                  >
                    {characters.map((char, index) => (
                      <div
                        key={index}
                        onClick={() => selectCharacter(index)}
                        className={`shrink-0 w-20 h-20 sm:w-24 sm:h-24 rounded-2xl border-2 overflow-hidden transition-all duration-300 transform cursor-pointer relative ${
                          index === currentIndex
                            ? "bg-[#FF7F3F] border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] scale-110 z-20"
                            : "bg-white border-[#2D1E12] hover:shadow-[4px_4px_0px_0px_#2D1E12] hover:scale-105 z-10"
                        }`}
                      >
                        <div className="h-full p-2 sm:p-3 flex flex-col items-center justify-center text-center">
                          <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center mb-1">
                            <Image
                              src={char.svgPath}
                              alt={char.latin}
                              width={40}
                              height={40}
                              className={`object-contain sm:w-10 sm:h-10 transition-all ${
                                index === currentIndex
                                  ? "brightness-0 invert"
                                  : ""
                              }`}
                            />
                          </div>
                          <h3
                            className={`text-xs sm:text-sm font-bold transition-colors ${
                              index === currentIndex
                                ? "text-white"
                                : "text-[#2D1E12]"
                            }`}
                          >
                            {char.latin}
                          </h3>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </div> 
            
            {/* Character Grid - Desktop Only */}
            <div className="hidden lg:block relative h-96 bg-white rounded-[2rem] border-4 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12] overflow-hidden">
              <div className="relative w-full h-full overflow-hidden">
                {/* Gradient overlays */}
                <div className="absolute top-0 left-0 right-0 h-12 bg-gradient-to-b from-white to-transparent z-20 pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-white to-transparent z-20 pointer-events-none"></div>

                {/* Character cards container */}
                <div
                  ref={cardContainerRef}
                  className="h-full w-full overflow-y-auto scrollbar-hide py-8 cursor-grab active:cursor-grabbing select-none"
                  style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                  onMouseDown={handleGridMouseDown}
                  onMouseMove={handleGridMouseMove}
                  onMouseUp={handleGridMouseUp}
                  onTouchStart={handleGridTouchStart}
                  onTouchMove={handleGridTouchMove}
                  onTouchEnd={handleGridTouchEnd}
                >
                  <div className="grid grid-cols-4 gap-4 px-6">
                    {characters.map((char, index) => (
                      <div
                        key={index}
                        onClick={() => selectCharacter(index)}
                        className={`aspect-square rounded-2xl border-2 overflow-hidden transition-all duration-300 transform cursor-pointer relative ${
                          index === currentIndex
                            ? "bg-[#FF7F3F] border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] scale-105"
                            : "bg-white border-[#2D1E12] hover:shadow-[4px_4px_0px_0px_#2D1E12] hover:scale-105"
                        }`}
                      >
                        <div className="h-full p-4 flex flex-col items-center justify-center text-center">
                          <div className="w-16 h-16 flex items-center justify-center mb-2">
                            <Image
                              src={char.svgPath}
                              alt={char.latin}
                              width={48}
                              height={48}
                              className={`object-contain transition-all ${
                                index === currentIndex
                                  ? "brightness-0 invert"
                                  : ""
                              }`}
                            />
                          </div>
                          <h3
                            className={`text-base font-bold transition-colors ${
                              index === currentIndex
                                ? "text-white"
                                : "text-[#2D1E12]"
                            }`}
                          >
                            {char.latin}
                          </h3>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Character counter */}
                <div className="absolute top-4 right-4 bg-[#FFC857] border-2 border-[#2D1E12] px-3 py-1 rounded-full text-sm font-bold text-[#2D1E12] shadow-[2px_2px_0px_0px_#2D1E12] z-30">
                  {currentIndex + 1} / {characters.length}
                </div>
              </div>
            </div>
          </div>

          {/* Canvas Section - Mobile/Tablet: between header and character selection */}
          <div className="w-full flex flex-col justify-center items-center space-y-4 lg:space-y-6 order-2 lg:order-2">
            {/* Title for Mobile/Tablet */}
            <div className="block lg:hidden space-y-4 px-2 sm:px-4 text-center">
              <h1 className="text-3xl sm:text-4xl font-bold font-philosopher text-[#2D1E12] leading-tight">
                Aksara <span className="text-[#FF7F3F]">Lab</span>
              </h1>
              <p className="text-base sm:text-lg text-[#2D1E12]/80 font-medium leading-relaxed">
                Tulis aksara <span className="font-bold text-[#FF7F3F] bg-[#2D1E12] px-2 py-0.5 rounded-md">{currentCharacter.latin}</span> neng ngisor iki.
              </p>
            </div>

            {/* Canvas Area */}
            <div className="relative mx-auto w-full max-w-sm sm:max-w-md lg:max-w-lg flex justify-center">
              <div className="p-2 bg-white rounded-[2rem] border-4 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12]">
                <AksaraCanvas
                    ref={canvasRef}
                    width={320}
                    height={320}
                    showPlaceholder={false}
                    strokeColor="#2D1E12"
                    className="border-2 border-[#2D1E12]/10 rounded-2xl"
                    style={{ width: "320px", height: "320px" }}
                />
              </div>
            </div>

            {/* Check Button */}
            <div className="flex justify-center w-full max-w-xs">
              <button
                onClick={checkDrawing}
                disabled={isChecking}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#FF7F3F] border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#2D1E12] transition-all font-bold text-white disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isChecking ? (
                    <>Memeriksa...</>
                ) : (
                    <>
                        <CheckCircle size={20} />
                        Periksa Tulisan
                    </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PracticeContent;
