/* =====================================================================
   SOREN EN — the song gallery (Chapter 8), in album order.

   NOTES — two places, both optional. Each note is one paragraph
   (a string); <em>…</em> is allowed for titles.
     • A clip's notes  → shown directly under that clip in the song window,
       e.g. what changed in the "2nd production" of Dance With Me.
     • The song's notes (the notes list at the end of each song)
       → shown under "Notes", for anything about the song as a whole.
   The Notes section always shows; until a song has notes it says
   "Notes coming soon."

   Example:
     { label: '1st production', src: 'Dance-With-Me-1st-Production.mp3', duration: 45.26,
       notes: ['First pass with the new vocal model.', 'Drums still from 1999.'] },

   default: true on a clip → the clip that plays first (otherwise the first one).
   1999/2026 pairs list 2026 first.

   slug   → the shareable link, e.g. sorenen.com/dreams/#areatha
   image  → assets/logic/<image>.webp (full size),
            assets/logic/preview/<image>-2400w.webp,
            assets/logic/thumbs/<image>-720w.webp
   w, h   → full-size pixel dimensions of the screenshot
   clips  → files in assets/audio/; duration in seconds
   ===================================================================== */
window.SOREN_SONGS = [
  { slug: 'prelude', title: 'Prelude', image: 'logic-prelude', w: 6004, h: 3318,
    clips: [
      { label: '2026 version', short: '2026', src: 'Prelude-NEW.mp3', duration: 26.04,
        notes: ['Insert caption here'] },
      { label: '1999 version', short: '1999', src: 'Prelude-OLD.mp3', duration: 27.17,
        notes: ['Insert caption here'] }
    ],
    notes: [] },

  { slug: 'i-feel-you', title: 'I Feel You', image: 'logic-I-feel-you', w: 5736, h: 3306,
    clips: [
      { label: '2026 version', short: '2026', src: 'I-Feel-You-NEW.mp3', duration: 39.60,
        notes: ['Insert caption here'] },
      { label: '1999 version', short: '1999', src: 'I-Feel-You-OLD.mp3', duration: 33.96,
        notes: ['Insert caption here'] }
    ],
    notes: [] },

  { slug: 'more', title: 'More', image: 'logic-more', w: 5594, h: 3304,
    clips: [],
    notes: [] },

  { slug: 'happy', title: 'Happy', image: 'logic-happy', w: 5144, h: 3312,
    clips: [],
    notes: [] },

  { slug: 'understand', title: 'Understand', image: 'logic-understand', w: 5998, h: 3302,
    clips: [
      { label: '2026 version', short: '2026', src: 'Understand-NEW.mp3', duration: 29.45,
        notes: ['Insert caption here'] },
      { label: '1999 version', short: '1999', src: 'Understand-OLD.mp3', duration: 29.45,
        notes: ['Insert caption here'] }
    ],
    notes: [] },

  { slug: 'dreams-of-darkness-dreams-of-light', title: 'Dreams of Darkness, Dreams of Light', image: 'logic-dreams', w: 5976, h: 3282,
    clips: [],
    notes: [] },

  { slug: 'flood', title: 'Flood', image: 'logic-flood', w: 5464, h: 3306,
    clips: [
      { label: '2026 version', short: '2026', src: 'Flood-NEW.mp3', duration: 29.45,
        notes: ['Insert caption here'] },
      { label: '1999 version', short: '1999', src: 'Flood-OLD.mp3', duration: 29.45,
        notes: ['Insert caption here'] }
    ],
    notes: [] },

  { slug: 'areatha', title: 'Areatha', image: 'logic-areatha', w: 5850, h: 3318,
    clips: [
      { label: 'Synth replacement', src: 'Areatha-1-Synth-Replacement-OLD.mp3', duration: 10.22,
        notes: ['Insert caption here'] },
      { label: 'AI instrumental verse', src: 'Areatha-2-Instrumental-Verse-AI.mp3', duration: 10.22,
        notes: ['Insert caption here'] },
      { label: 'Final verse', src: 'Areatha-3-Verse-Final.mp3', duration: 10.22,
        notes: ['Insert caption here'] }
    ],
    notes: [] },

  { slug: 'about-you', title: 'About You', image: 'logic-about-you', w: 5634, h: 3316,
    clips: [],
    notes: [] },

  { slug: 'best-destiny', title: 'Best Destiny', image: 'logic-best-destiny', w: 6006, h: 3304,
    clips: [
      { label: '2026 version', short: '2026', src: 'Best-Destiny-NEW.mp3', duration: 29.45,
        notes: ['Insert caption here'] },
      { label: '1999 version', short: '1999', src: 'Best-Destiny-OLD.mp3', duration: 29.45,
        notes: ['Insert caption here'] }
    ],
    notes: [] },

  { slug: 'good', title: 'Good', image: 'logic-good', w: 5596, h: 3306,
    clips: [
      { label: '2026 version', short: '2026', src: 'Good-NEW.mp3', duration: 29.45,
        notes: ['Insert caption here'] },
      { label: '1999 version', short: '1999', src: 'Good-OLD.mp3', duration: 29.45,
        notes: ['Insert caption here'] }
    ],
    notes: [] },

  { slug: 'dance-with-me', title: 'Dance With Me', image: 'logic-dance-with-me', w: 5778, h: 3316,
    clips: [
      { label: 'Original synth (1999)', src: 'Dance-With-Me-OLD-Original-Synth.mp3', duration: 29.45,
        notes: ['Insert caption here'] },
      { label: '1999 version', src: 'Dance-With-Me-OLD.mp3', duration: 29.45,
        notes: ['Insert caption here'] },
      { label: '1st production', src: 'Dance-With-Me-1st-Production.mp3', duration: 45.26,
        notes: ['Insert caption here'] },
      { label: '2nd production', src: 'Dance-With-Me-2nd-Production.mp3', duration: 45.26,
        notes: ['Insert caption here'] },
      { label: '2026 version', src: 'Dance-With-Me-NEW.mp3', duration: 46.39, default: true,
        notes: ['Insert caption here'] }
    ],
    notes: [] }
];
