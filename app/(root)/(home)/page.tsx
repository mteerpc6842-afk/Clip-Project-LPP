import AboutSection from "@/components/home/About";
import RecordActionCards from "@/components/home/ActionCard";
import HeroCarousel from "@/components/home/Carousel";

export default function Home() {
  return (
    <div className="h-full w-full">
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden"
    >
      {/* Background Carousel */}
      <HeroCarousel />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Foreground content */}
      <div className="relative z-50 flex min-h-screen items-center justify-center px-6">
        <div className="flex flex-col items-center text-center max-w-5xl w-full">
          {/* Heading */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight mb-4">
            Digital Government Records
          </h1>

          {/* Subheading */}
          <p className="text-white/80 text-base sm:text-lg md:text-xl max-w-3xl mb-12 leading-relaxed">
            Securely insert, search, and verify official government records
            through a trusted digital platform built for transparency and
            efficiency.
          </p>

          {/* Action Cards */}
          <RecordActionCards />
        </div>
      </div>
    </section>
    <AboutSection />
    </div>
  );
}
