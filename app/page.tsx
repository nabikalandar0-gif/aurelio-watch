import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Collection from "@/components/Collection";
import Craft from "@/components/Craft";
import Heritage from "@/components/Heritage";
import Reserve from "@/components/Reserve";

export default function Home() {
  return (
    <>
      <Header />
      <main className="bg-ink">
        <Hero />
        <Manifesto />
        <Collection />
        <Craft />
        <Heritage />
        <Reserve />
      </main>
    </>
  );
}
