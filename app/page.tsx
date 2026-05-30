import { Navbar } from "../components/Navbar";
import { CTA } from "../sections/CTA";
import { CoreSkills } from "../sections/CoreSkills";
import { FAQ } from "../sections/FAQ";
import { FeaturedMedia } from "../sections/FeaturedMedia";
import { FeaturedWorks } from "../sections/FeaturedWorks";
import { Footer } from "../sections/Footer";
import { Framework } from "../sections/Framework";
import { Hero } from "../sections/Hero";
import { Journal } from "../sections/Journal";
import { Stats } from "../sections/Stats";

export default function Page() {
  return (
    <div className="relative overflow-x-clip bg-canvas">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[34rem] bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_48%)]" />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <FeaturedMedia />
        <FeaturedWorks />
        <Stats />
        <CoreSkills />
        <Framework />
        <Journal />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
