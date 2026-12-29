const BSS_PORTFOLIO_TRUTH_BY_ID = new Map(
  (window.BSS_PORTFOLIO_PROJECTS || []).map((project) => [project.id, project])
);
const bssProjectStatus = (id, fallback) =>
  BSS_PORTFOLIO_TRUTH_BY_ID.get(id)?.status || fallback;

window.BSS_STUDIO_SECTIONS = [
  {
    slug: 'start-here',
    label: 'Start Here',
    eyebrow: 'Studio overview · Frankston, Australia',
    title: 'Patterns become worlds.',
    statement: 'The Moss Man is the creator. Blue $nake Studio is the world-building studio. blkck2.com is the portal.',
    studioDescription: 'Blue $nake Studio builds child-safe learning tools, mythic music worlds, visual art and symbolic engines — all connected through The Moss Man\'s pattern-based universe.',
    pageTitle: 'The Moss Man / Blue $nake Studio — Art, Music, Meta-Pet & Moss 60',
    pageDescription: 'The Moss Man is the creator. Blue $nake Studio is the world-building studio. blkck2.com is the portal. Art, music, Meta-Pet, Moss 60 and teacher tools from Frankston, Australia.',
    startHere: true,
    details: [],
    links: [
      { label: 'Walk Frankston: The Other Side', href: 'frankston-the-other-side/', className: 'album-link', sub: '3D map from the waterfront to the station. Write Frankston off. Frankston writes back.' },
      { label: 'Get Auralia — Free Phone Theme', href: 'auralia/', className: 'album-link', sub: 'Six matched Lock + Home pairs. iPhone + Android.' },
      { label: 'Try Meta-Pet', href: 'https://www.bluesnakestudios.com/', className: 'album-link', sub: 'Browser demo. No login.' },
      { label: 'Download Teacher Pack', href: 'https://teachers-secret-cheatsheet.vercel.app/', className: 'album-link', sub: 'Seven printable classroom templates.' },
      { label: 'Enter Black Wing Crew', href: 'https://blackwingcrew.netlify.app/', className: 'album-link', sub: 'Stream the Neon Venom LP.' },
      { label: 'Enter Kṛṣṇapakṣi', href: 'https://krsna-two.vercel.app/', className: 'album-link', sub: 'The crossing-song, ten visions and the complete devotional work.' },
      { label: 'Open I RAN, LEGO!', href: 'i-ran-lego/', className: 'album-link', sub: 'Full song and synced lyrics. Free to open.' },
      { label: 'Gallery Rooms', href: '#visual-worlds', sub: 'Ten rooms of art and myth.' },
      { label: 'B$S Proof Wall', href: 'proof-wall.html', sub: 'Everything already built.' },
      { label: 'YouTube @blkck2', href: 'https://www.youtube.com/@blkck2' },
      { label: 'Email B$S', href: 'mailto:bluesssnakestudio@gmail.com' }
    ],
    featuredIds: ['frankston-the-other-side-waterfront', 'frankston-writes-back', 'moss-man-runic-scribe', 'auralia-cosmic-poster', 'bwc-lucy-crest-poster', 'black-wing-chant-sheet', 'neon-venom-enter-dream-qr', 'moss60-geometry-linework', 'painting-bss-woman-cockatoo', 'blue-snake-gold-logo']
  },
  {
    slug: 'moss-man',
    label: 'The Moss Man',
    eyebrow: 'About the practice · Blue $nake Studio',
    title: 'A studio without hard borders.',
    statement: 'The Moss Man is the creative identity behind a practice where painting, music, design, learning and systems thinking continuously inform one another.',
    pageTitle: 'The Moss Man — About the Practice · Blue $nake Studio',
    pageDescription: 'The Moss Man from Frankston: the creative identity behind Blue $nake Studio. A practice where painting, music, design, learning and systems thinking inform one another.',
    textualInstallation: true,
    details: [
      'The work moves between expressive art and practical tools without treating them as separate disciplines.',
      'Each project begins with a clear idea, then finds its strongest form: image, sound, print, interface or classroom resource.',
      'Use the sections to explore the practice, then follow project links for deeper detail.'
    ],
    links: [
      { label: 'Start with Visual Worlds', href: '#visual-worlds', className: 'album-link' },
      { label: 'Black Wing Crew', href: 'https://blackwingcrew.netlify.app/' },
      { label: 'YouTube @blkck2', href: 'https://www.youtube.com/@blkck2' }
    ],
    featuredIds: ['moss-man-runic-scribe', 'moss-man-victorian-library', 'moss-man-frankston-courts', 'moss-man-hope-poster', 'auralia-cosmic-poster', 'black-wing-chant-sheet', 'neon-venom-enter-dream-qr', 'painting-bss-woman-cockatoo']
  },
  {
    slug: 'visual-worlds',
    status: bssProjectStatus('visual-worlds', 'Live'),
    label: 'Gallery Rooms',
    eyebrow: 'Selected work · Visual archive',
    title: 'Enter the visual worlds.',
    statement: 'A curated archive of paintings, characters, symbols, campaign artwork and works in progress — organised as distinct rooms, each with its own atmosphere and purpose.',
    pageTitle: 'Gallery Rooms — Blue $nake Studio · blkck2.com',
    pageDescription: 'Ten gallery chambers: The Painted Wing, Neon Venom, The Omen Room, The Learning Beast, Moss 60 Engine, Street Print Arsenal, Colouring Pages, Memetics & Public Repair, The Moss Man and Humour & Parody.',
    series: ['Auralia', 'Insidious Rhythms', 'Original Paintings', 'B$S Branding', 'Process / References'],
    rooms: true,
    details: [
      'No more boring categories. A visitor enters chambers: painting room, venom room, omen room, learning room, number room and street-print room.',
      'Each room explains what it is, why it matters, what lives there, and what people should do next.',
      'The gallery becomes a guided studio experience: myth first, proof underneath, usable pathways everywhere.'
    ],
    links: [
      { label: 'Contact B$S', href: 'mailto:bluesssnakestudio@gmail.com', className: 'album-link' },
      { label: 'Watch @blkck2', href: 'https://www.youtube.com/@blkck2' }
    ]
  },
  {
    slug: 'black-wing-crew',
    status: bssProjectStatus('black-wing-crew', 'Streaming'),
    label: 'Black Wing Crew',
    eyebrow: 'Music and moving image · Neon Venom',
    title: 'Sound with a visual identity.',
    statement: 'Black Wing Crew brings music, performance and graphic language together through recurring symbols, rhythmic hooks, short-form video and print-led releases.',
    pageTitle: 'Black Wing Crew / Neon Venom — Blue $nake Studio',
    pageDescription: 'The 2026 Neon Venom digital LP by Blue $nake Studio: tracklist, streaming, downloads, lyrics, QR drops, lyric posters and street print assets.',
    series: ['Black Wing Crew', 'Neon Venom'],
    details: [
      'This is the sound-and-symbol branch for Neon Venom, Woman Money Venom and Black Omen energy.',
      'Built for songs, YouTube clips, lyric posters, sticker sheets, QR drops and street promotion.',
      'The aim: make people scan, listen, look twice, and remember the hook.'
    ],
    links: [
      { label: 'Open Black Wing Crew', href: 'https://blackwingcrew.netlify.app/', className: 'album-link' },
      { label: 'BWC music archive', href: 'black-wing-crew.html' },
      { label: 'Watch on YouTube', href: 'https://www.youtube.com/@blkck2' }
    ],
    featuredIds: ['bwc-lucy-crest-poster', 'black-wing-cosmic-singing', 'neon-venom-cyberpunk-poster', 'bss-twin-cockatoos-stained-glass', 'neon-venom-enter-dream-qr', 'black-wing-chant-sheet', 'neon-venom-campaign']
  },
  {
    slug: 'krsnapaksi',
    status: 'Live',
    label: 'Kṛṣṇapakṣi',
    eyebrow: 'The devotional work · midnight blue / weathered gold',
    title: 'The black bird wears the prayer.',
    statement: 'Kṛṣṇapakṣi — The Fruit of Bhakti gathers the crossing-song, synchronised Sanskrit-style chant and English reading, ten illustrated visions and the complete devotional work by Tom Moss / The Moss Man.',
    pageTitle: 'Kṛṣṇapakṣi — The Fruit of Bhakti · Blue $nake Studio',
    pageDescription: 'Enter the Kṛṣṇapakṣi devotional site: listen, sing, explore ten visions, read the English companion and keep the PDF reader.',
    details: [
      'Listen and sing with the recording, following lyrics and a paired English translation.',
      'Explore the sixteen movements, the hidden Mahā-mantra and the illustrated English companion.',
      'Read The Pulse of Krishna: a Moss Man Lila, with Krishna as friend, trickster and companion through numbers, laughter and surrender.'
    ],
    links: [
      { label: 'Enter Kṛṣṇapakṣi', href: 'https://krsna-two.vercel.app/', className: 'album-link', sub: 'Open the complete listening and reading experience.' },
      { label: 'Read the English companion', href: 'https://krsna-two.vercel.app/#fruit' },
      { label: 'Kṛṣṇapakṣi — PDF reader', href: 'https://krsna-two.vercel.app/assets/krsnapaksi-reader.pdf' },
      { label: 'The Pulse of Krishna — Moss Man story (PDF)', href: 'documents/the-pulse-of-krishna-reader-edition.pdf' }
    ],
    featuredIds: ['krishna-bss-portrait', 'krishna-bss-fullbody', 'black-wing-chant-sheet']
  },
  {
    slug: 'i-ran-lego',
    status: bssProjectStatus('i-ran-lego', 'Live prototype'),
    label: 'I RAN, LEGO!',
    eyebrow: 'Living storybook · music · moving picture book',
    title: 'A book that performs itself.',
    statement: 'I RAN, LEGO! is an interactive picture-book musical with authored camera movement, word-level sing-along lyrics, chapter navigation and pause-to-explore pages.',
    pageTitle: 'I RAN, LEGO! — Interactive Living Storybook · Blue $nake Studio',
    pageDescription: 'Watch, sing and explore the complete I RAN, LEGO! living storybook — full song, synced lyrics and all twenty-one illustrated pages, free and unlocked.',
    details: [
      'The complete programme travels through twenty-one illustrated pages in time with the full song.',
      'A bouncing red button follows every word while chapter controls make the performance easy to revisit.',
      'Pause at any point to drag, zoom and inspect the artwork.'
    ],
    links: [
      { label: 'Open the Living Book', href: 'i-ran-lego/', className: 'album-link' },
      { label: 'Watch @blkck2', href: 'https://www.youtube.com/@blkck2' },
      { label: 'Ask about printed editions', href: 'mailto:bluesssnakestudio@gmail.com?subject=I%20RAN%20LEGO%20Printed%20Edition' }
    ]
  },
  {
    slug: 'old-vic-state',
    status: 'Live',
    label: 'Old Vic State',
    eyebrow: 'Civic gothic · recursive song cycle · Victoria',
    title: 'The old state dreams in circles.',
    statement: 'Old Vic State is a civic-gothic song and image cycle about memory, command and the structures that outlive the people who believe they control them.',
    pageTitle: 'Old Vic State — Civic Gothic Song Cycle · Blue $nake Studio',
    pageDescription: 'A civic-gothic song and image cycle from Blue $nake Studio. One wing remembers fire. One wing remembers law. Between them hangs the body of command.',
    oldVicState: true,
    details: [
      'One wing remembers fire. One wing remembers law. Between them hangs the body of command.',
      'The project moves between wartime nightmare and civic ritual: press room, stairwell, hospital glass, curfew street, ledger and seal.',
      'Its answer is not forgetting or revenge, but witness, transfer and symmetry: the wound finds its author; memory sharpens into hope.'
    ],
    links: [
      { label: 'Listen on Black Wing Crew', href: 'https://blackwingcrew.netlify.app/', className: 'album-link' },
      { label: 'Read Butterfly Symmetry', href: 'documents/butterfly-symmetry-final-loop.pdf' },
      { label: 'Read the Victorian Lullaby', href: 'documents/victorian-statesman-recursive-lullaby.pdf' },
      { label: 'Old Vic State Goldfields Edition', href: 'living-year-2027/', sub: 'Civic writing papers and satire in The Living Year 2027.' }
    ],
    featuredIds: ['old-vic-collective-cultural-defence', 'old-vic-command-cycle', 'old-vic-ledger-city', 'old-vic-butterfly-triptych', 'old-vic-ledger-witness', 'old-vic-state-campaign']
  },
  {
    slug: 'frankston-fuji',
    status: bssProjectStatus('frankston-fuji', 'Independent project'),
    label: 'Frankston → Fuji',
    eyebrow: 'Independent bilingual song · learning bridge',
    title: 'Two shores. One song.',
    statement: 'The Frankston → Fuji branch is an independent bilingual creative project: song, lyric sheets, practice games, taiko rhythm, cultural connection and school-friendly learning.',
    pageTitle: 'Frankston → Fuji — Sister-City Song · Blue $nake Studio',
    pageDescription: 'An independent bilingual Japanese and English creative-learning project connecting Frankston and Fuji/Susono themes; not an official sister-city programme.',
    details: [
      'Keep this branch clean and respectful so councils, schools and collaborators can understand it quickly.',
      'Use it for Japanese/English lyric sheets, pronunciation cards, rhythm practice and context tidbits.',
      'It should feel like a bridge: Frankston shore, Fuji shadow, shared rhythm.'
    ],
    links: [
      { label: 'Open Frankston → Fuji', href: 'https://frankston2fuji.netlify.app/', className: 'album-link' },
      { label: 'Email studio', href: 'mailto:bluesssnakestudio@gmail.com' }
    ],
    featuredIds: ['fuji-taiko-scene', 'fuji-lyric-study-sheet', 'fuji-bilingual-chorus', 'fuji-sister-cities-song', 'fuji-pronunciation-sheet']
  },
  {
    slug: 'frankston-the-other-side',
    status: bssProjectStatus('frankston-the-other-side', 'Live'),
    label: 'Frankston: The Other Side',
    eyebrow: 'Project Walk · 3D map · Frankston, Australia',
    title: 'Walk the other side of Frankston.',
    statement: 'Frankston: The Other Side is a Blue $nake Studio Project Walk: a 3D map of central Frankston from the waterfront to the station. Write Frankston off. Frankston writes back.',
    pageTitle: 'Frankston: The Other Side — Project Walk · Blue $nake Studio',
    pageDescription: 'Walk central Frankston from the waterfront to the station in a 3D map from Blue $nake Studio.',
    details: [
      'Walk central Frankston from the waterfront to the station. Drag the city to look around, then move with the stick, keyboard or first-person view.',
      'The map uses OpenStreetMap, Overture Maps buildings and Geoscience Australia terrain. Gull Run, the skatepark, Countdown arcade and pinball sit inside the same walk.',
      'Write Frankston off. Frankston writes back. This is a playable Frankston from the studio, not an official council map or tourism guide.'
    ],
    links: [
      { label: 'Play Frankston: The Other Side', href: 'https://frankston-the-other-side.vercel.app/', className: 'game-link', sub: 'Open the live 3D walk. No login.' },
      { label: 'Map data and credits', href: 'https://frankston-the-other-side.vercel.app/credits.html' },
      { label: 'Games from the studio', href: 'games/' },
      { label: 'The Living Year 2027', href: 'living-year-2027/', sub: 'Illustrated Frankston almanac: sky, seasons and civic memory.' }
    ],
    featuredIds: ['frankston-the-other-side-waterfront', 'frankston-writes-back']
  },
  {
    slug: 'black-omen-waahn',
    status: bssProjectStatus('black-omen-waahn', 'Research-in-progress'),
    label: 'Black Omen / Waahn',
    eyebrow: 'Respectful research · language journey',
    title: 'Ask before the omen speaks.',
    statement: 'This branch holds the Black Omen / Waahn research path: Boonwurrung language research on Bunurong Country, place respect, translation limits, word-bank notes and consultation-first process.',
    pageTitle: 'Black Omen / Waahn — Boonwurrung Language Research · Blue $nake Studio',
    pageDescription: 'Respectful research-in-progress into Black Omen, Waahn and Boonwurrung language on Bunurong Country near Frankston. Consultation-first, not a final translation, endorsement or cultural authority.',
    details: [
      'Frame it as research-in-progress, not cultural authority or final translation.',
      'Good for notes, contact drafts, source maps, word-bank experiments and permission pathways.',
      'The tone should be ancient, careful and transparent: from Frankston, made with your son, seeking guidance.'
    ],
    links: [
      { label: 'Open Waahn Research Map', href: 'https://waahn.netlify.app/', className: 'album-link' },
      { label: 'Email B$S', href: 'mailto:bluesssnakestudio@gmail.com' }
    ],
    featuredIds: ['black-omen-research-map', 'black-omen-language-working-map', 'auralia-cosmic-poster', 'black-wing-chant-sheet', 'insidious-rhythms-gold']
  },
  {
    slug: 'meta-pet',
    status: bssProjectStatus('meta-pet', 'Working prototype'),
    label: 'Meta-Pet',
    eyebrow: 'Privacy-first learning · Working prototype',
    title: 'Technology that gives attention back.',
    statement: 'Meta-Pet is a teacher-supervised digital learning companion built for healthy device use, creativity and schools — without ads, behavioural tracking, social feeds or gambling loops on school routes.',
    pageTitle: 'Meta-Pet — Privacy-First Learning · Blue $nake Studio',
    pageDescription: 'A privacy-first STEAM learning companion: no ads or behavioural tracking on school routes, no required student account by default, and local-first classroom state.',
    details: [
      'No ads or behavioural tracking on school routes; student personal data is not transmitted to B$S by default.',
      'Healthy device use design: no social feeds, no gambling loops, no endless scroll.',
      'Classroom mode: low-admin setup, no login required for students.',
      'Parent visibility: transparent, local-first and designed for adult supervision and reset.',
      'A STEAM learning companion powered by puzzles, pattern recognition and creative tasks.',
      'Prototype available now. Contact the studio for school pilot enquiries.'
    ],
    links: [
      { label: 'Open Meta-Pet School', href: 'https://www.metapet.school/', className: 'album-link' },
      { label: 'Full Meta-Pet page', href: 'meta-pet.html', className: 'album-link' },
      { label: 'Meta-Pet Pilot School', href: 'https://www.metapet.school/teachers/pilot' },
      { label: 'Teacher Tools', href: 'teacher-tools.html' },
      { label: 'The Young Observer', href: 'living-year-2027/', sub: 'MetaPet colouring and field activities in The Living Year 2027.' },
      { label: 'Email studio', href: 'mailto:bluesssnakestudio@gmail.com' }
    ],
    featuredIds: ['meta-pet-kid-with-feather', 'meta-pet-process-overview', 'meta-pet-no-login', 'meta-pet-one-more-app', 'meta-pet-digital-genomes', 'meta-pet-companion-portrait', 'meta-pet-neon-ornament']
  },
  {
    slug: 'moss60',
    status: bssProjectStatus('moss60', 'Research-in-progress'),
    label: 'Moss 60',
    eyebrow: 'Visual mathematics · 108 · 360',
    title: 'A number system you can see and feel.',
    statement: 'Moss 60 explores base-60 thinking, cycles, geometry, colour and sound as a visual framework for puzzles, identity systems and creative learning.',
    pageTitle: 'Moss 60 — Visual Number System · Blue $nake Studio',
    pageDescription: 'A 60-position visual mathematics system: base-60 thinking, geometry, glyphs and digital DNA. Powers the Meta-Pet learning engine and symbolic identity system.',
    series: ['MOSS60 / Geometry'],
    details: [
      'A 60-position visual number system grounded in base-60 geometry, cycles and proportion.',
      'Powers Meta-Pet: digital DNA genomes, glyph puzzles and symbolic identity systems.',
      'Semantic Sovereignty doctrine: language, framing, meaning and narrative defence.',
      'Try the Oracle Warden — a playable glyph engine with interactive Moss 60 logic.',
      'Research and invention phase. Contact the studio to discuss pilot use or collaboration.'
    ],
    links: [
      { label: 'Try Moss 60 App', href: 'https://www.bluesnakestudios.com/app/moss60', className: 'album-link' },
      { label: 'Explore Digital DNA', href: 'https://www.bluesnakestudios.com/digital-dna', className: 'album-link' },
      { label: 'Oracle Warden', href: 'apps/moss60-oracle-warden.html', className: 'game-link' },
      { label: 'Connect to Meta-Pet', href: '#meta-pet' },
      { label: 'MOSS60 geometry workbook', href: 'living-year-2027/', sub: 'The Living Year 2027 workbook with MOSS60, Fibonacci and Lucas numbers.' },
      { label: 'Contact for demo', href: 'mailto:bluesssnakestudio@gmail.com' }
    ]
  },
  {
    slug: 'teacher-tools',
    status: bssProjectStatus('teacher-tools', 'Live'),
    label: 'Teacher Tools',
    eyebrow: 'Classroom proof · behaviour support',
    title: 'Useful in a real classroom.',
    statement: 'Teacher Tools is the proof branch: classroom-ready supports, behaviour sheets, healthy attention design and low-admin learning material for stretched teachers.',
    pageTitle: 'Teacher Tools — Behaviour Support · Blue $nake Studio',
    pageDescription: 'Seven printable behaviour support templates for stretched teachers. Victoria-aware, low admin, child-facing. Behaviour framed as communication throughout.',
    details: [
      'Seven printable behaviour-support templates: transition flows, attention supports, classroom strategies.',
      'Who it helps: classroom teachers, education support officers, integration aides, parents, support coordinators.',
      'Low admin: print-and-use formats, child-facing language, Victoria-aware framing.',
      'Free to download and use in your classroom.',
      'Not legal, medical or clinical advice. These are practical classroom tools, not professional assessments.'
    ],
    links: [
      { label: 'Open Teacher Tools Landing Page', href: 'https://teachers-secret-cheatsheet.vercel.app/', className: 'album-link' },
      { label: 'Full Teacher Tools page', href: 'teacher-tools.html' },
      { label: 'Open Meta-Pet Pilot School', href: 'https://www.metapet.school/teachers/pilot' },
      { label: 'Open Meta-Pet', href: 'https://www.bluesnakestudios.com/' },
      { label: 'Email B$S', href: 'mailto:bluesssnakestudio@gmail.com' }
    ],
    featuredIds: ['teacher-one-device-flow', 'teacher-transition-flow', 'meta-pet-no-login', 'meta-pet-process-overview', 'moss60-geometry-linework']
  },
  {
    slug: 'living-year-2027',
    status: 'Live',
    label: 'The Living Year 2027',
    eyebrow: 'Illustrated almanac · Frankston · 2027',
    title: 'A year of sky, seasons and civic memory.',
    statement: 'The Living Year 2027 is an illustrated Frankston almanac by Blue $nake Studios: eight calendar editions, a sky model calculated for this coast, Old Vic State Goldfields papers, word squares and a MOSS60 geometry workbook.',
    pageTitle: 'The Living Year 2027 — Illustrated Frankston Almanac · Blue $nake Studio',
    pageDescription: 'An illustrated Frankston almanac by Blue $nake Studios. Eight calendar editions, a local sky model, Old Vic State Goldfields papers, 75 word squares, a MOSS60 geometry workbook and 11 free A4 PDFs.',
    details: [
      'Eight calendar editions: The Living Country, The Lunar Ledger, The Cultivator, The Celestial Wheel, The Scholar, The Vedic Almanac, The Young Observer and The Statesman.',
      'The daily almanac and observatory use a sky model calculated for Frankston. The Young Observer edition offers MetaPet colouring and field activities.',
      'The civic collection includes the Old Vic State Goldfields Edition, 75 word squares and a geometry workbook with MOSS60. Eleven free A4 colour PDFs are ready to print.'
    ],
    links: [
      { label: 'Open The Living Year 2027', href: 'https://living-year-frankston-2027.themossman.chatgpt.site/', className: 'album-link', sub: 'Almanac, editions and free A4 PDFs.' },
      { label: 'Frankston: The Other Side', href: 'frankston-the-other-side/' },
      { label: 'Old Vic State', href: 'old-vic-state/' },
      { label: 'Meta-Pet', href: 'meta-pet.html' },
      { label: 'Moss 60', href: 'moss60/' }
    ],
    featuredIds: ['living-year-frankston-coast', 'living-year-celestial-wheel', 'living-year-young-observer', 'living-year-cultivator', 'living-year-old-vic-proclamation', 'living-year-geometry-moss60', 'living-year-orrery']
  },
  {
    slug: 'print-street-pack',
    status: 'Live',
    label: 'Print Street Pack',
    eyebrow: 'Poster arsenal · QR drops · Officeworks-ready',
    title: 'Print the omen.',
    statement: 'The Print Street Pack branch is for posters, stickers, QR codes, cutouts, cards, coasters, A4 layouts and physical promo kits that make B$S leave the screen.',
    pageTitle: 'Print Street Pack — Posters, QR & Stickers · Blue $nake Studio',
    pageDescription: 'A4 poster packs, QR sticker sheets, chant posters, brand marks and print-ready street assets from Blue $nake Studio. Officeworks-ready, cuttable, scannable.',
    series: ['Neon Venom', 'B$S Branding', 'Insidious Rhythms', 'Black Wing Crew'],
    featuredIds: ['neon-venom-portrait-qr', 'bwc-neon-qr-sheet', 'bwc-crest-sheet', 'bss-serpent-crest', 'old-vic-state-campaign', 'neon-venom-campaign', 'neon-venom-portal-qr', 'black-wing-chant-sheet'],
    details: [
      'This is central to your style: not just online — printable, cuttable, scannable, hand-to-hand.',
      'Organise files as A4 poster packs, two-up prints, sticker sheets, QR sheets and promo cards.',
      'Every downloadable piece should have clean names so it can go straight to Officeworks or a local printer.'
    ],
    links: [
      { label: 'Browse Print Vault', href: 'print.html', className: 'album-link' },
      { label: 'Watch @blkck2', href: 'https://www.youtube.com/@blkck2' },
      { label: 'Email for print files', href: 'mailto:blkck2@gmail.com' }
    ]
  },
  {
    slug: 'stomps',
    status: 'Featured',
    label: 'STOMPS',
    eyebrow: 'Frankston original · PFK · B$S sponsored',
    title: 'No introductions. He will approach you.',
    statement: 'An original Frankstonite. Original PFK / Play For Keeps member. Grounded, streetwise, observant, defiant and self-possessed. The prototype of what a younger generation calls an eshay.',
    pageTitle: 'STOMPS — Original Frankstonite · Blue $nake Studio',
    pageDescription: 'A B$S sponsored STOMPS character feature. His PFK history, the visual code, the movement, and the standalone STOMPZ Such Is Life experience.',
    details: [
      'His history predates the name the kids now give the look. He is the original, not a new trend.',
      'Respect the man and the boundaries. This character portrait is not an invitation to approach him.',
      'The invitation is to the work: play MOSS STOMPER, explore the full character spread, or enter STOMPZ — Such Is Life.'
    ],
    links: [
      { label: 'MOSS STOMPER — Neon Strut', href: 'https://stomps.vercel.app/', className: 'game-link', sub: 'Three buttons. Frankston footwork, signature combos and reactive music.' },
      { label: 'STOMPS — Full character spread', href: 'stomps.html', className: 'album-link', sub: 'Frankston, PFK, the uniform and the walk.' },
      { label: 'STOMPZ — Such Is Life', href: 'https://bss-stompz-such-is-life.themossman.chatgpt.site/', className: 'game-link', sub: 'B$S-sponsored interactive project.' }
    ]
  },
  {
    slug: 'games',
    status: 'Live',
    label: 'Games',
    eyebrow: 'Play · Explore · Interactive',
    title: 'Games from the studio.',
    statement: 'Playable games and interactive engines from Blue $nake Studio — built in the same mythic universe as the art, music and learning tools. The independent arcade cabinets remain live alongside the portal games.',
    pageTitle: 'Games — Frankston: The Other Side, MOSS STOMPER, Monkey Invaders & Bubble Hex · Blue $nake Studio',
    pageDescription: 'Frankston: The Other Side, MOSS STOMPER, Monkey Invaders, Bubble Hex, the B$S Six-Face Word Cube, the Memory Cube and Moss 60 Oracle Warden — playable browser games from Blue $nake Studio.',
    details: [
      'Frankston: The Other Side — walk central Frankston from the waterfront to the station in a 3D map. Write Frankston off. Frankston writes back.',
      'MOSS STOMPER — three-button Frankston footwork: stride, stomp and style through The Long Way Home. Build FLOW, land signature combos and make the music respond.',
      'Monkey Invaders survives in two distinct cabinets: the Twin Signal build and the newer Fruitkind cabinet with difficulty modes, power-ups and bosses.',
      'Bubble Hex — trap what is chasing you inside a bubble, then burst it. Chambers, maps and chronicles live inside a gothic landscape cabinet.',
      'B$S Six-Face Word Cube — drag to spin a 3D artwork cube with six word-grid faces. Free in the browser, no login.',
      'The Memory Cube — follow the whispers on six word-carved faces and awaken the relic.',
      'Oracle Warden — the Moss 60 glyph engine, a playable symbolic puzzle.',
      'More games in development as the studio\'s pattern systems are gamified.'
    ],
    links: [
      // `.game-link` renders its own PLAY chip via CSS, so labels do not repeat it.
      { label: 'Frankston: The Other Side', href: 'https://frankston-the-other-side.vercel.app/', className: 'game-link', sub: 'Walk central Frankston from the waterfront to the station in a 3D map.' },
      { label: 'MOSS STOMPER — Neon Strut', href: 'https://stomps.vercel.app/', className: 'game-link', sub: 'Three buttons. Frankston footwork, signature combos and reactive music.' },
      { label: 'Monkey Invaders — Twin Signal', href: 'https://monkey-invaders-enhanced.vercel.app/', className: 'game-link', sub: 'Original restored B$S arcade cabinet.' },
      { label: 'STOMPZ — Such Is Life', href: 'https://bss-stompz-such-is-life.themossman.chatgpt.site/', className: 'game-link', sub: 'B$S sponsored. Original Frankston character.' },
      { label: 'STOMPS — Character introduction', href: 'stomps.html', sub: 'The man, his PFK history, and the movement study.' },
      { label: 'Bubble Hex', href: 'https://bubblehex.vercel.app/', className: 'game-link', sub: 'Gothic bubble-trapping platformer.' },
      { label: 'Monkey Invaders — Fruitkind', href: 'https://www.bluesnakestudios.com/monkey-invaders.html', className: 'game-link', sub: 'Alternate cabinet with difficulties, power-ups and bosses.' },
      { label: 'Word Cube', href: 'apps/bs-word-cube.html', className: 'game-link', sub: 'Six-face 5×5 word cube.' },
      { label: 'Oracle Warden (Moss 60)', href: 'apps/moss60-oracle-warden.html', className: 'game-link', sub: 'Glyph engine puzzle.' },
      { label: 'The Memory Cube', href: 'magic-cube.html', sub: 'Six carved faces and a riddle on each.' },
      { label: 'Watch @blkck2', href: 'https://www.youtube.com/@blkck2' }
    ],
    featuredIds: ['frankston-the-other-side-waterfront', 'meta-pet-neon-ornament', 'moss60-geometry-linework', 'meta-pet-digital-genomes', 'meta-pet-companion-portrait']
  }
];

