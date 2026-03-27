// @/app/pepak-battle/page.tsx
"use client";
import NavbarLanding from "@/components/NavbarLanding";
import Footer from "@/components/Footer";
import { Trophy, Zap, Target, Brain, CheckCircle2, XCircle, Settings, Play, ArrowLeft, Shuffle, Award, Download } from "lucide-react";
import { useQuizStore, ALL_QUESTION_TYPES } from "@/store/quizStore";
import CertificateModal from "@/components/CertificateModal";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { generateCertificateClient, downloadCertificate } from "@/lib/generateCertificateClient";
import { useAuth } from "@/hooks/useAuth";

const JavaneseVocabularyQuizPage = () => {
  const router = useRouter();
  const { user, profile, userId, loading: authLoading } = useAuth();
  
  const [showCertificateModal, setShowCertificateModal] = useState(false);
  const [isSavingCertificate, setIsSavingCertificate] = useState(false);
  const [certificateBase64, setCertificateBase64] = useState<string>('');
  const [showCertificatePreview, setShowCertificatePreview] = useState(false);
  const [showNameModal, setShowNameModal] = useState(false);
  const [participantName, setParticipantName] = useState('');
  const [isSavingGameResult, setIsSavingGameResult] = useState(false);
  const [gameResultSaved, setGameResultSaved] = useState(false);
  const certificateRef = useRef<HTMLDivElement>(null);

  const {
    isSetupComplete,
    selectedQuestionTypes,
    questionCount,
    shuffleQuestions,
    shuffleOptions,
    isCertificationMode,
    quizQuestions,
    currentQuestion,
    selectedAnswer,
    score,
    showResult,
    answeredQuestions,
    toggleQuestionType,
    setQuestionCount,
    selectRandomQuestionTypes,
    toggleShuffleQuestions,
    toggleShuffleOptions,
    startQuiz,
    startCertificationQuiz,
    selectAnswer,
    nextQuestion,
    restartQuiz,
    resetSetup,
  } = useQuizStore();

  const currentQ = quizQuestions[currentQuestion];
  const isAnswered = answeredQuestions[currentQuestion];
  const isCorrect = selectedAnswer === currentQ?.correctAnswer;

  // Show name input modal
  const handleShowNameModal = () => {
    setShowNameModal(true);
  };

  // Handle certificate generation (client-side)
  const handleGetCertificate = async () => {
    if (!participantName.trim()) {
      alert('Nama tidak boleh kosong!');
      return;
    }

    setShowNameModal(false);
    console.log('[UI] handleGetCertificate - Starting client-side generation...');

    setIsSavingCertificate(true);

    try {
      // Generate certificate on client-side
      const base64Image = await generateCertificateClient({
        nama: participantName.trim(),
        score: score,
        totalQuestions: quizQuestions.length,
      });

      console.log('[UI] Certificate generated successfully');

      // Store the certificate for preview
      setCertificateBase64(base64Image);
      setShowCertificatePreview(true);
    } catch (error) {
      console.error('[UI] Error generating certificate:', error);
      alert(`Gagal membuat sertifikat: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsSavingCertificate(false);
    }
  };

  // Handle certificate download
  const handleDownloadCertificate = () => {
    if (certificateBase64) {
      const timestamp = new Date().getTime();
      downloadCertificate(certificateBase64, `certificate-pepak-battle-${timestamp}.png`);
    }
  };

  // Handle save to API (optional)
  const handleSaveCertificateToAPI = async () => {
    if (!certificateBase64) return;

    setIsSavingCertificate(true);

    try {
      const response = await fetch('/api/certificate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nama: participantName.trim(),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to save certificate');
      }

      const result = await response.json();
      console.log('[UI] Certificate saved to API:', result);

      if (result.data?._id) {
        router.push(`/pepak-battle/${result.data._id}`);
      }
    } catch (error) {
      console.error('[UI] Error saving certificate to API:', error);
      alert(`Gagal menyimpan ke database: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsSavingCertificate(false);
    }
  };

  // ─ Save Game Result to Database ──────────────────────────────────────────────
  const saveGameResult = async () => {
    // Only save if user is authenticated (not guest)
    if (!userId || !user) {
      console.log('[Game Result] User is guest or not authenticated - not saving');
      return;
    }

    if (gameResultSaved) {
      console.log('[Game Result] Already saved - preventing duplicate');
      return;
    }

    setIsSavingGameResult(true);

    try {
      const response = await fetch('/api/pepak-battle/save-result', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user_id: userId,
          score,
          total_questions: quizQuestions.length,
          difficulty: 'normal', // Bisa disesuaikan dengan difficulty selection jika ada
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error('[Game Result] Error response:', errorData);
        // Don't throw - let it fail gracefully
      } else {
        const result = await response.json();
        console.log('[Game Result] Game result saved:', result);
        setGameResultSaved(true);

        // Trigger update jawara title check
        try {
          const jawaraResponse = await fetch('/api/pepak-battle/update-jawara', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${process.env.NEXT_PUBLIC_API_SECRET || 'default-secret'}`,
            },
          });

          if (jawaraResponse.ok) {
            const jawaraResult = await jawaraResponse.json();
            console.log('[Game Result] Jawara title updated:', jawaraResult);
          }
        } catch (err) {
          console.log('[Game Result] Jawara update is optional, failed silently:', err);
        }
      }
    } catch (error) {
      console.error('[Game Result] Error saving game result:', error);
      // Fail gracefully - don't break the UI
    } finally {
      setIsSavingGameResult(false);
    }
  };

  // ─ Effect: Save Game Result When Quiz is Completed ────────────────────────────
  useEffect(() => {
    if (showResult && !gameResultSaved && !authLoading && user) {
      // Small delay to ensure UI is rendered first
      const timer = setTimeout(() => {
        saveGameResult();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [showResult, gameResultSaved, authLoading, user]);

  // Setup Screen
  if (!isSetupComplete) {
    return (
      <main className="min-h-screen bg-[#FFF5E4] text-[#2D1E12] font-sans selection:bg-[#FF7F3F] selection:text-white">
        <NavbarLanding />

        {/* Background Pattern */}
        <div
          className="fixed inset-0 opacity-10 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(#2D1E12 1px, transparent 1px)', backgroundSize: '24px 24px' }}
        ></div>

        <div className="container mx-auto px-4 py-32 relative z-10">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-x-2 px-4 py-2 bg-[#FFC857] border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] rounded-full mb-6 transform hover:-translate-y-1 transition-transform">
              <Settings size={16} className="text-[#2D1E12]" />
              <span className="text-[#2D1E12] font-bold text-sm">
                Atur Tantanganmu
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-philosopher text-[#2D1E12] mb-6">
              Siapkan <span className="text-[#FF7F3F] underline decoration-wavy decoration-4 underline-offset-8">Strategi</span> Kamu
            </h1>
            <p className="text-xl md:text-2xl text-[#2D1E12]/80 max-w-2xl mx-auto font-medium leading-relaxed">
              Tentukan level tantangan dan tipe soal yang mau kamu taklukkan!
            </p>
          </div>

          {/* Setup Card */}
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-[2rem] p-8 md:p-10 border-4 border-[#2D1E12] shadow-[12px_12px_0px_0px_#2D1E12] mb-8">
              {/* Question Count */}
              <div className="mb-8">
                <label className="block text-lg font-bold text-[#2D1E12] mb-4">
                  Jumlah Pertanyaan
                </label>
                <div className="flex gap-3 flex-wrap items-center">
                  {[5, 10, 15, 20].map((count) => (
                    <button
                      key={count}
                      onClick={() => setQuestionCount(count)}
                      className={`px-6 py-3 rounded-xl font-bold border-4 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] transition-all ${questionCount === count
                        ? "bg-[#FF7F3F] text-white"
                        : "bg-white text-[#2D1E12] hover:-translate-y-1"
                        }`}
                    >
                      {count}
                    </button>
                  ))}

                  {/* Certification Button */}
                  <button
                    onClick={startCertificationQuiz}
                    className="px-6 py-3 rounded-xl font-bold border-4 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] transition-all bg-[#FFC857] text-[#2D1E12] hover:-translate-y-1 flex items-center gap-2 whitespace-nowrap"
                  >
                    <Award size={20} />
                    Dapatkan Sertifikasi
                  </button>
                </div>
              </div>

              {/* Question Types */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <label className="block text-lg font-bold text-[#2D1E12]">
                    Tipe Pertanyaan
                    <span className="text-sm font-normal text-[#2D1E12]/60 ml-2">
                      ({selectedQuestionTypes.length} dipilih, kosongkan untuk semua)
                    </span>
                  </label>
                  <button
                    onClick={selectRandomQuestionTypes}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#FF7F3F] text-white rounded-xl font-bold text-sm border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] hover:-translate-y-1 transition-all"
                  >
                    <Shuffle size={16} />
                    Acak 4 Tipe
                  </button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {ALL_QUESTION_TYPES.map((questionType) => {
                    const isSelected = selectedQuestionTypes.some(
                      qt => qt.from === questionType.from && qt.to === questionType.to
                    );

                    return (
                      <button
                        key={questionType.label}
                        onClick={() => toggleQuestionType(questionType)}
                        className={`p-4 rounded-xl font-bold text-sm border-4 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] transition-all ${isSelected
                          ? "bg-[#FFC857] text-[#2D1E12] -translate-y-1"
                          : "bg-white text-[#2D1E12] hover:-translate-y-1"
                          }`}
                      >
                        {questionType.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Shuffle Options */}
              <div className="mb-8">
                <label className="block text-lg font-bold text-[#2D1E12] mb-4">
                  <Shuffle className="inline mr-2" size={20} />
                  Opsi Acak
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button
                    onClick={toggleShuffleQuestions}
                    className={`p-5 rounded-xl font-bold text-left border-4 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] transition-all ${shuffleQuestions
                      ? "bg-[#FFC857] text-[#2D1E12] -translate-y-1"
                      : "bg-white text-[#2D1E12] hover:-translate-y-1"
                      }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-bold text-lg mb-1">Acak Pertanyaan</div>
                        <div className="text-sm font-normal opacity-70">
                          Urutan pertanyaan diacak
                        </div>
                      </div>
                      <div className={`w-12 h-6 rounded-full border-2 border-[#2D1E12] relative transition-all ${shuffleQuestions ? "bg-[#FF7F3F]" : "bg-gray-300"
                        }`}>
                        <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white border-2 border-[#2D1E12] transition-all ${shuffleQuestions ? "right-0.5" : "left-0.5"
                          }`}></div>
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={toggleShuffleOptions}
                    className={`p-5 rounded-xl font-bold text-left border-4 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] transition-all ${shuffleOptions
                      ? "bg-[#FFC857] text-[#2D1E12] -translate-y-1"
                      : "bg-white text-[#2D1E12] hover:-translate-y-1"
                      }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-bold text-lg mb-1">Acak Pilihan</div>
                        <div className="text-sm font-normal opacity-70">
                          Urutan jawaban diacak
                        </div>
                      </div>
                      <div className={`w-12 h-6 rounded-full border-2 border-[#2D1E12] relative transition-all ${shuffleOptions ? "bg-[#FF7F3F]" : "bg-gray-300"
                        }`}>
                        <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white border-2 border-[#2D1E12] transition-all ${shuffleOptions ? "right-0.5" : "left-0.5"
                          }`}></div>
                      </div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Start Button */}
              <button
                onClick={startQuiz}
                className="w-full bg-[#FF7F3F] text-white py-4 rounded-2xl font-bold text-lg border-4 border-[#2D1E12] shadow-[6px_6px_0px_0px_#2D1E12] hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_#2D1E12] transition-all flex items-center justify-center gap-2"
              >
                <Play size={24} />
                Mulai Quiz
              </button>
            </div>
          </div>
        </div>

        <Footer />
      </main>
    );
  }

  // Quiz Screen
  return (
    <main className="min-h-screen bg-[#FFF5E4] text-[#2D1E12] font-sans selection:bg-[#FF7F3F] selection:text-white">
      <NavbarLanding />

      {/* Background Pattern */}
      <div
        className="fixed inset-0 opacity-10 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(#2D1E12 1px, transparent 1px)', backgroundSize: '24px 24px' }}
      ></div>

      <div className="container mx-auto px-4 py-32 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-x-2 px-4 py-2 bg-[#FFC857] border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] rounded-full mb-6 transform hover:-translate-y-1 transition-transform">
            <Trophy size={16} className="text-[#2D1E12]" />
            <span className="text-[#2D1E12] font-bold text-sm">
              Tunjukkan Kemampuanmu!
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-philosopher text-[#2D1E12] mb-6">
            Pepak <span className="text-[#FF7F3F] underline decoration-wavy decoration-4 underline-offset-8">Battle</span>
          </h1>
          <p className="text-xl md:text-2xl text-[#2D1E12]/80 max-w-2xl mx-auto font-medium leading-relaxed">
            Buktikan kalau kamu jagoan bahasa Jawa! <br />
            Ngoko, krama, krama inggil - semua bakal diuji di sini.
          </p>
        </div>

        {/* Quiz Section */}
        {!showResult ? (
          <div className="max-w-3xl mx-auto">
            {/* Back to Setup Button */}
            <button
              onClick={resetSetup}
              className="mb-6 inline-flex items-center gap-2 px-4 py-2 bg-white border-2 border-[#2D1E12] rounded-xl font-bold text-sm shadow-[4px_4px_0px_0px_#2D1E12] hover:-translate-y-1 transition-all"
            >
              <ArrowLeft size={16} />
              Kembali ke Pengaturan
            </button>

            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-bold text-[#2D1E12]">
                  Pertanyaan {currentQuestion + 1} dari {quizQuestions.length}
                </span>
                <span className="text-sm font-bold text-[#FF7F3F]">
                  Score: {score}
                </span>
              </div>
              <div className="w-full h-4 bg-white border-4 border-[#2D1E12] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#FF7F3F] transition-all duration-500"
                  style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Question Card */}
            <div className="bg-white rounded-[2rem] p-8 md:p-10 border-4 border-[#2D1E12] shadow-[12px_12px_0px_0px_#2D1E12] mb-8">
              {/* Level Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#FFC857] border-2 border-[#2D1E12] rounded-full mb-6">
                <Target size={16} />
                <span className="text-sm font-bold">{currentQ.level}</span>
              </div>

              {/* Question */}
              <h2 className="text-2xl md:text-3xl font-bold text-[#2D1E12] mb-8 font-philosopher">
                {currentQ.question}
              </h2>

              {/* Options */}
              <div className="space-y-4">
                {currentQ.options.map((option: string, index: number) => {
                  const isSelected = selectedAnswer === index;
                  const isCorrectOption = index === currentQ.correctAnswer;

                  let buttonClass = "w-full p-5 rounded-2xl font-bold text-lg border-4 border-[#2D1E12] shadow-[6px_6px_0px_0px_#2D1E12] transition-all text-left ";

                  if (!isAnswered) {
                    buttonClass += "bg-white hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_#2D1E12] cursor-pointer";
                  } else {
                    if (isCorrectOption) {
                      buttonClass += "bg-green-400 text-white";
                    } else if (isSelected && !isCorrect) {
                      buttonClass += "bg-red-400 text-white";
                    } else {
                      buttonClass += "bg-gray-200 text-[#2D1E12]/50";
                    }
                  }

                  return (
                    <button
                      key={index}
                      onClick={() => selectAnswer(index)}
                      disabled={isAnswered}
                      className={buttonClass}
                    >
                      <div className="flex items-center justify-between">
                        <span>{option}</span>
                        {isAnswered && isCorrectOption && (
                          <CheckCircle2 size={24} className="text-white" />
                        )}
                        {isAnswered && isSelected && !isCorrect && (
                          <XCircle size={24} className="text-white" />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Next Button */}
              {isAnswered && (
                <button
                  onClick={nextQuestion}
                  className="w-full mt-8 bg-[#FF7F3F] text-white py-4 rounded-2xl font-bold text-lg border-4 border-[#2D1E12] shadow-[6px_6px_0px_0px_#2D1E12] hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_#2D1E12] transition-all"
                >
                  {currentQuestion < quizQuestions.length - 1 ? "Lanjut" : "Lihat Hasil"}
                </button>
              )}
            </div>
          </div>
        ) : (
          /* Result Section */
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-[2rem] p-8 md:p-10 border-4 border-[#2D1E12] shadow-[12px_12px_0px_0px_#2D1E12] text-center">
              <div className="w-20 h-20 bg-[#FFC857] rounded-full border-4 border-[#2D1E12] flex items-center justify-center mx-auto mb-6 shadow-[6px_6px_0px_0px_#2D1E12]">
                <Trophy className="text-[#2D1E12]" size={40} />
              </div>

              <h2 className="text-3xl md:text-4xl font-bold text-[#2D1E12] mb-4 font-philosopher">
                Kuis Selesai!
              </h2>

              <div className="mb-8">
                <p className="text-6xl md:text-7xl font-bold text-[#FF7F3F] mb-2">
                  {score}/{quizQuestions.length}
                </p>
                <p className="text-xl text-[#2D1E12]/70 font-medium">
                  {score === quizQuestions.length
                    ? "Sempurna! Kamu master bahasa Jawa!"
                    : score >= quizQuestions.length * 0.7
                      ? "Mantap! Lumayan jago!"
                      : score >= quizQuestions.length * 0.5
                        ? "Cukup bagus! Terus belajar ya!"
                        : "Semangat! Coba lagi ya!"
                  }
                </p>
              </div>

              {/* Game Result Saved Message */}
              {user && (
                <div className="mb-8 p-4 bg-green-100 border-4 border-green-500 rounded-2xl">
                  <p className="text-green-800 font-bold">
                    ✓ Hasil permainan disimpan di leaderboard!
                  </p>
                  {isSavingGameResult && (
                    <p className="text-green-700 text-sm mt-1">Sedang menyimpan data...</p>
                  )}
                </div>
              )}

              <div className="flex gap-4 justify-center flex-wrap">
                {isCertificationMode ? (
                  <>
                    {/* Check if score is at least 80% (20 out of 25) */}
                    {score >= quizQuestions.length * 0.8 ? (
                      <>
                        {!showCertificatePreview ? (
                          <button
                            onClick={handleShowNameModal}
                            disabled={isSavingCertificate}
                            className="bg-[#FFC857] text-[#2D1E12] px-8 py-4 rounded-2xl font-bold text-lg border-4 border-[#2D1E12] shadow-[6px_6px_0px_0px_#2D1E12] hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_#2D1E12] transition-all flex items-center gap-2 disabled:opacity-50"
                          >
                            <Award size={24} />
                            Buat Sertifikat
                          </button>
                        ) : (
                          <>
                            <button
                              onClick={handleDownloadCertificate}
                              className="bg-[#FF7F3F] text-white px-8 py-4 rounded-2xl font-bold text-lg border-4 border-[#2D1E12] shadow-[6px_6px_0px_0px_#2D1E12] hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_#2D1E12] transition-all flex items-center gap-2"
                            >
                              <Download size={24} />
                              Download Sertifikat
                            </button>
                            <button
                              onClick={handleSaveCertificateToAPI}
                              disabled={isSavingCertificate}
                              className="bg-[#FFC857] text-[#2D1E12] px-8 py-4 rounded-2xl font-bold text-lg border-4 border-[#2D1E12] shadow-[6px_6px_0px_0px_#2D1E12] hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_#2D1E12] transition-all flex items-center gap-2 disabled:opacity-50"
                            >
                              <Award size={24} />
                              {isSavingCertificate ? 'Menyimpan...' : 'Simpan ke Database'}
                            </button>
                          </>
                        )}
                      </>
                    ) : (
                      <div className="w-full text-center">
                        <div className="inline-block bg-red-100 border-2 border-red-500 rounded-2xl px-6 py-4 mb-4">
                          <p className="text-red-700 font-bold">
                            Skor minimal 80% (20 dari 25) untuk mendapatkan sertifikat
                          </p>
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <button
                    onClick={restartQuiz}
                    className="bg-[#FF7F3F] text-white px-8 py-4 rounded-2xl font-bold text-lg border-4 border-[#2D1E12] shadow-[6px_6px_0px_0px_#2D1E12] hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_#2D1E12] transition-all"
                  >
                    Main Lagi
                  </button>
                )}
                <button
                  onClick={resetSetup}
                  className="bg-white text-[#2D1E12] px-8 py-4 rounded-2xl font-bold text-lg border-4 border-[#2D1E12] shadow-[6px_6px_0px_0px_#2D1E12] hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_#2D1E12] transition-all"
                >
                  Ubah Pengaturan
                </button>
              </div>

              {/* Certificate Preview */}
              {showCertificatePreview && certificateBase64 && (
                <div className="mt-8 pt-8 border-t-4 border-[#2D1E12]/20">
                  <h3 className="text-2xl font-bold text-[#2D1E12] mb-4 text-center font-philosopher">
                    Preview Sertifikat
                  </h3>
                  <div className="bg-[#FFF5E4] p-4 rounded-2xl border-4 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12]">
                    <img
                      src={`data:image/png;base64,${certificateBase64}`}
                      alt="Certificate Preview"
                      className="w-full h-auto rounded-xl"
                    />
                  </div>
                  <p className="text-center text-sm text-[#2D1E12]/60 mt-4">
                    Sertifikat landscape siap untuk didownload atau disimpan ke database
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Hidden Certificate Template for Generation */}
        {isCertificationMode && showResult && (
          <div className="fixed -left-[9999px] top-0">
            <div ref={certificateRef} className="bg-white rounded-2xl p-10 border-4 border-[#2D1E12] w-[1200px] h-[825px]">
              <div className="border-8 border-double border-[#FFC857] h-full p-8 rounded-xl flex flex-col justify-between">
                {/* Header */}
                <div className="text-center">
                  <div className="flex items-center justify-center gap-4 mb-4">
                    <img
                      src="https://res.cloudinary.com/dy4hqxkv1/image/upload/v1765711246/Gemini_Generated_Image_86agt186agt186ag_1_swrkqt.png"
                      alt="Badge"
                      className="w-20 h-20 object-contain"
                    />
                    <div>
                      <h1 className="text-4xl font-bold text-[#2D1E12] font-philosopher">
                        CERTIFICATE OF JAVANESE PROFICIENCY
                      </h1>
                      <p className="text-lg text-[#FF7F3F] font-bold">
                        Sertifikat Kompetensi Basa Jawi
                      </p>
                    </div>
                  </div>
                </div>

                {/* Body */}
                <div className="flex-1 flex flex-col justify-center">
                  <div className="text-center mb-6">
                    <p className="text-base text-[#2D1E12] mb-3">
                      Sertifikat ini diberikan kepada
                    </p>
                    <h2 className="text-5xl font-bold text-[#FF7F3F] mb-6 font-philosopher">
                      Peserta Sertifikasi
                    </h2>
                    <p className="text-base text-[#2D1E12] leading-relaxed max-w-2xl mx-auto">
                      atas keberhasilan menyelesaikan <span className="font-bold">Mode Pertempuran Pepak</span> (Pepak Battle Mode)
                    </p>
                  </div>

                  {/* Score Details */}
                  <div className="grid grid-cols-3 gap-4 max-w-3xl mx-auto mb-4">
                    <div className="bg-[#FFF5E4] px-4 py-3 rounded-xl border-3 border-[#2D1E12]">
                      <p className="text-xs text-[#2D1E12]/60 mb-1">Vocabulary</p>
                      <p className="text-lg font-bold text-[#2D1E12]">{score}/{quizQuestions.length}</p>
                      <p className="text-xs text-[#2D1E12]/60">Kawruh Basa</p>
                    </div>
                    <div className="bg-[#FFF5E4] px-4 py-3 rounded-xl border-3 border-[#2D1E12]">
                      <p className="text-xs text-[#2D1E12]/60 mb-1">Durasi</p>
                      <p className="text-lg font-bold text-[#2D1E12]">-</p>
                      <p className="text-xs text-[#2D1E12]/60">Waktu Ujian</p>
                    </div>
                    <div className="bg-[#FFC857] px-4 py-3 rounded-xl border-3 border-[#2D1E12]">
                      <p className="text-xs text-[#2D1E12]/60 mb-1">Predikat</p>
                      <p className="text-lg font-bold text-[#2D1E12]">
                        {Math.round((score / quizQuestions.length) * 100) >= 90 ? "Kulo Jowo" :
                          Math.round((score / quizQuestions.length) * 100) >= 80 ? "Lumayan Jowo" :
                            Math.round((score / quizQuestions.length) * 100) >= 70 ? "Cukup Jowo" : "Semangat Belajar"}
                      </p>
                      <p className="text-xs text-[#2D1E12]/60">{Math.round((score / quizQuestions.length) * 100)}%</p>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="flex justify-between items-end pt-6 border-t-2 border-[#2D1E12]/20">
                  <div className="text-left">
                    <p className="text-xs text-[#2D1E12]/60 mb-1">Tanggal Penerbitan</p>
                    <p className="font-bold text-[#2D1E12] text-sm">
                      {new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-32 border-b-2 border-[#2D1E12] mb-2"></div>
                    <p className="text-sm font-bold text-[#2D1E12]">JawaraJawa</p>
                    <p className="text-xs text-[#2D1E12]/60">Platform Belajar Bahasa Jawa</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Info Section */}
        <div className="max-w-6xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-[2rem] p-8 border-4 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12] hover:-translate-y-2 transition-transform">
            <div className="w-14 h-14 bg-[#FFC857] rounded-2xl border-2 border-[#2D1E12] flex items-center justify-center mb-6 shadow-[4px_4px_0px_0px_#2D1E12]">
              <Zap className="text-[#2D1E12]" size={28} />
            </div>
            <h3 className="font-bold text-2xl text-[#2D1E12] mb-3 font-philosopher">Cepat & Seru</h3>
            <p className="text-[#2D1E12]/70 font-medium">
              Quiz interaktif yang bikin belajar bahasa Jawa jadi asik. Dijamin gak ngantuk!
            </p>
          </div>

          <div className="bg-[#FF7F3F] rounded-[2rem] p-8 border-4 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12] hover:-translate-y-2 transition-transform text-white">
            <div className="w-14 h-14 bg-[#2D1E12] rounded-2xl border-2 border-white flex items-center justify-center mb-6 shadow-[4px_4px_0px_0px_white]">
              <Brain className="text-[#FF7F3F]" size={28} />
            </div>
            <h3 className="font-bold text-2xl text-white mb-3 font-philosopher">Asah Kemampuan</h3>
            <p className="text-white/90 font-medium">
              Tingkatkan skill bahasa Jawa kamu dari level pemula sampai master. Yuk, level up!
            </p>
          </div>

          <div className="bg-white rounded-[2rem] p-8 border-4 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12] hover:-translate-y-2 transition-transform">
            <div className="w-14 h-14 bg-[#FFC857] rounded-2xl border-2 border-[#2D1E12] flex items-center justify-center mb-6 shadow-[4px_4px_0px_0px_#2D1E12]">
              <Trophy className="text-[#2D1E12]" size={28} />
            </div>
            <h3 className="font-bold text-2xl text-[#2D1E12] mb-3 font-philosopher">Raih Skor Tinggi</h3>
            <p className="text-[#2D1E12]/70 font-medium">
              Tantang dirimu untuk dapetin skor sempurna. Bisa gak?
            </p>
          </div>
        </div>
      </div>

      <Footer />

      {/* Name Input Modal */}
      {showNameModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[2rem] p-8 md:p-10 border-4 border-[#2D1E12] shadow-[12px_12px_0px_0px_#2D1E12] max-w-md w-full">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-[#FFC857] rounded-full border-4 border-[#2D1E12] flex items-center justify-center mx-auto mb-4 shadow-[6px_6px_0px_0px_#2D1E12]">
                <Award className="text-[#2D1E12]" size={32} />
              </div>
              <h2 className="text-3xl font-bold text-[#2D1E12] mb-2 font-philosopher">
                Masukkan Nama Anda
              </h2>
              <p className="text-[#2D1E12]/70">
                Nama akan tertera di sertifikat
              </p>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-bold text-[#2D1E12] mb-2">
                Nama Lengkap
              </label>
              <input
                type="text"
                value={participantName}
                onChange={(e) => setParticipantName(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && participantName.trim()) {
                    handleGetCertificate();
                  }
                }}
                placeholder="Contoh: Ahmad Wijaya"
                className="w-full px-4 py-3 rounded-xl border-4 border-[#2D1E12] focus:outline-none focus:border-[#FF7F3F] font-medium text-[#2D1E12] placeholder:text-[#2D1E12]/40"
                autoFocus
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowNameModal(false);
                  setParticipantName('');
                }}
                className="flex-1 bg-white text-[#2D1E12] px-6 py-3 rounded-xl font-bold border-4 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#2D1E12] transition-all"
              >
                Batal
              </button>
              <button
                onClick={handleGetCertificate}
                disabled={!participantName.trim()}
                className="flex-1 bg-[#FF7F3F] text-white px-6 py-3 rounded-xl font-bold border-4 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#2D1E12] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Buat Sertifikat
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Certificate Modal */}
      <CertificateModal
        isOpen={showCertificateModal}
        onClose={() => setShowCertificateModal(false)}
        score={score}
        totalQuestions={quizQuestions.length}
      />
    </main>
  );
};

export default JavaneseVocabularyQuizPage;
