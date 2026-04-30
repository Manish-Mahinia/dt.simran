"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ServiceMatrix from "@/components/ServiceMatrix";
import TransformationEngine from "@/components/TransformationEngine";
import EducationalHub from "@/components/EducationalHub";
import SocialSynergy from "@/components/SocialSynergy";
import AssessmentTool from "@/components/AssessmentTool";
import Footer from "@/components/Footer";
import Preloader from "@/components/Preloader";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <main className="flex-grow">
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      
      <Navbar />
      
      {!loading && (
        <div className="animate-in fade-in duration-1000">
          <Hero />
          <About />
          <ServiceMatrix />
          <TransformationEngine />
          <AssessmentTool />
          <EducationalHub />
          <SocialSynergy />
        </div>
      )}
      
      <Footer />
    </main>
  );
}
