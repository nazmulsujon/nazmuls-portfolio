import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Proof from "@/components/Proof";
import Services from "@/components/Services";
import CaseStudy from "@/components/CaseStudy";
import Work from "@/components/Work";
import Skills from "@/components/Skills";
import Process from "@/components/Process";
import About from "@/components/About";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Motion from "@/components/Motion";
import StackEffect from "@/components/StackEffect";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Proof />
        <Services />
        <CaseStudy />
        <Work />
        <Skills />
        <Process />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <StackEffect />
      <Motion />
      <SmoothScroll />
    </>
  );
}
