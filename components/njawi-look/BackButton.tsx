"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";

const BackButton = () => {
  return (
    <div className="max-w-4xl mx-auto mb-6">
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#2D1E12] transition-all font-bold text-[#2D1E12]"
      >
        <ArrowLeft size={20} />
        Kembali
      </Link>
    </div>
  );
};

export default BackButton;
