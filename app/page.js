import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import OpportunitiesSection from "./components/OpportunitiesSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <OpportunitiesSection />
      <Footer />
    </main>
  );
}