# BLKCK2 artwork intake

This is the staging collection for the next visual update. The inventory records the source filename and proposed use for every asset. Keep adding new drops here until the first layout is approved.

## Visual direction

Let people recognise the work before they have to read about it. The homepage introduces the studio with a single lead image and a short set of illustrated entrances. Each project gets one artwork that sets the mood and one useful visual, such as a character guide, a diagram or a clip of the actual work. Captions explain what the image shows. Project names and actions stay in real page text so they can be read, translated and tapped on a phone.

The old-gold and obsidian exhibition frame connects the rooms. Inside it the Arcade gets its own neon dusk, MetaPet gets cobalt, Schools gets mint, and the Black Archive gets ink and parchment. Keep poster text uncropped and give horizontal art enough room to read on a narrow screen.

## First placement pass

| Destination | Lead art | Supporting material and placement |
| --- | --- | --- |
| Homepage and Arcade | [Neon Strut foreshore](arcade/neon-strut-foreshore.webp) | On the homepage, use this as the Arcade doorway. In the arcade, give Moss Stomper its own card and link to the playable cabinet. Put the Damo and Frankston posters in the Moss Stomper feature where their lettering can be read at full size. |
| Bubble Hex | [Vesper and Jade](arcade/bubble-hex-vesper-and-jade.webp) | Place the title animation beside the cabinet entrance. The Choose Your Hex and Familiars posters sit below the Play link as character and helper guides. |
| Consumer MetaPet | [Orbital Garden](metapet/orbital-garden.webp) | Keep the standalone cobalt mascot next to the care-state example. Use the four stages poster within the evolution explanation, with labels in HTML. The DNA odds poster is a reference until its numerical claim is verified. |
| Schools pathway | [Shape Discovery](school/shape-discovery.webp) | Lead the classroom introduction with the mint mascot. Add the mascot motion only where it helps. Use the privacy poster alongside the current school policy wording after checking its claims. |
| Black Archive and Old Vic State | [Victorian Statesman seal](archive/victorian-statesman-seal.webp) | Pair the seal with [The Ledger Reads the Ruler](archive/ledger-reads-the-ruler.webp). Display both as fictional studio artefacts with enough space to inspect details. |

