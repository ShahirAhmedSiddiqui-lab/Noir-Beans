import { motion } from "motion/react";
import { Coffee, ArrowUpRight } from "lucide-react";

interface BestSellersProps {
  onScrollToSection: (sectionId: string) => void;
  onAddToBag: (drinkName: string) => void;
  caughtBugs: string[];
}

export default function BestSellers({ onScrollToSection, onAddToBag, caughtBugs }: BestSellersProps) {
  const isAwarded = caughtBugs.length === 3;

  const sellers = [
    {
      id: "vanilla-cloud",
      name: "Vanilla Cloud Latte",
      price: 5.60,
      image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=400&auto=format&fit=crop",
      isHot: true,
    },
    {
      id: "caramel-brulee",
      name: "Caramel Brûlée Latte",
      price: 5.90,
      image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=400&auto=format&fit=crop",
      isHot: false,
    },
    {
      id: "strawberry-matcha",
      name: "Strawberry Matcha",
      price: 6.20,
      image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?q=80&w=400&auto=format&fit=crop",
      isHot: false,
    },
    {
      id: "tiramisu-iced",
      name: "Tiramisu Iced Latte",
      price: 6.00,
      image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=400&auto=format&fit=crop",
      isHot: true,
    },
  ];

  return (
    <section id="best-sellers" className="py-20 px-6 md:px-12 bg-beige-warm relative overflow-hidden">
      {/* Tiny design accent */}
      <div className="absolute top-[-10%] right-[30%] w-72 h-72 bg-blush/15 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Top Header Row */}
        <div className="flex flex-row items-center justify-between mb-12" id="best-sellers-header">
          <div className="text-start">
            <span className="font-mono text-[10px] uppercase tracking-widest text-latte font-bold block mb-2">
              Baked & Brewed Favorites
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-espresso tracking-tight flex items-center gap-2">
              Best Sellers <span className="text-accent-pink">🌿</span>
            </h2>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onScrollToSection("menu")}
            className="bg-white-soft hover:bg-cream text-espresso text-xs font-mono uppercase tracking-widest border border-blush/45 px-5 py-3 rounded-full shadow-sm transition-all duration-300"
          >
            View Full Menu
          </motion.button>
        </div>

        {/* Sellers Grid (4 cards) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {sellers.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              onClick={() => onAddToBag(item.name)}
              className="bg-white-soft rounded-[1.8rem] p-3 sm:p-4 border border-blush/20 shadow-sm flex flex-col justify-between group cursor-pointer relative"
              id={`best-seller-${item.id}`}
            >
              {/* Image box */}
              <div className="relative aspect-square rounded-[1.4rem] overflow-hidden mb-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {item.isHot && (
                  <span className="absolute top-2 left-2 bg-accent-pink text-white-soft font-mono text-[8px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded-full shadow-sm">
                    Hot Deal
                  </span>
                )}

                {/* Micro hover icon indicator */}
                <div className="absolute inset-0 bg-espresso/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-9 h-9 rounded-full bg-white-soft text-espresso flex items-center justify-center shadow-lg">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Text detail */}
              <div className="text-start px-1 mb-2">
                <h3 className="font-serif text-sm sm:text-base font-bold text-espresso leading-snug group-hover:text-accent-pink transition-colors duration-300 truncate">
                  {item.name}
                </h3>
                <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                  {isAwarded ? (
                    <>
                      <span className="font-mono text-xs text-latte font-medium line-through">
                        ${item.price.toFixed(2)}
                      </span>
                      <span className="font-mono text-xs sm:text-sm text-emerald-700 font-bold">
                        ${(item.price * 0.85).toFixed(2)}
                      </span>
                      <span className="text-[9px] bg-[#EBF3EB] text-emerald-800 font-bold px-1.5 py-0.5 rounded-md scale-95 border border-emerald-200">
                        -15%
                      </span>
                    </>
                  ) : (
                    <span className="font-mono text-xs sm:text-sm text-latte font-medium block">
                      ${item.price.toFixed(2)}
                    </span>
                  )}
                </div>
              </div>

              {/* Add to drawer trigger helper info */}
              <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-emerald-50 border border-emerald-200 text-emerald-800 text-[9px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-md flex items-center gap-0.5 pointer-events-none">
                <Coffee className="w-2.5 h-2.5" />
                <span>Quick Add</span>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
