// @/app/njawi-look/page.tsx
import NavbarLanding from "@/components/NavbarLanding";
import Footer from "@/components/Footer";
import type { Metadata } from "next";
import NjawiLookHeader from "@/components/njawi-look/NjawiLookHeader";
import BackButton from "@/components/njawi-look/BackButton";
import BackgroundPattern from "@/components/njawi-look/BackgroundPattern";
import NjawiLookClient from "@/components/njawi-look/NjawiLookClient";

export const metadata: Metadata = {
  title: "Njawi Look - Foto Gaya Jawa",
  description: "Abadikan momenmu dengan gaya busana adat Jawa menggunakan teknologi AI.",
};

const NjawiLookPage = () => {
  return (
    <main className="min-h-screen bg-[#FFF5E4] text-[#2D1E12] font-sans selection:bg-[#FF7F3F] selection:text-white">
      <NavbarLanding />
      <BackgroundPattern />

      <div className="container mx-auto px-4 py-32 relative z-10">
        <NjawiLookHeader />
        <BackButton />
        <NjawiLookClient />
      </div>

      <Footer />
    </main>
  );
}

export default NjawiLookPage;
