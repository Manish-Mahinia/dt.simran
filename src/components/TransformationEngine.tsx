"use client";

import { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const transformations = [
  {
    id: 1,
    name: "Aarti S.",
    condition: "PCOS & Weight Gain",
    result: "Lost 12kg & Regulated Cycles in 4 Months",
    quote: "Dt. Simran didn't just give me a diet; she gave me a lifestyle that healed my hormones from within.",
  },
  {
    id: 2,
    name: "Neha M.",
    condition: "Hypothyroidism",
    result: "Increased Energy & 8kg Weight Loss",
    quote: "I thought I would always feel sluggish. The thyroid protocol completely changed my life.",
  },
  {
    id: 3,
    name: "Rahul K.",
    condition: "Type 2 Diabetes",
    result: "HbA1c dropped from 8.2 to 5.9",
    quote: "Managing my diabetes without feeling starved seemed impossible until I found this clinic.",
  },
];

export default function TransformationEngine() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideVariants: Variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.9,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.9,
      transition: { duration: 0.5, ease: "easeIn" },
    }),
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prevIndex) => {
      let nextIndex = prevIndex + newDirection;
      if (nextIndex < 0) nextIndex = transformations.length - 1;
      if (nextIndex >= transformations.length) nextIndex = 0;
      return nextIndex;
    });
  };

  return (
    <section id="transformations" className="py-24 bg-brand-sage/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-serif font-bold text-foreground mb-6">Real Stories, Real Results</h2>
          <p className="text-lg text-foreground/70">
            Swipe through our success stories to see how personalized nutrition transforms lives.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto h-[400px] md:h-[300px] flex items-center justify-center">
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={1}
              onDragEnd={(e, { offset, velocity }) => {
                const swipe = swipePower(offset.x, velocity.x);
                if (swipe < -swipeConfidenceThreshold) {
                  paginate(1);
                } else if (swipe > swipeConfidenceThreshold) {
                  paginate(-1);
                }
              }}
              className="absolute w-full px-4"
            >
              <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-brand-sage/10 flex flex-col md:flex-row gap-8 items-center glass">
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-brand-offwhite flex-shrink-0 flex items-center justify-center text-brand-sage border-4 border-brand-sage/20 overflow-hidden relative">
                   {/* Placeholder for Before/After image composite */}
                   <span className="font-serif text-3xl font-bold">{transformations[currentIndex].name.charAt(0)}</span>
                </div>
                <div className="flex-1 text-center md:text-left">
                  <div className="inline-block px-3 py-1 rounded-full bg-brand-coral/10 text-brand-coral text-sm font-medium mb-4">
                    {transformations[currentIndex].condition}
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    {transformations[currentIndex].result}
                  </h3>
                  <p className="text-foreground/70 italic text-lg mb-4">
                    "{transformations[currentIndex].quote}"
                  </p>
                  <p className="font-medium text-brand-sage">— {transformations[currentIndex].name}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between z-10 pointer-events-none px-2 md:-mx-12">
            <button
              onClick={() => paginate(-1)}
              className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-brand-sage hover:bg-brand-sage hover:text-white transition-colors pointer-events-auto"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={() => paginate(1)}
              className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-brand-sage hover:bg-brand-sage hover:text-white transition-colors pointer-events-auto"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
