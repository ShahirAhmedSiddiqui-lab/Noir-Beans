import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Camera, ZoomIn } from "lucide-react";
import BugItem from "./BugItem";

interface GalleryProps {
  caughtBugs: string[];
  onCatchBug: (id: string) => void;
}

export default function Gallery({ caughtBugs, onCatchBug }: GalleryProps) {
  const [activePhoto, setActivePhoto] = useState<number | null>(null);

  const photos = [
    {
      id: 1,
      title: "Morning Sunlight",
      desc: "Perfect golden hours for journal sessions",
      src: "https://images.unsplash.com/photo-1507133750040-4a8f57021571?q=80&w=600&auto=format&fit=crop",
      colSpan: "md:col-span-1",
    },
    {
      id: 2,
      title: "Cozy Reading Corner",
      desc: "Plush seats and continuous quiet hours",
      src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=600&auto=format&fit=crop",
      colSpan: "md:col-span-2",
    },
    {
      id: 3,
      title: "Slow Crafted Brews",
      desc: "The fine art of pour-overs & drip coffees",
      src: "https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=600&auto=format&fit=crop",
      colSpan: "md:col-span-2",
    },
    {
      id: 4,
      title: "Daily Roasts & Breads",
      desc: "Fresh, warm deliveries every single morning",
      src: "https://images.unsplash.com/photo-1497515114629-f71d768fd07c?q=80&w=600&auto=format&fit=crop",
      colSpan: "md:col-span-1",
    },
  ];

  return (
    <section id="gallery" className="py-24 px-6 md:px-12 bg-white-soft relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Gallery Title with cute header icons */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 text-start">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#E69D8A] font-bold block mb-3">
              Capturing Moments
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-espresso tracking-tight flex items-center gap-2">
              Cozy Café Gallery <Camera className="w-5 h-5 text-accent-pink" />
            </h2>
            <p className="text-sm text-latte max-w-sm mt-2 font-normal">
              A peek into our everyday magic. Captured with love, brewed with intention.
            </p>
          </div>
        </div>

        {/* Caterpillar Bug ("Pistachio") position - sits perfectly right on top-right of gallery grid! */}
        {!caughtBugs.includes("Pistachio") && (
          <div className="relative h-1 w-full">
            <BugItem
              id="Pistachio"
              name="Pistachio"
              emoji="🐛"
              funFact="He loves chewing on olive leaves and resting near our green potted ferns."
              isCaught={false}
              onCatch={() => onCatchBug("Pistachio")}
              className="bottom-4 right-1.5 sm:right-[15%] md:right-[20%] lg:right-[2%] -top-[35px]"
            />
          </div>
        )}

        {/* Bento Grid Gallery Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {photos.map((photo, i) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              onClick={() => setActivePhoto(photo.id)}
              className={`${photo.colSpan} relative aspect-[4/3] rounded-[2.2rem] overflow-hidden group shadow-md border-3 border-white-soft cursor-pointer`}
            >
              <img
                src={photo.src}
                alt={photo.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-[1.05]"
                referrerPolicy="no-referrer"
              />

              {/* Elegant slow dark overlay & zoom icon on hover */}
              <div className="absolute inset-0 bg-espresso/35 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8 text-start">
                <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white-soft/90 backdrop-blur-sm flex items-center justify-center text-espresso shadow shadow-espresso/15 transform scale-75 group-hover:scale-100 transition-transform duration-300">
                  <ZoomIn className="w-4 h-4" />
                </div>
                
                <motion.div
                  initial={{ y: 15, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#FAF6F0]/80 font-bold block mb-1">
                    Cafe Journal {photo.id.toString().padStart(2, "0")}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-white-soft mb-1">
                    {photo.title}
                  </h3>
                  <p className="text-xs text-white-soft/80 font-normal">
                    {photo.desc}
                  </p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Photo Detail Modal Popup overlay */}
        <AnimatePresence>
          {activePhoto !== null && (
            <div
              className="fixed inset-0 z-50 bg-espresso/60 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setActivePhoto(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="relative bg-cream max-w-2xl w-full rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white-soft"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Image display */}
                <div className="aspect-[4/3] w-full">
                  <img
                    src={photos.find((p) => p.id === activePhoto)?.src}
                    alt="Active Zoom view"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Footer description details */}
                <div className="p-6 md:p-8 text-start bg-cream">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-accent-pink font-bold block mb-1">
                    View Journal Entry
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-espresso mb-2">
                    {photos.find((p) => p.id === activePhoto)?.title}
                  </h3>
                  <p className="text-sm text-latte">
                    {photos.find((p) => p.id === activePhoto)?.desc} — capturing cozy memories of the slow, pleasant coffee mornings that define our sweet sanctuary.
                  </p>
                  <button
                    onClick={() => setActivePhoto(null)}
                    className="mt-6 bg-espresso text-white-soft hover:bg-espresso/90 font-mono text-[10px] uppercase tracking-widest px-5 py-2.5 rounded-full shadow transition-all duration-300"
                  >
                    Close View
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
