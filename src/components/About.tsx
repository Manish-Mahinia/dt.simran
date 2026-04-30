"use client";

import { motion } from "framer-motion";
import { Award, GraduationCap, Heart, CheckCircle2 } from "lucide-react";

const qualifications = [
  "Bachelors in Clinical Nutrition and Dietetics",
  "M.Sc. in Food and Nutrition",
  "Post Graduate Diploma in Counselling Psychology"
];

const specializations = [
  "Diabetes Educator",
  "Therapeutic Nutrition",
  "Weight Loss Specialist"
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-64 h-64 bg-brand-sage/10 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-coral/10 rounded-full blur-3xl translate-y-1/3 translate-x-1/3" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">

          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:w-5/12"
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border-8 border-brand-offwhite shadow-2xl">
              {/* Note: User attached image should be saved as /simran-about.png in public folder */}
              <div className="absolute inset-0 bg-[url('/simran-about.png')] bg-cover bg-center bg-gray-100" />

              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 to-transparent p-8 pt-24">
                <h3 className="text-3xl font-serif font-bold text-white mb-1">Dt. Simran</h3>
                <p className="text-white/90 font-medium">Diet Coach & Clinical Nutritionist</p>
              </div>
            </div>

            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="absolute -top-12 -right-6 lg:-right-12 glass bg-white/80 p-4 rounded-2xl shadow-xl flex items-center gap-4"
            >
              <div className="w-12 h-12 bg-brand-sage text-white rounded-full flex items-center justify-center">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-bold text-foreground">Top Rated</p>
                <p className="text-xs text-foreground/70">Dietician in Amritsar</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:w-7/12"
          >
            <div className="mb-8">
              <span className="text-brand-coral font-medium tracking-wide uppercase text-sm mb-2 block flex items-center gap-2">
                <Heart className="w-4 h-4" /> About Your Coach
              </span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground leading-tight mb-6">
                The Best Dietician in <span className="text-brand-sage italic">Amritsar & Punjab</span>
              </h2>

              <div className="text-lg text-foreground/80 space-y-6 leading-relaxed">
                <p>
                  Simran believes it is important for you to keep at it in order to achieve the results you are looking for. As a passionate Diet Coach, she intends to inculcate these qualities in her clients’ lives and help them confidently march towards their fitness goals.
                </p>
                <blockquote className="border-l-4 border-brand-coral pl-6 py-2 text-xl font-serif italic text-foreground/90 bg-brand-coral/5 rounded-r-xl">
                  "The right habits play the most crucial role in one’s health and wellness journey."
                </blockquote>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-10 mt-12">
              {/* Specializations */}
              <div className="bg-brand-sage/5 rounded-2xl p-6 border border-brand-sage/10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-brand-sage text-white p-2 rounded-lg">
                    <Award className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">Specialisations</h3>
                </div>
                <ul className="space-y-4">
                  {specializations.map((spec, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-brand-sage shrink-0 mt-0.5" />
                      <span className="text-foreground/80 font-medium">{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Qualifications */}
              <div className="bg-brand-offwhite rounded-2xl p-6 border border-gray-100">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-foreground text-background p-2 rounded-lg">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">Qualifications</h3>
                </div>
                <ul className="space-y-4">
                  {qualifications.map((qual, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-coral mt-2 shrink-0" />
                      <span className="text-foreground/70 text-sm leading-relaxed">{qual}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
