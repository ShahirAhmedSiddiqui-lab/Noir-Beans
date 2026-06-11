import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Copy, Sparkles, Check, HelpCircle, Trophy } from "lucide-react";

interface BugGameProps {
  caughtBugs: string[];
  totalBugsCount: number;
  onResetGame: () => void;
  onCatchBug: (id: string) => void;
  onScrollToSection: (sectionId: string) => void;
}

export default function BugGame({ caughtBugs, totalBugsCount, onResetGame, onCatchBug, onScrollToSection }: BugGameProps) {
  const [copied, setCopied] = useState(false);
  const [showHint, setShowHint] = useState<string | null>(null);

  const bugsConfig = [
    {
      id: "Lily",
      name: "Lily",
      role: "Loves the leaves",
      desc: "Hiding near the minty toppings on our Featured Menu.",
      emoji: "🐞",
      bgStyle: "bg-red-50 border-red-200",
      iconColor: "text-red-500",
    },
    {
      id: "Beanie",
      name: "Beanie",
      role: "Buzzes for honey",
      desc: "Hovering around the special rewards club and letter letters down below.",
      emoji: "🐝",
      bgStyle: "bg-amber-50 border-amber-200",
      iconColor: "text-amber-500",
    },
    {
      id: "Pistachio",
      name: "Pistachio",
      role: "Hides in green things",
      desc: "Peek-a-boo! Hunching near the green plants of our Cozy Café Gallery.",
      emoji: "🐛",
      bgStyle: "bg-emerald-50 border-emerald-200",
      iconColor: "text-emerald-500",
    },
  ];

  const handleCopyCode = () => {
    navigator.clipboard.writeText("BUGS15");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const allCaught = caughtBugs.length === totalBugsCount;

  return (
    <section id="game-dashboard" className="py-20 px-6 md:px-12 bg-white-soft relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        
        {/* Core game board border frame - squiggly hand-drawn styled container */}
        <div className="bg-[#EBF3EB] rounded-[3rem] p-8 md:p-12 border-2 border-dashed border-[#A8BD9A]/60 shadow-inner relative overflow-hidden">
          
          {/* Background sparkles decoration */}
          <div className="absolute top-4 right-10 opacity-30 animate-pulse text-emerald-800 text-lg">✦</div>
          <div className="absolute bottom-6 left-8 opacity-20 animate-bounce text-emerald-800 text-2xl">✿</div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* Left side column: Game Rules CTA */}
            <div className="md:col-span-6 flex flex-col items-start text-start">
              <span className="font-mono text-[9px] uppercase tracking-widest text-emerald-800 font-bold bg-[#D4EAD1] px-3 py-1 rounded-full mb-3 shadow-sm border border-emerald-800/10">
                Playful Discovery
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-espresso tracking-tight mb-4 flex items-center gap-2">
                Catch the Bugs <span className="text-xl">✨</span>
              </h2>
              <p className="text-sm text-latte max-w-sm leading-relaxed mb-6">
                Three adorable, friendly little crawlers are visiting our cozy corner. Search the page sections and click them to gentle-pop them out!
              </p>

              {/* Progress feedback */}
              <div className="flex items-center gap-4 mb-6 bg-white-soft/80 backdrop-blur-sm px-5 py-3 rounded-2xl border border-[#C5D9BA]">
                <div className="flex flex-col items-start">
                  <span className="text-[10px] font-mono text-latte font-bold uppercase tracking-wider">
                    Bugs Discovered
                  </span>
                  <span className="text-xl font-mono font-bold text-espresso">
                    {caughtBugs.length} / {totalBugsCount}
                  </span>
                </div>
                <div className="h-8 w-[1.5px] bg-[#C5D9BA]" />
                <div className="flex gap-1.5 py-1">
                  {bugsConfig.map((b) => {
                    const isB = caughtBugs.includes(b.id);
                    return (
                      <span
                        key={b.id}
                        className={`text-base filter drop-shadow-sm transition-all duration-300 ${
                          isB ? "opacity-100 scale-110 grayscale-0" : "opacity-35 scale-95 grayscale"
                        }`}
                        title={`${b.name}: ${isB ? "Captured!" : "Still hiding"}`}
                      >
                        {b.emoji}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Let's play or reset CTA */}
              {!allCaught ? (
                <div className="flex flex-col sm:flex-row gap-3 w-full">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setShowHint("Lily")}
                    className="bg-emerald-800 text-white-soft text-xs font-mono uppercase tracking-widest px-5 py-3.5 rounded-full shadow-sm hover:bg-emerald-900 transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Need a Clue?</span>
                    <HelpCircle className="w-3.5 h-3.5" />
                  </motion.button>
                </div>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={onResetGame}
                  className="bg-espresso text-white-soft text-xs font-mono uppercase tracking-widest px-5 py-3.5 rounded-full shadow-sm hover:bg-espresso/90 transition-colors"
                >
                  Play Easter Hunt Again
                </motion.button>
              )}
            </div>

            {/* Right side column: Path connections & individual bug profile status */}
            <div className="md:col-span-6 flex flex-col gap-4">
              {bugsConfig.map((b) => {
                const isC = caughtBugs.includes(b.id);
                return (
                  <motion.div
                    key={b.id}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => {
                      if (!isC) {
                        onCatchBug(b.id);
                      }
                    }}
                    className={`p-4 rounded-2xl border flex items-center justify-between transition-all duration-300 relative ${
                      isC
                        ? "bg-[#FCFAF6]/65 border-emerald-300/30 opacity-70"
                        : "bg-white-soft border-latte/15 shadow-sm cursor-pointer hover:border-accent-pink/40"
                    }`}
                  >
                    <div className="flex items-center gap-3.5 text-start">
                      <div className="text-2xl w-10 h-10 rounded-full bg-cream flex items-center justify-center shadow-inner border border-blush/10">
                        {isC ? "✨" : b.emoji}
                      </div>
                      <div className="flex flex-col">
                        <span className="font-serif text-sm font-bold text-espresso flex items-center gap-1.5">
                          {b.name}
                          {isC && (
                            <span className="text-[9px] font-mono font-semibold uppercase text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                              Found!
                            </span>
                          )}
                        </span>
                        <span className="text-[11px] text-latte">{b.role}</span>
                      </div>
                    </div>

                    {/* Hint popover */}
                    <AnimatePresence>
                      {showHint === b.id && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          className="absolute inset-0 bg-[#EBF3EB] rounded-2xl flex items-center justify-between p-4 z-20 border border-emerald-300 pointer-events-auto"
                        >
                          <span className="text-[12px] text-espresso font-medium text-start flex-1 pr-1">
                            🔍 {b.desc}
                          </span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setShowHint(null);
                            }}
                            className="bg-[#D4EAD1] hover:bg-emerald-200 text-emerald-800 text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full px-2"
                          >
                            Hide
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Progress check indicator */}
                    {!isC && (
                      <span className="text-[9px] font-mono text-accent-pink font-semibold uppercase animate-pulse">
                        Click Find
                      </span>
                    )}
                  </motion.div>
                );
              })}
            </div>

          </div>

          {/* Sparkly reward Popover once the challenge is complete */}
          <AnimatePresence>
            {allCaught && (
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                className="absolute inset-4 bg-white-soft rounded-[2.5rem] border-3 border-emerald-700/20 shadow-2xl flex flex-col justify-center items-center p-6 text-center z-50 overflow-hidden"
              >
                {/* Micro-sparkles elements background */}
                <div className="absolute top-8 left-10 text-yellow-400 text-lg animate-ping">✦</div>
                <div className="absolute bottom-6 right-12 text-yellow-400 text-lg animate-ping">✦</div>

                <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mb-4 border border-emerald-200">
                  <Trophy className="w-8 h-8 text-emerald-700" />
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-espresso mb-1">
                  You found them all! <span className="text-accent-pink">🏆</span>
                </h3>
                <p className="text-sm font-sans text-latte max-w-sm mb-6 font-normal">
                  Our little insect friends are resting happily back in the garden. Enjoy a treats-filled discount on your next online menu collection:
                </p>

                {/* Voucher Layout */}
                <div className="bg-[#FAF6F0] border-2 border-dashed border-emerald-700/30 rounded-2xl px-8 py-5 mb-6 flex flex-col items-center relative shadow-sm min-w-[280px]">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#E69D8A] font-bold mb-1">
                    Noir Beans Rewards
                  </span>
                  <span className="text-3xl font-serif text-espresso font-bold mb-2">
                    15% OFF
                  </span>
                  <div className="flex items-center gap-2 bg-pink-100/40 border border-blush/30 px-3.5 py-1.5 rounded-lg">
                    <span className="font-mono text-xs font-bold text-espresso tracking-widest">
                      BUGS15
                    </span>
                    <button
                      onClick={handleCopyCode}
                      className="text-espresso hover:text-accent-pink transition-colors p-0.5"
                      title="Copy Code"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                  {copied && (
                    <span className="text-[10px] text-emerald-700 font-mono font-bold mt-1.5 animate-bounce">
                      Code copied successfully!
                    </span>
                  )}
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onScrollToSection("menu")}
                  className="bg-espresso text-white-soft text-xs font-mono uppercase tracking-widest px-6 py-3 rounded-full flex items-center gap-1.5 hover:bg-espresso/90 transition-colors shadow-md"
                >
                  <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
                  <span>Yay! Claim My Treat</span>
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>
    </section>
  );
}
