import { useState, useEffect } from "react";
import { Menu, X, ShoppingBag, Coffee } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  onScrollToSection: (sectionId: string) => void;
  activeSection: string;
  onOpenCart?: () => void;
  cartCount?: number;
}

export default function Header({ onScrollToSection, activeSection, onOpenCart, cartCount = 0 }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "menu", label: "Menu" },
    { id: "story", label: "Our Story" },
    { id: "locations", label: "Locations" },
    { id: "rewards", label: "Rewards" },
    { id: "gallery", label: "Journal" }, // We'll map Journal to beautiful cafe moments/Gallery
    { id: "visit", label: "Contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-cream/90 backdrop-blur-md py-4 shadow-sm border-b border-blush/20"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <div
          onClick={() => onScrollToSection("home")}
          className="flex items-center gap-1.5 cursor-pointer group"
          id="header-logo-container"
        >
          <span className="font-serif text-2xl font-bold tracking-tight text-espresso group-hover:text-latte transition-colors duration-300">
            Noir Beans
          </span>
          {/* Green leaf spray decoration */}
          <motion.span
            animate={{ rotate: [0, 8, 0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="text-emerald-700/80 text-lg select-none"
          >
            🌿
          </motion.span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onScrollToSection(item.id)}
                className="relative text-sm font-medium transition-colors duration-300 py-1"
                style={{
                  color: isActive ? "var(--color-espresso)" : "var(--color-latte)",
                }}
              >
                <span className="hover:text-espresso transition-colors duration-200">
                  {item.label}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="activeDot"
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accent-pink"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Action Button */}
        <div className="hidden md:flex items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onScrollToSection("visit")}
            className="bg-accent-pink/10 hover:bg-accent-pink/20 hover:text-espresso text-espresso/90 text-xs font-mono uppercase tracking-widest px-4 py-2 rounded-full border border-accent-pink/20 transition-all duration-300 flex items-center gap-2"
          >
            <Coffee className="w-3.5 h-3.5 text-accent-pink" />
            Cozy Corner
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onScrollToSection("menu")}
            className="bg-[#EFA795] text-white-soft text-sm font-medium px-5 py-2.5 rounded-full shadow-md shadow-[#EFA795]/15 hover:bg-[#E8937E] transition-all duration-300 flex items-center gap-2"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Order Online</span>
          </motion.button>

          {/* New Cart Button (Desktop) */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onOpenCart}
            className="bg-espresso text-white-soft h-10 w-10 rounded-full flex items-center justify-center relative shadow-md shadow-espresso/10 hover:bg-espresso/90 border border-espresso/5 transition-all duration-300"
            aria-label="View Shopping Cart"
          >
            <ShoppingBag className="w-4 h-4 text-accent-pink" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1.5 bg-red-500 text-white-soft font-mono text-[9px] font-bold h-4 w-4 rounded-full flex items-center justify-center shadow border-2 border-cream">
                {cartCount}
              </span>
            )}
          </motion.button>
        </div>

        {/* Mobile Action Controls & Toggle Button */}
        <div className="flex items-center gap-3.5 md:hidden">
          {/* New Cart Button (Mobile) */}
          <button
            onClick={onOpenCart}
            className="relative text-espresso hover:text-latte transition-colors duration-200 p-1.5"
            aria-label="View Shopping Cart"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-red-500 text-white-soft font-mono text-[8.5px] font-bold h-3.5 w-3.5 rounded-full flex items-center justify-center shadow border border-cream">
                {cartCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-espresso hover:text-latte transition-colors duration-200 p-1"
            aria-label="Toggle Menu"
            id="mobile-menu-toggle"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden bg-cream border-b border-blush/30 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onScrollToSection(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`text-start text-base font-medium py-1 transition-colors duration-200 ${
                    activeSection === item.id ? "text-espresso font-semibold pl-2 border-l-2 border-accent-pink" : "text-latte"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="flex gap-3 mt-4 border-t border-blush/20 pt-4">
                <button
                  onClick={() => {
                    onScrollToSection("menu");
                    setMobileMenuOpen(false);
                  }}
                  className="flex-1 bg-[#EFA795] text-white-soft text-center text-sm font-medium py-3 rounded-full flex items-center justify-center gap-2 shadow-sm"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Order Online
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
