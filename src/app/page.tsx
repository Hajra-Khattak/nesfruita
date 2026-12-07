import Navbar from "@/components/Navbar";
import ScrollSequence from "@/components/ScrollSequence";
import ShowcaseSections from "@/components/ShowcaseSections";

export default function HomePage() {
  return (
    <main className="w-full bg-surface">
      <Navbar />
      <ScrollSequence />
      <ShowcaseSections />
    </main>
  );
}
