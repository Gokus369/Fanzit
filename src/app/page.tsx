import Header from "@/components/Header";
import FrameHero from "@/components/FrameHero";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Work from "@/components/Work";
import Promises from "@/components/Promises";
import Questions from "@/components/Questions";
import QuoteForm from "@/components/QuoteForm";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollFX from "@/components/ScrollFX";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <FrameHero />
        <Marquee />
        <Services />
        <Process />
        <Work />
        <Promises />
        <Questions />
        <QuoteForm />
      </main>
      <Footer />
      <MobileBar />
      <SmoothScroll />
      <ScrollFX />
    </>
  );
}
