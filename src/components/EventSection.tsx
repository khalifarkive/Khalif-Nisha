import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  Copy,
  MapPin,
  Navigation,
  Calendar,
  CalendarPlus,
  Clock,
  Download,
} from 'lucide-react';
import { BatikDivider, VenueRouteIllustration } from './BatikMotifs';

const VENUE_NAME = 'Asiana Grand Hall Selayang';

const VENUE_ADDRESS =
  'D-G-1, Emerald Avenue Selayang, Jalan PS11, Prima Selayang, 68100 Batu Caves, Selangor';

const FULL_VENUE_LOCATION = `${VENUE_NAME}, ${VENUE_ADDRESS}`;

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Asiana+Grand+Hall+Selayang+Emerald+Avenue+Selayang+68100+Batu+Caves+Selangor';

const WAZE_URL =
  'https://waze.com/ul?q=Asiana%20Grand%20Hall%20Selayang%20Emerald%20Avenue&navigate=yes';

// Reception: Saturday, 8 May 2027, 11:30 AM - 4:00 PM MYT (UTC+8 => 03:30Z - 08:00Z)
const GOOGLE_CALENDAR_URL = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
  'Walimatul Urus: Khalif Idham & Nisha Rahayu'
)}&dates=20270508T033000Z/20270508T080000Z&details=${encodeURIComponent(
  'Walimatul Urus Khalif Idham & Nisha Rahayu. Kehadiran Tetamu: 11:30 pagi, Ketibaan Pengantin: 12:30 tengah hari, Majlis Berakhir: 4:00 petang.'
)}&location=${encodeURIComponent(FULL_VENUE_LOCATION)}`;

const RSVP_STORAGE_KEY = 'khalif_nisha_rsvp_preview_v1';

interface SavedRsvp {
  name: string;
  attending: 'yes' | 'no';
  guests: number;
}

function downloadWeddingIcs() {
  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Khalif Idham & Nisha Rahayu//Walimatul Urus//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:khalif-nisha-20270508@walimatulurus',
    'DTSTAMP:20261203T000000Z',
    'DTSTART:20270508T033000Z',
    'DTEND:20270508T080000Z',
    'SUMMARY:Walimatul Urus: Khalif Idham & Nisha Rahayu',
    `LOCATION:${FULL_VENUE_LOCATION.replace(/,/g, '\\,')}`,
    'DESCRIPTION:Walimatul Urus Khalif Idham & Nisha Rahayu. Kehadiran Tetamu 11:30 pagi\\, Ketibaan Pengantin 12:30 tengah hari\\, Majlis Berakhir 4:00 petang.',
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'ACTION:DISPLAY',
    'DESCRIPTION:Tomorrow: Wedding of Khalif Idham & Nisha Rahayu at Asiana Grand Hall Selayang',
    'END:VALARM',
    'BEGIN:VALARM',
    'TRIGGER:-PT2H',
    'ACTION:DISPLAY',
    'DESCRIPTION:In 2 hours: Wedding of Khalif Idham & Nisha Rahayu at Asiana Grand Hall Selayang',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'khalif-nisha-wedding-2027.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function EventSection() {
  const [copied, setCopied] = useState(false);
  const [savedRsvp, setSavedRsvp] = useState<SavedRsvp | null>(() => {
    try {
      const raw = window.localStorage.getItem(RSVP_STORAGE_KEY);
      if (raw) {
        return JSON.parse(raw) as SavedRsvp;
      }
    } catch {
      // Ignore storage read errors
    }
    return null;
  });
  const [guestName, setGuestName] = useState(savedRsvp?.name ?? '');
  const [attending, setAttending] = useState<'yes' | 'no'>(savedRsvp?.attending ?? 'yes');
  const [guestCount, setGuestCount] = useState<number>(savedRsvp?.guests ?? 2);
  const [rsvpError, setRsvpError] = useState('');

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(VENUE_ADDRESS);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = guestName.trim();
    if (trimmed.length < 2) {
      setRsvpError('Please enter your full name to confirm your RSVP.');
      return;
    }

    const payload: SavedRsvp = {
      name: trimmed,
      attending,
      guests: attending === 'yes' ? guestCount : 0,
    };

    setSavedRsvp(payload);
    setRsvpError('');
    try {
      window.localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage write errors
    }
  };

  const handleResetRsvp = () => {
    setSavedRsvp(null);
    setRsvpError('');
    try {
      window.localStorage.removeItem(RSVP_STORAGE_KEY);
    } catch {
      // Ignore storage remove errors
    }
  };

  return (
    <section
      id="details"
      className="relative py-20 sm:py-28 px-4 sm:px-8 border-t border-[#8B6636]/20 bg-[#F3ECE0]/55"
    >
      <div className="max-w-5xl mx-auto">
        {/* Formal Malay Invitation Opening */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-xs sm:text-sm tracking-[0.12em] text-[#7A5618] font-medium">
            Walimatul Urus · Invitation
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#241710] leading-tight [text-wrap:balance]">
            Assalamualaikum Warahmatullahi Wabarakatuh
          </h2>
          <p className="mt-4 font-sans text-[15px] sm:text-base leading-relaxed text-[#5A4030]">
            With gratitude to Allah SWT, Saharuddin bin Ahmad &amp; Mama norris,
            together with Eko Purnomo bin Bisri &amp; Eni Rahayu binti Slamet, warmly invite you to grace the
            wedding reception of our beloved children.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <BatikDivider className="my-12" />
        </motion.div>

        {/* Two-Column Split: Ceremony Schedule & Venue Directions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Atur Cara Majlis (Ceremony Schedule) */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 bg-[#FAF6EE] border border-[#8B6636]/20 rounded-xl p-6 sm:p-8"
          >
            <div className="flex items-center gap-2.5 text-[#7A5618] text-xs font-medium tracking-[0.1em]">
              <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Atur Cara Majlis · Program</span>
            </div>

            <h3 className="mt-3 font-display text-2xl sm:text-3xl font-semibold text-[#241710]">
              Saturday, 8 May 2027
            </h3>
            <p className="mt-1 text-sm text-[#5A4030]">
              Selayang · Selangor
            </p>

            <div className="mt-8 mb-2 space-y-0">
              {[
                { time: '11:30 pagi', label: 'Kehadiran Tetamu' },
                { time: '12:30 tengah hari', label: 'Ketibaan Pengantin' },
                { time: '4:00 petang', label: 'Majlis Berakhir' },
              ].map((item, idx, arr) => (
                <div
                  key={item.time}
                  className="grid grid-cols-[1fr_auto_1fr] items-stretch gap-x-4 sm:gap-x-5"
                >
                  <div className="py-3 text-right font-display text-lg sm:text-xl text-[#5A4030] tabular-nums leading-snug">
                    {item.time}
                  </div>
                  <div className="relative flex flex-col items-center" aria-hidden="true">
                    <span
                      className={`w-px flex-1 ${
                        idx === 0 ? 'bg-transparent' : 'bg-[#A67C2E]/45'
                      }`}
                    />
                    <span className="h-3 w-3 rounded-full bg-[#7A5618] ring-2 ring-[#FAF6EE] shrink-0" />
                    <span
                      className={`w-px flex-1 ${
                        idx === arr.length - 1 ? 'bg-transparent' : 'bg-[#A67C2E]/45'
                      }`}
                    />
                  </div>
                  <div className="py-3 text-left font-display text-lg sm:text-xl font-medium text-[#241710] leading-snug">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-[#8B6636]/15 flex items-start gap-3 text-sm text-[#5A4030]">
              <Clock className="w-4 h-4 text-[#7A5618] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <span className="font-medium text-[#241710]">Attire ·</span>{' '}
                Baju Batik, Baju Kurung, Kebaya, atau Berkolar.
              </div>
            </div>
          </motion.div>

          {/* Right Column: Venue & Directions */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-[#FAF6EE] border border-[#8B6636]/20 rounded-xl p-6 sm:p-8"
          >
            <div className="flex items-center gap-2.5 text-[#7A5618] text-xs font-medium tracking-[0.1em]">
              <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Lokasi &amp; Arah · Venue Directions</span>
            </div>

            <h3 className="mt-3 font-display text-2xl sm:text-3xl font-semibold text-[#241710]">
              Asiana Grand Hall Selayang
            </h3>
            <p className="mt-1.5 text-sm sm:text-[15px] text-[#5A4030] leading-relaxed">
              {VENUE_ADDRESS}
            </p>

            <div className="mt-5">
              <VenueRouteIllustration />
            </div>

            <div className="mt-6 pt-5 border-t border-[#8B6636]/15 flex flex-wrap items-center gap-3">
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#7A5618] text-[#FAF6EE] text-sm font-medium hover:bg-[#5E4110] transition-colors whitespace-nowrap shrink-0"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                Open in Google Maps
              </a>
              <a
                href={WAZE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#8B6636]/35 text-[#241710] text-sm font-medium hover:bg-[#F3ECE0] transition-colors whitespace-nowrap shrink-0"
              >
                Open in Waze
              </a>
              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#8B6636]/35 text-[#241710] text-sm font-medium hover:bg-[#F3ECE0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#7A5618]" aria-hidden="true" />
                    Address Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#5A4030]" aria-hidden="true" />
                    Copy Address
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>

        {/* Interactive RSVP & Phone Calendar Reminder */}
        <motion.div
          id="rsvp-slot"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 bg-[#FAF6EE] border border-[#8B6636]/20 rounded-xl p-6 sm:p-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 pb-5 border-b border-[#8B6636]/15">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium tracking-[0.1em] text-[#7A5618]">
                <CalendarPlus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Kehadiran Tetamu · RSVP</span>
              </div>
              <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[#241710]">
                Confirm Your Attendance
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#5A4030]">
              Saturday, 8 May 2027 · Asiana Grand Hall Selayang
            </p>
          </div>

          {!savedRsvp ? (
            <form onSubmit={handleRsvpSubmit} noValidate className="mt-6">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
                <div className="sm:col-span-5">
                  <label
                    htmlFor="rsvp-name"
                    className="block text-xs font-medium text-[#241710] mb-1.5"
                  >
                    Guest Full Name
                  </label>
                  <input
                    id="rsvp-name"
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="e.g. Farah Nabilah"
                    maxLength={80}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#8B6636]/30 bg-[#F3ECE0]/45 text-sm text-[#241710] placeholder:text-[#5A4030]/55 focus:outline-none focus:ring-2 focus:ring-[#A67C2E]"
                  />
                </div>

                <div className="sm:col-span-4">
                  <label
                    htmlFor="rsvp-attending"
                    className="block text-xs font-medium text-[#241710] mb-1.5"
                  >
                    Attendance
                  </label>
                  <select
                    id="rsvp-attending"
                    value={attending}
                    onChange={(e) => setAttending(e.target.value as 'yes' | 'no')}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#8B6636]/30 bg-[#F3ECE0]/45 text-sm text-[#241710] focus:outline-none focus:ring-2 focus:ring-[#A67C2E]"
                  >
                    <option value="yes">Hadir · Joyfully Attending</option>
                    <option value="no">Tidak Hadir · Unable to Attend</option>
                  </select>
                </div>

                <div className="sm:col-span-3">
                  <label
                    htmlFor="rsvp-guests"
                    className="block text-xs font-medium text-[#241710] mb-1.5"
                  >
                    Guests
                  </label>
                  <select
                    id="rsvp-guests"
                    value={guestCount}
                    disabled={attending === 'no'}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#8B6636]/30 bg-[#F3ECE0]/45 text-sm text-[#241710] disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-[#A67C2E]"
                  >
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {rsvpError && (
                <p className="mt-3 text-xs font-medium text-[#8B261D]" role="alert">
                  {rsvpError}
                </p>
              )}

              <div className="mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <p className="text-xs text-[#5A4030]">
                  Confirming attendance will give you one-tap options to save a reminder on your phone calendar.
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#7A5618] text-[#FAF6EE] text-sm font-medium hover:bg-[#5E4110] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Check className="w-4 h-4" aria-hidden="true" />
                  Confirm Attendance
                </button>
              </div>
            </form>
          ) : (
            <div className="mt-6" role="status">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <p className="font-display text-2xl font-semibold text-[#241710]">
                    {savedRsvp.attending === 'yes'
                      ? `Terima kasih, ${savedRsvp.name}!`
                      : `Thank you for letting us know, ${savedRsvp.name}`}
                  </p>
                  <p className="mt-1 text-sm text-[#5A4030]">
                    {savedRsvp.attending === 'yes'
                      ? `Attendance recorded for ${savedRsvp.guests} ${
                          savedRsvp.guests === 1 ? 'guest' : 'guests'
                        }. We look forward to celebrating with you on 8 May 2027.`
                      : 'We will miss having you there, and you are always welcome to leave a prayer or wish in the guestbook below.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleResetRsvp}
                  className="px-3.5 py-2 rounded-lg border border-[#8B6636]/35 text-xs sm:text-sm font-medium text-[#241710] hover:bg-[#F3ECE0] transition-colors whitespace-nowrap shrink-0 self-start sm:self-center cursor-pointer"
                >
                  Edit Response
                </button>
              </div>

              {savedRsvp.attending === 'yes' && (
                <div className="mt-5 pt-5 border-t border-[#8B6636]/15">
                  <p className="text-xs font-medium text-[#7A5618]">
                    Save the date &amp; set a reminder on your phone calendar
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <a
                      href={GOOGLE_CALENDAR_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#7A5618] text-[#FAF6EE] text-sm font-medium hover:bg-[#5E4110] transition-colors whitespace-nowrap shrink-0"
                    >
                      <CalendarPlus className="w-4 h-4" aria-hidden="true" />
                      Add to Google Calendar
                    </a>
                    <button
                      type="button"
                      onClick={downloadWeddingIcs}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#8B6636]/35 text-[#241710] text-sm font-medium hover:bg-[#F3ECE0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Download className="w-4 h-4 text-[#7A5618]" aria-hidden="true" />
                      Save to Apple / Phone Calendar (.ics)
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
