"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [stage, setStage] = useState<"s" | "heartbeat" | "done">("s");

  useEffect(() => {
    // Stage 1: "S" for 1.2s
    const t1 = setTimeout(() => setStage("heartbeat"), 1200);
    // Stage 2: "Heartbeat" for 1.2s
    const t2 = setTimeout(() => {
      setStage("done");
      setTimeout(onComplete, 500); // give it a moment before unmounting
    }, 2400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: stage === "done" ? 0 : 1 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[100] bg-brand-offwhite flex items-center justify-center"
    >
      <div className="relative w-32 h-32 flex items-center justify-center">
        {stage === "s" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="font-serif text-6xl text-brand-sage font-bold"
          >
            S
          </motion.div>
        )}
        {stage === "heartbeat" && (
          <motion.svg
            viewBox="0 0 100 100"
            className="w-full h-full text-brand-coral stroke-current"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <motion.path
              d="M 10 50 L 30 50 L 40 20 L 60 80 L 70 50 L 90 50"
              fill="transparent"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, ease: "easeInOut" }}
            />
          </motion.svg>
        )}
      </div>
    </motion.div>
  );
}
