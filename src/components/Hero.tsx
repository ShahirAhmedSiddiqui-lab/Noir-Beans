import { motion } from "motion/react";
import { ArrowRight, MapPin } from "lucide-react";

interface HeroProps {
  onScrollToSection: (sectionId: string) => void;
  latteArtImg: string;
  croissantImg: string;
}

export default function Hero({ onScrollToSection, latteArtImg, croissantImg }: HeroProps) {
  // Delicate float motion definitions
  const floatAnimationLeft = {
    animate: {
      y: [0, -12, 0],
      rotate: [0, -1, 1, 0],
      transition: {
        duration: 5.5,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  const floatAnimationRight = {
    animate: {
      y: [0, -8, 0],
      rotate: [0, 1.5, -1, 0],
      transition: {
        duration: 6.2,
        repeat: Infinity,
        ease: "easeInOut",
        delay: 0.5,
      },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 px-6 md:px-12 bg-cream flex flex-col justify-center overflow-hidden"
    >
      {/* Soft warm sun ray background spotlight */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#FCEDE6] rounded-full blur-[140px] pointer-events-none opacity-80" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[45%] h-[45%] bg-[#FDF0E1] rounded-full blur-[140px] pointer-events-none opacity-80" />

      {/* Floating Pastel Decorative Shapes */}
      <div className="absolute top-[20%] right-[38%] w-10 h-10 opacity-30 select-none pointer-events-none">
        <svg viewBox="0 0 100 100" fill="none" className="text-accent-pink w-full h-full">
          <path d="M50 15 Q40 50 15 50 Q40 50 50 85 Q60 50 85 50 Q60 50 50 15 Z" fill="currentColor" />
        </svg>
      </div>
      <div className="absolute bottom-[25%] left-[6%] w-12 h-12 opacity-30 select-none pointer-events-none">
        <svg viewBox="0 0 100 100" fill="none" className="text-[#A4C0A2] w-full h-full">
          <path d="M50 20 Q42 42 20 50 Q42 58 50 80 Q58 58 80 50 Q58 42 50 20 Z" fill="currentColor" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        {/* Left copy column */}
        <div className="lg:col-span-6 flex flex-col items-start text-start">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, ease: "easeOut" }}
            className="relative"
          >
            {/* Elegant small detail tag */}
            <div className="flex items-center gap-2 mb-4">
              <span className="h-[1px] w-6 bg-latte" />
              <span className="font-mono text-[10px] uppercase tracking-widest text-latte font-semibold">
                Slow Coffee Atelier
              </span>
            </div>

            <h1 className="font-serif text-[42px] sm:text-[56px] lg:text-[68px] leading-[1.08] text-espresso font-bold tracking-tight mb-6">
              Soft Coffee.
              <br />
              <span className="text-accent-pink italic font-normal">Sweet</span> Moments.
              <span className="inline-block text-accent-pink ml-2 select-none">♡</span>
            </h1>

            <p className="text-base sm:text-lg text-latte font-normal max-w-md leading-relaxed mb-10">
              Thoughtfully brewed coffee, delicate pastries, and cozy corners — made for your softest slow days.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              {/* Primary menu routing CTA */}
              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onScrollToSection("menu")}
                className="bg-[#E99D8B] hover:bg-[#DE8672] text-white-soft text-sm font-medium px-8 py-4 rounded-full shadow-lg shadow-[#E99D8B]/20 transition-all duration-300 flex items-center justify-center gap-2"
                id="hero-explore-menu-btn"
              >
                <span>Explore Menu</span>
                <ArrowRight className="w-4 h-4 ml-0.5" />
              </motion.button>

              {/* Secondary location routing CTA */}
              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onScrollToSection("locations")}
                className="bg-white-soft hover:bg-beige-warm border border-blush text-espresso text-sm font-medium px-7 py-4 rounded-full shadow-sm transition-all duration-300 flex items-center justify-center gap-2"
                id="hero-find-cafe-btn"
              >
                <MapPin className="w-4 h-4 text-accent-pink" />
                <span>Find a Café</span>
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Right artistic photo collage column with organic shapes */}
        <div className="lg:col-span-6 w-full flex justify-center items-center relative mt-4 lg:mt-0">
          <div className="relative w-full max-w-[480px] aspect-[1.1] sm:aspect-square flex items-center justify-center">
            
            {/* Decorative organic round background panel */}
            <div className="absolute inset-4 bg-[#F2E7DC] rounded-[48%] rotate-[12deg] filter blur-[4px] opacity-40 pointer-events-none" />

            {/* Main Floating Coffee Cup - masked organic shield */}
            <motion.div
              animate={{
                y: [0, -12, 0],
                rotate: [0, -1, 1, 0],
              }}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                y: { repeat: Infinity, duration: 5.5, ease: "easeInOut" },
                rotate: { repeat: Infinity, duration: 5.5, ease: "easeInOut" },
                opacity: { duration: 1.2, delay: 0.2 },
                scale: { duration: 1.2, delay: 0.2 },
              }}
              className="absolute top-[-5%] left-[5%] w-[68%] aspect-[0.95] rounded-[2rem] rounded-tr-[5.5rem] rounded-bl-[5.5rem] overflow-hidden border-4 border-white-soft shadow-xl z-20 group"
            >
              <img
                src={latteArtImg}
                alt="Noir Beans beautiful latte art cup"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="font-serif italic text-white-soft text-lg font-medium">Signature Latte Art</span>
              </div>
            </motion.div>

            {/* Overlapping Croissant Panel - organic pill/leaf-like shape */}
            <motion.div
              animate={{
                y: [0, -8, 0],
                rotate: [0, 1.5, -1, 0],
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                y: { repeat: Infinity, duration: 6.2, ease: "easeInOut", delay: 0.5 },
                rotate: { repeat: Infinity, duration: 6.2, ease: "easeInOut", delay: 0.5 },
                opacity: { duration: 1.2, delay: 0.4 },
                scale: { duration: 1.2, delay: 0.4 },
              }}
              className="absolute bottom-[-5%] right-[-2%] w-[58%] aspect-[1.05] rounded-[5rem] rounded-tl-[1.5rem] rounded-br-[1.5rem] overflow-hidden border-4 border-white-soft shadow-xl z-30 group"
            >
              <img
                src={croissantImg}
                alt="Noir Beans fresh croissant dusting petals"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="font-serif italic text-white-soft text-lg font-medium">Sweet Morning Treats</span>
              </div>
            </motion.div>

            {/* A small decorative vintage badge saying "Noir" */}
            <motion.div
              animate={{ rotate: -12 }}
              whileHover={{ scale: 1.15, rotate: -4 }}
              className="absolute top-[65%] left-[2%] bg-cream border-2 border-espresso text-espresso font-mono uppercase font-bold text-[10px] tracking-widest px-3 py-1 rounded-full shadow-lg z-40 cursor-default select-none hidden sm:block"
            >
              ★ Noir Beans
            </motion.div>

            {/* Floating flower elements illustration */}
            <div className="absolute bottom-[65%] right-[-5%] w-24 h-24 pointer-events-none opacity-20 hidden sm:block">
              <svg viewBox="0 0 100 100" fill="currentColor" className="text-accent-pink w-full h-full">
                <circle cx="50" cy="50" r="10" />
                <path d="M50 50 C40 30, 60 30, 50 50 M50 50 C30 40, 30 60, 50 50 M50 50 C40 70, 60 70, 50 50 M50 50 C70 40, 70 60, 50 50" stroke="currentColor" strokeWidth="3" fill="none" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Floating scroll reminder at bottom-left */}
      <div className="relative max-w-7xl mx-auto w-full mt-12 lg:mt-0 z-10">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          onClick={() => onScrollToSection("story")}
          className="inline-flex items-center gap-3 cursor-pointer group select-none opacity-80 hover:opacity-100 transition-opacity"
        >
          <div className="flex flex-col items-center gap-1">
            <span className="h-6 w-[1.5px] bg-[#E99D8B]" />
            <span className="text-xs text-latte font-bold">↓</span>
          </div>
          <span className="font-mono text-[9px] uppercase tracking-widest text-latte font-semibold text-start">
            Scroll for something
            <br />
            beautiful
          </span>
        </motion.div>
      </div>
    </section>
  );
}
