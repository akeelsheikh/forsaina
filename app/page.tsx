import Hero from "@/components/Hero";
import Gallery from "@/components/Gallery";
import Letter from "@/components/Letter";
import Proposal from "@/components/Proposal";

export default function Home() {
  return (
    <main className="bg-[#0b1020] text-white overflow-hidden">

      <Hero />

      <Gallery />

      <Letter />

      <Proposal />

    </main>
  );
}