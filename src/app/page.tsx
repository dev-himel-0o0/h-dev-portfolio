import AboutSection from "@/components/sections/about-section";
import HeroSection from "@/components/sections/hero-section";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <HeroSection />
      <AboutSection />
    </main>
  );
}
