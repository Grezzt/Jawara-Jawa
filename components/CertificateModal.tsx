// @/components/CertificateModal.tsx
"use client";
import { useState, useRef, useEffect } from "react";
import { X, Download, Share2 } from "lucide-react";
import html2canvas from "html2canvas";
import { useRouter } from "next/navigation";

interface CertificateModalProps {
    isOpen: boolean;
    onClose: () => void;
    score: number;
    totalQuestions: number;
}

export default function CertificateModal({ isOpen, onClose, score, totalQuestions }: CertificateModalProps) {
    const router = useRouter();
    const [name, setName] = useState("");
    const [showCertificate, setShowCertificate] = useState(false);
    const [startTime] = useState(Date.now());
    const [duration, setDuration] = useState(0);
    const [isDownloading, setIsDownloading] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const certificateRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (showCertificate) {
            // Calculate duration when certificate is shown
            const durationInMinutes = Math.round((Date.now() - startTime) / 60000);
            setDuration(durationInMinutes);
        }
    }, [showCertificate, startTime]);

    if (!isOpen) return null;

    const handleNext = () => {
        if (name.trim()) {
            setShowCertificate(true);
        }
    };

    const handleDownload = async () => {
        if (certificateRef.current) {
            setIsDownloading(true);
            try {
                const canvas = await html2canvas(certificateRef.current, {
                    scale: 2,
                    backgroundColor: '#FFF5E4',
                    logging: false,
                });

                const link = document.createElement('a');
                link.download = `Sertifikat-${name.replace(/\s+/g, '-')}-JawaraJawa.png`;
                link.href = canvas.toDataURL('image/png');
                link.click();
            } catch (error) {
                console.error('Error generating certificate:', error);
            } finally {
                setIsDownloading(false);
            }
        }
    };

    const handleSaveAndShare = async () => {
        if (!certificateRef.current) return;

        setIsSaving(true);
        try {
            // Generate certificate image
            const canvas = await html2canvas(certificateRef.current, {
                scale: 2,
                backgroundColor: '#FFF5E4',
                logging: false,
            });

            const imageBase64 = canvas.toDataURL('image/png').split(',')[1];

            // Save to API
            const response = await fetch('/api/certificate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    nama: name,
                    imageBase64: imageBase64,
                }),
            });

            if (!response.ok) {
                throw new Error('Failed to save certificate');
            }

            const result = await response.json();

            // Redirect to detail page
            router.push(`/pepak-battle/${result._id}`);
        } catch (error) {
            console.error('Error saving certificate:', error);
            alert('Gagal menyimpan sertifikat. Silakan coba lagi.');
        } finally {
            setIsSaving(false);
        }
    };

    const percentage = Math.round((score / totalQuestions) * 100);
    const currentDate = new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    // Determine predicate based on score
    const getPredicate = (percent: number) => {
        if (percent >= 90) return "Kulo Jowo";
        if (percent >= 80) return "Lumayan Jowo";
        if (percent >= 70) return "Cukup Jowo";
        return "Semangat Belajar";
    };

    const predicate = getPredicate(percentage);

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-[#FFF5E4] rounded-[2rem] border-4 border-[#2D1E12] shadow-[12px_12px_0px_0px_#2D1E12] max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                {!showCertificate ? (
                    // Name Input Screen
                    <div className="p-8 md:p-10">
                        <div className="flex justify-between items-start mb-6">
                            <h2 className="text-3xl font-bold text-[#2D1E12] font-philosopher">
                                Selamat!
                            </h2>
                            <button
                                onClick={onClose}
                                className="p-2 hover:bg-[#2D1E12]/10 rounded-xl transition-colors"
                            >
                                <X size={24} className="text-[#2D1E12]" />
                            </button>
                        </div>

                        <div className="mb-8">
                            <p className="text-xl text-[#2D1E12] mb-4">
                                Kamu berhasil menyelesaikan Sertifikasi Aku Jawa!
                            </p>
                            <div className="bg-white rounded-2xl p-6 border-4 border-[#2D1E12] shadow-[6px_6px_0px_0px_#2D1E12]">
                                <div className="text-center">
                                    <p className="text-5xl font-bold text-[#FF7F3F] mb-2">{score}/{totalQuestions}</p>
                                    <p className="text-lg text-[#2D1E12]/70">Skor: {percentage}%</p>
                                </div>
                            </div>
                        </div>

                        <div className="mb-6">
                            <label className="block text-lg font-bold text-[#2D1E12] mb-3">
                                Masukkan Nama Anda
                            </label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Nama lengkap..."
                                className="w-full px-6 py-4 rounded-2xl border-4 border-[#2D1E12] shadow-[6px_6px_0px_0px_#2D1E12] text-lg font-bold text-[#2D1E12] placeholder:text-[#2D1E12]/40 focus:outline-none focus:-translate-y-1 focus:shadow-[8px_8px_0px_0px_#2D1E12] transition-all"
                                onKeyPress={(e) => e.key === 'Enter' && handleNext()}
                            />
                        </div>

                        <button
                            onClick={handleNext}
                            disabled={!name.trim()}
                            className="w-full bg-[#FF7F3F] text-white py-4 rounded-2xl font-bold text-lg border-4 border-[#2D1E12] shadow-[6px_6px_0px_0px_#2D1E12] hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_#2D1E12] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                        >
                            Lanjut ke Sertifikat
                        </button>
                    </div>
                ) : (
                    // Certificate Display
                    <div className="p-8 md:p-10">
                        <div className="flex justify-between items-start mb-6">
                            <h2 className="text-2xl font-bold text-[#2D1E12] font-philosopher">
                                Sertifikat Anda
                            </h2>
                            <button
                                onClick={onClose}
                                className="p-2 hover:bg-[#2D1E12]/10 rounded-xl transition-colors"
                            >
                                <X size={24} className="text-[#2D1E12]" />
                            </button>
                        </div>

                        {/* Certificate - Landscape Format */}
                        <div ref={certificateRef} className="bg-white rounded-2xl p-10 border-4 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12] mb-6 aspect-[16/11]">
                            {/* Decorative Border */}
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
                                            <h1 className="text-3xl md:text-4xl font-bold text-[#2D1E12] font-philosopher">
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
                                        <h2 className="text-4xl md:text-5xl font-bold text-[#FF7F3F] mb-6 font-philosopher">
                                            {name}
                                        </h2>
                                        <p className="text-base text-[#2D1E12] leading-relaxed max-w-2xl mx-auto">
                                            atas keberhasilan menyelesaikan <span className="font-bold">Mode Pertempuran Pepak</span> (Pepak Battle Mode)
                                        </p>
                                    </div>

                                    {/* Score Details */}
                                    <div className="grid grid-cols-3 gap-4 max-w-3xl mx-auto mb-4">
                                        <div className="bg-[#FFF5E4] px-4 py-3 rounded-xl border-3 border-[#2D1E12]">
                                            <p className="text-xs text-[#2D1E12]/60 mb-1">Vocabulary</p>
                                            <p className="text-lg font-bold text-[#2D1E12]">{score}/{totalQuestions}</p>
                                            <p className="text-xs text-[#2D1E12]/60">Kawruh Basa</p>
                                        </div>
                                        <div className="bg-[#FFF5E4] px-4 py-3 rounded-xl border-3 border-[#2D1E12]">
                                            <p className="text-xs text-[#2D1E12]/60 mb-1">Durasi</p>
                                            <p className="text-lg font-bold text-[#2D1E12]">{duration} menit</p>
                                            <p className="text-xs text-[#2D1E12]/60">Waktu Ujian</p>
                                        </div>
                                        <div className="bg-[#FFC857] px-4 py-3 rounded-xl border-3 border-[#2D1E12]">
                                            <p className="text-xs text-[#2D1E12]/60 mb-1">Predikat</p>
                                            <p className="text-lg font-bold text-[#2D1E12]">{predicate}</p>
                                            <p className="text-xs text-[#2D1E12]/60">{percentage}%</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Footer */}
                                <div className="flex justify-between items-end pt-6 border-t-2 border-[#2D1E12]/20">
                                    <div className="text-left">
                                        <p className="text-xs text-[#2D1E12]/60 mb-1">Tanggal Penerbitan</p>
                                        <p className="font-bold text-[#2D1E12] text-sm">{currentDate}</p>
                                    </div>
                                    <div className="text-center">
                                        <div className="w-32 border-b-2 border-[#2D1E12] mb-2"></div>
                                        <p className="text-sm font-bold text-[#2D1E12]">JawaraJawa</p>
                                        <p className="text-xs text-[#2D1E12]/60">Platform Belajar Bahasa Jawa</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-4">
                            <button
                                onClick={handleDownload}
                                disabled={isDownloading}
                                className="flex-1 bg-white text-[#2D1E12] py-4 rounded-2xl font-bold text-lg border-4 border-[#2D1E12] shadow-[6px_6px_0px_0px_#2D1E12] hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_#2D1E12] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                            >
                                <Download size={20} />
                                {isDownloading ? 'Generating...' : 'Download PNG'}
                            </button>
                            <button
                                onClick={handleSaveAndShare}
                                disabled={isSaving}
                                className="flex-1 bg-[#FFC857] text-[#2D1E12] py-4 rounded-2xl font-bold text-lg border-4 border-[#2D1E12] shadow-[6px_6px_0px_0px_#2D1E12] hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_#2D1E12] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                            >
                                <Share2 size={20} />
                                {isSaving ? 'Menyimpan...' : 'Simpan & Bagikan'}
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
