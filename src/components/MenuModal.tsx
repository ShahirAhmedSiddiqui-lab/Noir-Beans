import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Heart, Plus, Check, Star, Coffee, Leaf, Cake, Sparkles } from "lucide-react";

interface MenuModalProps {
  isOpen: boolean;
  onClose: () => void;
  caughtBugs: string[];
  onAddToBag: (drinkName: string) => void;
}

export default function MenuModal({ isOpen, onClose, caughtBugs, onAddToBag }: MenuModalProps) {
  const isAwarded = caughtBugs.length === 3;
  const [activeCategory, setActiveCategory] = useState<"coffee" | "floral" | "matcha" | "bakery">("coffee");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [addedItemName, setAddedItemName] = useState<string | null>(null);

  const menuCategories = [
    { id: "coffee", label: "Specialty Coffe", Icon: Coffee },
    { id: "floral", label: "Floral Steam", Icon: Sparkles },
    { id: "matcha", label: "Matcha & Tea", Icon: Leaf },
    { id: "bakery", label: "Sweet Bakery", Icon: Cake },
  ];

  const fullMenuItems = [
    // Coffe category
    {
      id: "rose-capp",
      category: "coffee",
      name: "Rose Cream Cappuccino",
      description: "Made with delicate house-simmered botanical organic rose syrup, organic double-shot espresso, and fluffy milk foam.",
      price: 6.20,
      badge: "Signature",
      notes: "Scented, Velvety, Floral",
    },
    {
      id: "honey-oat",
      category: "coffee",
      name: "Honey Oat Latte",
      description: "Slowly micro-foamed oat milk combined with natural sweet honeycomb chunks and low-acidity single estate beans.",
      price: 5.80,
      badge: "In Season",
      notes: "Nutty, Golden Sweet, Soft",
    },
    {
      id: "pistachio-mocha",
      category: "coffee",
      name: "Pistachio Mocha",
      description: "Rich dark cacao with roasted pistachio nut extract, folded together with house espresso shots.",
      price: 6.50,
      badge: "Nutty Infusion",
      notes: "Decadent, Rich Cocoa, Salty Pistachio",
    },
    {
      id: "vanilla-cloud",
      category: "coffee",
      name: "Vanilla Cloud Latte",
      description: "Cold-brewed espresso concentrate poured over cold milk foam, flavored with pure vanilla orchid bean pods.",
      price: 5.60,
      badge: "Best Seller",
      notes: "Dreamy, Cool, Aromatic",
    },
    {
      id: "caramel-brulee",
      category: "coffee",
      name: "Caramel Brûlée Latte",
      description: "Topped with hand-torched sugar crystals and delicious house caramel fudge sauce.",
      price: 5.90,
      badge: "Fan Favorite",
      notes: "Custard, Torched Sugar, Warm Caramel",
    },
    // Floral Steam Category
    {
      id: "sweet-lavender-cort",
      category: "floral",
      name: "Sweet Lavender Cortado",
      description: "A short, robust espresso-forward cup balanced with a small splash of sweet lavender botanical syrup and whole stems.",
      price: 5.20,
      badge: "Botanical",
      notes: "Herbal, Bold, Calming",
    },
    {
      id: "jasmine-milky-mist",
      category: "floral",
      name: "Jasmine Milky Mist",
      description: "Organic jasmine flower infusion steeped with light whole milk and a drop of wildflowers honey.",
      price: 4.90,
      badge: "Botanical Decaf",
      notes: "Creamy Jasmine, Soothing, Light",
    },
    {
      id: "rose-hibiscus-steam",
      category: "floral",
      name: "Rose Hibiscus Steamer",
      description: "Beautiful deep-rose colored hot steamer with organic red rose petals and sour hibiscus essence.",
      price: 5.10,
      badge: "Decaf Delight",
      notes: "Fruity Sweet, Floral, Decadent",
    },
    // Match and Tea Specialty
    {
      id: "strawberry-matcha",
      category: "matcha",
      name: "Strawberry Matcha Latte",
      description: "Pure Japanese Uji ceremonial-grade matcha whisked over fresh strawberry fruit puree and fresh organic milk.",
      price: 6.20,
      badge: "Aesthetic Highlight",
      notes: "Earthy, Fresh Strawberry, Whipped Texture",
    },
    {
      id: "tiramisu-iced",
      category: "matcha",
      name: "Tiramisu Iced Latte",
      description: "Rich espresso folded with creamy mascarpone cheese froth, dirty cocoa powder, and high-grade black tea extract.",
      price: 6.00,
      badge: "Bento Sweet",
      notes: "Mascarpone, Pastry, Cocoa Dust",
    },
    {
      id: "earl-grey-lav",
      category: "matcha",
      name: "Lavender Earl Grey Fox",
      description: "Premium organic bergamot tea leaves micro-infused with slow-steeped organic blue lavender buds.",
      price: 5.50,
      badge: "Pure Botanist",
      notes: "Stately Citrus, Calming Blue",
    },
    // Sweet Bakery
    {
      id: "lavender-scone",
      category: "bakery",
      name: "Lavender Blackberry Scone",
      description: "Crumbly baked butter scone packed with wild purple blackberries and coated in a delicate lavender sugar glaze.",
      price: 4.50,
      badge: "Baked Fresh Daily",
      notes: "Butter Glaze, Flaky, Fruit-rich",
    },
    {
      id: "pistachio-croissant",
      category: "bakery",
      name: "Pistachio Almond Croissant",
      description: "Twice-baked croissant, stuffed to the brim with homemade sweet pistachio pastry cream and sliced almonds.",
      price: 4.80,
      badge: "Morning Treat",
      notes: "Shatteringly Flaky, Rich Pistachio",
    },
    {
      id: "raspberry-cream-roll",
      category: "bakery",
      name: "Raspberry Cream Roll",
      description: "Very soft brioche dough rolled around fresh tangy raspberry compote and organic whipping cheese frosting.",
      price: 5.00,
      badge: "Highly Addictive",
      notes: "Tangy Raspberry, Vanilla Froth, Soft Dough",
    }
  ];

  const filteredItems = fullMenuItems.filter(item => item.category === activeCategory);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  };

  const handleOrder = (name: string) => {
    onAddToBag(name);
    setAddedItemName(name);
    setTimeout(() => {
      setAddedItemName(null);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-espresso/70 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          onClick={onClose}
          id="menu-modal-backdrop"
          data-lenis-prevent
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 30 }}
            transition={{ type: "spring", damping: 25, stiffness: 180 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FCFAF6] rounded-[2.5rem] border-2 border-blush/40 shadow-2xl max-w-3xl w-full text-start relative overflow-hidden my-8"
          >
            {/* Ambient Background Glow */}
            <div className="absolute top-[-10%] left-[20%] w-[50%] h-[30%] bg-blush/20 rounded-full filter blur-[70px] pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[45%] bg-[#E8EFE5]/50 rounded-full filter blur-[90px] pointer-events-none" />

            {/* Header portion */}
            <div className="p-6 sm:p-8 border-b border-blush/10 flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
              <div className="text-start">
                <div className="flex items-center gap-1.5 mb-1.5">
                  <Star className="w-3.5 h-3.5 text-[#E69D8A] fill-[#E69D8A]" />
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#E69D8A] font-bold">
                    Noir Beans Full Catalog
                  </span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-espresso tracking-tight">
                  Our Complete Sip & Baked Menu
                </h3>
                {isAwarded && (
                  <div className="mt-2 inline-flex items-center gap-1.5 bg-[#EBF3EB] border border-emerald-200 rounded-full py-1 px-3 text-emerald-800 text-[10px] font-mono font-bold animate-pulse">
                    <span>🎉 BUGS15 Automatic 15% OFF applied!</span>
                  </div>
                )}
              </div>

              {/* Close Button top-right */}
              <button
                onClick={onClose}
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-cream hover:bg-white-soft flex items-center justify-center text-latte hover:text-espresso shadow-sm transition-colors border border-blush/10"
                aria-label="Close menu window"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Interactive Category Selector Tabs */}
            <div className="px-6 sm:px-8 py-4 bg-[#FCFAF6]/80 backdrop-blur-sm border-b border-blush/8 border-t border-blush/5 relative z-10 flex gap-2.5 overflow-x-auto whitespace-nowrap custom-scrollbar">
              {menuCategories.map((cat) => {
                const isActive = activeCategory === cat.id;
                const CatIcon = cat.Icon;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id as any)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-serif font-bold transition-all duration-300 ${
                      isActive
                        ? "bg-espresso text-white-soft shadow-md scale-103"
                        : "bg-cream hover:bg-white-soft text-latte hover:text-espresso border border-blush/10"
                    }`}
                  >
                    <CatIcon className={`w-3.5 h-3.5 ${isActive ? "text-accent-pink" : "text-latte"}`} />
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Item list container */}
            <div className="p-6 sm:p-8 max-h-[50vh] overflow-y-auto custom-scrollbar relative z-10 min-h-[300px]" data-lenis-prevent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <AnimatePresence mode="popLayout">
                  {filteredItems.map((item, index) => {
                    const originalPrice = item.price;
                    const finalPrice = isAwarded ? originalPrice * 0.85 : originalPrice;
                    const isFaved = favorites.includes(item.id);
                    const isOrdered = addedItemName === item.name;

                    return (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                        className="bg-cream rounded-2.5xl p-5 border border-blush/10 flex flex-col justify-between hover:border-blush/35 transition-all duration-300 relative group"
                      >
                        {/* Favorite button absolute */}
                        <button
                          onClick={() => toggleFavorite(item.id)}
                          className="absolute top-4 right-4 text-espresso/45 hover:text-red-500 transition-colors"
                          aria-label={`Favorite ${item.name}`}
                        >
                          <Heart className={`w-4 h-4 ${isFaved ? "fill-red-500 text-red-500" : ""}`} />
                        </button>

                        <div className="text-start pr-6 flex-grow">
                          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                            {item.badge && (
                              <span className="text-[8px] bg-pink-100/40 text-[#E69D8A] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                                {item.badge}
                              </span>
                            )}
                            <span className="text-[9px] text-[#A8BD9A] font-mono font-bold border border-[#A8BD9A]/30 px-1.5 rounded">
                              {item.notes}
                            </span>
                          </div>

                          <h4 className="font-serif text-sm sm:text-base font-bold text-espresso mb-1 group-hover:text-accent-pink transition-colors">
                            {item.name}
                          </h4>
                          <p className="text-xs text-latte leading-relaxed font-normal mb-4">
                            {item.description}
                          </p>
                        </div>

                        {/* Card bottom: Prices and Add to Bag Button */}
                        <div className="flex items-center justify-between border-t border-blush/5 pt-3 mt-3">
                          <div className="flex items-center gap-1.5">
                            {isAwarded ? (
                              <>
                                <span className="font-mono text-xs text-latte line-through leading-none">
                                  ${originalPrice.toFixed(2)}
                                </span>
                                <span className="font-mono text-sm sm:text-base text-emerald-800 font-extrabold leading-none animate-pulse">
                                  ${finalPrice.toFixed(2)}
                                </span>
                              </>
                            ) : (
                              <span className="font-mono text-sm sm:text-base text-espresso font-bold leading-none">
                                ${originalPrice.toFixed(2)}
                              </span>
                            )}
                          </div>

                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleOrder(item.name)}
                            className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-[10px] font-mono uppercase tracking-widest font-semibold transition-all duration-300 ${
                              isOrdered
                                ? "bg-emerald-600 text-white-soft"
                                : "bg-blush/70 hover:bg-blush text-espresso hover:text-espresso"
                            }`}
                          >
                            {isOrdered ? (
                              <>
                                <Check className="w-3 h-3" />
                                <span>In Bag</span>
                              </>
                            ) : (
                              <>
                                <Plus className="w-3 h-3" />
                                <span>Order Sip</span>
                              </>
                            )}
                          </motion.button>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>

            {/* Footer notice */}
            <div className="p-4 bg-cream/50 text-center border-t border-blush/8">
              <p className="text-[10px] font-normal font-sans text-latte">
                ✦ Noir Beans drinks use freshly milked organic dairy and organic non-dairy substitutes (Oat, Coconut, Almond) at no added premium.
              </p>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
