import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import News from "@/components/News";
import TicketInfo from "@/components/TicketInfo";
import Videos from "@/components/Videos";
import Terms from "@/components/Terms";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { event } from "@/lib/content";

export default function Home() {
  return (
    <>
      <Navbar name={event.name} />
      <main className="flex flex-1 flex-col">
        <Hero />
        <News />
        <TicketInfo />
        <Videos />
        <Terms />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
