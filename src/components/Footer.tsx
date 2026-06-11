import React, { useState } from "react";
import { motion } from "motion/react";
import { Instagram, Facebook, Twitter, Send, Check } from "lucide-react";

interface FooterProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Footer({ onScrollToSection }: FooterProps) {
  const [subscribed, setSubscribed] = useState(false);
  const [newsEmail, setNewsEmail] = useState("");

  const handleNewsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsEmail) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setNewsEmail("");
      }, 3500);
    }
  };

  const footerLinksExplore = [
    { label: "Menu", id: "menu" },
    { label: "Our Story", id: "story" },
    { label: "Locations", id: "locations" },
    { label: "Journal", id: "gallery" },
    { label: "Contact", id: "visit" },
  ];

  const footerLinksHelp = [
    "FAQs",
    "Shipping & Pickup",
    "Returns & Refunds",
    "Privacy Policy",
    "Terms of Service",
  ];

  const instagramFeeds = [
    { id: 1, src: "https://images.unsplash.com/photo-1498804103079-a6351b050096?q=80&w=150&auto=format&fit=crop" },
    { id: 2, src: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?q=80&w=150&auto=format&fit=crop" },
    { id: 3, src: "https://images.unsplash.com/photo-1453614512568-c4024d13c247?q=80&w=150&auto=format&fit=crop" },
  ];

  return (
    <footer className="bg-cream pt-20 pb-8 px-6 md:px-12 border-t border-blush/25 relative overflow-hidden">
      {/* Background Soft Ray */}
      <div className="absolute bottom-[-15%] left-[-10%] w-72 h-72 bg-accent-pink/10 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-blush/15 pb-16">
        
        {/* Branch 1: Branding block */}
        <div className="md:col-span-3 flex flex-col items-start text-start">
          <div className="flex items-center gap-1.5 cursor-pointer mb-4" onClick={() => onScrollToSection("home")}>
            <span className="font-serif text-2xl font-bold tracking-tight text-espresso font-serif">Noir Beans</span>
            <span className="text-emerald-700 font-sans text-base">🌿</span>
          </div>
          <p className="font-serif italic text-sm text-latte leading-relaxed mb-6">
            Soft coffee. Sweet moments. Your cozy morning sanctuary designed for quiet pauses and slow living.
          </p>

          {/* Social Icons row */}
          <div className="flex items-center gap-3">
            {[
              { icon: <Instagram className="w-4 h-4" />, label: "Instagram" },
              { icon: <Facebook className="w-4 h-4" />, label: "Facebook" },
              { icon: <Twitter className="w-4 h-4" />, label: "Pinterest" },
            ].map((soc, idx) => (
              <a
                key={idx}
                href="#"
                onClick={(e) => e.preventDefault()}
                className="w-9 h-9 rounded-full bg-[#FAF6F0] border border-blush/25 hover:border-accent-pink flex items-center justify-center text-espresso hover:text-accent-pink transition-all duration-300 shadow-sm"
                aria-label={soc.label}
              >
                {soc.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Branch 2: Explore routing */}
        <div className="md:col-span-2 flex flex-col items-start text-start">
          <h4 className="font-serif text-xs font-bold uppercase tracking-wider text-espresso mb-4 border-b border-blush/25 pb-1.5 w-full">
            Explore
          </h4>
          <ul className="flex flex-col gap-2.5">
            {footerLinksExplore.map((lnk) => (
              <li key={lnk.id}>
                <button
                  onClick={() => onScrollToSection(lnk.id)}
                  className="text-xs text-latte hover:text-espresso transition-colors duration-200 text-start"
                >
                  {lnk.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Branch 3: Help static information */}
        <div className="md:col-span-2 flex flex-col items-start text-start">
          <h4 className="font-serif text-xs font-bold uppercase tracking-wider text-espresso mb-4 border-b border-blush/25 pb-1.5 w-full">
            Help
          </h4>
          <ul className="flex flex-col gap-2.5">
            {footerLinksHelp.map((lnk) => (
              <li key={lnk}>
                <a
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="text-xs text-latte hover:text-espresso transition-colors duration-200"
                >
                  {lnk}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Branch 4: Follow along on Instagram with preview tiles */}
        <div className="md:col-span-2 flex flex-col items-start text-start">
          <h4 className="font-serif text-xs font-bold uppercase tracking-wider text-espresso mb-4 border-b border-blush/25 pb-1.5 w-full">
            Follow Along
          </h4>
          <span className="font-mono text-[10px] text-accent-pink font-semibold block mb-1">
            @noirbeans.cafe
          </span>
          <span className="text-[10px] text-latte block mb-3">
            #noirbeansmoments
          </span>

          {/* Instagram mini row */}
          <div className="flex gap-2.5">
            {instagramFeeds.map((feed) => (
              <div
                key={feed.id}
                className="w-11 h-11 rounded-lg overflow-hidden border border-blush/25 shadow-sm group relative"
              >
                <img
                  src={feed.src}
                  alt="Insta preview photo"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-[#E99D8B]/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
        </div>

        {/* Branch 5: Newsletter subscriber with feedback input */}
        <div className="md:col-span-3 flex flex-col items-start text-start">
          <h4 className="font-serif text-xs font-bold uppercase tracking-wider text-espresso mb-4 border-b border-blush/25 pb-1.5 w-full">
            Stay in the Loop
          </h4>
          <p className="text-[11px] text-latte mb-4 leading-relaxed font-normal">
            Get cafe journal news, special rewards, secret member events, and slow cozy morning stories.
          </p>

          {!subscribed ? (
            <form onSubmit={handleNewsSubmit} className="flex gap-1 bg-white-soft p-1 rounded-full border border-blush/40 w-full shadow-sm max-w-[280px]">
              <input
                type="email"
                required
                value={newsEmail}
                onChange={(e) => setNewsEmail(e.target.value)}
                placeholder="Your email address"
                className="bg-transparent pl-3 flex-1 text-xs text-espresso focus:outline-none min-w-[120px]"
              />
              <button
                type="submit"
                className="w-8 h-8 rounded-full bg-[#E99D8B] hover:bg-[#DE8672] flex items-center justify-center text-white-soft shadow transition-colors"
                aria-label="Subscribe"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          ) : (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-[#EBF3EB] border border-emerald-300 rounded-xl px-3 py-2 flex items-center gap-1.5 w-full text-[10px] text-espresso font-medium font-mono uppercase tracking-wide leading-none"
            >
              <Check className="w-3.5 h-3.5 text-emerald-800" />
              <span>Subscribed successfully!</span>
            </motion.div>
          )}
        </div>

      </div>

      {/* Tiny copyright list */}
      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between text-latte text-[10px] gap-2">
        <span>© 2026 Noir Beans Coffee Shop. All rights reserved. ☕</span>
        <div className="flex items-center gap-1">
          <span>Crafted for true coffee lovers</span>
          <span className="text-[#E66A53]">♡</span>
        </div>
      </div>
    </footer>
  );
}
