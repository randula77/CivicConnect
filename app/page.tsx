import { LanguageProvider } from "./components/PublicHome/LanguageProvider";
import Navbar from "./components/PublicHome/Navbar";
import Hero from "./components/PublicHome/Hero";
import HowItWorks from "./components/PublicHome/HowItWorks";

export default function Home() {
  return (
    <LanguageProvider>
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
      </main>
    </LanguageProvider>
  );
}