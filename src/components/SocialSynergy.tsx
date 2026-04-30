"use client";

import { motion } from "framer-motion";

const brands = [
  "Health & Wellness Co.", "FitLife Magazine", "Organic Daily", "PCOS Foundation", 
  "Thyroid Care Int.", "Wellness Today", "Holistic Health", "NutriLife"
];

const instagramPosts = [
  {
    link: "https://www.instagram.com/reel/DMOC7icBaV1/?igsh=MTNjNnhxdjh3dHpubA==",
    image: "/instagram/ig-1.jpg"
  },
  {
    link: "https://www.instagram.com/reel/DJheZrXBQbJ/?igsh=MWNneW5ya3Vtc3F5Yg==",
    image: "/instagram/ig-2.jpg"
  },
  {
    link: "https://www.instagram.com/reel/DFApZB4PkGg/?igsh=MW04dGZ0Z2p6Zzg4eg==",
    image: "/instagram/ig-3.jpg"
  },
  {
    link: "https://www.instagram.com/p/DEQRbbHBEB9/?igsh=bHA4bXYydm13OHN2",
    image: "/instagram/ig-4.jpg"
  },
  {
    link: "https://www.instagram.com/reel/DEPFgMTv7yj/?igsh=MWN6azk5YTFkNGIzaQ==",
    image: "/instagram/ig-5.jpg"
  }
];

export default function SocialSynergy() {
  return (
    <section className="py-20 bg-brand-offwhite border-y border-brand-sage/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <h2 className="text-center text-sm font-bold text-foreground/50 tracking-widest uppercase">
          Trusted By & Featured In
        </h2>
      </div>

      <div className="relative flex overflow-x-hidden">
        <div className="animate-marquee flex whitespace-nowrap items-center">
          {[...brands, ...brands].map((brand, i) => (
            <span key={i} className="mx-8 text-2xl font-serif text-brand-sage/40 font-bold">
              {brand}
            </span>
          ))}
        </div>
        <div className="absolute top-0 animate-marquee2 flex whitespace-nowrap items-center">
          {[...brands, ...brands].map((brand, i) => (
            <span key={i} className="mx-8 text-2xl font-serif text-brand-sage/40 font-bold">
              {brand}
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif font-bold text-foreground mb-4">Join Our Community</h2>
          <p className="text-foreground/70">Follow @nutritionistsimrann for daily tips and transformations.</p>
        </div>
        
        {/* Instagram Feed */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {instagramPosts.map((post, i) => (
            <a key={i} href={post.link} target="_blank" rel="noopener noreferrer" className="aspect-square bg-gray-200 rounded-2xl overflow-hidden relative group cursor-pointer block">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" style={{ backgroundImage: `url('${post.image}')` }} />
              <div className="absolute inset-0 bg-brand-sage/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
