import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Heart, Image as ImageIcon, Send, X } from 'lucide-react';
import { BatikDivider } from './BatikMotifs';

interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  aspectClass: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'courtyard',
    src: '',
    alt: 'Photo placeholder 1',
    title: 'Photo Slot 01',
    caption: 'Landscape portrait placeholder (4:3)',
    aspectClass: 'md:col-span-7 aspect-[4/3]',
  },
  {
    id: 'hantaran',
    src: '',
    alt: 'Photo placeholder 2',
    title: 'Photo Slot 02',
    caption: 'Detail portrait placeholder',
    aspectClass: 'md:col-span-5 aspect-[4/3] md:aspect-auto md:h-full',
  },
  {
    id: 'batik',
    src: '',
    alt: 'Photo placeholder 3',
    title: 'Photo Slot 03',
    caption: 'Detail portrait placeholder',
    aspectClass: 'md:col-span-5 aspect-[4/3] md:aspect-auto md:h-full',
  },
  {
    id: 'pelamin',
    src: '',
    alt: 'Photo placeholder 4',
    title: 'Photo Slot 04',
    caption: 'Landscape portrait placeholder (4:3)',
    aspectClass: 'md:col-span-7 aspect-[4/3]',
  },
];

type RelationshipGroup = 'Family' | 'Friend';

interface GuestWish {
  id: string;
  name: string;
  relation: RelationshipGroup;
  message: string;
  createdAt: string;
}

const STORAGE_KEY = 'khalif_nisha_guestbook_wishes_v1';

const INITIAL_WISHES: GuestWish[] = [
  {
    id: 'w1',
    name: 'Hjh. Zainab & Family',
    relation: 'Family',
    message:
      'Barakallahu lakuma wa baraka alaikuma. May your marriage be blessed with sakinah, mawaddah, and rahmah until Jannah.',
    createdAt: '2 days ago',
  },
  {
    id: 'w2',
    name: 'Syafiq & Nadiah',
    relation: 'Friend',
    message:
      'Selamat Pengantin Baru Khalif Idham & Nisha Rahayu! Counting down the days to celebrate with both of you in Selayang.',
    createdAt: '4 days ago',
  },
  {
    id: 'w3',
    name: 'Dr. Hafizuddin Rahman',
    relation: 'Friend',
    message:
      'Wishing you both a lifetime of patience, warmth, and shared laughter as you begin this beautiful chapter together.',
    createdAt: '1 week ago',
  },
  {
    id: 'w4',
    name: 'Mak Cik Rosnah',
    relation: 'Family',
    message:
      'Semoga ikatan perkahwinan ini kekal bahagia ke anak cucu. Cantik sungguh tema batik tradisional ini!',
    createdAt: '1 week ago',
  },
];

function GalleryCard({
  item,
  onSelect,
}: {
  item: GalleryItem;
  onSelect: () => void;
}) {
  const [imgError, setImgError] = useState(false);
  const showPlaceholder = !item.src || imgError;

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`group relative overflow-hidden rounded-xl border border-dashed border-[#A67C2E]/45 bg-[#F3ECE0] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A5618] ${item.aspectClass}`}
    >
      {!showPlaceholder ? (
        <>
          <img
            src={item.src}
            alt={item.alt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#241710]/80 via-[#241710]/15 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100"
            aria-hidden="true"
          />
          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-[#FAF6EE]">
            <p className="font-display text-lg sm:text-xl font-semibold leading-snug">
              {item.title}
            </p>
            <p className="mt-0.5 text-xs sm:text-[13px] text-[#FAF6EE]/85">
              {item.caption}
            </p>
          </div>
        </>
      ) : (
        <div className="flex h-full min-h-56 w-full flex-col items-center justify-center bg-batik-kawung p-6 text-center transition-colors duration-200 group-hover:bg-[#EFE6D6]">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#8B6636]/30 bg-[#FAF6EE] text-[#7A5618]">
            <ImageIcon className="h-5 w-5" aria-hidden="true" />
          </div>
          <span className="mt-3 font-display text-xl font-semibold text-[#241710]">
            {item.title}
          </span>
          <span className="mt-1 text-xs text-[#5A4030]">{item.caption}</span>
        </div>
      )}
    </button>
  );
}

