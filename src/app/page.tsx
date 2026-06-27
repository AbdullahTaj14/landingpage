import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { About } from "@/components/sections/About";
import { WhyJoin } from "@/components/sections/WhyJoin";
import { Outcomes } from "@/components/sections/Outcomes";
import { Unique } from "@/components/sections/Unique";
import { Structure } from "@/components/sections/Structure";
import { Syllabus } from "@/components/sections/Syllabus";
import { Freelancing } from "@/components/sections/Freelancing";
import { Faculty } from "@/components/sections/Faculty";
import { CareerSupport } from "@/components/sections/CareerSupport";
import { AISection } from "@/components/sections/AISection";
import { Compare } from "@/components/sections/Compare";
import { Pricing } from "@/components/sections/Pricing";
import { Guarantee } from "@/components/sections/Guarantee";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="bg-background text-foreground">
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <WhyJoin />
      <Outcomes />
      <Unique />
      <Structure />
      <Syllabus />
      <Freelancing />
      <Faculty />
      <CareerSupport />
      <AISection />
      <Compare />
      <Pricing />
      <Guarantee />
      <FinalCTA />
      <Footer />
    </div>
  );
}
