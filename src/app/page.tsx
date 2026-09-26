import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { SelectedProjects } from "@/components/sections/SelectedProjects";
import { WhatIBuild } from "@/components/sections/WhatIBuild";
import { CurrentlyBuilding } from "@/components/sections/CurrentlyBuilding";
import { About } from "@/components/sections/About";
import { FreelanceSection } from "@/components/sections/FreelanceSection";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-[#0a0a0a] text-neutral-900 dark:text-neutral-100 flex flex-col font-sans transition-colors duration-150 selection:bg-neutral-200 dark:selection:bg-neutral-800">
      <Header />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6">
        <Hero />
        <SelectedProjects />
        <WhatIBuild />
        <CurrentlyBuilding />
        <About />
        <FreelanceSection />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