The existing route candidates are the homepage, `/games/`, `/stomps.html`, `/meta-pet.html`, `/gov.html` and `/old-vic-state/`. The draft Living Exhibition in [PR #44](https://github.com/Blackcockatoo/blkck/pull/44) is the candidate for the dedicated museum layout. Verify its status and the current routes before wiring the images in.

## Motion and phone layouts

Use the staged still as the starting state for each clip. Let visitors play or pause the short silent loop when they want to see it. Keep stills available for reduced-motion users. Load the first image immediately and defer art lower on the page. Check narrow portrait layouts before choosing final crops, then test that the Play and Learn links stay easy to find.

## Held for later

The seven monochrome Old Vic State sheets are stored under [held-colouring](held-colouring/). Their source dimensions and linework are preserved. The digital colouring editor and page placement are on hold.

## Adding another batch

Use a descriptive filename in the closest project folder. Add one inventory row per asset or derivative with its supplied filename, dimensions and proposed placement. Pick one lead per destination and record alternates without swapping the leading piece until the page can be reviewed as a whole. Keep originals with the source material. This branch carries web-ready WebP files, plus silent MP4 loops and stills for the animated sources.

## Latest drop · 7 December 2026

| Destination | Placement |
| --- | --- |
| Studio entrance | Use the wide [Omen studio emblem](studio/omen-studio-emblem.webp) as the artwork beside the exhibition title. It already has its own lettering, so the page title and button should sit outside the image. Offer the [moonlit studio ident](studio/bss-moonlit-ident.mp4) from its poster as a separate play action. |
| Auralia and The Omen | Lead with the [lunar profile](gallery/auralia-lunar-profile.webp) and follow with the seated portrait. Make a small film strip for the three Auralia clips. The birds-at-dusk piece leads from her exhibit into the Omen and Black Archive. |
| STOMPZ feature | Lead with the wide [Frankston After Dark](stompz/frankston-after-dark.webp) artwork. Display the two portrait and square posters in full underneath. Give the character and music feature its own visual identity, with a clearly named link to the playable Moss Stomper cabinet. |
| Black Wing Crew | The supplied Lucy still matches the [portrait already in the repo](../../03_black_wing_crew/bss-black-wing-crew-lucy.jpg). Reuse it and add [Lucy’s motion portrait](black-wing-crew/lucy-motion.mp4) near the sound room’s play action. |
| Bubble Hex | Put the new animated familiar roster below the cabinet entrance and pair it with the existing detailed familiar guide. Show the still first on phones. |
| Black Archive | Give [The Thought That Thought Itself](archive/the-thought-that-thought-itself.webp) a reading layout. Show the full broadside beside a readable HTML transcription so the verse remains legible on a phone. |

Keep portraits in portrait frames. These short films retain their source audio and should load from still covers on tap. Review speech and add captions where needed before publishing. The familiar GIF has a silent web video and a static fallback.

### Arcade follow-up

Use the [crossing gameplay clip](arcade/moss-stomper-crossing-gameplay.mp4) as the evidence beside Play Moss Stomper. The [foreshore loop](arcade/moss-stomper-foreshore-motion.mp4) can sit in the cabinet's visual introduction. Pair the individual Stomp animation and the Mossquake poster with a short, readable control guide. Verify the currently supported keyboard and touch moves before using the keyboard instructions printed on the poster. Keep the pigeon joke in a short extras gallery below the main cabinet details.

The two More from Blue $nake Studio layouts are cross-promo posters. Use the square artwork where there is enough width and keep the portrait as a poster alternative. Give Bubble Hex, Moss Stomper and MetaPet individually labelled links beside the art. The re-uploaded `2480.png` matches the existing [Neon Strut poster](arcade/neon-strut-frankston-poster.webp). Lucy's [Moon and Wings film](black-wing-crew/lucy-moon-and-wings.mp4) adds a portrait-format alternative to the wide Black Wing Crew clip.

### Bubble Hex cabinet and poster follow-up

Show the [Velvet Drain gameplay preview](arcade/bubble-hex-velvet-drain.mp4) by the Play link, starting from its still. The [How to Play poster](arcade/bubble-hex-how-to-play.webp) gives the cabinet a usable sequence: trap, pop, survive. Put that sequence in readable page text and verify the current keyboard, touch and gamepad mappings before adding specific controls. Keep the [square cabinet poster](arcade/bubble-hex-twelve-chambers.webp) and [portrait bestiary poster](arcade/bubble-hex-bestiary-poster.webp) available for full-size viewing. Reuse the existing character-select, title animation and familiars assets for the matching re-uploads.

In Moss Stomper, use the [Play Now pier poster](arcade/moss-stomper-play-now-pier.webp) lower down with the poster collection and make the main Play action a separate tap target. The Damo poster re-upload already has a matching asset. The [Blue Moon Monument](stompz/blue-moon-monument.webp) belongs in the STOMPZ character and poster gallery alongside Frankston After Dark.

### MetaPet and MetaPet School cards

The classroom batch belongs on the teacher-facing Schools route. Pair the [Wi-Fi and paper pack card](school/wifi-and-paper-pack.webp) with the printable alternative, the [no student logins card](school/no-student-logins.webp) with onboarding, and the two Lesson 1 jokes with a link to the lesson. Use the [report-writing card](school/report-writing-curriculum-codes.webp) next to curriculum information after checking the current AC v9 code coverage. Check the scripted timing in the 8:55 card against the current lesson before using it. Prioritise the real lesson, pack and curriculum links on mobile, then let visitors open the cards in full.

For the consumer MetaPet exhibit, the [overnight evolution](metapet/evolved-overnight-meme.webp), arvo forecast and brekkie cards make a small set of character jokes below the main care and evolution explanation. Preserve the [starter pack](metapet/raising-a-metapet-starter-pack.webp) and [parking odds](metapet/saturday-parking-odds-meme.webp) artwork in intake while the exact look counts, colour counts and DNA collision claim are checked against the current implementation. Keep the curriculum and classroom cards under the Schools pathway.
