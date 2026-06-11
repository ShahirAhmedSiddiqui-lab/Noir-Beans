import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface BugItemProps {
  id: string;
  name: string;
  emoji: string;
  funFact: string;
  isCaught: boolean;
  onCatch: () => void;
  className?: string;
}

export default function BugItem({
  id,
  name,
  funFact,
  isCaught,
  onCatch,
  className = "",
}: BugItemProps) {
  const [hovered, setHovered] = useState(false);
  const [showSparkles, setShowSparkles] = useState(false);

  if (isCaught) {
    return (
      <AnimatePresence>
        {showSparkles && (
          <motion.div
            initial={{ opacity: 1, scale: 0.8 }}
            animate={{ opacity: 0, scale: 1.8 }}
            exit={{ opacity: 0 }}
            onAnimationComplete={() => setShowSparkles(false)}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            {[...Array(6)].map((_, i) => (
              <span
                key={i}
                className="absolute text-yellow-400 text-xs animate-bounce"
                style={{
                  transform: `rotate(${i * 60}deg) translateY(-20px)`,
                }}
              >
                ✦
              </span>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    );
  }

  // Define custom SVGs for the illustrated bugs so they look high fidelity and absolutely charming
  const renderBugSVG = () => {
    switch (id) {
      case "Lily": // Ladybug
        return (
          <svg viewBox="0 0 100 100" className="w-12 h-12 drop-shadow-md">
            {/* Legs */}
            <motion.path
              d="M30 40 Q20 35 15 45 M30 50 Q15 50 10 55 M35 60 Q20 65 15 75 M70 40 Q80 35 85 45 M70 50 Q85 50 90 55 M65 60 Q80 65 85 75"
              stroke="#2B1D16"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
              animate={{
                d: hovered
                  ? [
                      "M30 40 Q22 33 13 42 M30 50 Q13 47 8 52 M35 60 Q22 62 13 72 M70 40 Q78 33 87 42 M70 50 Q87 47 92 52 M65 60 Q78 62 87 72",
                      "M30 40 Q25 38 18 47 M30 50 Q18 53 12 58 M35 60 Q18 68 17 78 M70 40 Q75 38 82 47 M70 50 Q82 53 88 58 M65 60 Q82 68 83 78",
                    ]
                  : "M30 40 Q20 35 15 45 M30 50 Q15 50 10 55 M35 60 Q20 65 15 75 M70 40 Q80 35 85 45 M70 50 Q85 50 90 55 M65 60 Q80 65 85 75",
              }}
              transition={{ repeat: Infinity, duration: 0.15, ease: "easeInOut" }}
            />
            {/* Antennas */}
            <motion.path
              d="M42 20 Q40 5 32 8 M58 20 Q60 5 68 8"
              stroke="#2B1D16"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
              animate={{
                d: hovered
                  ? [
                      "M42 20 Q38 2 28 4 M58 20 Q62 2 72 4",
                      "M42 20 Q42 8 36 12 M58 20 Q58 8 64 12",
                    ]
                  : "M42 20 Q40 5 32 8 M58 20 Q60 5 68 8",
              }}
              transition={{ repeat: Infinity, duration: 0.25, ease: "easeInOut" }}
            />
            {/* Ladybug Body Shell (Red) */}
            <circle cx="50" cy="55" r="28" fill="#E66A53" stroke="#2B1D16" strokeWidth="4" />
            {/* Split line */}
            <line x1="50" y1="27" x2="50" y2="83" stroke="#2B1D16" strokeWidth="4" />
            {/* Head (Black) */}
            <ellipse cx="50" cy="23" rx="16" ry="12" fill="#2B1D16" />
            {/* Blushing cheeks & eyes */}
            <circle cx="44" cy="20" r="2.5" fill="#FAF6F0" />
            <circle cx="56" cy="20" r="2.5" fill="#FAF6F0" />
            <circle cx="41" cy="24" r="2" fill="#F4D3C5" />
            <circle cx="59" cy="24" r="2" fill="#F4D3C5" />
            {/* Ladybug Spots */}
            <circle cx="36" cy="45" r="5" fill="#2B1D16" />
            <circle cx="64" cy="45" r="5" fill="#2B1D16" />
            <circle cx="34" cy="62" r="4" fill="#2B1D16" />
            <circle cx="66" cy="62" r="4" fill="#2B1D16" />
            <circle cx="48" cy="72" r="4.5" fill="#2B1D16" />
          </svg>
        );
      case "Beanie": // Honey Bee
        return (
          <svg viewBox="0 0 100 100" className="w-12 h-12 drop-shadow-md">
            {/* Wings */}
            <motion.ellipse
              cx="38"
              cy="25"
              rx="10"
              ry="18"
              fill="rgba(255,255,255,0.75)"
              stroke="#2B1D16"
              strokeWidth="3.5"
              className="origin-bottom-right"
              animate={{
                rotate: hovered ? [-40, -5, -40] : [-25, -5, -25],
                scaleX: hovered ? [1, 1.2, 1] : 1,
              }}
              transition={{ repeat: Infinity, duration: 0.1, ease: "linear" }}
            />
            <motion.ellipse
              cx="62"
              cy="25"
              rx="10"
              ry="18"
              fill="rgba(255,255,255,0.75)"
              stroke="#2B1D16"
              strokeWidth="3.5"
              className="origin-bottom-left"
              animate={{
                rotate: hovered ? [40, 5, 40] : [25, 5, 25],
                scaleX: hovered ? [1, 1.2, 1] : 1,
              }}
              transition={{ repeat: Infinity, duration: 0.1, ease: "linear" }}
            />
            {/* Tiny legs */}
            <line x1="40" y1="67" x2="35" y2="76" stroke="#2B1D16" strokeWidth="4" strokeLinecap="round" />
            <line x1="60" y1="67" x2="65" y2="76" stroke="#2B1D16" strokeWidth="4" strokeLinecap="round" />
            <line x1="50" y1="68" x2="50" y2="78" stroke="#2B1D16" strokeWidth="4" strokeLinecap="round" />
            {/* Bee Chubby Body */}
            <rect x="28" y="36" width="44" height="32" rx="16" fill="#F4C455" stroke="#2B1D16" strokeWidth="4" />
            {/* Black Stripes */}
            <path d="M42 36.3 A 22 16 0 0 0 42 67.7 Z" fill="#2B1D16" />
            <path d="M54 36.3 A 22 16 0 0 0 54 67.7 Z" fill="#2B1D16" />
            {/* Head/Face features (smiling cheeks) */}
            <circle cx="34" cy="46" r="3" fill="#2B1D16" />
            <circle cx="48" cy="46" r="3" fill="#2B1D16" />
            <ellipse cx="30" cy="51" rx="2.5" ry="1.5" fill="#E69D8A" />
            {/* Smiling Mouth */}
            <path d="M38 52 Q41 55 43 51" stroke="#2B1D16" strokeWidth="3" strokeLinecap="round" fill="none" />
            {/* Antennae */}
            <path d="M32 36 Q28 26 22 28" stroke="#2B1D16" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            <path d="M46 36 Q50 26 56 28" stroke="#2B1D16" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            {/* Tiny Stinger */}
            <polygon points="72,52 80,52 72,46" fill="#2B1D16" />
          </svg>
        );
      case "Pistachio": // Caterpillar
      default:
        return (
          <svg viewBox="0 0 120 100" className="w-14 h-12 drop-shadow-md">
            {/* Legs */}
            <circle cx="32" cy="65" r="3" fill="#2B1D16" />
            <circle cx="48" cy="65" r="3" fill="#2B1D16" />
            <circle cx="64" cy="65" r="3" fill="#2B1D16" />
            <circle cx="80" cy="65" r="3" fill="#2B1D16" />
            {/* Segmented Body (increasing size towards head) */}
            <motion.circle
              cx="30"
              cy="52"
              r="10"
              fill="#A2C8A0"
              stroke="#2B1D16"
              strokeWidth="3.5"
              animate={{ cy: hovered ? [52, 49, 52] : [52, 53, 52] }}
              transition={{ repeat: Infinity, duration: 0.2, delay: 0.15 }}
            />
            <motion.circle
              cx="46"
              cy="50"
              r="11.5"
              fill="#94BD92"
              stroke="#2B1D16"
              strokeWidth="3.5"
              animate={{ cy: hovered ? [50, 46, 50] : [50, 51, 50] }}
              transition={{ repeat: Infinity, duration: 0.2, delay: 0.1 }}
            />
            <motion.circle
              cx="62"
              cy="48"
              r="12.5"
              fill="#A2C8A0"
              stroke="#2B1D16"
              strokeWidth="3.5"
              animate={{ cy: hovered ? [48, 44, 48] : [48, 49, 48] }}
              transition={{ repeat: Infinity, duration: 0.2, delay: 0.05 }}
            />
            <motion.circle
              cx="78"
              cy="46"
              r="13.5"
              fill="#B0D9AE"
              stroke="#2B1D16"
              strokeWidth="3.5"
              animate={{ cy: hovered ? [46, 42, 46] : [46, 47, 46] }}
              transition={{ repeat: Infinity, duration: 0.2 }}
            />
            {/* Head segment (Light pistachio) */}
            <motion.circle
              cx="94"
              cy="44"
              r="14.5"
              fill="#C2EAA5"
              stroke="#2B1D16"
              strokeWidth="3.5"
              animate={{ cy: hovered ? [44, 38, 44] : [44, 45, 44] }}
              transition={{ repeat: Infinity, duration: 0.2 }}
            >
              {/* Antennae on Head */}
            </motion.circle>
            {/* Cute antenna */}
            <motion.path
              d="M90 32 Q86 16 78 18 M98 32 Q102 16 110 18"
              stroke="#2B1D16"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
              animate={{
                d: hovered
                  ? [
                      "M90 32 Q82 14 74 15 M98 32 Q105 14 113 15",
                      "M90 32 Q88 20 84 22 M98 32 Q99 20 105 22",
                    ]
                  : "M90 32 Q86 16 78 18 M98 32 Q102 16 110 18",
              }}
              transition={{ repeat: Infinity, duration: 0.3 }}
            />
            {/* Smiley eyes/pink cheeks */}
            <circle cx="91" cy="41" r="2" fill="#2B1D16" />
            <circle cx="101" cy="41" r="2" fill="#2B1D16" />
            <ellipse cx="87" cy="46" rx="2.5" ry="1.5" fill="#E69D8A" />
            <ellipse cx="103" cy="46" rx="2.5" ry="1.5" fill="#E69D8A" />
            <path d="M94 46 Q96 49 98 46" stroke="#2B1D16" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          </svg>
        );
    }
  };

  const handleCatch = (e?: any) => {
    if (e && typeof e.stopPropagation === "function") {
      e.stopPropagation();
    }
    setShowSparkles(true);
    // Sound/feedback placeholder can go here. Play brief sparkle pop!
    setTimeout(() => {
      onCatch();
    }, 500);
  };

  return (
    <motion.div
      drag
      dragMomentum={false}
      dragElastic={0.15}
      className={`absolute z-40 select-none group cursor-grab active:cursor-grabbing touch-none ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onTap={(e) => handleCatch(e)}
    >
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.8 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 bg-white-soft border-2 border-latte text-espresso text-[11px] font-mono leading-tight px-2.5 py-1.5 rounded-xl shadow-lg w-40 text-center pointer-events-none before:content-[''] before:absolute before:top-full before:left-1/2 before:-translate-x-1/2 before:-mt-[8px] before:border-8 before:border-transparent before:border-t-white-soft before:z-10"
          >
            <span className="font-serif block font-bold text-latte text-xs mb-0.5">
              I'm {name}!
            </span>
            {funFact}
            <span className="block mt-1 font-sans text-[9px] text-accent-pink font-semibold uppercase tracking-wider animate-pulse">
              ✨ Click to Catch!
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        animate={
          hovered
            ? { scale: 1.15, rotate: [0, -5, 5, -5, 0] }
            : {
                y: [0, -4, 0],
                rotate: id === "Lily" ? [0, 4, 0] : id === "Beanie" ? [0, -6, 0] : [0, 3, 0],
              }
        }
        transition={{
          y: { repeat: Infinity, duration: 2.2, ease: "easeInOut" },
          rotate: { repeat: Infinity, duration: 3.5, ease: "easeInOut" },
          scale: { duration: 0.2 },
        }}
        className="relative"
      >
        {renderBugSVG()}
      </motion.div>
    </motion.div>
  );
}
