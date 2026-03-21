// @/app/layout.tsx
import type { Metadata } from "next";
import gilroy from "@/fonts/handler";
import { Philosopher } from "next/font/google";
import "@/app/globals.css";
import MusicPlayer from "@/components/MusicPlayer";
import InitialLoader from "@/components/InitialLoader";

const philosopher = Philosopher({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-philosopher",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jawara Jawa - Belajar Aksara Jawa",
  description: "Belajar aksara Jawa dengan mudah dan menyenangkan",
  keywords:
    "Aksara Jawa, Hanacaraka, Javanese script, Indonesian culture, traditional writing, language learning",
  authors: [{ name: "Fardila Bintang Adinata | Andhika Prasetyo | Satria Ridho Eksobar" }],
  openGraph: {
    title: "Jawara Jawa - Belajar Aksara Jawa",
    description: "Discover the beauty of traditional Javanese script",
    type: "website",
  },
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <html lang="id" className="scroll-smooth">
      <body className={`${gilroy.className} ${gilroy.variable} ${philosopher.variable} antialiased bg-background text-white font-sans`}>
        <InitialLoader />
        {children}
        <MusicPlayer />
      </body>
    </html>
  );
};

export default RootLayout;
