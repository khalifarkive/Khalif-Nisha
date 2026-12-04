# Pre-Launch Checklist — Khalif Idham & Nisha Rahayu

Use this checklist before sharing the live wedding invitation link with guests.

## 1. Guestbook Database & Moderation (Firebase Firestore)
- [ ] Enable **Firebase Firestore** and **Firebase Authentication (Google Sign-In)** when prompted in AI Studio.
- [ ] Migrate the guestbook in `src/components/GalleryAndGuestbookSection.tsx` from browser `localStorage` to a shared Firestore `wishes` collection so all guests see everyone's messages across devices.
- [ ] Add **Private Admin Mode** restricted to your email (`minatoyuqi@gmail.com`, plus your partner's email if needed) with one-tap **Hide** and **Delete** controls for any unwanted or troll messages.
- [ ] Review and deploy hardened `firestore.rules` before sharing the public link.

## 2. RSVP Storage (Built-in Form + Phone Calendar)
- [ ] Connect the built-in RSVP form in `src/components/EventSection.tsx` from `localStorage` preview mode to a shared Firestore `rsvps` collection (alongside the guestbook) so you can track total guest headcount centrally.
- [ ] Restrict reading the full RSVP guest list in `firestore.rules` strictly to admin email(s) (`minatoyuqi@gmail.com`) while allowing guests to submit their response.

## 3. Photo Gallery (Optional)
- [ ] Decide whether to keep the Photo Gallery hidden or re-enable it.
- [ ] To re-enable: upload your photos, update `GALLERY_ITEMS` in `src/components/GalleryAndGuestbookSection.tsx`, and set `SHOW_GALLERY = true` in `src/App.tsx`.

## 4. Final Content & Link Check
- [ ] Verify hero portrait (`Photos/portrait01.jpeg`) and couple caption (`Khalif Idham & Nisha Rahayu`).
- [ ] Verify countdown target date (`8 May 2027` at `10:00 AM` MYT in `src/components/CountdownTimer.tsx`).
- [ ] Double-check parents' names, ceremony timings (`Atur Cara Majlis`), and venue directions (`Asiana Grand Hall Selayang, D-G-1, Emerald Avenue Selayang, Jalan PS11, Prima Selayang, 68100 Batu Caves, Selangor`).
- [ ] Test the Google Maps, Waze, and Copy Address buttons on mobile and desktop.
