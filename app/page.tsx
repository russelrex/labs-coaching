import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Included } from "@/components/Included";
import { Packages } from "@/components/Packages";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Packages />
        <Included />
        <HowItWorks />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
