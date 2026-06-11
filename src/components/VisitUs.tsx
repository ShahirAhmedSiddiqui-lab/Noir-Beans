import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Clock, Calendar, Check, Users, MapPin, Sparkles } from "lucide-react";

interface VisitUsProps {
  cafeStorefrontImg: string;
}

export default function VisitUs({ cafeStorefrontImg }: VisitUsProps) {
  const [showBooking, setShowBooking] = useState(false);
  const [booked, setBooked] = useState(false);
  const [selectedLoc, setSelectedLoc] = useState("Downtown");
  const [guestCount, setGuestCount] = useState(2);
  const [bookDate, setBookDate] = useState("");
  const [bookTime, setBookTime] = useState("10:00 AM");

  const locations = [
    { name: "Noir Beans - Downtown", hours: "7:00 AM - 9:00 PM", address: "142 Espresso Blvd, District 4" },
    { name: "Noir Beans - Garden District", hours: "8:00 AM - 10:00 PM", address: "89 Peony Lane, Garden District" },
    { name: "Noir Beans - Seaside", hours: "7:30 AM - 9:30 PM", address: "55 Coastal Way, Ocean Cove" },
  ];

  const timeslots = ["8:30 AM", "10:00 AM", "11:30 AM", "2:00 PM", "4:30 PM", "6:00 PM"];

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (bookDate) {
      setBooked(true);
      setTimeout(() => {
        setBooked(false);
        setShowBooking(false);
        setBookDate("");
        setGuestCount(2);
      }, 3500);
    }
  };

  return (
    <section id="locations" className="py-24 px-6 md:px-12 bg-white-soft relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left column: Locations and operating hours table */}
        <div className="lg:col-span-7 flex flex-col items-start text-start">
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#E69D8A] font-bold block mb-3">
            Hours & Location Paths
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-espresso tracking-tight mb-4">
            Visit Us <span className="text-emerald-700 select-none">🌿</span>
          </h2>
          <p className="text-sm sm:text-base text-latte max-w-lg mb-8 leading-relaxed font-normal">
            Find a cozy sunlit corner near you. No passwords needed, just a love for slow coffee mornings and good pastry crumbs.
          </p>

          {/* Locations detail table rows */}
          <div className="flex flex-col w-full max-w-xl border-t border-blush/20 mb-8" id="locations-list">
            {locations.map((loc, idx) => (
              <div
                key={loc.name}
                className="flex flex-col sm:flex-row sm:items-center justify-between py-4 border-b border-blush/20 gap-2 hover:bg-beige-warm/20 transition-all duration-200 px-2"
              >
                <div className="flex flex-col">
                  <span className="font-serif text-base font-bold text-espresso">
                    {loc.name}
                  </span>
                  <span className="text-[11px] text-latte flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-accent-pink shrink-0" />
                    {loc.address}
                  </span>
                </div>
                <div className="flex items-center gap-2 sm:self-center">
                  <Clock className="w-3.5 h-3.5 text-accent-pink" />
                  <span className="font-mono text-xs font-semibold text-espresso">
                    {loc.hours}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowBooking(true)}
            className="bg-espresso hover:bg-espresso/95 text-white-soft text-xs font-mono uppercase tracking-widest px-8 py-4 rounded-full mt-4 flex items-center gap-2 shadow-md hover:shadow-lg transition-all duration-300"
          >
            <Calendar className="w-4 h-4 text-accent-pink" />
            <span>Reserve a Table</span>
          </motion.button>
        </div>

        {/* Right column: Front facade image presentation */}
        <div className="lg:col-span-5 w-full flex justify-center">
          <div className="relative w-full max-w-[420px] aspect-[4/5] sm:aspect-square md:aspect-[4/5] rounded-[3rem] overflow-hidden border-4 border-white-soft shadow-2xl group">
            <img
              src={cafeStorefrontImg}
              alt="Noir Beans luxurious exterior pastel pink door storefront"
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            {/* Small subtle frame overlay */}
            <div className="absolute inset-0 bg-espresso/15 pointer-events-none" />
            <div className="absolute bottom-5 inset-x-5 bg-white-soft/90 backdrop-blur-sm p-4 rounded-2xl border border-blush/20 text-center font-serif text-sm italic font-medium text-espresso shadow-md">
              "We hope to see you for morning brew." ♡
            </div>
          </div>
        </div>

      </div>

      {/* Booking Modal Popup Scheduler */}
      <AnimatePresence>
        {showBooking && (
          <div
            className="fixed inset-0 z-50 bg-espresso/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
            onClick={() => setShowBooking(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-cream max-w-md w-full rounded-[2.5rem] border-3 border-blush p-6 sm:p-8 shadow-2xl relative my-8"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="font-serif text-2xl font-bold text-espresso text-center mb-1">
                Book a Cozy Corner 📅
              </h3>
              <p className="text-xs text-latte text-center mb-6 max-w-xs mx-auto">
                Secure your slow morning nook. We holds reserved tables for up to 15 minutes past schedule.
              </p>

              {!booked ? (
                <form onSubmit={handleBookingSubmit} className="flex flex-col gap-4">
                  {/* Select Location */}
                  <div className="flex flex-col items-start">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-latte font-bold mb-1.5 pl-1">
                      Choose Cafe Location
                    </label>
                    <select
                      value={selectedLoc}
                      onChange={(e) => setSelectedLoc(e.target.value)}
                      className="bg-white-soft border border-blush w-full rounded-xl p-3 text-xs text-espresso focus:outline-none focus:ring-2 focus:ring-accent-pink"
                    >
                      <option value="Downtown">Noir Beans - Downtown</option>
                      <option value="Garden District">Noir Beans - Garden District</option>
                      <option value="Seaside">Noir Beans - Seaside</option>
                    </select>
                  </div>

                  {/* Guests, Date row */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex flex-col items-start">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-latte font-bold mb-1.5 pl-1 flex items-center gap-1">
                        <Users className="w-3 h-3 text-accent-pink" /> Guest Count
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="8"
                        required
                        value={guestCount}
                        onChange={(e) => setGuestCount(Number(e.target.value))}
                        className="bg-white-soft border border-blush w-full rounded-xl p-3 text-xs text-espresso focus:outline-none focus:ring-2 focus:ring-accent-pink text-center"
                      />
                    </div>

                    <div className="flex flex-col items-start">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-latte font-bold mb-1.5 pl-1">
                        Date
                      </label>
                      <input
                        type="date"
                        required
                        value={bookDate}
                        onChange={(e) => setBookDate(e.target.value)}
                        className="bg-white-soft border border-blush w-full rounded-xl p-3 text-xs text-espresso focus:outline-none focus:ring-2 focus:ring-accent-pink text-center"
                      />
                    </div>
                  </div>

                  {/* Time slots */}
                  <div className="flex flex-col items-start">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-latte font-bold mb-1.5 pl-1">
                      Available Time Slots
                    </label>
                    <div className="grid grid-cols-3 gap-2 w-full">
                      {timeslots.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setBookTime(t)}
                          className={`py-2 text-[11px] font-mono rounded-xl border font-medium transition-all ${
                            bookTime === t
                              ? "bg-accent-pink text-white-soft border-accent-pink font-bold"
                              : "bg-white-soft border-blush/60 text-espresso hover:border-accent-pink"
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Submit button */}
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    className="bg-espresso hover:bg-espresso/90 text-white-soft text-xs font-mono uppercase tracking-widest py-3.5 rounded-full shadow-md w-full transition-colors mt-2"
                  >
                    Confirm Corner Booking
                  </motion.button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-[#EBF3EB] border border-emerald-300 rounded-[2rem] p-6 flex flex-col items-center gap-2 text-center"
                >
                  <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center mb-1">
                    <Check className="w-5 h-5 text-emerald-800" />
                  </div>
                  <h4 className="font-serif text-lg font-bold text-espresso">Corner Table Secured!</h4>
                  <div className="text-[11px] text-latte border-t border-emerald-300/30 pt-3 flex flex-col gap-1 w-full font-mono text-center">
                    <span className="uppercase text-[9px] font-semibold text-emerald-800 tracking-wider">Reservation Voucher</span>
                    <div>LOCATION: Noir Beans - {selectedLoc}</div>
                    <div>GUESTS: {guestCount} Person(s)</div>
                    <div>DATE: {bookDate}</div>
                    <div>TIME SLOT: {bookTime}</div>
                  </div>
                  <span className="text-[9px] text-emerald-800 font-bold bg-[#D4EAD1] px-3 py-1 rounded-full mt-3 flex items-center gap-1">
                    <Sparkles className="w-2.5 h-2.5 text-yellow-600 animate-pulse" /> Code sent to profile pass
                  </span>
                </motion.div>
              )}

              <button
                onClick={() => setShowBooking(false)}
                className="mt-6 text-[10px] font-mono uppercase tracking-wider text-latte hover:text-espresso"
              >
                Close & Cancel
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
