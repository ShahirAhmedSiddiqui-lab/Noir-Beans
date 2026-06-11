import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, Sparkles, Mail, ShieldAlert } from "lucide-react";
import BugItem from "./BugItem";

interface RewardsProps {
  caughtBugs: string[];
  onCatchBug: (id: string) => void;
}

export default function Rewards({ caughtBugs, onCatchBug }: RewardsProps) {
  const [fipped, setFlipped] = useState(false);
  const [showJoinForm, setShowJoinForm] = useState(false);
  const [joined, setJoined] = useState(false);
  const [email, setEmail] = useState("");

  const perks = [
    "Earn 1 point for every $1 spent",
    "Birthday treats & surprises",
    "Members-only offers & coupons",
    "Early access to new seasonal items",
  ];

  const handleJoinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setJoined(true);
      setTimeout(() => {
        setJoined(false);
        setShowJoinForm(false);
        setEmail("");
      }, 3000);
    }
  };

  return (
    <section id="rewards" className="py-24 px-6 md:px-12 bg-beige-warm relative overflow-hidden">
      {/* Decorative Warm Swirl */}
      <div className="absolute top-[20%] left-[-10%] w-[45%] h-[45%] bg-pink-100/40 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left column: Perks Details & Form Trigger */}
        <div className="lg:col-span-6 flex flex-col items-start text-start relative">
          
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#E69D8A] font-bold block mb-3">
            Loyalty Club
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-espresso leading-tight mb-4 tracking-tight">
            Noir Rewards <span className="text-[#E66A53]">💗</span>
          </h2>
          <p className="text-sm sm:text-base text-latte mb-8 max-w-lg font-normal leading-relaxed">
            Drink coffee, receive points, and feel special, always. Our members get exclusive treats, warm invites to private tasting sessions, and free birthday croissants.
          </p>

          {/* Perks list with detailed icon checkboxes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mb-8">
            {perks.map((perk, i) => (
              <motion.div
                key={perk}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex items-center gap-3.5 bg-white-soft/60 backdrop-blur-sm p-4 rounded-2xl border border-blush/10"
              >
                <div className="w-5 h-5 rounded-full bg-accent-pink/25 flex items-center justify-center text-espresso shrink-0">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs sm:text-sm text-espresso font-medium">{perk}</span>
              </motion.div>
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowJoinForm(true)}
            className="bg-[#E99D8B] hover:bg-[#DE8672] text-white-soft text-xs font-mono uppercase tracking-widest px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Join & Earn Rewards →
          </motion.button>

          {/* Honey Bee (Beanie) container - resting right under the perks */}
          {!caughtBugs.includes("Beanie") && (
            <div className="relative h-1 w-full mt-4">
              <BugItem
                id="Beanie"
                name="Beanie"
                emoji="🐝"
                funFact="He loves honey, maple syrup, and flying around sweet reward envelopes!"
                isCaught={false}
                onCatch={() => onCatchBug("Beanie")}
                className="bottom-0 left-[20%] sm:left-[35%] lg:left-[55%] -top-[14px]"
              />
            </div>
          )}
        </div>

        {/* Right column: Interactive Membership card that flips */}
        <div className="lg:col-span-6 flex justify-center w-full">
          <div className="relative w-full max-w-[400px] aspect-[1.58] perspective-1000">
            
            {/* Flip Container */}
            <motion.div
              animate={{ rotateY: fipped ? 180 : 0 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              onClick={() => setFlipped(!fipped)}
              className="w-full h-full relative cursor-pointer transform-style-3d shadow-2xl rounded-[1.8rem]"
              id="membership-card-flipper"
            >
              
              {/* CARD FRONT DESIGN */}
              <div className="absolute inset-0 backface-hidden bg-[#FAF6F0] rounded-[1.8rem] border-[3px] border-[#F4D3C5] p-6 flex flex-col justify-between text-start shadow-xl">
                <div className="flex items-start justify-between">
                  <div className="flex flex-col">
                    <span className="font-serif text-lg font-bold text-espresso">Noir Beans</span>
                    <span className="font-mono text-[8px] uppercase tracking-widest text-[#E69D8A] font-semibold mt-0.5">
                      Rewards Club Member
                    </span>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-accent-pink/15 flex items-center justify-center text-espresso select-none border border-blush/35 text-xl font-sans">
                    ☕
                  </div>
                </div>

                <div className="my-2">
                  <span className="font-mono text-[9px] text-latte uppercase tracking-widest">
                    Cardholder Pass
                  </span>
                  <div className="font-serif italic text-xl text-espresso font-semibold">
                    Sweet Coffee. Soft Life.
                  </div>
                </div>

                <div className="flex items-end justify-between border-t border-blush/15 pt-3">
                  <div className="flex flex-col">
                    <span className="font-mono text-[7px] uppercase tracking-wider text-latte">
                      Account Tier
                    </span>
                    <span className="font-mono text-[10px] font-bold text-espresso tracking-widest">
                      GOLD STATUS
                    </span>
                  </div>
                  <span className="font-mono text-[9px] font-semibold text-accent-pink animate-pulse">
                    ✦ Click to Flip
                  </span>
                </div>
              </div>

              {/* CARD BACK DESIGN */}
              <div className="absolute inset-0 backface-hidden bg-espresso rounded-[1.8rem] border-[3px] border-latte p-6 flex flex-col justify-between text-start rotate-Y-180 shadow-xl">
                <div className="flex justify-between items-start">
                  <span className="font-mono text-[8px] tracking-widest text-[#FAF6F0]/60 uppercase">
                    Noir Beans Coffee Atelier
                  </span>
                  <Sparkles className="w-4 h-4 text-[#F4C455]" />
                </div>

                {/* Dummy Barcode layout */}
                <div className="flex flex-col items-center my-2 gap-1.5 bg-[#FCFAF6]/95 p-3 rounded-lg border border-latte/20 shadow-inner">
                  <div className="flex gap-1 h-8 items-stretch w-full justify-center">
                    {[1, 3, 2, 4, 1, 3, 1, 4, 2, 3, 1, 2, 4, 1, 3, 1, 4].map((w, i) => (
                      <span
                        key={i}
                        className="bg-espresso"
                        style={{ width: `${w * 1.5}px` }}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-[8px] text-latte tracking-widest uppercase">
                    *NOIR_BEANS_REWARDS_GOLD*
                  </span>
                </div>

                <div className="flex justify-between items-end border-t border-white-soft/10 pt-2.5">
                  <span className="font-mono text-[7px] text-[#FAF6F0]/60">
                    Scan at counter to redeem points
                  </span>
                  <span className="font-mono text-[8px] font-bold text-accent-pink">
                    BARCODE ACTIVE ◂
                  </span>
                </div>
              </div>

            </motion.div>

            {/* Float envelopes art behind loyalty card */}
            <div className="absolute inset-x-8 -bottom-10 bg-white-soft border border-blush/15 p-4 rounded-xl -z-10 shadow-lg transform rotate-[3deg] opacity-75 text-start hidden sm:block">
              <span className="font-serif text-xs font-bold text-[#8A7264]">Noir Beans Rewards Invitation</span>
              <p className="text-[10px] text-latte mt-1">Ready for vintage envelopes & golden stamps.</p>
            </div>
          </div>
        </div>

      </div>

      {/* Rewards Sign-up Form Popup Drawer */}
      <AnimatePresence>
        {showJoinForm && (
          <div
            className="fixed inset-0 z-50 bg-espresso/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setShowJoinForm(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              className="relative bg-cream max-w-sm w-full rounded-[2.5rem] border-3 border-blush p-8 shadow-2xl text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center mx-auto mb-4 border border-blush">
                <Mail className="w-5 h-5 text-accent-pink" />
              </div>

              <h3 className="font-serif text-2xl font-bold text-espresso mb-1">
                Join the Family ☕
              </h3>
              <p className="text-xs text-latte mb-6 max-w-xs mx-auto">
                Enter your email address to receive your virtual membership barcode pass and enjoy 10 free Welcome Points!
              </p>

              {!joined ? (
                <form onSubmit={handleJoinSubmit} className="flex flex-col gap-3.5">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="bg-white-soft border border-blush p-3 rounded-full text-sm text-espresso focus:outline-none focus:ring-2 focus:ring-accent-pink text-center w-full"
                  />
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    className="bg-espresso hover:bg-espresso/90 text-white-soft text-xs font-mono uppercase tracking-widest py-3.5 rounded-full shadow-md w-full transition-colors font-semibold"
                  >
                    Submit & Generate Barcode
                  </motion.button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-[#EBF3EB] border border-emerald-300 rounded-2xl p-4 flex flex-col items-center gap-1"
                >
                  <Sparkles className="w-5 h-5 text-emerald-800 animate-spin" />
                  <span className="font-serif text-sm font-bold text-espresso mt-1">Welcome Club Member!</span>
                  <span className="text-[10px] text-emerald-800 font-mono">ACCOUNT ASSIGNED: INBOX PASS READY</span>
                </motion.div>
              )}

              <button
                onClick={() => setShowJoinForm(false)}
                className="mt-6 text-[10px] font-mono uppercase tracking-wider text-latte hover:text-espresso"
              >
                Cancel & Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
