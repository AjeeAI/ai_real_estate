import HeroSection from "@/components/HeroSection";
import CuratedCollections from "@/components/CuratedCollections";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex-grow flex flex-col relative">
      <HeroSection />
      <CuratedCollections />
      <Footer />
    </main>
  );
}