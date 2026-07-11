import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Perks from "@/components/Perks";
import Eligibility from "@/components/Eligibility";
import Timeline from "@/components/Timeline";
import { ApplySection } from "@/components/ApplyForm";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import MobileApplyFab from "@/components/MobileApplyFab";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Perks />
        <Eligibility />
        <Timeline />
        <ApplySection />
        <FAQ />
      </main>
      <Footer />
      <MobileApplyFab />
    </>
  );
}
