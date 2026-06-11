import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Coffee, ChevronRight, Minimize2, Maximize2, ShoppingCart, Trash2, X, AlertCircle, Trophy, Copy, Check, Sparkles } from "lucide-react";
import Lenis from "lenis";

// Components
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import FeaturedDrinks from "./components/FeaturedDrinks";
import AboutModal from "./components/AboutModal";
import MenuModal from "./components/MenuModal";
import BugGame from "./components/BugGame";
import BestSellers from "./components/BestSellers";
import Gallery from "./components/Gallery";
import Rewards from "./components/Rewards";
import VisitUs from "./components/VisitUs";
import Footer from "./components/Footer";
import latteArtImg from "./assets/images/latte_art_cup_1781202418293.jpg";
import croissantImg from "./assets/images/rose_croissant_1781202440874.jpg";
import cafeInteriorImg from "./assets/images/cafe_interior_1781202466525.jpg";
import cafeStorefrontImg from "./assets/images/cafe_storefront_1781202484812.jpg";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [caughtBugs, setCaughtBugs] = useState<string[]>([]);
  const [isTrackerCollapsed, setIsTrackerCollapsed] = useState(false);
  const [justCaught, setJustCaught] = useState<string | null>(null);
  const [showRewardModal, setShowRewardModal] = useState(false);
  const [copiedPromo, setCopiedPromo] = useState(false);

  // Lifted modal and drawer states
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);
  const [isMenuModalOpen, setIsMenuModalOpen] = useState(false);

  // Ref to hold Lenis instance
  const lenisRef = useRef<Lenis | null>(null);

  // Loading Screen State
  const [isLoading, setIsLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);

  // Shopping Bag State
  const [bagItems, setBagItems] = useState<{ name: string; price: number; quantity: number }[]>([]);
  const [showBagDrawer, setShowBagDrawer] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(false);
  const [promoError, setPromoError] = useState("");
  const [checkoutStep, setCheckoutStep] = useState<"bag" | "confirmed">("bag");

  const TOTAL_BUGS = 3;

  const ASSETS = {
    latteArt: latteArtImg,
    croissant: croissantImg,
    interior: cafeInteriorImg,
    storefront: cafeStorefrontImg,
  };

  // Lenis Heavy Inertial Smooth Scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 1.6,
    });
    lenisRef.current = lenis;

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Sync scroll locking state on any open overlay
  const anyOverlayOpen = isAboutModalOpen || isMenuModalOpen || showBagDrawer || showRewardModal || isLoading;

  useEffect(() => {
    if (anyOverlayOpen) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
      lenisRef.current?.stop();
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      lenisRef.current?.start();
    }
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [anyOverlayOpen]);

  // Progressive Loading Screen Timer
  useEffect(() => {
    const interval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsLoading(false);
          }, 450); // Generous fade transition cushion
          return 100;
        }
        // Increases by cozy custom increments so it takes ~2.2 seconds to load beautifully
        const increment = Math.floor(Math.random() * 5) + 3;
        return Math.min(prev + increment, 100);
      });
    }, 110);

    return () => clearInterval(interval);
  }, []);

  // Scroll handler for respective coordinate jumps
  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Detect active section on scroll to illuminate header dots
  useEffect(() => {
    const sections = ["home", "menu", "story", "locations", "rewards", "gallery", "visit"];
    const handleScrollDetect = () => {
      const scrollPos = window.scrollY + 180;
      for (const sect of sections) {
        const el = document.getElementById(sect);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sect);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScrollDetect);
    return () => window.removeEventListener("scroll", handleScrollDetect);
  }, []);

  // Bug Click Callback Function
  const handleCatchBug = (bugId: string) => {
    if (!caughtBugs.includes(bugId)) {
      const updated = [...caughtBugs, bugId];
      setCaughtBugs(updated);
      setJustCaught(bugId);
      setTimeout(() => {
        setJustCaught(null);
      }, 3000);

      // Trigger global modal immediately when all bugs are caught
      if (updated.length === TOTAL_BUGS) {
        setTimeout(() => {
          setShowRewardModal(true);
        }, 1200); // Elegant short delay after individual catch toast
      }
    }
  };

  const handleResetBugs = () => {
    setCaughtBugs([]);
    setShowRewardModal(false);
    setCopiedPromo(false);
  };

  // Shopping Bag Methods
  const handleAddToBag = (drinkName: string) => {
    // Parse price mapping based on items
    let price = 5.8;
    if (drinkName.includes("Rose")) price = 6.2;
    if (drinkName.includes("Pistachio")) price = 6.5;
    if (drinkName.includes("Vanilla")) price = 5.6;
    if (drinkName.includes("Caramel")) price = 5.9;
    if (drinkName.includes("Strawberry")) price = 6.2;
    if (drinkName.includes("Tiramisu")) price = 6.0;

    setBagItems((prev) => {
      const existing = prev.find((item) => item.name === drinkName);
      if (existing) {
        return prev.map((item) =>
          item.name === drinkName ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { name: drinkName, price, quantity: 1 }];
    });

    // Automatically reveal the bag drawer to provide amazing feedback loop!
    setShowBagDrawer(true);
  };

  const handleRemoveFromBag = (name: string) => {
    setBagItems((prev) => prev.filter((item) => item.name !== name));
  };

  const handleQtyChange = (name: string, amt: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.name === name ? { ...item, quantity: Math.max(1, item.quantity + amt) } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === "BUGS15") {
      setAppliedPromo(true);
      setPromoError("");
    } else {
      setPromoError("Invalid code! Try searching for our friendly bugs around the page.");
    }
  };

  // Calculations
  const subtotal = bagItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discount = appliedPromo ? subtotal * 0.15 : 0;
  const delivery = subtotal > 15 ? 0 : subtotal > 0 ? 3.0 : 0;
  const finalTotal = subtotal - discount + delivery;

  return (
    <div className="bg-cream min-h-screen text-espresso font-sans selection:bg-blush select-none relative">
      
      {/* COZY CAFE LOADING OVERLAY */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
            className="fixed inset-0 z-[10000] bg-[#FCFAF6] flex flex-col items-center justify-center text-espresso select-none cursor-default"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex flex-col items-center text-center max-w-sm px-6"
            >
              {/* Elegant floating coffee cup and steam element */}
              <div className="relative mb-8 h-12 w-12 flex items-center justify-center">
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                  className="text-4xl select-none"
                >
                  ☕
                </motion.div>
                <div className="absolute top-[-10px] left-1/2 -translate-x-1/2 flex gap-1 justify-center w-full">
                  <motion.span
                    animate={{ opacity: [0, 1, 0], y: [0, -12, -20], scale: [0.8, 1.1, 0.9] }}
                    transition={{ repeat: Infinity, duration: 1.5, delay: 0.1 }}
                    className="w-[2px] h-3.5 bg-[#E69D8A]/50 rounded-full"
                  />
                  <motion.span
                    animate={{ opacity: [0, 1, 0], y: [0, -15, -24], scale: [0.8, 1.1, 0.9] }}
                    transition={{ repeat: Infinity, duration: 1.8, delay: 0.4 }}
                    className="w-[2px] h-4.5 bg-[#E69D8A]/65 rounded-full"
                  />
                  <motion.span
                    animate={{ opacity: [0, 1, 0], y: [0, -11, -18], scale: [0.8, 1.1, 0.9] }}
                    transition={{ repeat: Infinity, duration: 1.4, delay: 0.7 }}
                    className="w-[2px] h-3 bg-[#E69D8A]/55 rounded-full"
                  />
                </div>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-espresso mb-1 tracking-tight">
                Noir Beans
              </h2>
              <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-[#E69D8A] font-extrabold mb-8 block">
                Soft Coffee. Sweet Moments.
              </span>

              {/* Minimal bar loading indicator */}
              <div className="w-56 h-[3px] bg-[#E99D8B]/15 rounded-full overflow-hidden relative mb-4">
                <motion.div
                  className="h-full bg-[#E99D8B]"
                  style={{ width: `${Math.min(loadingProgress, 100)}%` }}
                />
              </div>

              <div className="flex items-center gap-1.5 text-latte font-mono text-[11px] font-bold">
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                  className="text-[#E99D8B] text-xs font-normal"
                >
                  ✦
                </motion.span>
                <span>Brewing your experience... {Math.min(loadingProgress, 100)}%</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header Panel */}
      <Header
        onScrollToSection={handleScrollToSection}
        activeSection={activeSection}
        onOpenCart={() => {
          setCheckoutStep("bag");
          setShowBagDrawer(true);
        }}
        cartCount={bagItems.reduce((sum, item) => sum + item.quantity, 0)}
      />

      {/* Main Single-Scroll Body elements */}
      <main className="relative">
        
        {/* HERO SECTION */}
        <Hero
          onScrollToSection={handleScrollToSection}
          latteArtImg={ASSETS.latteArt}
          croissantImg={ASSETS.croissant}
        />

        {/* ABOUT OUR STORY SECTION */}
        <About cafeInteriorImg={ASSETS.interior} onOpenAbout={() => setIsAboutModalOpen(true)} />

        {/* FEATURED DRINKS GRID */}
        <FeaturedDrinks
          caughtBugs={caughtBugs}
          onCatchBug={handleCatchBug}
          onAddToBag={handleAddToBag}
          onOpenMenu={() => setIsMenuModalOpen(true)}
        />

        {/* INTERACTIVE BUG GAME BANNER */}
        <BugGame
          caughtBugs={caughtBugs}
          totalBugsCount={TOTAL_BUGS}
          onResetGame={handleResetBugs}
          onCatchBug={handleCatchBug}
          onScrollToSection={handleScrollToSection}
        />

        {/* BEST SELLERS QUICK SELECTION */}
        <BestSellers
          onScrollToSection={handleScrollToSection}
          onAddToBag={handleAddToBag}
          caughtBugs={caughtBugs}
        />

        {/* COZY CAFE GALLERY BENTO GRID WITH PISTACHIO INTEGRATED */}
        <Gallery caughtBugs={caughtBugs} onCatchBug={handleCatchBug} />

        {/* REWARDS SYSTEM & FLIPPING CLUB PASS */}
        <Rewards caughtBugs={caughtBugs} onCatchBug={handleCatchBug} />

        {/* RESERVATION SCHEDULER & OPENING HOURS TABLE WITH STOREFRONT */}
        <div id="visit">
          <VisitUs cafeStorefrontImg={ASSETS.storefront} />
        </div>

      </main>

      {/* FOOTER & NEWSLETTER BLOCK */}
      <Footer onScrollToSection={handleScrollToSection} />

      {/* FLOATING CUTE BUG HUNTER PROGRESS STATUS CARD (Free Position Draggable) */}
      <AnimatePresence>
        {(!isTrackerCollapsed || caughtBugs.length < TOTAL_BUGS) && (
          <motion.div
            drag
            dragMomentum={false}
            dragElastic={0.15}
            whileDrag={{ scale: 1.05 }}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            id="bug-tracker-float"
            className={`fixed right-4 bottom-24 sm:right-6 sm:bottom-28 z-40 bg-white-soft/95 backdrop-blur-md rounded-2xl border-2 border-blush/65 p-3.5 shadow-xl flex flex-col items-center select-none cursor-grab active:cursor-grabbing border-[#FAF6F0] touch-none transition-shadow duration-200 hover:shadow-2xl ${
              isTrackerCollapsed ? "w-[125px] h-[58px] justify-center" : "w-[180px] h-auto gap-2"
            }`}
          >
            {isTrackerCollapsed ? (
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  setIsTrackerCollapsed(false);
                }}
                className="flex items-center gap-2 cursor-pointer w-full justify-center text-espresso py-0.5"
                title="Click or tap to expand"
              >
                <span className="text-base leading-none">🐞</span>
                <span className="font-mono text-xs font-bold leading-none select-none">
                  {caughtBugs.length} / {TOTAL_BUGS}
                </span>
                <Maximize2 className="w-3.5 h-3.5 text-latte ml-1 shrink-0 pointer-events-none" />
              </div>
            ) : (
              <>
                {/* Collapse button header */}
                <div className="flex justify-between items-center w-full border-b border-blush/10 pb-1.5 mb-0.5">
                  <span className="font-serif text-[11px] font-bold text-espresso leading-none">
                    Bugs Caught
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsTrackerCollapsed(true);
                    }}
                    className="text-latte hover:text-espresso p-0.5 shrink-0 pointer-events-auto"
                    title="Minimize Tracker"
                  >
                    <Minimize2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="text-2xl font-mono font-bold text-espresso my-0.5 leading-none">
                  {caughtBugs.length} / {TOTAL_BUGS}
                </div>
                <span className="text-[10px] text-latte leading-tight font-normal">
                  {caughtBugs.length === TOTAL_BUGS
                    ? "✨ Code BUGS15 active!"
                    : "Find 3 cute bugs hiding around!"}
                </span>

                {/* Bug profiles status badges */}
                <div className="flex gap-2.5 mt-1 border-t border-blush/5 pt-2 w-full justify-center">
                  {[
                    { id: "Lily", emoji: "🐞" },
                    { id: "Beanie", emoji: "🐝" },
                    { id: "Pistachio", emoji: "🐛" },
                  ].map((b) => (
                    <span
                      key={b.id}
                      className={`text-lg transition-all duration-300 ${
                        caughtBugs.includes(b.id)
                          ? "opacity-100 scale-110 drop-shadow-sm filter grayscale-0"
                          : "opacity-25 grayscale scale-90"
                      }`}
                      title={b.id}
                    >
                      {b.emoji}
                    </span>
                  ))}
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* CUTE TOAST NOTIFICATION WHEN RECENTLY CAPTURING A BUG */}
      <AnimatePresence>
        {justCaught && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.9 }}
            className="fixed inset-x-4 bottom-6 mx-auto max-w-xs z-50 bg-[#EBF3EB] border-2 border-emerald-400 p-4 rounded-2xl shadow-2xl flex items-center gap-3.5"
            id="bug-caught-toast"
          >
            <div className="text-3xl animate-bounce">
              {justCaught === "Lily" ? "🐞" : justCaught === "Beanie" ? "🐝" : "🐛"}
            </div>
            <div className="flex flex-col text-start">
              <span className="font-serif text-sm font-bold text-espresso">
                You caught {justCaught}! 🎉
              </span>
              <span className="text-[11px] text-latte">
                Progress: {caughtBugs.length} / {TOTAL_BUGS} found!
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SHOPPING BAG DRAWER OVERLAY */}
      <AnimatePresence>
        {showBagDrawer && (
          <div
            className="fixed inset-0 z-50 bg-espresso/60 backdrop-blur-sm flex justify-end"
            onClick={() => setShowBagDrawer(false)}
            id="shopping-cart-backdrop"
            data-lenis-prevent
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.35 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-cream w-full max-w-md h-full shadow-2xl flex flex-col justify-between p-6 sm:p-8 relative"
              data-lenis-prevent
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-blush/20 pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <Coffee className="w-5 h-5 text-accent-pink" />
                  <h3 className="font-serif text-lg font-bold text-espresso">
                    Your Coffee Choice
                  </h3>
                </div>
                <button
                  onClick={() => setShowBagDrawer(false)}
                  className="text-espresso hover:text-accent-pink p-1"
                  aria-label="Close Bag"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {checkoutStep === "bag" ? (
                <>
                  {/* Cart Items list scrollable */}
                  <div className="flex-grow overflow-y-auto pr-1 flex flex-col gap-4">
                    {bagItems.length === 0 ? (
                      <div className="flex flex-col items-center justify-center h-full gap-2 py-10 opacity-60">
                        <span className="text-3xl">☕</span>
                        <p className="font-serif text-sm italic text-latte">Your coffee bag is completely empty.</p>
                        <button
                          onClick={() => {
                            setShowBagDrawer(false);
                            handleScrollToSection("menu");
                          }}
                          className="mt-4 text-xs font-mono uppercase tracking-widest text-accent-pink hover:underline"
                        >
                          Find Some Drinks
                        </button>
                      </div>
                    ) : (
                      bagItems.map((item) => (
                        <div
                          key={item.name}
                          className="flex items-center justify-between bg-white-soft p-4 rounded-2xl border border-blush/10 shadow-sm gap-2"
                        >
                          <div className="text-start flex-1 min-w-[120px]">
                            <h4 className="font-serif text-sm font-bold text-espresso">
                              {item.name}
                            </h4>
                            <span className="font-mono text-xs text-latte font-normal mt-0.5 block">
                              ${item.price.toFixed(2)} each
                            </span>
                          </div>

                          {/* Qty count control row */}
                          <div className="flex items-center gap-2.5 bg-cream px-2 py-1.5 rounded-full border border-blush/25 select-none shrink-0">
                            <button
                              onClick={() => handleQtyChange(item.name, -1)}
                              className="w-5 h-5 rounded-full font-bold text-[13px] hover:text-accent-pink flex items-center justify-center leading-none"
                            >
                              -
                            </button>
                            <span className="font-mono text-xs font-bold text-espresso w-4 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => handleQtyChange(item.name, 1)}
                              className="w-5 h-5 rounded-full font-bold text-[13px] hover:text-accent-pink flex items-center justify-center leading-none"
                            >
                              +
                            </button>
                          </div>

                          {/* Delete trash button */}
                          <button
                            onClick={() => handleRemoveFromBag(item.name)}
                            className="text-latte hover:text-red-500 transition-colors p-1.5.5 shrink-0"
                            title="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Calculations & checkout footer form */}
                  {bagItems.length > 0 && (
                    <div className="border-t border-blush/20 pt-4 mt-4 flex flex-col gap-4">
                      
                      {/* Promo voucher coupon input */}
                      <div className="flex gap-1.5">
                        <input
                          type="text"
                          value={promoCode}
                          onChange={(e) => setPromoCode(e.target.value)}
                          placeholder="PROMO CODE (e.g. BUGS15)"
                          className="bg-white-soft border border-blush/40 text-xs tracking-widest text-espresso font-mono uppercase rounded-full pl-4 py-2.5 flex-1 focus:outline-none"
                          disabled={appliedPromo}
                        />
                        <button
                          onClick={handleApplyPromo}
                          className="bg-espresso hover:bg-espresso/90 text-white-soft text-[10px] font-mono uppercase tracking-widest px-4.5 py-2.5 rounded-full transition-colors font-semibold shrink-0"
                          disabled={appliedPromo}
                        >
                          {appliedPromo ? "Applied" : "Apply"}
                        </button>
                      </div>

                      {promoError && (
                        <div className="text-[10px] text-red-500 font-mono flex items-center gap-1 pl-1">
                          <AlertCircle className="w-3 h-3 text-red-500" />
                          <span>{promoError}</span>
                        </div>
                      )}

                      {/* Summary prices table detail */}
                      <div className="flex flex-col gap-1.5 font-mono text-xs border-b border-blush/10 pb-3">
                        <div className="flex justify-between text-latte">
                          <span>Subtotal:</span>
                          <span>${subtotal.toFixed(2)}</span>
                        </div>
                        {appliedPromo && (
                          <div className="flex justify-between text-emerald-700 font-semibold">
                            <span>15% Bugs Discount:</span>
                            <span>-${discount.toFixed(2)}</span>
                          </div>
                        )}
                        <div className="flex justify-between text-latte">
                          <span>Pickup Delivery:</span>
                          <span>{delivery === 0 ? "FREE" : `$${delivery.toFixed(2)}`}</span>
                        </div>
                        <div className="flex justify-between text-espresso font-bold text-sm border-t border-blush/15 pt-2 mt-1.5">
                          <span className="font-serif">Voucher Total Estimation:</span>
                          <span>${finalTotal.toFixed(2)}</span>
                        </div>
                      </div>

                      {/* Checkout button trigger */}
                      <motion.button
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setCheckoutStep("confirmed")}
                        className="bg-[#E99D8B] hover:bg-[#DE8672] text-white-soft font-mono uppercase text-xs tracking-widest py-4 rounded-full shadow-lg transition-colors font-bold w-full"
                      >
                        Place simulated Order
                      </motion.button>
                      <span className="text-[9px] text-latte font-normal italic text-center">
                        *This is a beautiful simulated shopping workflow. Enjoy your warm coffee crumbs!
                      </span>
                    </div>
                  )}
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center my-auto text-center p-6 bg-[#EBF3EB] border border-emerald-300 rounded-[2.5rem]"
                >
                  <span className="text-4xl mb-4">🥐☕✨</span>
                  <h4 className="font-serif text-xl font-bold text-espresso mb-2">
                    Cup Brew is Ordered!
                  </h4>
                  <p className="text-xs text-latte leading-relaxed mb-6">
                    Our baristas are steaming up your oat milks and dusting pink rose petals! Meet us at the counter on schedule.
                  </p>

                  <div className="font-mono text-[10px] text-emerald-800 bg-white-soft/80 border border-emerald-200 py-3 px-4 rounded-2xl w-full flex flex-col gap-1 text-center">
                    <span className="uppercase font-bold tracking-wider mb-1 block">Your Mobile Ticket</span>
                    <div>TICKET ID: #NB-{Math.floor(Math.random() * 9000) + 1000}</div>
                    <div>ITEMS: {bagItems.length} specialty brew(s)</div>
                    <div>EST. SUB: ${finalTotal.toFixed(2)}</div>
                  </div>

                  <button
                    onClick={() => {
                      setCheckoutStep("bag");
                      setShowBagDrawer(false);
                      setPromoCode("");
                      setAppliedPromo(false);
                    }}
                    className="mt-8 bg-espresso hover:bg-espresso/90 text-white-soft text-[10px] font-mono uppercase tracking-widest px-6 py-3 rounded-full shadow-md transition-colors font-semibold"
                  >
                    Close
                  </button>
                </motion.div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* CELEBRATORY FULL-VIEWPORT CHALLENGE COMPLETION REWARD POPUP OVERLAY */}
      <AnimatePresence>
        {showRewardModal && (
          <div
            className="fixed inset-0 z-50 bg-espresso/70 backdrop-blur-md flex items-center justify-center p-4 select-none"
            onClick={() => setShowRewardModal(false)}
            id="rewards-celebration-backdrop"
            data-lenis-prevent
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ type: "spring", damping: 25, stiffness: 180 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white-soft rounded-[2.5rem] border-4 border-[#A8BD9A]/50 shadow-2xl flex flex-col justify-center items-center p-8 sm:p-10 max-w-lg w-full text-center relative overflow-hidden"
            >
              {/* Corner sparkles decoration */}
              <div className="absolute top-8 left-8 text-emerald-800 opacity-20 animate-pulse text-xl">✦</div>
              <div className="absolute bottom-8 right-8 text-emerald-800 opacity-25 animate-bounce text-2xl">✿</div>
              <div className="absolute top-6 right-16 text-yellow-400 text-lg animate-ping">✦</div>
              <div className="absolute bottom-10 left-12 text-yellow-400 text-lg animate-ping">✦</div>

              {/* Close Button top-right */}
              <button
                onClick={() => setShowRewardModal(false)}
                className="absolute top-5 right-5 text-latte hover:text-espresso p-1.5 hover:bg-cream/40 rounded-full transition-colors"
                aria-label="Close reward card"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Trophy Seal Badge */}
              <div className="w-16 h-16 rounded-full bg-[#EBF3EB] flex items-center justify-center mb-5 border-2 border-[#A8BD9A]/30 shadow-inner">
                <Trophy className="w-8 h-8 text-emerald-800" />
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-espresso mb-3 leading-tight">
                You found them all! <span className="text-accent-pink">🏆</span>
              </h3>
              <p className="text-xs sm:text-sm font-sans text-latte leading-relaxed max-w-sm mb-6 font-normal">
                Our little insect friends are resting happily back in the garden. Enjoy a treats-filled discount on your next online menu collection:
              </p>

              {/* Reward Coupon Ticket */}
              <div className="bg-[#FCFAF6] border-2 border-dashed border-[#A8BD9A]/30 rounded-2xl px-6 py-5 sm:px-8 sm:py-6 mb-7 flex flex-col items-center relative shadow-sm w-full max-w-[320px]">
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#E99D8B] font-bold mb-1 block">
                  Noir Beans Rewards
                </span>
                <span className="text-3xl sm:text-4xl font-serif text-espresso font-bold mb-3 block">
                  15% OFF
                </span>
                
                <div className="flex items-center gap-2 bg-pink-50 border border-blush/35 px-4 py-2 rounded-xl relative">
                  <span className="font-mono text-xs font-bold text-espresso tracking-widest">
                    BUGS15
                  </span>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText("BUGS15");
                      setCopiedPromo(true);
                      setTimeout(() => setCopiedPromo(false), 2000);
                    }}
                    className="text-espresso hover:text-accent-pink transition-colors p-0.5"
                    title="Copy Code"
                  >
                    {copiedPromo ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Copy className="w-4 h-4 text-[#E69D8A]" />
                    )}
                  </button>
                </div>
                {copiedPromo && (
                  <span className="text-[10px] text-emerald-700 font-mono font-bold mt-2 animate-bounce block">
                    Code copied successfully!
                  </span>
                )}
              </div>

              {/* Claim My Treat Scroll To Menu CTA */}
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  setShowRewardModal(false);
                  setAppliedPromo(true);
                  setPromoCode("BUGS15");
                  handleScrollToSection("menu");
                }}
                className="bg-espresso text-white-soft text-xs font-mono uppercase tracking-widest px-8 py-4 rounded-full flex items-center justify-center gap-2 hover:bg-espresso/90 transition-colors shadow-lg w-full max-w-[260px] font-semibold"
              >
                <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
                <span>Yay! Claim My Treat</span>
              </motion.button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* LIFTED DYNAMIC POPUP MODALS */}
      <AboutModal
        isOpen={isAboutModalOpen}
        onClose={() => setIsAboutModalOpen(false)}
        cafeInteriorImg={ASSETS.interior}
      />

      <MenuModal
        isOpen={isMenuModalOpen}
        onClose={() => setIsMenuModalOpen(false)}
        caughtBugs={caughtBugs}
        onAddToBag={handleAddToBag}
      />

    </div>
  );
}
