import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import AppShowcase from "@/components/AppShowcase";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-blue-950">
      <Navbar />
      <Hero />
      <Features />
      <AppShowcase />
      <Footer />
    </main>
  );
}
