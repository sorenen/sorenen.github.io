/* =====================================================================
   SOREN EN — the song gallery (Chapter 8), in album order.

   NOTES — two places, both optional. Each note is one paragraph
   (a string); <em>…</em> is allowed for titles.
     • A clip's notes  → shown directly under that clip in the song window,
       e.g. what changed in the "2nd production" of Dance with Me.
     • The song's notes (the notes list at the end of each song)
       → shown under "Notes", for anything about the song as a whole.
   The Notes section always shows; until a song has notes it says
   "Notes coming soon."

   Example:
     { label: '1st production', src: 'Dance-With-Me-1st-Production.mp3', duration: 45.26,
       notes: ['First pass with the new vocal model.', 'Drums still from 1999.'] },

   default: true on a clip → the clip that plays first (otherwise the first one).
   kicker on a song (optional) → heading above its clips (default: "Before & after" or "N stages").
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
      { label: '2026 final', src: 'Prelude-NEW.mp3', duration: 26.04,
        notes: ['One of my first experiments, adding female vocals alongside Soren En’s.'] },
      { label: '1999 clip', src: 'Prelude-OLD.mp3', duration: 27.17,
        notes: ['I thought this was one of the strongest tracks on my original CD.'] }
    ],
    notes: [
      'I wanted a few songs on the new album to have female vocals alongside Soren En’s, and this was my first attempt. I started learning a new language: how to describe my musical style and structure, articulate the changes I wanted, and steer the performances where I wanted them. At times it felt like I was prompting poetry to coax the right intonation and expression out of Suno. When it worked, I locked it in and documented my progress.',
      'Logic Pro quickly became the default tool for arrangements, edits, and final assembly before mixing and mastering.',
      'The Korg M1 organ bass was a prominent instrument on my original CD. Despite a perfect performance, the Korg sound was missing, so I bought the M1 sound library plugin for Logic Pro, added the MIDI back in and folded it into the mix.'
    ] },

  { slug: 'i-feel-you', title: 'I Feel You', image: 'logic-I-feel-you', w: 5736, h: 3306,
    clips: [
      { label: '2026 final', src: 'I-Feel-You-NEW.mp3', duration: 39.60,
        notes: ['Small production touches and a rewritten bridge turned this into a duet, and one of my favourites on the new album.'] },
      { label: '1999 clip', src: 'I-Feel-You-OLD.mp3', duration: 33.96,
        notes: ['One of my favourite tracks from my original CD.'] }
    ],
    notes: [
      'This song lent itself well to a duet with a female vocal. It’s about losing yourself in another person, so I added filtered vocals, reverb and delay so that, in places, each singer seems to shrink and get lost in the other.',
      'The bridge lyrics no longer fit the new album, so I rewrote them as a duet. I also leaned further into the retro synth pop feel, which fits the song’s dream origins.'
    ] },

  { slug: 'more', title: 'More', image: 'logic-more', w: 5594, h: 3304,
    clips: [
      { label: '2026 final', src: 'More-NEW.mp3', duration: 18.70,
        notes: ['Many rewrites later, the sound had changed completely. Listen for the acoustic guitar, added late in production.'] },
      { label: '1999 clip', src: 'More-OLD.mp3', duration: 18.70,
        notes: ['Fair warning: the 1999 version sounds nothing like the new one. Its lyrics, music and production all needed work.'] }
    ],
    notes: [
      '“More” changed more than any other song on the album, and it’s one of the few that felt like a true collaboration with AI. Like some of my songs, it came from my dreams as more of a feeling than a clear record of how it should sound.',
      'The lyrics needed work too. My wife mentioned (politely) that parts of the song felt petulant and pushy, and I agreed. I wanted something more earnest and sombre: tender, yearning and romantic, about opportunities missed. I found an older synth track from my 90s repertoire that matched that tone, and brought it into Suno with my lyrics.',
      'Instead of scratch vocals, I tried splicing and pitch-bending the generated vocals in Logic Pro to guide the performance. It sounded strange at the time, but later generations picked it up perfectly. After many versions, including tribal and dance takes that didn’t fit, it drifted furthest from my original sound, but it found its place on the album.'
    ] },

  { slug: 'happy', title: 'Happy', image: 'logic-happy', w: 5144, h: 3312,
    clips: [
      { label: '2026 final', src: 'Happy-NEW.mp3', duration: 44.69,
        notes: ['I tried several arrangements before landing on this more electronic, dance-driven production. I’m particularly happy with the vocal arrangement.'] },
      { label: '1999 clip', src: 'Happy-OLD.mp3', duration: 33.38,
        notes: ['The original song had good bones, but the mix and vocal arrangement needed work.'] }
    ],
    notes: [
      'Like most tracks on my original CD, “Happy” leaned heavily on rhythm loops from loop CDs I’d bought. They added a sustained energy that never let up, and after a while it was tiring to listen to. I wanted the songs on this album to breathe.',
      'My first few attempts were “OK,” but failed to earn a resounding endorsement from my wife. After more than 4 versions, I ended up here. Along the way, Suno would occasionally glitch near the end of a song, after following my prompt faithfully, and produce gibberish full of sonically interesting sounds. I brought some of those happy accidents into Logic Pro, where they became part of the arrangement.',
      'I assembled a new bridge and outro from various parts, and guided the vocal pitch where needed. The bones of my original are still there, but the vocals and arrangement are far more musical, and the song finally breathes.'
    ] },

  { slug: 'understand', title: 'Understand', image: 'logic-understand', w: 5998, h: 3302,
    clips: [
      { label: '2026 final', src: 'Understand-NEW.mp3', duration: 29.45,
        notes: ['The new version stays close to the original, which was already close to my dream.'] },
      { label: '1999 clip', src: 'Understand-OLD.mp3', duration: 29.45,
        notes: ['Listen for Joe’s guitar. I’m happy some of it made its way onto the new album.'] }
    ],
    notes: [
      'My first dream of Soren En, and of hearing his (my) music, was of “Understand” playing on a giant billboard in a busy city. Countless lights, a crowded nightlife, and a bittersweet loneliness in the middle of it all.',
      'The new track captured that feeling and made every hour on this project worth it. The sound, even the reverb on the vocals, is almost exactly as I heard it in my dreams. I added some MIDI synth, percussion and effects, especially around the chorus, to help the energy flow between parts of the song.'
    ] },

  { slug: 'dreams-of-darkness-dreams-of-light', title: 'Dreams of Darkness, Dreams of Light', image: 'logic-dreams', w: 5976, h: 3282, kicker: 'From seed to song',
    clips: [
      { label: '2026 final', src: 'Dreams-of-Darkness-Dreams-of-Light-NEW.mp3', duration: 29.45,
        notes: ['The title track: 90s lyrics meet 2026 lyrics and music.'] },
      { label: '90s synth', src: 'Dreams-1990s-Synth-Instrumental.mp3', duration: 29.45,
        notes: ['The original instrumental synth version of this song, recorded in the early 90s.'] }
    ],
    notes: [
      'Like “About You,” the title track was an experiment: building a song from a seed, a sparse early 90s synth sketch, instead of a fully formed recording. Fittingly, it’s more of an AI collaboration than most songs on the album. This whole project was about using this technology to get the best sound and production out of my old recordings, to match what I experienced in my dreams. What better song to represent that than the title track? I also wanted this track to represent both dark and light elements in the music production, so I worked on iterations until I had both retro synth pop and guitar elements fused together nicely.',
      'When I started, I realized I no longer had my original lyrics. I remembered a good portion, and tried using AI to help me refine and fill in what was missing. Almost immediately, I felt I’d crossed an invisible line: the results didn’t sound like my work. That line is probably different for everyone using this technology, and it made me think hard about what this work means to me, and what it might mean to others. What I get out of it is proportional to what I put in. So I wrote and rewrote the lyrics until the song gelled. It’s now a hybrid of 90s and 2026 lyrics and music.',
      'I used the technology as a ready-made sample and session library that understood my original music and where I wanted it to go. Without my original vocal arrangement, piecing together the performances felt like directing session musicians and a vocalist. I also added my own MIDI drums, percussion and production elements to fix the few things I wasn’t willing to compromise on. This is my project to capture the original sound and feeling of Soren En, not Bryan Nippers.',
      'My wife found my old cassettes only the week I finished mixing my last song. There was no going back: this was meant to be “the version.”'
    ] },

  { slug: 'flood', title: 'Flood', image: 'logic-flood', w: 5464, h: 3306,
    clips: [
      { label: '2026 final', src: 'Flood-NEW.mp3', duration: 29.45,
        notes: ['The original was already close to my dreams, so the new version stays faithful; the work went into the mix.'] },
      { label: '1999 clip', src: 'Flood-OLD.mp3', duration: 29.45,
        notes: ['Pure retro synth pop, and a highlight of my original CD.'] }
    ],
    notes: [
      '“Flood” is where my mixing came together. My favourite tools were Ozone Bass Control, the Oxford Inflator, FabFilter Pro-Q 4 and Neutron Clipper. The Inflator made the extracted drum stems pop, while Pro-Q 4 and Bass Control shaped the mix and glued it together.',
      'Across most songs, harsh transients in the percussion stems needed taming. I kept hearing distortion until I learned to clip sparingly and leave everything below about 500 Hz alone. Every song also had a strange hiss above 17 kHz to remove.',
      'iZotope RX Standard was a lifesaver. With spectral editing I could paint frequencies, and eventually I could see hiss and artifacts before I heard them. When a synth note dropped out halfway through, I selected the gap and filled it from the surrounding frequencies, and the note played through unbroken.',
      'I’m a very technical person, so the fine-grained work of de-noising, de-clicking, targeted EQ and spectral repair turned out to be one of the most fun parts of the project.'
    ] },

  { slug: 'areatha', title: 'Areatha', image: 'logic-areatha', w: 5850, h: 3318,
    clips: [
      { label: '1999 clip', src: 'Areatha-OLD.mp3', duration: 26.04,
        notes: ['Areatha came to me only faintly in my dreams. Even in 1999 I wrote several versions, and I was happy with it, but it wasn’t quite there.'] },
      { label: '2026 attempt 1', src: 'Areatha-2026-Experiment-1.mp3', duration: 31.13,
        notes: ['My first attempt, built straight from the 1999 track. It didn’t fit stylistically or musically, so I kept iterating. It also had a few of my first lyrical changes.'] },
      { label: '90s synth clip', src: 'Areatha-1-Synth-Replacement-OLD.mp3', duration: 10.22,
        notes: ['I went back to my 90s repertoire and found a synth instrumental, “Colours,” to base the new version on.'] },
      { label: '2026 style pivot', src: 'Areatha-2-Instrumental-Verse-AI.mp3', duration: 10.22,
        notes: ['I did a style pivot to more of a synth pop funk dance style, to extract elements I wanted to see in the new version. It followed my song perfectly and added the parts and styles I needed.'] },
      { label: '2026 final', src: 'Areatha-3-Verse-Final.mp3', duration: 10.22,
        notes: ['The final version, rebuilt on my 90s synth track “Colours”: pulled back into synth pop, keeping some of the funk.'] }
    ],
    notes: [
      'For the new album, I produced and arranged about 5 versions of “Areatha” before deciding it needed deeper lyrical rewrites and a full musical reset. I wanted something more elemental, emotional and sacred than the upbeat pop I had.',
      'Areatha is a variant of Aretha, from the Greek <em>aretē</em>: virtue, excellence, living up to one’s full potential. I wanted the name sung almost like a ritual, fusing romantic and esoteric elements. The new lyrics explore the sacred feminine and deeper spiritual themes, alongside romance in the everyday world.',
      'I found a synth track I recorded in the 90s called “Colours” that fit this feeling perfectly, with a sultry funk and R&amp;B vibe and synth pop DNA. I did a “style pivot” in Suno, bringing in this track to draw out funk guitar and other elements, then pulling it back into synth pop territory. I had enough material to add a reprise at the end, as an homage to some of my favourite 80s bands.',
      'I consider the result one of the high points of this project, and a testament to this technology’s potential to empower and transform music.'
    ] },

  { slug: 'about-you', title: 'About You', image: 'logic-about-you', w: 5634, h: 3316, kicker: 'From seed to song',
    clips: [
      { label: '90s synth', src: 'About-You-Matched-Transition-OLD.mp3', duration: 12.77,
        notes: ['Where it started: “About You” was originally a synth instrumental I made on my Ensoniq ASR-88 in the early 90s, long before it had lyrics. It seeded my first Suno generations, setting the mood, rhythm and character. For this comparison, I’ve matched its tempo and pitch to the 2026 recording.'] },
      { label: '2026 final', src: 'About-You-Matched-Transition-NEW.mp3', duration: 18.29,
        notes: ['Listen for echoes of the original groove, melodic accents and atmosphere in the opening instrumental. Like the title track, this song evolved through a more hands-on, hybrid approach. It also taught me something unexpected about how much of myself I needed to put back into the process.'] }
    ],
    notes: [
      'Unlike most songs on the album, “About You” isn’t a restoration. It and the title track are the 2 songs new to this album, and both were an experiment: building a song from a seed instead of a fully formed recording.',
      'Tracing “About You” back to my dreams, all I really had to work with were a few feelings and the name of a song on Soren En’s CD. After some digging, I found my early 90s instrumental of the same name, and it captured those feelings.',
      'There were no lyrics: I wrote as many lyrical phrases, ideas, and fragments as I could, then used AI to help refine them and fill in some of the gaps. I was working on this song around the same time as the title track, and both became an opportunity to explore where I wanted to draw my own creative boundaries with AI.',
      'In one of my experiments, I gave Suno my lyrics, my instrumental and my vocal model, and let it decide how the vocals should be arranged and performed. It sounded amazing, but something was off. My quality assurance team (my wife) agreed: it sounded great, but like I was covering someone else’s music. I continued rewriting lyrics and adjusting performances until the song felt right. This time my wife said it sounded like me, and that it belonged to Soren En and this album, thematically, stylistically and musically.',
      'How I approach Soren En’s second album will depend on what I find on my old cassettes, although my recollection is that those recordings were much more fully developed demos, complete with lyrics, vocals, harmonies and instrumentation.',
      'But that’s another dream for another time…'
    ] },

  { slug: 'best-destiny', title: 'Best Destiny', image: 'logic-best-destiny', w: 6006, h: 3304,
    clips: [
      { label: '2026 final', src: 'Best-Destiny-NEW.mp3', duration: 29.45,
        notes: ['A short taste of the final version, with an improved vocal arrangement. The full song adds a choir, an orchestra and layered guitars.'] },
      { label: '1999 clip', src: 'Best-Destiny-OLD.mp3', duration: 29.45,
        notes: ['I saw a music video of this song in a dream in the early 90s, and captured the lyrics and music closely.'] }
    ],
    notes: [
      'The most complex production on the album, and weeks of work. “Best Destiny” is the album’s climax, where Soren En’s journey reaches its zenith, so I wanted the production to be epic. I may have gone overboard: I added a choir, an orchestra, multiple guitar parts and a more tribal electronic foundation, and reworked the bridge and arrangement.',
      'I rebuilt the song more than 5 times, and it tested my patience. My wife liked what I considered the final version, but with themes this powerful, she wanted the guitar to really “punch her in the face.” Back to the drawing board: I extracted more powerful guitar performances and layered them over the existing guitars.',
      'The song grew until it passed 100 tracks in Logic Pro, between generations, MIDI and Apple Loops. I wanted to hire a professional mixer, but learned it myself instead, iterating until everything glued together and sounded, at least to me, great.'
    ] },

  { slug: 'good', title: 'Good', image: 'logic-good', w: 5596, h: 3306,
    clips: [
      { label: '2026 final', src: 'Good-NEW.mp3', duration: 29.45,
        notes: ['I had fun with this one. The full song builds through a series of breakdowns.'] },
      { label: '1999 clip', src: 'Good-OLD.mp3', duration: 29.45,
        notes: ['Anthemic from the start, but the vocal arrangement was lacklustre.'] }
    ],
    notes: [
      '“Good,” to me, on the original CD, was not as good as I hoped it would be. It comes right after the album’s climax, so I wanted to have fun with it and experiment. The lyrics aren’t extensive, but the song is anthemic: personal power and happiness radiating everywhere.',
      'One thing I learned about modern production is the art of the breakdown: building and releasing tension, and letting the arrangement expand and contract in the right places. To avoid repetition, I reinforced the song’s themes in different ways. I may have used a few too many breakdowns, but I had a lot of fun, and I think the result is a banger.',
      'I also experimented a lot with the vocal arrangement. Soren En was granted a little extra vocal “agility,” a superpower from the heightened state of consciousness he reached in the previous song. To finish, I looped part of the final build-up, layered a vocal snippet from elsewhere in the song as a counter-melody, and let some delay carry it out.',
      '“Good,” to me, on the new album, is as good as I knew it could be.'
    ] },

  { slug: 'dance-with-me', title: 'Dance with Me', image: 'logic-dance-with-me', w: 5778, h: 3316,
    clips: [
      { label: '2026 final', src: 'Dance-With-Me-NEW.mp3', duration: 46.39,
        notes: ['The end of the night: an empty club, 2 performers on stage, and you, alone in the audience.'] },
      { label: '1999 clip', src: 'Dance-With-Me-OLD.mp3', duration: 29.45,
        notes: ['The crunchier, more in-your-face version on my original 1999 CD. I needed to adjust the production to fit the new album.'] },
      { label: 'Early 90s synth clip', src: 'Dance-With-Me-OLD-Original-Synth.mp3', duration: 29.45,
        notes: ['I went back to my early 90s synth track. The piano lead mirrors the vocal melody from my cassette recording exactly.'] },
      { label: '2026 attempt 1', src: 'Dance-With-Me-1st-Production.mp3', duration: 45.26,
        notes: ['Built from that synth track: very retro 80s synth pop, but not right as the album’s final track.'] },
      { label: '2026 attempt 2', src: 'Dance-With-Me-2nd-Production.mp3', duration: 45.26,
        notes: ['A dream pop version I loved. It didn’t fit the album, but I wanted to share it.'] }
    ],
    notes: [
      'My original CD gave this song a retro, more aggressive pop production. The version I heard in my dreams was closer to my early 90s synth take, so I went back to that. The vocals were clear in my head from my cassette, but all I had was the exported synth track. Its piano lead mirrored the vocal exactly, and I was amazed how close Suno got to my original recording with a few simple directions.',
      'That version sounded good on its own, but not as part of the new album. A dream pop version followed that I loved, but its vocals were well outside my (and Soren En’s) range, and I wanted a duet that carried over elements from “Good.”',
      'For the album’s final song, I pictured a nightclub, empty except for Soren En, his wife Elizabeth and the listener. Some versions sounded amazing but were too sparse and desolate to follow an anthem like “Good.” I kept some of its percussion and style, and brought the energy down significantly, but not so much that it felt like part of another album. I think I landed in the right place.'
    ] }
];
