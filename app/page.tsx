// import Image from "next/image";
import { Hero } from "../components/Hero"
import { Features } from "../components/Features";
import { HowItWorks } from "../components/HowItWorks";
import { LandingCta } from "../components/LandingCta";
import { Footer } from "../components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans">
      <Hero />
      <Features />
      <HowItWorks />
      <LandingCta />
      <Footer />
    </div>
  );
}
