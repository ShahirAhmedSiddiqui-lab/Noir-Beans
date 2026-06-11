import { motion, AnimatePresence } from "motion/react";
import { X, Heart, Star, Sparkles, Sprout, ShieldCheck } from "lucide-react";

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cafeInteriorImg: string;
}

export default function AboutModal({ isOpen, onClose, cafeInteriorImg }: AboutModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-espresso/70 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          onClick={onClose}
          id="about-modal-backdrop"
          data-lenis-prevent
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 40 }}
            transition={{ type: "spring", damping: 26, stiffness: 190 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FCFAF6] rounded-[2.5rem] border-2 border-blush/40 shadow-2xl max-w-2xl w-full text-start relative overflow-hidden my-8"
          >
            {/* Background design elements */}
            <div className="absolute top-0 right-0 w-44 h-44 bg-blush/10 rounded-full filter blur-[40px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-60 h-60 bg-[#E8EFE5]/40 rounded-full filter blur-[50px] pointer-events-none" />

            {/* Header banner decoration */}
            <div className="relative aspect-[16/7] md:aspect-[21/9] overflow-hidden">
              <img
                src={cafeInteriorImg}
                alt="Cozy sun-filled Noir beans corner"
                className="w-full h-full object-cover select-none"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#FCFAF6] via-transparent to-espresso/20" />
              
              {/* Close Button absolute top-right */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white-soft/90 backdrop-blur-sm flex items-center justify-center text-espresso hover:text-accent-pink shadow-md transition-all duration-200 hover:scale-105"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="absolute bottom-4 left-6 sm:left-8 text-start">
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#E69D8A] font-extrabold bg-[#FCFAF6]/90 px-2.5 py-1 rounded-full border border-blush/20">
                  ESTD. 2024
                </span>
              </div>
            </div>

            {/* Modal Body Scroll Space */}
            <div className="p-6 sm:p-8 md:p-10 max-h-[65vh] overflow-y-auto custom-scrollbar" data-lenis-prevent>
              <div className="flex items-center gap-1.5 mb-2">
                <Heart className="w-3.5 h-3.5 text-accent-pink fill-accent-pink animate-pulse" />
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#E69D8A] font-bold">
                  Slow-Morning Philosophy
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-espresso leading-tight mb-4">
                Our Story: Where Soft Coffee Meets Sweet Moments.
              </h3>

              <p className="text-sm text-latte leading-relaxed mb-6 font-normal">
                At <span className="font-serif font-bold text-espresso">Noir Beans</span>, we believe that coffee shouldn't be an aggressive wake-up call, but a gentle, fragrant invitation. Founded by a close group of lifelong friends who felt fatigued by corporate rushes, we set out to build an aesthetic light-filled haven of warmth.
              </p>

              <div className="border-l-4 border-blush/60 pl-4 py-1.5 italic text-sm text-espresso mb-8 bg-blush/5 rounded-r-xl">
                “We handcraft every single cup using house-distilled organic rose petal syrup, whole lavender stems, and high-altitude, low-acidity single estate beans.”
              </div>

              {/* Three detailed column rows with micro-icons */}
              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <div className="w-9 h-9 rounded-xl bg-pink-100/40 flex items-center justify-center shrink-0 border border-blush/20 mt-0.5">
                    <Sprout className="w-4 h-4 text-[#E69D8A]" />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-semibold text-espresso mb-1">
                      100% Ethical & Fair Sourcing
                    </h4>
                    <p className="text-xs text-latte leading-relaxed">
                      We buy from women-owned cooperatives in Ethiopia, Colombia, and Peru. By working directly with farmers, we ensure honest premium wages and support biodiverse agricultural micro-lots.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0 border border-emerald-100 mt-0.5">
                    <Sparkles className="w-4 h-4 text-emerald-700" />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-semibold text-espresso mb-1">
                      Pure Botanical Infusions
                    </h4>
                    <p className="text-xs text-latte leading-relaxed">
                      Our signature floral syrups are slowly simmered on-site with zero artificial additives, bringing out natural undertones of rose petals, jasmine buds, and local forest honey.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-9 h-9 rounded-xl bg-orange-50 flex items-center justify-center shrink-0 border border-orange-100 mt-0.5">
                    <ShieldCheck className="w-4 h-4 text-amber-700" />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-semibold text-espresso mb-1">
                      Cozy Sanctuary Vibe
                    </h4>
                    <p className="text-xs text-latte leading-relaxed">
                      Designed with cream tones, natural oaks, dried wildflowers, and ambient instrumental music. It is a slow refuge for deep reading, gentle sketching, or catching up with loved ones.
                    </p>
                  </div>
                </div>
              </div>

              {/* Footer signature line */}
              <div className="mt-10 pt-6 border-t border-blush/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#EBF3EB] border border-[#A8BD9A] flex items-center justify-center font-serif font-bold text-emerald-800 text-xs">
                    NB
                  </div>
                  <div>
                    <p className="text-xs font-bold text-espresso font-serif leading-none">Noir Beans Cafe</p>
                    <p className="text-[10px] text-latte font-mono mt-1">With Love and Slow Steam</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="bg-espresso hover:bg-espresso/95 text-white-soft px-5 py-2.5 rounded-full text-[10px] font-mono uppercase tracking-widest font-semibold transition-transform duration-200 hover:scale-[1.03]"
                >
                  Close & Keep Sipping
                </button>
              </div>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
