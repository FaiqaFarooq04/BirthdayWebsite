import Hero from "@/components/Hero";
import Countdown from "@/components/Countdown";
import Gallery from "@/components/Gallery";
import MemoryReels from "@/components/MemoryReels";
import Reasons from "@/components/Reasons";
import Letter from "@/components/Letter";
import SurpriseGift from "@/components/SurpriseGift";
import MusicPlayer from "@/components/MusicPlayer";
import BackToTop from "@/components/BackToTop";

export default function Home() {
  return (
    <main>
      <Hero/>
      <Countdown/>
      <Gallery/>
      <MemoryReels/>
      <Reasons/>
      <Letter/>
      <SurpriseGift/>
      <MusicPlayer/>
      <BackToTop/>
    </main>
  );
}
