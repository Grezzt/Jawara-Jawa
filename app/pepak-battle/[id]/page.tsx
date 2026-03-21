// @/app/pepak-battle/[id]/page.tsx
"use client";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Download, ArrowLeft, Share2, Calendar, Award, Trophy } from "lucide-react";

interface CertificateData {
    _id: string;
    nama: string;
    gambarSertifikasi: {
        url: string;
        public_id: string;
    };
    createdAt: string;
    updatedAt: string;
}

const CertificateDetailPage = () => {
    const { id } = useParams();
    const router = useRouter();
    const [certificateData, setCertificateData] = useState<CertificateData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchCertificate = async () => {
            try {
                setLoading(true);
                const response = await fetch(`/api/certificate/${id}`);

                if (!response.ok) {
                    throw new Error("Sertifikat tidak ditemukan");
                }

                const result = await response.json();

                if (result.success && result.data) {
                    setCertificateData(result.data);
                } else {
                    throw new Error("Data tidak valid");
                }
            } catch (err) {
                console.error("Error fetching certificate:", err);
                setError(err instanceof Error ? err.message : "Gagal memuat sertifikat");
                alert("Sertifikat tidak ditemukan");
                router.push("/pepak-battle");
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchCertificate();
        }
    }, [id, router]);

    const downloadCertificate = () => {
        if (certificateData?.gambarSertifikasi.url) {
            const link = document.createElement("a");
            link.href = certificateData.gambarSertifikasi.url;
            link.download = `Sertifikat-${certificateData.nama.replace(/\s+/g, '-')}-JawaraJawa.png`;
            link.target = "_blank";
            link.click();
        }
    };

    const shareWhatsApp = () => {
        const currentUrl = window.location.href;
        const text = `Lihat Sertifikat Aku Jawa saya!\\nNama: ${certificateData?.nama}\\n\\n${currentUrl}`;
        window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
    };

    const shareFacebook = () => {
        const currentUrl = window.location.href;
        window.open(
            `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`,
            "_blank"
        );
    };

    const shareInstagram = () => {
        const currentUrl = window.location.href;
        alert(
            `Untuk berbagi ke Instagram:\\n\\n1. Download sertifikat terlebih dahulu\\n2. Upload ke Instagram app\\n3. Sertakan link ini di caption:\\n\\n${currentUrl}`
        );
    };

    const copyLink = () => {
        const currentUrl = window.location.href;
        navigator.clipboard.writeText(currentUrl);
        alert("Link sertifikat berhasil disalin!");
    };

    if (loading || !certificateData) {
        return (
            <div className="min-h-screen bg-[#FFF5E4] flex items-center justify-center">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-[#2D1E12] border-t-[#FF7F3F] rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-[#2D1E12] font-bold text-lg">Memuat sertifikat...</p>
                </div>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-[#FFF5E4] text-[#2D1E12] font-sans selection:bg-[#FF7F3F] selection:text-white">
            {/* Background Pattern */}
            <div
                className="fixed inset-0 opacity-10 pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(#2D1E12 1px, transparent 1px)', backgroundSize: '24px 24px' }}
            ></div>

            <div className="relative z-10">
                {/* Back Button */}
                <div className="container mx-auto px-4 pt-8">
                    <button
                        onClick={() => router.push("/pepak-battle")}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-white border-4 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] rounded-2xl font-bold text-[#2D1E12] hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#2D1E12] transition-all"
                    >
                        <ArrowLeft size={20} />
                        Kembali
                    </button>
                </div>

                {/* Main Content */}
                <div className="container mx-auto px-4 py-8 pb-16">
                    <div className="max-w-5xl mx-auto">
                        {/* Header */}
                        <div className="text-center mb-8">
                            <div className="inline-flex items-center gap-x-2 px-4 py-2 bg-[#FFC857] border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] rounded-full mb-4 transform hover:-translate-y-1 transition-transform">
                                <Award size={16} className="text-[#2D1E12]" />
                                <span className="text-[#2D1E12] font-bold text-sm">
                                    Sertifikat Resmi
                                </span>
                            </div>
                            <h1 className="text-4xl md:text-5xl font-bold font-philosopher text-[#2D1E12] mb-3">
                                Sertifikat <span className="text-[#FF7F3F] underline decoration-wavy decoration-4 underline-offset-8">Aku Jawa</span>
                            </h1>
                            <div className="flex items-center justify-center gap-2 text-[#2D1E12]/70">
                                <Calendar size={16} />
                                <p className="text-sm font-medium">
                                    {new Date(certificateData.createdAt).toLocaleDateString('id-ID', {
                                        day: 'numeric',
                                        month: 'long',
                                        year: 'numeric',
                                        hour: '2-digit',
                                        minute: '2-digit'
                                    })}
                                </p>
                            </div>
                        </div>

                        {/* Certificate Card */}
                        <div className="bg-white rounded-[2rem] p-6 md:p-8 border-4 border-[#2D1E12] shadow-[12px_12px_0px_0px_#2D1E12] mb-8">
                            {/* Image */}
                            <div className="bg-[#FFF5E4] rounded-[1.5rem] overflow-hidden border-4 border-[#2D1E12] mb-6">
                                <img
                                    src={certificateData.gambarSertifikasi.url}
                                    alt={`Sertifikat ${certificateData.nama}`}
                                    className="w-full h-full object-contain"
                                />
                            </div>

                            {/* Download Button */}
                            <button
                                onClick={downloadCertificate}
                                className="w-full bg-[#FF7F3F] text-white py-4 rounded-2xl font-bold text-lg border-4 border-[#2D1E12] shadow-[6px_6px_0px_0px_#2D1E12] hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_#2D1E12] transition-all flex items-center justify-center gap-3 mb-6"
                            >
                                <Download size={24} />
                                Download Sertifikat
                            </button>

                            {/* Share Section */}
                            <div className="border-t-4 border-[#2D1E12] pt-6">
                                <div className="flex items-center justify-center gap-2 mb-4">
                                    <Share2 size={20} className="text-[#2D1E12]" />
                                    <p className="text-[#2D1E12] font-bold text-lg">
                                        Bagikan ke Sosial Media
                                    </p>
                                </div>

                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    <button
                                        onClick={shareWhatsApp}
                                        className="bg-[#25D366] text-white py-3 rounded-xl font-bold border-4 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#2D1E12] transition-all"
                                    >
                                        WhatsApp
                                    </button>

                                    <button
                                        onClick={shareFacebook}
                                        className="bg-[#1877F2] text-white py-3 rounded-xl font-bold border-4 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#2D1E12] transition-all"
                                    >
                                        Facebook
                                    </button>

                                    <button
                                        onClick={shareInstagram}
                                        className="bg-gradient-to-br from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white py-3 rounded-xl font-bold border-4 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#2D1E12] transition-all"
                                    >
                                        Instagram
                                    </button>

                                    <button
                                        onClick={copyLink}
                                        className="bg-[#FFC857] text-[#2D1E12] py-3 rounded-xl font-bold border-4 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#2D1E12] transition-all"
                                    >
                                        Copy Link
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Info Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-white rounded-[2rem] p-6 border-4 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12] hover:-translate-y-2 transition-transform">
                                <div className="w-12 h-12 bg-[#FFC857] rounded-xl border-2 border-[#2D1E12] flex items-center justify-center mb-4 shadow-[4px_4px_0px_0px_#2D1E12]">
                                    <Trophy className="text-[#2D1E12]" size={24} />
                                </div>
                                <h3 className="font-bold text-xl text-[#2D1E12] mb-2 font-philosopher">Penerima</h3>
                                <p className="text-[#2D1E12]/70 font-medium text-lg">
                                    {certificateData.nama}
                                </p>
                            </div>

                            <div className="bg-[#FF7F3F] rounded-[2rem] p-6 border-4 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12] hover:-translate-y-2 transition-transform text-white">
                                <div className="w-12 h-12 bg-[#2D1E12] rounded-xl border-2 border-white flex items-center justify-center mb-4 shadow-[4px_4px_0px_0px_white]">
                                    <Calendar className="text-[#FF7F3F]" size={24} />
                                </div>
                                <h3 className="font-bold text-xl text-white mb-2 font-philosopher">Diterbitkan</h3>
                                <p className="text-white/90 font-medium">
                                    {new Date(certificateData.createdAt).toLocaleDateString('id-ID', {
                                        weekday: 'long',
                                        day: 'numeric',
                                        month: 'long',
                                        year: 'numeric'
                                    })}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default CertificateDetailPage;