// Vercel/mobile-safe entrance video gate.
// This file loads before script.js, so the capture listeners below run before the old bubble handlers.
(() => {
  const INTRO_SEEN_KEY = 'bss-intro-seen';
  const init = () => {
    const intro = document.getElementById('intro-film');
    const video = document.getElementById('intro-video');
    const enter = document.getElementById('intro-enter');
    const sound = document.getElementById('intro-sound');
    if (!intro || !video || !enter || !sound || video.dataset.vercelIntroFixed === 'true') return;

    video.dataset.vercelIntroFixed = 'true';
    video.removeAttribute('autoplay');
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');
    video.muted = true;
    video.volume = 1;

    // Returning visitors have seen the film — take them straight into the studio.
    let seen = false;
    try { seen = localStorage.getItem(INTRO_SEEN_KEY) === '1'; } catch (error) { /* private mode */ }
    const skipEntrance = seen || window.matchMedia('(max-width: 900px), (pointer: coarse)').matches;
    if (skipEntrance) intro.hidden = true;
    video.preload = intro.hidden ? 'none' : 'metadata';

    const source = video.querySelector('source');
    if (source && source.getAttribute('src') && !source.getAttribute('src').startsWith('/')) {
      source.setAttribute('src', `/${source.getAttribute('src')}`);
      if (!intro.hidden) video.load();
    }

    // One clear CTA: the gold button always enters the site.
    // The secondary button only ever controls the film's sound.
    enter.innerHTML = 'Enter studio <span aria-hidden="true">→</span>';
    sound.textContent = 'Unmute';
    sound.setAttribute('aria-pressed', 'false');

    const markSeen = () => {
      try { localStorage.setItem(INTRO_SEEN_KEY, '1'); } catch (error) { /* private mode */ }
    };

    const closeIntro = () => {
      if (intro.hidden) return;
      markSeen();
      const trigger = window.matchMedia('(max-width: 900px)').matches
        ? document.getElementById('explore-toggle')
        : document.getElementById('replay-intro');
      trigger?.focus({ preventScroll: true });
      intro.classList.add('is-leaving');
      window.setTimeout(() => {
        intro.hidden = true;
        video.pause();
      }, 650);
    };

    const playIntro = async (withSound) => {
      try {
        video.muted = !withSound;
        video.volume = 1;
        if (video.ended) video.currentTime = 0;
        const promise = video.play();
        if (promise && typeof promise.then === 'function') await promise;
        sound.textContent = video.muted ? 'Unmute' : 'Mute';
        sound.setAttribute('aria-pressed', String(!video.muted));
      } catch (error) {
        console.warn('[B$S] Entrance video blocked or missing; opening site.', error);
        closeIntro();
      }
    };

    const enterStudio = (event) => {
      event.preventDefault();
      event.stopImmediatePropagation();
      closeIntro();
    };

    const toggleSoundOrPlay = (event) => {
      event.preventDefault();
      event.stopImmediatePropagation();
      if (video.paused || video.ended) {
        playIntro(true);
        return;
      }
      video.muted = !video.muted;
      sound.textContent = video.muted ? 'Unmute' : 'Mute';
      sound.setAttribute('aria-pressed', String(!video.muted));
    };

    enter.addEventListener('click', enterStudio, true);
    sound.addEventListener('click', toggleSoundOrPlay, true);
    video.addEventListener('ended', closeIntro);
    video.addEventListener('error', () => {
      console.warn('[B$S] Entrance video failed to load. Check /YTShort_20June2026_13_12_14.mp4 in production.');
      closeIntro();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !intro.hidden && !intro.classList.contains('is-leaving')) closeIntro();
    });

    // The intro is a modal dialog: start keyboard users on the Enter Studio button.
    if (intro.hidden) return;
    enter.focus({ preventScroll: true });

    // Muted autoplay is only a bonus — never for reduced-motion visitors,
    // and if the browser blocks it the sound button becomes Play intro.
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      sound.textContent = 'Play intro';
    } else {
      window.setTimeout(() => {
        if (!intro.hidden && video.paused) {
          playIntro(false).then(() => {
            if (video.paused) sound.textContent = 'Play intro';
          });
        }
      }, 250);
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
