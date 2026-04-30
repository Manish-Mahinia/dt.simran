"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";

export default function AssessmentTool() {
  const [step, setStep] = useState(0);
  const [concern, setConcern] = useState("");

  const handleSelect = (selected: string) => {
    setConcern(selected);
    setStep(1);
    
    // Simulate processing time
    setTimeout(() => {
      setStep(2);
    }, 1500);
  };

  const reset = () => {
    setStep(0);
    setConcern("");
  };

  return (
    <section id="assessment" className="py-24 bg-brand-sage text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-offwhite/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-coral/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif font-bold mb-4">Dietary Risk Assessment Tool</h2>
          <p className="text-white/80 text-lg">Take this 30-second quiz to discover the right protocol for your body.</p>
        </div>

        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 md:p-12 min-h-[400px] flex flex-col justify-center relative overflow-hidden">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div
                key="step0"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="w-full"
              >
                <h3 className="text-2xl font-bold mb-8 text-center">What is your primary health concern right now?</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {["PCOS & Irregular Cycles", "Thyroid & Sluggishness", "Stubborn Weight Gain", "Pre-Diabetes / Sugar Cravings"].map((option) => (
                    <button
                      key={option}
                      onClick={() => handleSelect(option)}
                      className="w-full text-left px-6 py-4 rounded-xl bg-white/5 border border-white/10 hover:bg-brand-coral hover:border-brand-coral transition-all group flex justify-between items-center"
                    >
                      <span className="font-medium text-lg">{option}</span>
                      <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity transform -translate-x-4 group-hover:translate-x-0" />
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.1 }}
                className="flex flex-col items-center justify-center text-center w-full"
              >
                <div className="w-16 h-16 border-4 border-brand-coral border-t-transparent rounded-full animate-spin mb-6" />
                <h3 className="text-2xl font-bold mb-2">Analyzing your profile...</h3>
                <p className="text-white/70">Finding the optimal dietary protocol for {concern}</p>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full flex flex-col md:flex-row gap-8 items-center"
              >
                <div className="w-full md:w-1/2 aspect-[4/5] bg-brand-offwhite rounded-2xl relative overflow-hidden group">
                  {/* Placeholder for Video Snippet */}
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <button className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <PlayCircle className="w-8 h-8 text-white" />
                    </button>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 text-center">
                    <span className="bg-black/60 text-white px-3 py-1 rounded-full text-sm backdrop-blur-md">Message from Simran</span>
                  </div>
                </div>

                <div className="w-full md:w-1/2 flex flex-col justify-center">
                  <span className="inline-block px-3 py-1 rounded-full bg-brand-coral/20 text-brand-coral text-sm font-medium mb-4 w-fit">
                    Match Found
                  </span>
                  <h3 className="text-3xl font-bold mb-4">Your Custom Protocol is Ready</h3>
                  <p className="text-white/80 mb-8 leading-relaxed">
                    Based on your selection of <strong className="text-brand-coral">"{concern}"</strong>, I have a specific dietary approach that focuses on addressing the root cause without starvation. Let's discuss your customized plan.
                  </p>
                  <a
                    href={`https://wa.me/917814037135?text=Hello%20Dt.%20Simran,%20I%20just%20took%20the%20website%20assessment%20and%20my%20primary%20concern%20is%20${encodeURIComponent(concern)}.%20I%20would%20like%20to%20book%20a%20consultation.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-brand-coral text-white text-center px-8 py-4 rounded-full font-bold hover:bg-brand-coral/90 transition-all shadow-lg hover:shadow-xl w-full"
                  >
                    Book Your Program via WhatsApp
                  </a>
                  <button onClick={reset} className="mt-4 text-white/60 hover:text-white transition-colors text-sm underline text-center w-full">
                    Retake Assessment
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
