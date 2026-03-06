// @/app/not-found.tsx
"use client";
import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";

const NotFoundPage = () => {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    return (
        <div className="min-h-screen bg-[#FFF5E4] text-[#2D1E12] flex items-center justify-center px-6 overflow-hidden font-sans selection:bg-[#FF7F3F] selection:text-white relative">
            {/* Background Pattern */}
            <div
                className="absolute inset-0 opacity-5 pointer-events-none"
                style={{
                    backgroundImage: "radial-gradient(#2D1E12 1px, transparent 1px)",
                    backgroundSize: "24px 24px",
                }}
            />

            {/* Floating Aksara Decorations */}
            <div className="absolute top-10 left-10 text-6xl opacity-10 animate-bounce">
                ꦲ
            </div>
            <div className="absolute top-20 right-20 text-5xl opacity-10 animate-pulse">
                ꦤ
            </div>
            <div className="absolute bottom-20 left-20 text-7xl opacity-10 animate-bounce delay-150">
                ꦕ
            </div>
            <div className="absolute bottom-10 right-10 text-6xl opacity-10 animate-pulse delay-300">
                ꦫ
            </div>

            {/* Main Content */}
            <div className="relative z-10 max-w-3xl w-full text-center space-y-8">
                {/* 404 Number - Big and Bold */}
                <div
                    className={`transition-all duration-1000 ${mounted
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 -translate-y-10"
                        }`}
                >
                    <h1 className="text-[12rem] md:text-[16rem] lg:text-[20rem] font-bold leading-none font-philosopher text-[#2D1E12] relative">
                        <span className="relative inline-block">
                            4
                            <span className="absolute -top-4 -right-4 w-8 h-8 bg-[#FF7F3F] rounded-full animate-ping" />
                        </span>
                        <span className="text-[#FF7F3F] relative inline-block mx-2">
                            0
                            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 border-4 border-[#FFC857] rounded-full animate-spin" />
                        </span>
                        <span className="relative inline-block">
                            4
                            <span className="absolute -bottom-4 -left-4 w-8 h-8 bg-[#FFC857] rounded-full animate-bounce" />
                        </span>
                    </h1>
                </div>

                {/* Message Card */}
                <div
                    className={`transition-all duration-1000 delay-300 ${mounted
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-10"
                        }`}
                >
                    <div className="bg-white rounded-[2rem] p-8 md:p-12 border-2 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_0px_#2D1E12] transition-all">
                        <h2 className="text-3xl md:text-5xl font-bold mb-4 font-philosopher">
                            Aduh, <span className="text-[#FF7F3F]">Kesasar</span>!
                        </h2>
                        <p className="text-lg md:text-xl opacity-80 leading-relaxed mb-6">
                            Halaman sing kowe goleki ora ketemu. Mungkin wis ilang, utawa
                            emang durung tau ana.
                        </p>
                        <p className="text-base md:text-lg opacity-70">
                            <span className="italic">
                                "The page you're looking for doesn't exist."
                            </span>
                        </p>
                    </div>
                </div>

                {/* Action Buttons */}
                <div
                    className={`flex flex-col sm:flex-row gap-4 justify-center items-center transition-all duration-1000 delay-500 ${mounted
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-10"
                        }`}
                >
                    <Link
                        href="/"
                        className="group bg-[#FF7F3F] text-white px-8 py-4 rounded-2xl font-bold text-lg border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#2D1E12] transition-all flex items-center gap-3"
                    >
                        <Home className="w-6 h-6 group-hover:scale-110 transition-transform" />
                        Mulih Nang Omah
                    </Link>

                    <button
                        onClick={() => window.history.back()}
                        className="group bg-[#FFC857] text-[#2D1E12] px-8 py-4 rounded-2xl font-bold text-lg border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#2D1E12] transition-all flex items-center gap-3"
                    >
                        <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
                        Balik Nang Mburi
                    </button>
                </div>

                {/* Fun Fact */}
                <div
                    className={`transition-all duration-1000 delay-700 ${mounted ? "opacity-100 scale-100" : "opacity-0 scale-95"
                        }`}
                >
                    <div className="inline-block bg-[#2D1E12] text-[#FFF5E4] px-6 py-3 rounded-xl border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#FF7F3F]">
                        <p className="text-sm font-medium">
                            <span className="font-bold">Fun Fact:</span> Error 404 iku
                            jenenge saka kamar nomer 404 ing CERN, ngendi web pisanan digawe!
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NotFoundPage;
