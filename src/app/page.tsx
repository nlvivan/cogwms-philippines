import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Beliefs from "@/components/Beliefs";
import ServiceTimes from "@/components/ServiceTimes";
import Announcements from "@/components/Announcements";
import Updates from "@/components/Updates";
import Visit from "@/components/Visit";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

// Homepage reads live content from the database (managed via /admin).
export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Beliefs />
        <ServiceTimes />
        <Announcements />
        <Updates />
        <CTA />
        <Visit />
      </main>
      <Footer />
    </>
  );
}
