import HeroSection from "@/components/HeroSection";
import CuratedCollections from "@/components/CuratedCollections";
import Footer from "@/components/Footer";
import LivePropertyFeed from "@/components/LivePropertyFeed"; // <-- Our new component

export default function Home() {
  return (
    <main className="flex-grow flex flex-col relative">
      <HeroSection />
      <LivePropertyFeed /> {/* <-- Sits cleanly in the stack */}
      <CuratedCollections />
      <Footer />
    </main>
  );
}