import React, { useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { motion, MotionConfig } from 'motion/react';
import heroPortraitImg from '@/Photos/portrait01.jpeg';
import { CountdownTimer } from './components/CountdownTimer';
import { EventSection } from './components/EventSection';
import { GalleryAndGuestbookSection } from './components/GalleryAndGuestbookSection';

const SHOW_GALLERY = false;

export default function App() {
  const [heroImgError, setHeroImgError] = useState(false);
  const [rollerCycle, setRollerCycle] = useState(0);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF6EE] text-[#241710] bg-batik-subtle">
      {/* Top Bar: Strict 3-Zone Contract */}
      <header className="sticky top-0 z-40 border-b border-[#8B6636]/20 bg-[#FAF6EE]/92 backdrop-blur-md">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3 sm:gap-8 px-4 sm:px-8 h-16">
          {/* Zone 1: Single-line Wordmark */}
          <a
            href="#portrait"
            className="font-display text-[17px] sm:text-2xl font-semibold tracking-tight text-[#241710] whitespace-nowrap truncate"
          >
            Khalif Idham &amp; Nisha Rahayu
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5A4030]"
          >
            <a
              href="#details"
              className="hover:text-[#241710] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Event Details
            </a>
            {SHOW_GALLERY && (
              <a
                href="#gallery"
                className="hover:text-[#241710] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                Gallery
              </a>
            )}
            <a
              href="#guestbook"
              className="hover:text-[#241710] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Guestbook
            </a>
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center shrink-0">
            <a
              href="#guestbook"
              className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg bg-[#7A5618] text-[#FAF6EE] text-xs sm:text-sm font-medium hover:bg-[#5E4110] transition-colors whitespace-nowrap shrink-0"
            >
              Leave a Wish
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* SECTION 1: Couple Portrait Hero & Countdown Timer */}
        <section
          id="portrait"
          className="relative pt-8 pb-16 sm:pt-12 sm:pb-24 px-4 sm:px-8"
        >
          <div className="max-w-4xl mx-auto">
            {/* Retro Wooden CRT TV Frame */}
            <div className="relative">
              {/* Outer metallic rim & walnut wood-grain cabinet */}
              <div className="relative rounded-2xl p-2.5 sm:p-4 shadow-xl border-2 border-[#C8BEB0] ring-1 ring-[#3A2315]/40 bg-walnut-cabinet">
                <div className="flex items-stretch gap-2 sm:gap-3.5">
                  {/* Left/Center: Curved Dark CRT Bezel & Screen */}
                  <div className="relative flex-1 overflow-hidden rounded-[22px] sm:rounded-[30px] bg-[#14100E] p-2 sm:p-3.5 shadow-[inset_0_3px_14px_rgba(0,0,0,0.85)] border border-[#2C1E16]">
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[16px] sm:rounded-[22px] bg-[#1C1613]">
                      {!heroImgError ? (
                        <img
                          src={heroPortraitImg}
                          alt="Khalif Idham and Nisha Rahayu seated together in a classic Malay heritage portrait"
                          referrerPolicy="no-referrer"
                          onError={() => setHeroImgError(true)}
                          className="h-full w-full object-cover object-[center_20%]"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-[#241710] p-8 text-center text-[#FAF6EE]">
                          <span className="font-display text-4xl sm:text-5xl">
                            Khalif Idham &amp; Nisha Rahayu
                          </span>
                          <span className="mt-2 text-sm text-[#C29642]">
                            8 May 2027 · Selayang, Selangor
                          </span>
                        </div>
                      )}

                      {/* Subtle CRT glass sheen (light on mobile, deeper bottom scrim on sm+ for overlay caption) */}
                      <div
                        className="pointer-events-none absolute inset-0 shadow-[inset_0_0_28px_rgba(0,0,0,0.45)] sm:bg-gradient-to-t sm:from-[#19110C]/90 sm:via-[#19110C]/20 sm:to-transparent"
                        aria-hidden="true"
                      />

                      {/* Desktop/Tablet Editorial Couple Caption (inside screen on sm+) */}
                      <div className="hidden sm:block absolute inset-x-0 bottom-0 p-8 text-center text-[#FAF6EE]">
                        <p className="text-sm tracking-[0.14em] text-[#E6C785]">
                          Walimatul Urus · The Wedding of
                        </p>
                        <h1 className="mt-2 font-display text-5xl font-semibold tracking-tight leading-none [text-wrap:balance]">
                          Khalif Idham &amp; Nisha Rahayu
                        </h1>
                        <p className="mt-3 text-sm text-[#FAF6EE]/90">
                          Saturday, 8 May 2027 · Selayang, Selangor
                        </p>
                      </div>

                      {/* Sliding Wooden Tambour Roller Doors (open on load) */}
                      <div
                        key={rollerCycle}
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-20 flex overflow-hidden"
                      >
                        <motion.div
                          initial={{ x: '0%' }}
                          animate={{ x: '-102%' }}
                          transition={{
                            duration: 1.15,
                            delay: 0.25,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="relative h-full w-1/2 bg-tambour-slats border-r border-[#A67C2E]/70 shadow-[8px_0_24px_rgba(0,0,0,0.65)]"
                        >
                          <div className="absolute inset-y-0 right-1.5 sm:right-2.5 flex items-center">
                            <span className="h-12 sm:h-16 w-1 sm:w-1.5 rounded-full bg-gradient-to-b from-[#E6C785] via-[#A67C2E] to-[#7A5618] shadow-sm" />
                          </div>
                        </motion.div>
                        <motion.div
                          initial={{ x: '0%' }}
                          animate={{ x: '102%' }}
                          transition={{
                            duration: 1.15,
                            delay: 0.25,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="relative h-full w-1/2 bg-tambour-slats border-l border-[#A67C2E]/70 shadow-[-8px_0_24px_rgba(0,0,0,0.65)]"
                        >
                          <div className="absolute inset-y-0 left-1.5 sm:left-2.5 flex items-center">
                            <span className="h-12 sm:h-16 w-1 sm:w-1.5 rounded-full bg-gradient-to-b from-[#E6C785] via-[#A67C2E] to-[#7A5618] shadow-sm" />
                          </div>
                        </motion.div>
                      </div>
                    </div>
                  </div>

                  {/* Right: Brushed Ivory/Silver TV Control Panel */}
                  <div className="w-12 sm:w-20 md:w-24 shrink-0 rounded-md border border-[#A59A8B] bg-gradient-to-b from-[#ECE6DC] via-[#DFD8CC] to-[#CEC5B6] px-1.5 py-3 sm:px-3 sm:py-5 flex flex-col items-center justify-between shadow-[inset_0_1px_2px_rgba(255,255,255,0.8)]">
                    {/* Top 3 Tuning Knobs */}
                    <div aria-hidden="true" className="flex flex-col items-center gap-2.5 sm:gap-3.5">
                      {[0, 1, 2].map((knob) => (
                        <div
                          key={knob}
                          className="h-4 w-4 sm:h-6 sm:w-6 rounded-full border border-[#5A4B3F] bg-gradient-to-br from-[#9C9184] via-[#4A3E35] to-[#231B16] shadow-[0_2px_3px_rgba(0,0,0,0.35),inset_0_1px_1px_rgba(255,255,255,0.4)] flex items-center justify-center"
                        >
                          <span className="h-2 w-0.5 sm:h-2.5 rounded-full bg-[#D9D0C3]/75 rotate-45" />
                        </div>
                      ))}
                    </div>

                    {/* Middle Vertical Channel Scale Window */}
                    <div
                      aria-hidden="true"
                      className="my-2 w-3.5 sm:w-5 flex-1 max-h-28 sm:max-h-36 rounded-sm border border-[#7D7164] bg-[#2B221D] p-1 flex flex-col justify-between shadow-inner"
                    >
                      <div className="h-1 w-full bg-[#C29642]/80 rounded-full" />
                      <div className="space-y-1 opacity-55">
                        <div className="h-px w-full bg-[#FAF6EE]" />
                        <div className="h-px w-2/3 bg-[#FAF6EE]" />
                        <div className="h-px w-full bg-[#FAF6EE]" />
                        <div className="h-px w-2/3 bg-[#FAF6EE]" />
                        <div className="h-px w-full bg-[#FAF6EE]" />
                      </div>
                      <div className="h-1.5 w-full bg-[#A67C2E] rounded-xs" />
                    </div>

                    {/* Bottom Main Rotary Dial (click to replay roller animation) */}
                    <button
                      type="button"
                      onClick={() => setRollerCycle((prev) => prev + 1)}
                      aria-label="Replay TV roller door animation"
                      title="Replay TV roller door animation"
                      className="h-7 w-7 sm:h-11 sm:w-11 rounded-full border-2 border-[#7A6F63] bg-gradient-to-br from-[#F7F3EC] to-[#BFB5A6] p-1 shadow-[0_2px_4px_rgba(0,0,0,0.3)] flex items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A5618]"
                    >
                      <div
                        className={`h-full w-full rounded-full border border-[#4A3E35] bg-gradient-to-br from-[#706458] to-[#2C211B] flex items-center justify-center transition-transform duration-300 ${
                          rollerCycle % 2 === 1 ? 'rotate-45' : 'rotate-0'
                        }`}
                      >
                        <span className="h-3 sm:h-4 w-0.5 bg-[#E6C785]/80 rounded-full -rotate-12" />
                      </div>
                    </button>
                  </div>
                </div>

                {/* Subtle Metallic Brand Plate on Lower-Left Wood Bezel */}
                <div
                  aria-hidden="true"
                  className="mt-1.5 sm:mt-2 ml-3 sm:ml-5 inline-block rounded-[2px] border border-[#B8AE9E] bg-gradient-to-r from-[#DFD8CC] to-[#C8BEB0] px-2.5 py-0.5 text-[8px] sm:text-[10px] font-medium tracking-[0.18em] text-[#2B2018] shadow-xs"
                >
                  KHALIF · NISHA
                </div>
              </div>

              {/* Chrome TV Feet */}
              <div
                aria-hidden="true"
                className="flex justify-between px-10 sm:px-20"
              >
                <div className="h-3 sm:h-4 w-2.5 sm:w-3.5 rounded-b-md border-x border-b border-[#8F8679] bg-gradient-to-r from-[#B8B0A4] via-[#EDE7DD] to-[#8F8679]" />
                <div className="h-3 sm:h-4 w-2.5 sm:w-3.5 rounded-b-md border-x border-b border-[#8F8679] bg-gradient-to-r from-[#B8B0A4] via-[#EDE7DD] to-[#8F8679]" />
              </div>
            </div>

            {/* Mobile Editorial Couple Caption (below TV frame on mobile only) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 text-center sm:hidden"
            >
              <p className="text-xs tracking-[0.14em] text-[#7A5618] font-medium">
                Walimatul Urus · The Wedding of
              </p>
              <h1 className="mt-1.5 font-display text-3xl font-semibold tracking-tight leading-tight text-[#241710] [text-wrap:balance]">
                Khalif Idham &amp; Nisha Rahayu
              </h1>
              <p className="mt-1.5 text-xs text-[#5A4030]">
                Saturday, 8 May 2027 · Selayang, Selangor
              </p>
            </motion.div>

            {/* Countdown Timer Directly Anchored Below the Portrait */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 sm:mt-6"
            >
              <CountdownTimer />
            </motion.div>
          </div>
        </section>

        {/* SECTION 2: Event Details, Venue Directions & Future RSVP Slot */}
        <EventSection />

        {/* SECTION 3: Photo Gallery (hidden for now) & Guestbook */}
        <GalleryAndGuestbookSection showGallery={SHOW_GALLERY} />
      </main>

      {/* Quiet Heritage Footer */}
      <footer className="border-t border-[#8B6636]/20 bg-batik-kawung py-10 px-4 sm:px-8">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#5A4030]">
          <div className="font-display text-xl font-semibold text-[#241710]">
            Khalif Idham &amp; Nisha Rahayu · 08.05.2027
          </div>
          <div className="flex flex-wrap items-center justify-center gap-5 text-xs sm:text-sm">
            <a href="#details" className="hover:text-[#241710] transition-colors">
              Event Details
            </a>
            {SHOW_GALLERY && (
              <a href="#gallery" className="hover:text-[#241710] transition-colors">
                Gallery
              </a>
            )}
            <a href="#guestbook" className="hover:text-[#241710] transition-colors">
              Guestbook
            </a>
          </div>
        </div>
      </footer>

      {/* Floating Back to Top Button */}
      <button
        type="button"
        onClick={handleScrollToTop}
        aria-label="Back to top"
        title="Back to top"
        className="fixed bottom-5 right-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#C29642]/50 bg-[#7A5618] text-[#FAF6EE] shadow-md transition-transform duration-150 hover:bg-[#5E4110] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A5618] cursor-pointer"
      >
        <ArrowUp className="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
    </MotionConfig>
  );
}
