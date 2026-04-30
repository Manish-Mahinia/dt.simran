"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const myths = [
  {
    question: "Do carbs make you gain weight in PCOS?",
    answer: "No, carbohydrates don't inherently cause weight gain. The key is choosing complex, low-GI carbohydrates and pairing them correctly with proteins and healthy fats to manage insulin resistance effectively.",
  },
  {
    question: "Is dairy strictly prohibited if I have Thyroid issues?",
    answer: "Not necessarily. Unless you have a specific intolerance or allergy, organic dairy can be part of a balanced diet. We focus on your individual inflammatory response rather than blanket bans.",
  },
  {
    question: "Can I manage Diabetes without giving up all my favorite foods?",
    answer: "Absolutely. Diabetes management is about portion control, nutrient pairing, and timing. We teach you how to enjoy your favorite foods while maintaining stable blood sugar levels.",
  },
  {
    question: "Do I need to eat 6 small meals a day to speed up metabolism?",
    answer: "Meal frequency depends on your specific condition. For some with insulin resistance, 3 solid meals without snacking is actually more beneficial than frequent small meals.",
  },
];

export default function EducationalHub() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-brand-coral font-medium tracking-wide uppercase text-sm mb-2 block">Educational Hub</span>
          <h2 className="text-4xl font-serif font-bold text-foreground">Nutrition Myths Busted</h2>
        </div>

        <div className="space-y-4">
          {myths.map((myth, index) => (
            <motion.div
              key={index}
              initial={false}
              className={`border rounded-2xl overflow-hidden transition-colors duration-300 ${openIndex === index ? 'border-brand-sage/50 bg-brand-sage/5' : 'border-gray-100 bg-white hover:border-brand-sage/30'}`}
            >
              <button
                className="w-full px-6 py-5 flex justify-between items-center focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-bold text-left text-lg text-foreground pr-4">{myth.question}</span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${openIndex === index ? 'bg-brand-sage text-white' : 'bg-gray-100 text-gray-500'}`}
                >
                  <ChevronDown className="w-5 h-5" />
                </motion.div>
              </button>
              <AnimatePresence initial={false}>
                {openIndex === index && (
                  <motion.div
                    initial="collapsed"
                    animate="open"
                    exit="collapsed"
                    variants={{
                      open: { opacity: 1, height: "auto", paddingBottom: "1.25rem" },
                      collapsed: { opacity: 0, height: 0, paddingBottom: 0 }
                    }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="px-6 text-foreground/70"
                  >
                    {myth.answer}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
