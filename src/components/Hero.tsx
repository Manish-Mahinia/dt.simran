"use client";

import { motion, useScroll, useTransform, Variants } from "framer-motion";
import { useRef } from "react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section ref={containerRef} className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
      <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-brand-offwhite/40 z-10" />
        <motion.div 
          style={{ scale }}
          className="w-full h-full bg-[url('https://images.unsplash.com/photo-1494597564530-871f2b93ac55?q=80&w=2013&auto=format&fit=crop')] bg-cover bg-center"
        />
        {/* Placeholder image above is a generic wellness background. We should replace with Dt. Simran's portrait */}
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        <motion.div variants={staggerContainer} initial="hidden" animate="show" className="max-w-4xl">
          <motion.span variants={item} className="inline-block px-4 py-1.5 mb-6 rounded-full glass text-brand-sage font-medium text-sm tracking-wide uppercase">
            Clinical Nutritionist & Hormone Expert
          </motion.span>
          <motion.h1 variants={item} className="text-5xl md:text-7xl font-serif font-bold text-foreground mb-6 leading-tight">
            Transform Your Life <br/>
            <span className="text-brand-sage italic">with Dt. Simran</span>
          </motion.h1>
          <motion.p variants={item} className="text-lg md:text-xl text-foreground/80 mb-10 max-w-2xl mx-auto">
            Specialized care for PCOS, Thyroid, and Diabetes through natural, biophilic design and clinical expertise.
          </motion.p>
          <motion.div variants={item} className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/917814037135?text=Hello%20Dt.%20Simran,%20I%20visited%20your%20website%20and%20would%20like%20to%20know%20more%20about%20your%20diet%20programs"
              className="bg-brand-sage text-white px-8 py-4 rounded-full font-medium hover:bg-brand-sage/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
            >
              Start Your Journey
            </a>
            <a href="#assessment" className="glass text-foreground px-8 py-4 rounded-full font-medium hover:bg-white/50 transition-all">
              Take Free Assessment
            </a>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-brand-sage">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
