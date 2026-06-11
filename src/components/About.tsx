import { motion } from "motion/react";
import { Coffee, Leaf, Heart, ArrowRight } from "lucide-react";

interface AboutProps {
  cafeInteriorImg: string;
  onOpenAbout: () => void;
}

export default function About({ cafeInteriorImg, onOpenAbout }: AboutProps) {
  const values = [
    {
      icon: <Coffee className="w-5 h-5 text-accent-pink" />,
      title: "Thoughtful Brews",
      desc: "Made with care, always.",
      bgColor: "bg-accent-pink/10",
    },
    {
      icon: <Leaf className="w-5 h-5 text-emerald-800" />,
      title: "Quality Ingredients",
      desc: "Ethical, seasonal & wholesome.",
      bgColor: "bg-emerald-500/10",
    },
    {
      icon: <Heart className="w-5 h-5 text-[#E66A53]" />,
      title: "Community First",
      desc: "Because coffee is better together.",
      bgColor: "bg-red-500/10",
    },
  ];

  return (
    <section id="story" className="py-24 px-6 md:px-12 bg-beige-warm relative overflow-hidden">
      {/* Delicate background flora */}
      <div className="absolute top-[10%] right-[-5%] w-60 h-60 opacity-10 select-none pointer-events-none text-latte">
        <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full">
          <path d="M10 90 Q30 40 80 10 M80 10 Q60 50 10 90 M40 50 Q60 30 70 35 M30 65 Q50 45 55 52" stroke="currentColor" strokeWidth="2" fill="none" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left Side: Photo with Simulated Neon glowing sign */}
        <div className="lg:col-span-6 w-full relative group">
          <div className="relative aspect-[4/5] sm:aspect-square md:aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white-soft">
            <img
              src={cafeInteriorImg}
              alt="Noir Beans cozy aesthetic light filled cafe space"
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
              referrerPolicy="no-referrer"
            />

            {/* Glowing neon sign effect on the wall of our cafe image */}
            <motion.div
              animate={{ opacity: [0.85, 1, 0.9, 1, 0.85] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute top-[35%] left-[10%] right-[10%] text-center pointer-events-none drop-shadow-[0_0_15px_rgba(255,182,193,0.7)]"
            >
              <span className="font-serif italic text-2xl sm:text-3xl text-pink-100 uppercase tracking-widest font-semibold block [text-shadow:_0_0_10px_#FFB6C1,_0_0_20px_#FF69B4,_0_0_30px_#E69D8A]">
                Good coffee,
              </span>
              <span className="font-serif italic text-2xl sm:text-3xl text-pink-100 uppercase tracking-widest font-semibold block [text-shadow:_0_0_10px_#FFB6C1,_0_0_20px_#FF69B4,_0_0_30px_#E69D8A] mt-2">
                soft life ♡
              </span>
            </motion.div>

            {/* Dark cozy overlay vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/30 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Underlay accent board */}
          <div className="absolute -inset-2 bg-white-soft/50 rounded-[2.8rem] -z-10 filter blur-[2px]" />
        </div>

        {/* Right Side: Header and details */}
        <div className="lg:col-span-6 flex flex-col items-start text-start">
          <div className="flex items-center gap-2 mb-3">
            <span className="font-serif italic text-accent-pink font-semibold text-sm">Our Story</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-espresso leading-[1.15] mb-6 tracking-tight relative pr-12">
            Brewing beauty in<br />the little moments.
            {/* Elegant tiny branch illustration sitting next to header */}
            <span className="absolute right-0 bottom-1 block text-3xl text-[#8E9B8D] leading-none select-none">
              🌿
            </span>
          </h2>

          <p className="text-sm sm:text-base text-latte leading-relaxed mb-10 max-w-xl font-normal">
            Noir Beans was born from a love for slow mornings, handcrafted coffee, and the joy of connection. Every cup we serve is a reminder to pause, breathe, and be present in our soft, sunlit sanctuary.
          </p>

          {/* Key Values List */}
          <div className="flex flex-col gap-6 w-full max-w-lg mb-10">
            {values.map((v, idx) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex items-start gap-4 p-4 rounded-2.5xl bg-white-soft/65 hover:bg-white-soft border border-blush/10 hover:border-blush/40 shadow-sm transition-all duration-300"
              >
                <div className={`p-3 rounded-xl ${v.bgColor} shrink-0`}>
                  {v.icon}
                </div>
                <div className="flex flex-col items-start text-start">
                  <h3 className="font-serif text-base font-bold text-espresso mb-1">
                    {v.title}
                  </h3>
                  <p className="text-sm text-latte">{v.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* More info CTA button */}
          <motion.button
            whileHover={{ scale: 1.03, x: 4 }}
            onClick={onOpenAbout}
            className="flex items-center gap-2 text-sm font-semibold text-espresso hover:text-accent-pink transition-colors duration-300 group"
          >
            <span>More About Us</span>
            <ArrowRight className="w-4 h-4 text-accent-pink transition-transform duration-300 group-hover:translate-x-1" />
          </motion.button>
        </div>

      </div>
    </section>
  );
}
