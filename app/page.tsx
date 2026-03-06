// @/app/page.tsx
import NavbarLanding from "@/components/NavbarLanding";
import HeroContent from "@/components/HeroContent";
import Hero3D from "@/components/Hero3D";
import MarqueeLanding from "@/components/MarqueeLanding";
import FeatureBentoGrid from "@/components/FeatureBentoGrid";
import WhyLearnSection from "@/components/WhyLearnSection";
import CircularCTASection from "@/components/CircularCTASection";
import Footer from "@/components/Footer";

const LandingPage = () => {
  return (
    <main className="min-h-screen bg-[#FFF5E4] text-[#2D1E12] overflow-x-hidden font-sans selection:bg-[#FF7F3F] selection:text-white">
      <NavbarLanding />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-24 lg:pt-0 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(#2D1E12 1px, transparent 1px)', backgroundSize: '24px 24px' }}>
        </div>

        {/* Joglo Background */}
        <div className="absolute top-0 right-0 w-full lg:w-[65%] h-full pointer-events-none select-none z-0 overflow-visible">
          <img 
            src="https://res.cloudinary.com/dqhuvu22u/image/upload/a_hflip,f_webp/v1765699824/Gemini_Generated_Image_kr4vh9kr4vh9kr4v_1_eevz5z.png" 
            alt="Rumah Joglo" 
            className="absolute -right-[45%] -top-[10%] w-[150%] max-w-none lg:w-[130%] lg:-right-[40%] lg:-top-[20%] h-auto object-contain opacity-90 hidden lg:block"
          />
        </div>

        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center">
          {/* Left Content */}
          <HeroContent />

          {/* Right Content - 3D */}
          <Hero3D />
        </div>
      </section>

      <MarqueeLanding />

      <WhyLearnSection />

      {/* Features Section */}
      <section id="features" className="py-24 px-4 relative">
        <div className="max-w-7xl mx-auto w-full">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-6xl font-bold text-[#2D1E12] mb-4 font-philosopher">
              Fitur Sing Marai <span className="text-[#FF7F3F] underline decoration-wavy decoration-2 underline-offset-8">Betah</span>
            </h2>
            <p className="text-[#2D1E12]/80 text-xl font-medium">Sinau boso Jowo rasane koyo main game!</p>
          </div>

          <FeatureBentoGrid />
        </div>
      </section>

      <CircularCTASection />

      {/* Footer Section */}
      <Footer />
    </main>
  );
}

export default LandingPage;