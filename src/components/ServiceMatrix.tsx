"use client";

import { motion, Variants } from "framer-motion";
import { Activity, Droplets, Sparkles, Baby } from "lucide-react";

const services = [
  {
    title: "Weight Management",
    description: "Sustainable weight loss or gain through personalized nutrition plans without restrictive dieting.",
    icon: Activity,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Hormonal Health",
    description: "Specialized protocols for PCOS, Thyroid, and Diabetes management to restore hormonal balance.",
    icon: Droplets,
    color: "bg-brand-sage/20 text-brand-sage",
  },
  {
    title: "Glowing Skin & Beauty",
    description: "Nutritional strategies designed to enhance skin health, reduce acne, and promote natural radiance.",
    icon: Sparkles,
    color: "bg-brand-coral/20 text-brand-coral",
  },
  {
    title: "Child Special Diets",
    description: "Expert guidance for pediatric nutrition, ensuring proper growth and healthy eating habits.",
    icon: Baby,
    color: "bg-yellow-50 text-yellow-600",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function ServiceMatrix() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-serif font-bold text-foreground mb-6">Comprehensive Care Programs</h2>
          <p className="text-lg text-foreground/70">
            Tailored nutritional strategies to address root causes and promote long-lasting wellness.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="group relative p-8 rounded-3xl glass bg-white border border-gray-100 hover:border-brand-sage/30 transition-all cursor-pointer overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-brand-offwhite to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className={`relative z-10 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 duration-300 ${service.color}`}>
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="relative z-10 text-2xl font-bold text-foreground mb-4 group-hover:text-brand-sage transition-colors">
                  {service.title}
                </h3>
                <p className="relative z-10 text-foreground/70 leading-relaxed">
                  {service.description}
                </p>
                
                <div className="relative z-10 mt-8 flex items-center text-brand-sage font-medium opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  <span>Learn more</span>
                  <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