export function GalleryAndGuestbookSection({
  showGallery = false,
}: {
  showGallery?: boolean;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [wishes, setWishes] = useState<GuestWish[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Array<Omit<GuestWish, 'relation'> & { relation: string }>;
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map((wish) => ({
            ...wish,
            relation: wish.relation === 'Family' ? 'Family' : 'Friend',
          }));
        }
      }
    } catch {
      // Fallback to seeded wishes
    }
    return INITIAL_WISHES;
  });

  const [filter, setFilter] = useState<'All' | RelationshipGroup>('All');
  const [guestName, setGuestName] = useState('');
  const [relation, setRelation] = useState<RelationshipGroup>('Friend');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishes]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_ITEMS.length));
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex]);

  const handleSubmitWish = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = guestName.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setFormError('Please enter your name so the couple knows who sent the wish.');
      return;
    }
    if (trimmedMessage.length < 5) {
      setFormError('Please write a short blessing or message (at least 5 characters).');
      return;
    }

    const newWish: GuestWish = {
      id: `wish_${Date.now()}`,
      name: trimmedName,
      relation,
      message: trimmedMessage,
      createdAt: 'Just now',
    };

    setWishes((prev) => [newWish, ...prev]);
    setGuestName('');
    setMessage('');
    setFormError('');
    setFilter('All');
    setSubmittedNotice(true);
    window.setTimeout(() => setSubmittedNotice(false), 3500);
  };

  const filteredWishes =
    filter === 'All' ? wishes : wishes.filter((w) => w.relation === filter);

  const activePhoto = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section
      id={showGallery ? 'gallery' : 'wishes'}
      className="py-20 sm:py-28 px-4 sm:px-8 border-t border-[#8B6636]/20 bg-[#FAF6EE]"
    >
      <div className="max-w-5xl mx-auto">
        {showGallery && (
          <>
            {/* Photo Gallery */}
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-xs sm:text-sm tracking-[0.12em] text-[#7A5618] font-medium">
                Galeri Kenangan · Moments
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#241710] [text-wrap:balance]">
                Portraits &amp; Heritage Details
              </h2>
              <p className="mt-3 text-[15px] sm:text-base text-[#5A4030]">
                Gallery placeholders reserved for upcoming wedding photographs.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 md:auto-rows-[280px]">
              {GALLERY_ITEMS.map((item, idx) => (
                <GalleryCard
                  key={item.id}
                  item={item}
                  onSelect={() => setActiveIndex(idx)}
                />
              ))}
            </div>

            <BatikDivider className="my-16 sm:my-20" />
          </>
        )}

        {/* Guestbook (Buku Tetamu) */}
        <div id="guestbook" className="scroll-mt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
          >
            <div>
              <p className="text-xs sm:text-sm tracking-[0.12em] text-[#7A5618] font-medium">
                Buku Tetamu · Guestbook
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#241710]">
                Blessings &amp; Wishes for the Couple
              </h2>
            </div>

            {/* Interactive Filter Control */}
            <div
              className="inline-flex items-center gap-1 p-1 rounded-lg border border-[#8B6636]/25 bg-[#F3ECE0] self-start"
              role="group"
              aria-label="Filter guestbook wishes"
            >
              {(['All', 'Family', 'Friend'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filter === tab
                      ? 'bg-[#7A5618] text-[#FAF6EE]'
                      : 'text-[#5A4030] hover:text-[#241710]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Wish Composer Form */}
            <motion.form
              onSubmit={handleSubmitWish}
              noValidate
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 bg-[#F3ECE0]/70 border border-[#8B6636]/20 rounded-xl p-6 sm:p-7"
            >
              <h3 className="font-display text-2xl font-semibold text-[#241710]">
                Write a Wedding Wish
              </h3>
              <p className="mt-1 text-sm text-[#5A4030]">
                Share a prayer, doa, or warm note for Khalif Idham &amp; Nisha Rahayu.
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="guest-name"
                    className="block text-xs font-medium text-[#241710] mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="guest-name"
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="e.g. Amirul & Hana"
                    maxLength={60}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#8B6636]/30 bg-[#FAF6EE] text-sm text-[#241710] placeholder:text-[#5A4030]/55 focus:outline-none focus:ring-2 focus:ring-[#A67C2E]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="guest-relation"
                    className="block text-xs font-medium text-[#241710] mb-1.5"
                  >
                    Relationship
                  </label>
                  <select
                    id="guest-relation"
                    value={relation}
                    onChange={(e) => setRelation(e.target.value as RelationshipGroup)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#8B6636]/30 bg-[#FAF6EE] text-sm text-[#241710] focus:outline-none focus:ring-2 focus:ring-[#A67C2E]"
                  >
                    <option value="Family">Family</option>
                    <option value="Friend">Friend</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="guest-message"
                    className="block text-xs font-medium text-[#241710] mb-1.5"
                  >
                    Ucapan &amp; Doa
                  </label>
                  <textarea
                    id="guest-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Selamat Pengantin Baru! May your union be blessed..."
                    maxLength={320}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#8B6636]/30 bg-[#FAF6EE] text-sm text-[#241710] placeholder:text-[#5A4030]/55 focus:outline-none focus:ring-2 focus:ring-[#A67C2E] resize-none"
                  />
                </div>

                {formError && (
                  <p className="text-xs font-medium text-[#8B261D]" role="alert">
                    {formError}
                  </p>
                )}

                {submittedNotice && (
                  <div
                    className="flex items-center gap-2 rounded-lg border border-[#7A5618]/30 bg-[#FAF6EE] px-3.5 py-2.5 text-xs font-medium text-[#7A5618]"
                    role="status"
                  >
                    <Heart className="w-3.5 h-3.5 fill-current shrink-0" aria-hidden="true" />
                    <span>Terima kasih! Your blessing has been added to the guestbook.</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#7A5618] text-[#FAF6EE] text-sm font-medium hover:bg-[#5E4110] transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  Post Wish to Guestbook
                </button>
              </div>
            </motion.form>

            {/* Wishes Feed */}
            <div className="lg:col-span-7 space-y-4">
              {filteredWishes.length === 0 ? (
                <div className="border border-[#8B6636]/20 rounded-xl p-8 text-center text-sm text-[#5A4030]">
                  No wishes in this category yet. Be the first to leave a blessing.
                </div>
              ) : (
                filteredWishes.map((wish, idx) => (
                  <motion.article
                    key={wish.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.15 }}
                    transition={{
                      duration: 0.5,
                      delay: Math.min(idx * 0.06, 0.24),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="border border-[#8B6636]/20 bg-[#FAF6EE] rounded-xl p-5 sm:p-6"
                  >
                    <p className="text-[15px] leading-relaxed text-[#241710]">
                      “{wish.message}”
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#5A4030]">
                      <span className="font-medium text-[#241710]">{wish.name}</span>
                      <span aria-hidden="true">·</span>
                      <span>{wish.relation}</span>
                      <span aria-hidden="true">·</span>
                      <span>{wish.createdAt}</span>
                    </div>
                  </motion.article>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {showGallery && activePhoto && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#241710]/92 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close gallery preview"
              className="absolute -top-12 right-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm text-[#FAF6EE] hover:bg-white/10 transition-colors cursor-pointer"
            >
              <span>Close</span>
              <X className="w-5 h-5" />
            </button>

            <div className="overflow-hidden rounded-xl border border-[#C29642]/35 bg-[#241710]">
              {activePhoto.src ? (
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  referrerPolicy="no-referrer"
                  className="max-h-[72vh] w-full object-contain bg-[#1A100B]"
                />
              ) : (
                <div className="flex h-80 sm:h-[420px] w-full flex-col items-center justify-center bg-[#1A100B] p-8 text-center text-[#FAF6EE]">
                  <ImageIcon className="h-9 w-9 text-[#C29642]" aria-hidden="true" />
                  <p className="mt-3 font-display text-2xl">{activePhoto.title}</p>
                  <p className="mt-1 text-sm text-[#FAF6EE]/70">
                    Empty photo placeholder — ready to be replaced with your wedding photo.
                  </p>
                </div>
              )}
              <div className="flex items-center justify-between gap-4 px-5 py-4 bg-[#241710] text-[#FAF6EE]">
                <div>
                  <h3 className="font-display text-xl font-semibold">{activePhoto.title}</h3>
                  <p className="text-xs sm:text-sm text-[#FAF6EE]/80">{activePhoto.caption}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                      )
                    }
                    className="p-2 rounded-lg border border-[#C29642]/35 text-[#FAF6EE] hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() =>
                      setActiveIndex((activeIndex + 1) % GALLERY_ITEMS.length)
                    }
                    className="p-2 rounded-lg border border-[#C29642]/35 text-[#FAF6EE] hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
