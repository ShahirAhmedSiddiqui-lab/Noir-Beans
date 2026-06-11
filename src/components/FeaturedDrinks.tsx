import { useState } from "react";
import { motion } from "motion/react";
import { Heart, Plus, Check, Coffee, Sparkles } from "lucide-react";
import BugItem from "./BugItem";

interface DrinksProps {
  caughtBugs: string[];
  onCatchBug: (id: string) => void;
  onAddToBag: (drinkName: string) => void;
  onOpenMenu: () => void;
}

export default function FeaturedDrinks({ caughtBugs, onCatchBug, onAddToBag, onOpenMenu }: DrinksProps) {
  const [faved, setFaved] = useState<string[]>([]);
  const [addedDirect, setAddedDirect] = useState<string[]>([]);

  const featuredDrinks = [
    {
      id: "rose-cream",
      name: "Rose Cream Cappuccino",
      description: "Floral, creamy & oh-so-soft.",
      price: 6.20,
      image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=600&auto=format&fit=crop",
      badge: "Floral Accent",
    },
    {
      id: "honey-oat",
      name: "Honey Oat Latte",
      description: "Smooth, nutty & naturally sweet.",
      price: 5.80,
      image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=600&auto=format&fit=crop",
      badge: "In Season",
    },
    {
      id: "pistachio-mocha",
      name: "Pistachio Mocha",
      description: "Rich chocolate with a pistachio twist.",
      price: 6.50,
      image: "https://images.unsplash.com/photo-1534778101976-62847782c213?q=80&w=600&auto=format&fit=crop",
      badge: "Matcha-Infused",
    },
  ];

  const toggleFavorite = (id: string) => {
    setFaved((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const handleAddClick = (drinkName: string, id: string) => {
    onAddToBag(drinkName);
    setAddedDirect((prev) => [...prev, id]);
    setTimeout(() => {
      setAddedDirect((prev) => prev.filter((item) => item !== id));
    }, 1500);
  };

  return (
    <section id="menu" className="py-24 px-6 md:px-12 bg-white-soft relative overflow-hidden">
      {/* Background Soft Pink Swirl Decorative */}
      <div className="absolute bottom-[5%] left-[2%] w-[35%] h-[35%] bg-blush/25 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Title Grid */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 text-start">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#E69D8A] font-bold block mb-3">
              Featured Drinks
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-espresso tracking-tight">
              Sip into something beautiful. <span className="text-accent-pink font-sans text-2xl lg:text-3.5xl">✿</span>
            </h2>
          </div>
          <p className="text-sm text-latte max-w-sm mt-4 md:mt-0 font-normal leading-relaxed">
            Every drink is curated with organic flower infusions, double-shot espresso, and silky milk textures designed for slow sipping.
          </p>
        </div>

        {/* Ladybug (Lily) container - resting on the left of featured cards */}
        {!caughtBugs.includes("Lily") && (
          <div className="relative h-1 w-full">
            <BugItem
              id="Lily"
              name="Lily"
              emoji="🐞"
              funFact="She loves sitting on fresh mint garnishes and sipping edible rose toppings."
              isCaught={false}
              onCatch={() => onCatchBug("Lily")}
              className="bottom-4 left-[2%] sm:left-[8%] md:left-[10%] lg:left-[-1%]"
            />
          </div>
        )}

        {/* Drink Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-8 mb-12">
          {featuredDrinks.map((drink, idx) => {
            const isFaved = faved.includes(drink.id);
            const isAdded = addedDirect.includes(drink.id);

            return (
              <motion.div
                key={drink.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                whileHover={{ y: -6 }}
                className="bg-cream rounded-[2.5rem] overflow-hidden border border-blush/20 shadow-md flex flex-col justify-between group h-full relative"
                id={`featured-${drink.id}`}
              >
                {/* Image Section */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={drink.image}
                    alt={drink.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-[1.06]"
                    referrerPolicy="no-referrer"
                  />

                  {/* Badge */}
                  {drink.badge && (
                    <span className="absolute top-4 left-4 bg-[#FAF6F0]/90 backdrop-blur-sm text-espresso font-mono text-[9px] uppercase tracking-widest font-semibold px-3 py-1 rounded-full border border-blush/30">
                      {drink.badge}
                    </span>
                  )}

                  {/* Favorite absolute button */}
                  <button
                    onClick={() => toggleFavorite(drink.id)}
                    className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#FAF6F0]/85 backdrop-blur-sm flex items-center justify-center border border-blush/20 text-espresso/70 hover:text-red-500 hover:bg-white-soft transition-all duration-300"
                    aria-label={`Add ${drink.name} to favorites`}
                  >
                    <Heart
                      className={`w-4 h-4 transition-transform duration-300 ${
                        isFaved ? "fill-red-500 text-red-500 scale-110" : "text-espresso/70"
                      }`}
                    />
                  </button>
                </div>

                {/* Content Section */}
                <div className="p-6 sm:p-8 flex flex-col justify-between flex-grow">
                  <div className="text-start mb-6">
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-espresso mb-2 group-hover:text-accent-pink transition-colors duration-300">
                      {drink.name}
                    </h3>
                    <p className="text-sm text-latte">{drink.description}</p>
                  </div>

                  {/* Footer of Card with price and add button */}
                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex items-center gap-2">
                      {caughtBugs.length === 3 ? (
                        <>
                          <span className="font-mono text-sm text-latte line-through">${drink.price.toFixed(2)}</span>
                          <span className="font-mono text-lg font-bold text-emerald-700 font-bold animate-pulse">
                            ${(drink.price * 0.85).toFixed(2)}
                          </span>
                        </>
                      ) : (
                        <span className="font-mono text-base font-bold text-espresso">${drink.price.toFixed(2)}</span>
                      )}
                    </div>
                    
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleAddClick(drink.name, drink.id)}
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isAdded
                          ? "bg-emerald-600 text-white-soft scale-105"
                          : "bg-accent-pink/80 hover:bg-accent-pink text-white-soft shadow-inner"
                      }`}
                      aria-label={`Order ${drink.name}`}
                    >
                      {isAdded ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                    </motion.button>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* View Full Menu CTA block */}
        <div className="flex justify-center mt-6">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onOpenMenu}
            className="flex items-center gap-2 bg-espresso hover:bg-espresso/95 text-white-soft px-8 py-4 rounded-full text-xs font-mono uppercase tracking-[0.2em] font-bold shadow-lg shadow-espresso/10 transition-transform duration-300 relative overflow-hidden group"
          >
            <Coffee className="w-4 h-4 text-accent-pink transition-transform duration-300 group-hover:rotate-12" />
            <span>View Full Menu ✦</span>
          </motion.button>
        </div>

      </div>
    </section>
  );
}
