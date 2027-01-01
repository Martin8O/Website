# Architecture Decision Records (index)

Short, dated records of *why*. Newest on top. Detail in the linked history/notes where relevant.

---

### ADR-118 — The site icon is the jet of the signature (2027-01-01)
`favicon.svg` and `apple-touch-icon.png` show the jet that already signs the author's other sites; the delta of ADR-057 is gone.
Colours stay: orange `#F7931A` on `#06070a`. *Why:* one mark everywhere. A thin outline in the same colour keeps the long nose
visible at 16 px; without it the nose was one broken pixel wide. The address carries `?v=2`, so browsers fetch the new one.

### ADR-117 — Game Islands and ePonk join the work list; the changelog runs newest first (2026-12-29)
1. **Two cards at the front:** Game Islands (1) and ePonk (2); every other card moves two places back. The games link leads
   Czech visitors to `hry.` and English ones to `games.`; both open the same portal.
2. **Clips per language:** the games play a 35 s cut of their own promo, ePonk a 32 s recording of one invented job in the
   real program, sped up and marked so. The offer, the price and
   the picture are the program's own output; only the assembly of one cabinet comes from another sample.
3. **Numbers are rounded down** ("40+", "650+", "more than 2 million"), so they stay true while the games grow.
4. **The card calls the browser version a demo** and says that the installed program has all the functions.
5. **The changelog runs from the newest entry to the oldest;** a new milestone goes to the top, a test holds the order.
6. **A line break in a card's text starts a new line** (`white-space: pre-line`).

Tests stay at 415.

### ADR-116 — Tinted clouds are freed when their scene is left behind (2026-12-26)
1. **Why:** every scene keeps its own tinted copies of the cloud pictures (ADR-112), and they stayed in memory for the whole
   visit, long after the last cloud.
2. **A sheet nothing has drawn for 15 seconds is freed** and tinted again on its next use. The render loop looks every two
   seconds. Only the clouds follow this rule; other kept pictures are small or already released by their scene.
3. **The way back is prepared:** the first part of the desert tints the cloud sea one row per frame, so the cruise does not
   have to tint it all in one frame. The climb already did the same behind its white-out.
4. **Not with reduced motion:** that stage paints only on demand, so the clouds on screen would look unused.

*Measured, all canvases of the 2D world, in the calm scene:* 124 → 101 MB at 1920×1080 @1, 172 → 143 MB at 1440×900 @2.
Six positions are identical to the previous build, also after a release and return. Tests stay at 415.

### ADR-115 — Wild geese fly over the opening in true perspective (2026-12-26)
1. **Why:** the birds of ADR-112 were drawn from the front but slid sideways, and their bent wings and long glides belong to
   birds of prey, which do not travel in flocks.
2. **Two skeins of geese take turns** (ten and seven birds, uneven V). They come from the mountains toward the visitor and pass
   over the right shoulder, beating their wings without a pause, just under three beats a second.
3. **One camera for everything** (`originBirds.ts`): each bird is a small shape in space, so place, size and the view of its wings
   follow from its distance and cannot disagree. The far arm of the V flies wider, or it would close up when seen from the side.
4. On tall screens the birds show only above the text. With motion reduced one skein stands in the sky.

*Not measured:* speed (17 small shapes at most). Tests stay at 415.

### ADR-114 — Calm, Bitcoin, workshop, offer and contact refined; a still horizon in the opening (2026-12-26)
1. **Calm:** the hills, the tree and the aurora's light are mirrored in the lake, with a pale far ridge and grass on the
   bank. The aurora on the water is one wide sheen; separate columns read as lamps, not as a glowing sky.
2. **Bitcoin:** each terrain line stops at the ridge that hides it. The mountains read as bodies while the continents still
   shimmer through a thin tint. The tint is filled in narrow strips: one shape as wide and jagged as the whole skyline now
   and then took 20–30 ms on integrated graphics. Peers behind a ridge fade, measured against the ground at rest, so a
   passing wave does not make them blink.
3. **Workshop:** a shaded planet with real rings, a softer mirror (through a small picture), rays without cut ends.
4. **Offer:** courses and distances are measured on the chart as drawn, 5 NM to 5′ of latitude, so they vary a little with
   the shape of the window. A control zone round the start and a quiet radar sweep from the beacon.
5. **Contact:** soft light in the spiral arms (one 256 px picture), a few far galaxies, no streaking dust.
6. **Opening:** the visitor flies straight ahead, so the village, hills and mountains no longer slide sideways.
7. **Text width in `em`, not `ch`,** for the long cards. `ch` could resolve to the fallback width, and the workshop's text
   then grew into the button and the statistics below it.

*Tried and dropped:* a purple light dome behind the city (the towers seemed to hang in the air), opaque mountains,
coloured gas knots and dust lanes in the galaxy.

*Measured, integrated graphics, production build, 2560×1440 @1, fastest third of frames:* Bitcoin 7.3–7.4 ms before,
8.4–8.7 ms after; calm, opening and contact no clear difference. 60 fps needs 16.7 ms. Tests stay at 415.

### ADR-113 — Aircraft lit from the painted sun, soft shadows (2026-12-25)
1. **A rim of light** runs along the edges turned toward each scene's sun. It is added in the skin's own shader (`rim.ts`),
   with the sun's direction fixed on screen like the painted sun itself, so it needs no extra light or pass. It dims with
   the cloud ceiling in the climb. Rotor blades go without it: on something so thin it breaks into dashes.
2. **Shadows are really soft now.** three 0.182 no longer filters the old soft setting and silently drew hard, blocky
   shadows; the stage now asks for the filtered type in one place.
3. **Skins are lit from the right side.** 9–21 % of the surface of the Apache, F-16, C-17 and Mi-17 models is wound the wrong
   way round. The shader takes the outside from the triangle itself. Asking only whether the normal points away from the eye
   was tried and dropped: near the outline it also turned correct surfaces.
4. **Smooth edges** only below a pixel density of 1.5; above it the pixels are fine enough.
5. **Parked aircraft** in the desert and at the airshow stand on a soft shade, in the 2D world too.
6. The Apache's own glow is down to 60 %, and the dogfight's shadow map is a quarter of its former size.

*Not used:* filmic tone mapping and baked occlusion. *Measured, integrated graphics, production build, 2560×1440 @1, fastest
third of frames:* dogfight 9.2–10.0 ms before, 9.8–11.0 ms after; desert no clear difference. 60 fps needs 16.7 ms. The gain
is the look, not the speed. Tests stay at 415.

### ADR-112 — Real clouds and birds in the sky scenes (2026-12-25)
1. **The clouds are pictures of small cloud volumes, lit offline** (light dying out on its way through the cloud, darker
   folds, soft edges) and packed into one 165 KB sheet. Colour in the sheet is light and alpha is cover, so each scene
   tints the same clouds with its own two colours. The tinted copies are kept; drawing a cloud is one image copy.
2. **Climb:** torn shreds, small cumulus and a pale overcast ceiling in perspective. **Above the clouds:** a closed white
   sea in nine rows with tall clouds on the horizon, the same on both sides of the hand-over. **Airshow:** cumulus.
3. **The soft shadow on the sea belongs to what stands over it.** It follows the presence of the text and of the head-up
   display and is never stronger than the text.
4. **The old puffs stay** for smoke, mist and dust, and stand in for the clouds until the sheet arrives.
5. **The opening's birds** are silhouettes that beat their wings and then glide.
6. **Fixed on the way:** the text layer now hears when a 3D hero goes live. Before, the climb's text stayed hidden if the
   aircraft finished loading while the page stood still near 21 %.

*Tried and dropped:* a dark, stormy ceiling (too heavy) and a shadow on the sea that was always there (it read as a stain).
*Not used:* filmic tone mapping, because the 3D layer must keep the colours of the painted world.

*Measured, integrated graphics, production build, 2560×1488 @2:* 60 fps before and after at 21, 25, 29 and 36.5 % of the
page. The gain is the look, not the speed. Tests stay at 415.

### ADR-111 — The opening plays a famous chess game; the evening sky warms gently (2026-12-25)
1. **The end of Morphy's Opera Game (Paris 1858) is played by the scroll,** 13.Rxd7 to 17.Rd8#, on an 8×8 board in true
   perspective inside an endless chequered plain. The position is a pure function of scroll, so scrolling back takes the
   moves back. The pieces stay small and muted, below the horizon and clear of the text.
2. **The night is no longer empty:** a dawn glow, the Milky Way (its haze kept as a small picture), mountains with mist
   and a village whose windows go out one by one. The 3D stars fade out above the land.
3. **Airshow and sunset share one sun** (`lowSun`), so it no longer changes size or colour at the hand-over. The airshow
   warms to cream near the horizon, and the desert's warm band now meets the horizon that is seen.
4. **Tried and dropped:** an orange skyline at sunset (the red belongs around the sun), a golden sky above the clouds,
   furrows and crops in the plain, large scattered pieces.

*Unchanged:* the flight above the clouds, and the sunset once the airshow has faded out.

*Measured, integrated graphics, production build, 2560×1488 @2:* 60 fps before and after at 5, 8 and 57 % of the page.
Tests 411 → 415 (the game's start, its mate, one move at a time, the board inside the frame).

### ADR-110 — The resting desert is a finished picture; the aircraft stay as they are (2026-12-25)
1. **The desert's base and perimeter follow scroll alone,** so once the scroll has rested for a few frames they are laid
   down as finished pictures, cross-fades included. Aircraft, dust and haze stay live. While scrolling, everything is
   painted as before, and the pictures' memory is freed.
2. **The snow shapes are levelled where they are clipped away.** The visible part keeps every pixel; the fill is smaller.
3. **Meshes of the 3D aircraft are not merged.** Drawing them takes 1.5–7 ms of a frame, and on a large display the
   desert was as slow without them. Merging would risk materials, fades and spinning parts for about 1 ms.
4. **A restored soft layer or aircraft stamp also renews the pictures,** which may hold a copy of it from while it was lost.

*Accepted:* a menu jump straight out of the desert keeps its picture in memory until the next visit.

*Measured, integrated graphics, production build, 2560×1488 @2:* fade in 42–47 → 57–59 fps, desert 52–56 → 60, fade out
42–51 → 52–58. A 1728×1165 display held 60 before and after. Pictures: identical while scrolling, at rest at most 13/255
on 0.005 % of pixels.

### ADR-109 — The workshop's city and window bloom are kept as pictures (2026-12-25)
1. **The resting city is one picture.** Its seven rows and the fog between them only move with the pointer, so once the
   pointer has rested for a few frames they are laid down as a single image. While it moves, the rows are drawn as before.
2. **A landed window's rim bloom is a picture,** kept at half density because it is all blur. A wide canvas shadow was
   the scene's costliest single operation. Windows still in flight change size every frame and blur live.
3. **The floor grid is stroked segment by segment,** for the reason given in ADR-107.
4. **Bitcoin skips terrain segments outside the frame,** about a third of the mesh. In the calm scene only the wavy band
   of each water tint is a path; the rest is a rectangle.
5. **Tried and dropped: the aurora on one reduced-resolution layer.** Many very faint glows round differently on a
   transparent layer: up to 50/255 off at phone size, for about 2 ms a frame.

*Measured, integrated graphics, production build:* 1728×1165 @2 workshop 48 → 60 fps, its end 43 → 50; 2560×1488 @2
workshop 40 → 49, its end unchanged. Pictures differ by at most about 16/255 on 0.5 % of pixels on desktop.

### ADR-108 — Still parts of the desert and airshow are baked (2026-12-25)
1. **What never moves is painted once** (`canvas/baked.ts`): the airshow's hills, treeline, both aircraft rows and the
   crowd's bodies. A bake sits on device pixels, is keyed by size and density, and takes the cross-fade alpha at blit
   time, so a fade never repaints it. Each part is baked on its own, because they fade at different strengths.
2. **The desert's parked aircraft are stamps** (`drawParkedAircraft`). They move with the pan, so the picture is painted
   at twice the density and stays crisp between pixels. Only their edge smoothing differs from before.
3. **Ridges trace only the vertices around the frame,** and the layers of one mountain range fill as one shape at full
   strength. Mid-fade each layer keeps its own pass, which preserves the look of the dissolve.
4. **The main canvas recovers after a lost 2D context.** The browser hands it back empty and without its density scale;
   it is now sized and scaled again. Bakes and stamps repaint themselves too.

*Measured, integrated graphics:* 1728×1117 @2 desert 42–49 → 60 fps, the fade between them 32–39 → 60, airshow
47–56 → 60; 2560×1440 @2 fade 29 → 51. Without a GPU the fade and the airshow cost about 15–20 % less.

### ADR-107 — Bitcoin mesh in short strokes, empty layers switched off (2026-12-25)
1. **Mesh and map curves are stroked segment by segment** (`bitcoin.ts`, `strokeSegment` / `strokeCurve`). The cost
   was the length of the antialiased polylines, not the number of strokes: batching whole lines into one path gained
   nothing, runs of 4–16 segments sat in between, lone two-point segments were the fastest. Integrated graphics, before
   and after back to back: 1728×1117 @2 14 → 52 fps, 2560×1440 @2 4 → 33 fps.
   *Known limit:* without a GPU the scene costs the same as before (about 240 ms a frame).
2. **City windows are seeded by row and column.** The seed was the live screen position, so the sway of the camera
   reshuffled them every frame.
3. **The 3D canvas needs a visible object, not just a 3D chapter.** Between two aircraft beats it is neither drawn nor
   composited. It is shown again in the same tick as its first fresh draw.
4. **The cockpit glass is queued and committed once a frame** (`glass.ts`). Same picture → untouched; nothing on it →
   hidden. Scenes must use `queueGlass`, never draw on it directly. It repaints itself after a lost canvas.
5. **Neither world is painted under a complete white-out.** The white now reaches full opacity at its peak (98.5 %
   before, at most 4/255 difference), so the skip has no visible edge.

### ADR-106 — Recovery from a lost WebGL context, and seven smaller faults (2026-12-22)
1. **A lost WebGL context restarts the whole 3D layer** (`three/glRecovery.ts`). Restoring in place brought the
   aircraft back at half brightness (157 → 78): the baked environment light is a render target, which nothing refills.
   The layer is unmounted, so the 2D heroes return at once, and is mounted afresh 2 s later while the tab is visible.
   Two restarts per visit; after a third loss the visit stays in 2D.
2. **The Bitcoin map is laid out from the pointer-free horizon.** Its row height followed the tilting one and is part
   of the layer's cache key: 16 rebuilds in 40 frames of mouse movement, now 0.
3. **Pictures ask for a repaint when they load** (`canvas/repaint.ts`, shared with the lazy scene chunks). Under
   reduced motion a parked frame otherwise never showed them.
4. **Patrol smoke and vapour need live jets.** They depended on scroll alone and flew without aircraft.
5. **Preload hints come from the build's import graph,** not a list of chunk names. The bundler had renamed the
   shared chunk and the hint silently stopped working. A build without the canvas chunk now fails.
6. **Production builds run the tests first** (`buildCommand`), so the site's sentence about it is true.
7. **All videos and award pictures have the one-day cache rule.**
8. **`/assets/` is outside the single-page rewrite:** a missing file answers 404 instead of the home page.
   *Known remainder:* the host puts the one-year immutable header on that 404 too, and its header rules cannot depend
   on the status. It matters only if a later build brings the same file name back. Accepted, because a shorter
   lifetime would cost every returning visitor.

*Left as it is:* the library falls back from the requested soft shadow filter to a hard one. Side by side, at most
152 of 78,200 pixels differ slightly even in close-ups, so the filter was not changed.

### ADR-105 — Four faults that only show in a sequence or on a phone (2026-12-21)
1. **Bagram aircraft vanished after any dialog closed.** Their one-time fade-in stored a timestamp from the 3D
   clock, and React Three Fiber restarts that clock whenever the frame loop pauses and resumes. The stamp then lay
   in the future and the fade read 0 until the clock caught up (27 s in one measured run), while the 2D aircraft
   stayed hidden. The fade counts frame time instead. Rule: never store `frame.time` across frames.
2. **The 3D canvas went back to full resolution on a resize or rotation** after the adaptive step (ADR-088) had
   lowered it. The step was applied with `setDpr`, but the library re-applies the `dpr` *prop* on every container
   resize. The ratio is now state behind that prop, following both the step and the display density.
3. **The GitHub panel's chip row overflowed on phones** (71 px past the frame at 390×844). Its type scales with the
   panel's share of the screen, not with its pixels. The panel now widens to hold the row, and the type shrinks only
   if the screen is narrower still. Desktop is unchanged. On short phones the text fits but stays small, because the
   story card above limits the panel's height.
4. **Work-panel cards jumped while pictures loaded.** The baked `aspect` of every shot now reserves its box
   (layout shift 0.68 → 0 at 1024×768).

### ADR-104 — The development server leaves the untracked working folder alone (2026-12-19)
The first start with an empty dependency cache took 150–170 s before the page answered. Two causes, both the
untracked `local/` folder (200k+ files): Vite looks for dependencies in every `.html` file under the project root,
and its file watcher walks everything that is not ignored. `optimizeDeps.entries` now names only `index.html`
(150 → 66 s) and `server.watch.ignored` leaves `local/` out (66 → 0.9 s). The ignore pattern is anchored to this
project, so a checkout under another folder called `local` still hot-reloads. Development only: the build and the
published site do not change. This also explains the slow start noted in ADR-103.

### ADR-103 — semver 6.3.2 and vite 6.4.6 clear two new advisories (2026-12-19)
Both stay on their current line and were well past the 7-day mark (released 2 and 9 November 2026).
**semver 6.3.2** (GHSA-rfgr-cjwv-66j6, moderate: slow parsing of crafted version ranges) is a lockfile-only refresh;
it comes in through Babel. **vite 6.4.6**, pinned exactly (GHSA-p4f5-76q4-ffq7, critical, exploited in the wild), closes
code execution through a development server exposed to the network; no configuration here exposes it, and visitors
only ever get the static build. Each moved on its own commit after a clean reinstall and the full gate; the built
site is byte-identical before and after both, and `npm audit` reports 0. The first start of the development server
with an empty dependency cache takes 2–3 minutes on the working machine; 6.4.5 measured the same, so it is not an
effect of this update. Major upgrades without advisories (React 19, three, TypeScript 7, Vite 8, ESLint 10…) stay
out of scope, as in ADR-099.

### ADR-102 — AlexStudy joins the work list fourth; changelog rows open with what each project is (2026-12-10)
**AlexStudy** (workOrder 4, right after Kuchyně): the new trilingual (CZ/EN/RU) website of a tutor who teaches
English and Russian online, replacing her WordPress site; live on its own domain `alexstudy.online` since
27 Oct 2026. The repo is private (her content, photos and brand), so the card has no repo link. One shot per
language: the live home page's first screen at 1440×900 (Czech root for CZ, `/en/` for EN), scaled to 760 px.
build = 12 days / 47 commits (4 – 27 Oct 2026, up to and including the launch; later dependency and review
upkeep left out). The copy keeps to what a visitor sees — three languages, a free adaptive English level test
in the browser, one enquiry form, no cookies; a price-list claim, the PDF offer and a phone load-time comparison
were cut as noise. Every later Claude-era card moves down one (the array, the dev-scene window contract, is
untouched). Changelog row, llms.txt line, chapter 08 counter + 13 (the Czech one was a step behind at + 12),
era heading 18 projects. **Changelog copy:** every row drops its stock opening ("… joins the work list",
"K seznamu prací přibyl …"): the Czech rows start with what the project is (the Czech title already names it),
the English rows with the name and a colon (the English titles name the function, not the project).

### ADR-101 — Replies go out from the contact address through Resend; receiving stays on Cloudflare (2026-12-09)
Mail to `martin@svobodamartin.dev` is only forwarded (ADR-026 item 4), so a reply left from the mailbox it landed
in. Now the domain is also a verified sending domain at **Resend** (free tier: 100 a day, 3,000 a month), and the
mail apps send through its SMTP relay (`smtp.resend.com`, 465 TLS) under that address, each device with its own key.
DNS adds only Resend's DKIM key (`resend._domainkey`) and its two return-path names (`send`, `rsend`, DNS only); the
root SPF, the Cloudflare MX and DMARC `p=reject` are untouched, and DKIM signs as the domain itself, so DMARC passes
on alignment. Resend's **receiving stays off** — it would add a root MX and take mail away from Email Routing.
Open and click tracking stay off. A test message arrived clean with DKIM, SPF and DMARC passing.
Rejected: **Gmail "Send mail as"** through an outside server (Google retires it for such addresses in January 2027);
**Brevo** (its free plan adds an open-tracking pixel and a List-Unsubscribe header to every message, even plain
text, and cannot turn them off, so receiving mailboxes flag replies as mailing-list mail — its DNS records were
removed again); **Cloudflare's own sending** (free only to verified addresses); **a paid mailbox** (not needed).
The forward target recorded in ADR-026 was also corrected.

### ADR-100 — minimatch 11.0.10 taken one hour before the 7-day mark (2026-12-07)
Clears the last advisory left by ADR-099 (GHSA-3924-r96c-gp9w, LOW, lint-time only). The fix was 6 days 23 hours
old, so the one install that took it allowed 6 days instead of 7; `.npmrc` keeps `min-release-age=7` for everything
else. Accepted because the change was read first: one function's options copy loses its prototype and the
no-options path shares an empty object — nothing else in the code, no new dependencies, no install scripts,
published by the same maintainer through a trusted publisher with provenance, and the lockfile hash matches the
reviewed tarball. Lockfile-only change (typescript-eslint stays 8.74.0); clean reinstall plus the full gate are
green, `npm audit` reports 0, and the built site is byte-identical except the font-preload line that also moved
in ADR-099.

### ADR-099 — Dependency security pass; installs take only versions at least 7 days old (2026-12-06)
`.npmrc` sets `min-release-age=7`, so npm never resolves a version younger than a week. Each flagged library
moved on its own commit, verified by a clean reinstall from the lockfile plus the full gate; the built site
stayed byte-identical except one reordered font-preload line (postcss step), and the final production build
was driven start to finish (story to the contact, Work, About, Credits, Awards, Changelog; no errors).
Moved: vitest 4.1.12 (with @vitest/mocker), baseline-browser-mapping 2.11.40, brace-expansion 1.1.22 / 5.1.0,
browserslist 4.29.6, cross-spawn 7.1.2, js-yaml 4.3.2, nanoid 3.3.20, postcss 8.5.34 with source-map-js 1.2.4
(postcss requires it), typescript-eslint 8.74.0, vite 6.4.5. vite and vitest are now pinned exactly.
typescript-eslint 8.74.0 replaces the dashboard's minimatch 11.0.10 jump: it brings minimatch 11.0.9, which
clears both listed advisories without a major jump on our side. Left: one LOW advisory in that minimatch
(GHSA-3924-r96c-gp9w), fixed in 11.0.10, which is not yet 7 days old — a lint-time tool, not shipped to
visitors. Major upgrades without advisories (React 19, three, TypeScript 7, ESLint 10…) are out of scope.

### ADR-098 — About gains an Awards mini window between Credits and Changelog (2026-12-06)
The About foot now reads Credits · Awards · Changelog · profile links, spread evenly on one line (on phones
under 480 px the profile links drop to a second line, right-aligned); Changelog no longer sits dead centre.
Awards opens its own dialog that REPLACES About, like its siblings, and Escape returns focus to the Awards
toggle. It lists four awards from `src/data/awards.ts`, each a card linking the gallery's own page for this
site, with the certificate scaled down (`public/awards/*.jpg`, ~12–16 kB each, reserved size, lazy):
CSS Winner Star (28 Oct 2026, score 7.5/10), Design Nominees Site of the Day (31 Oct), Astonishing Awards
Project of the Day (1 Nov; design 83 · usability 80 · technology 84 of 100), CSS Light Featured of the Day
(3 Nov). Names follow the certificates' wording; scores are only shown where the gallery's page shows them.
A plain gallery listing (accepted, scored above a threshold) is not an award and stays out. The toggle
reads "Awards" in both languages, matching Credits and Changelog; the window's copy is translated.

### ADR-097 — Kuchyně and Rodokmen swap places in the Work list (2026-11-24)
Kuchyně moves to 3rd and Rodokmen to 5th, so the panel's first row on desktop holds Trellis-2-local, RR Fyzio
centrum and Kuchyně (two playing clips). Order: Trellis-2-local 1, RR Fyzio centrum 2, Kuchyně 3, RL Lab 4,
Rodokmen 5, TalkSubs 6, the rest unchanged. Order only; no copy or layout change.

### ADR-096 — Trellis-2-local goes first and links its public repo; the copy leads with what it adds (2026-11-24)
The project's public export is `github.com/Martin8O/Trellis-2-local` (one commit, MIT licence, third-party and
non-commercial notices, no working notes; the working repo stays private). The card now links it and carries
its name, **Trellis-2-local**, in both languages and on the changelog row. The copy no longer opens with
Microsoft's TRELLIS.2 (it read as if the work were borrowed): it opens with what the tool does — a textured 3D
model and a print-ready file from one photo, locally on one GPU, fully offline — lists what its own GUI adds,
and names TRELLIS.2 last as the open-source foundation it builds on. Same length as before: card heights
measured unchanged in both languages at three and two columns. build = 8 days / 23 commits of the private
working repo up to and including the public release (the TalkSubs rule; was 6 / 18 up to 12 Nov), so the
changelog row now says eight days to a public release. Work order: Trellis-2-local 1, RR Fyzio centrum 2,
Rodokmen 3, RL Lab 4, Kuchyně 5, TalkSubs 6, the rest unchanged.

### ADR-095 — Trellis 2 joins the work list fourth; its card plays a real result beside its photo (2026-11-22)
**Trellis 2** (workOrder 4): Microsoft's TRELLIS.2 (one photo → a textured 3D model) running locally on one
12 GB graphics card, with an own GUI on top: five quality levels from a one-minute preview to Max, live progress,
three tries side by side, re-making one marked part of a model while the rest stays untouched, a print-ready file
at a chosen size, a light copy for the web, and batches of several models in a row. The working repo is private,
so the card links the upstream model it is built on (`github.com/microsoft/TRELLIS.2`) and says so. The card plays
a clip of one real result next to the photo it came from: a baroque St Joseph with the young Jesus from a town
column, Max quality (4 min 17 s, peak 11.7 GB). Rendered from the run's own model with three.js (studio light),
the model swings 50° either side of the photo's own angle in 6 s and loops — not a full turn, because the statue's
back faced the column and was never in the photo. Only the main piece is shown (a few stray specks left out) and
the ornate base is cut away just below the figures' feet; the figures are untouched. 760 px, no sound, 381 KB
(`public/trellis-joseph.mp4`), first frame as the poster. Chosen over a first angel clip whose model had a
truncated heart. build = 6 days / 18 commits (7 – 12 Nov 2026). Rodokmen moves to 5th and every later Claude-era
card down one (the array, the dev-scene window contract, is untouched). Changelog row, llms.txt line, chapter 08
counter + 12, era heading 17 projects.

### ADR-094 — Work list gains Kuchyně third and TalkSubs fifth; a card can show a playing clip (2026-11-21)
Two Claude-era cards. **Kuchyně** (workOrder 3): a demo website for a small joinery workshop, opening on a
kitchen that assembles itself in an empty room, rendered in Blender. The repo stays private; the card links
only the public preview (`kuchyne-ukazka.pages.dev`, not indexed), whose business is made up (name, phone,
e-mail, ID and town, said so on the site), and carries a DEMO badge. Its card shows that intro as a
looping clip instead of a still: cut from the site's own 1080p intro to 760 px, no sound, with a 1.5 s hold on the
finished kitchen before it loops (668 KB, `public/kuchyne-intro.mp4`). Shots gained an optional `poster` (the last
frame), shown before the clip decodes and, under reduced motion, instead of playing it. Project clips now preload
in full (`preload="auto"`, `metadata` under reduced motion): they mount only when the panel opens and should be
moving the moment it does, without a hover or a scroll; third place keeps the card in the panel's first row on
desktop. build = 2 days / 16 commits. **TalkSubs** (workOrder 5): a Windows app that turns English lecture
recordings into timed subtitles offline, with an editor to check and translate them. The link is its public repo
(the download lives in its releases); one shot, the README's dark editor picture (its amber matches the site).
build = 4 days / 32 commits of the private working repo up to the public 1.1.0 release — the public repo is a
single-commit export. Rodokmen moves to 4th; every later Claude-era card moves down two (the array, the dev-scene
window contract, is untouched). Changelog rows (Kuchyně first: built first, and first in the panel), llms.txt
lines, chapter 08 counter + 11, era heading 16 projects. The GitHub board in chapter 08 is not re-read (still the
2026-10-30 snapshot).

### ADR-093 — Rodokmen card copy follows the changelog; sources and the private family site named (2026-10-31)
The Rodokmen tagline (EN + CZ) and its llms.txt line claimed more than the changelog row does (translations
beside every entry, the build-time privacy check, the 379-person count, "lives set against history"). They now
say only what the changelog says, plus two facts checked against the project's own docs: the sources include
gravestones and the family's own memories (evidence levels `documented` from a gravestone and `family`), and the
real family has its own site open only to relatives behind a sign-in (Cloudflare Access, e-mail code). The family
chart is described as a family tree with every ancestor and descendant (it shows ancestors above, descendants
below any person). Copy only: no layout or code change; the tagline is shorter than before and fits in both
languages. The changelog row is left as it is. Note: the project texts mount only when the Work panel opens, so
search engines most likely never see them; llms.txt is the one per-project summary for machines.

### ADR-092 — Rodokmen joins the work third; the GitHub board re-read and counted as repos (2026-10-30)
**Rodokmen** (private repo `Martin8O/rodokmen`; public copy `Martin8O/rodokmen-genealogy` with a demo at
rodokmen-demo.pages.dev) is a family history built from Czech and Moravian parish registers: every fact with its
evidence level and a citation to the register page, a family chart, a fan of ancestors, a map and a timeline,
and a privacy check the site build cannot pass without. The real family stays private; the demo shows an invented
family of 379 people (only the villages are real), so the card links the demo and the public copy. It joins the
Work panel at **workOrder 3**, before Těnovice; every later Claude-era card moves down one (array order, the
dev-scene window contract, is untouched). build = 3 days / 125 commits (27 Oct 22:33 – 30 Oct, elapsed, not the 4 calendar days: day one was a 40-minute evening), the demo included. One shot,
the public README's home picture (Czech-only site). Changelog row (EN function, CS name); llms.txt line.

**Counter and heading:** chapter 08 reads **+ 9**, the Work panel's era heading **14 projects since June**.

**Board re-read** at 2026-10-30 (`gh-stats-2026-10-30.mjs`): **28 repos · 197 days · 1,746 commits · 1–32 days
each**; Jun 233 · Jul 439 · Aug 123 · Sep 237 · Oct 508; peak day 80 (30 Oct). Excluded by name: the public copies
of ED Multitool, RR Fyzio and Rodokmen (exports of projects already counted) and `eu`, a private side repo that is
not one of the projects. Summer time ended on 25 Oct, so commits from then on are dated at UTC+1 instead of the
fixed +2 (earlier days are unchanged). The matrix gains its 21st and 22nd week; the panel widens by the same rule
as ADR-086 (`PANEL_WIDE`), so cells and type keep their size.

**The board's first chip says "repos", not "projects".** The board has always counted every repo with commits in
the run (unlisted and in-progress work included), while the Work panel counts finished cards; with both saying
"projects", 28 beside 14 read as a contradiction. Only the word changes; the count and its rule stay. The changelog row is anchored to its own commit (`597edd2`) in a follow-up commit, as ADR-085 did.

### ADR-091 — First-visit scene changes: 3D shader programs warmed ahead; GLBs fetched in story order (2026-10-20)
Testers saw scene changes stutter on a FIRST visit only (a reload was smooth). A cold-profile scroll with a
WebGL link probe found the cause: three.js links each material's program synchronously the first time it is
drawn (≈ 70–100 ms each on ANGLE/D3D11), and a beat's entry needed 4–16 at once — 0.4–1.7 s frames at the climb,
Bagram (worst), Apache, airshow and sunset beats. The browser's shader disk cache is why reloads looked fine.
Fixes: (1) `surface.warmPrograms` — after the texture warm-up, every hero scene compiles all its programs ahead
under KHR_parallel_shader_compile, for each light set it can be drawn under (beat rigs tagged `heroRig`;
the program key only sees light counts) and each fade state (blend: transparent double-sided materials draw in
two passes; hash: alphaHash), sliced at 6 ms per idle callback, and reports ready only once the GPU says the
programs are linked; the 2D hero flies meanwhile. Ballet and patrol jets now fly only after that (`liveRef`).
(2) The RoomEnvironment PMREM bake (~0.4 s of synchronous links) and the dev scene's static bake wait for the
story to stand still (`scrollStore.whenStill`, sub-pixel tolerance for the smooth-scroll tail; 6 s / 15 s
patience). (3) `warmFirstHero` fetches the eight GLBs one at a time in story order — in parallel, the first
chapter's biggest models arrived last. Measured, cold profile, normal CPU: worst 3D boundary 1,672 → 41 ms; reload
max 34 ms; at 4× CPU the heroes now go 3D on the first pass. Tried and dropped: rehearsing every 2D world
off-screen (no gain at 2D boundaries, its own 50–380 ms cost). Not done: canvas `font` sets that force a style
update (measured ≈ 0.3 ms/frame in the offer scene — not a stutter source). Left: the climb's first shadow pass
links one depth program (≈ 40 ms) and slow-CPU 2D cross-fades (bitcoin/dev/contact) stay a steady cost.

### ADR-090 — Chapter 01 names the ultralight first; "over a hundred hours" (2026-10-18)
Chapter 01's copy said "First the Z‑142, then the L‑39C" while its own climb sequence opens on the ultralight
(Ulla → Z‑142 → L‑39) — and the ultralight licence and first solo (2003) did come first. Both the EN body and the
CZ overlay now read "First an ultralight, then the Z‑142 and the L‑39C" / "Napřed ultralight, pak Z‑142 a L‑39C".
The hours line moves from "a hundred" to "over a hundred" (≈ 50 h Z‑142 + ≈ 70 h L‑39C in training). Copy only:
no layout or code change; the card gains at most one line (checked EN/CZ at 375×812, 1024×768, 1366×768 — clear
of the era badge). Deliberately not added to the public changelog — a factual correction, not a feature.

### ADR-089 — Flying chapters: the opening sky and sun glows go through the soft layer (2026-10-16)
ADR-088 left the flying chapters' 2D frames alone because their largest single cost, the full-screen sky
gradient, cannot be undercut by a blit. A draw-order census showed every flying sub-mood opens the same way:
the sky gradient, then two to four sun glows, all detail-free, before the first sharp element (the sun disc, the
desert's corona ring, the ridges). Those leading passes now paint into the reduced-resolution soft layer
(`toolkit.beginSoftLayer`, ADR-088) and land in one blit — climb (below and above the deck), cruise, desert and
airshow. The sun disc, clouds, terrain, aircraft and HUD stay full resolution. Sunset is left as it is: its
stars are drawn between the sky and the glows, so merging would mean reordering, which changes the look.

Result (CPU raster, 16" Retina size): climb, cruise and desert frames −13 to −36 %, airshow −7 to −11 %, sunset
unchanged. Composite captures over 23 story positions: max 8/255 in the flying chapters (max 5 at DPR 2),
everything else unchanged within capture noise. All four hero harnesses and the 3D-sleep check pass.

### ADR-088 — Safari, round two: the 3D layer follows the resolution step; lighter dev and contact frames (2026-10-16)
After ADR-087 the site read better on a fast Mac in Safari but still stuttered from the second or third section —
the flying chapters, where the 3D heroes join the 2D world.

- **The resolution step is shared** (`canvas/resolution.ts`: a tiny step store). The 3D stage follows it: its
  canvas ratio drops with the 2D world (2 → 1.5 → 1.25), and from the first step every shadow map is halved
  (`fitShadowMaps` in `Stage3D.tsx`, re-checked every ~2 s so a hero built later is brought in line). The cockpit
  glass still keeps full resolution.
- **The pace guard's two blind spots are closed.** Hero-build frames are excused only up to 15 s per visit (a build
  pipeline that never settles could otherwise postpone the judgement for good — the FPS watchdog's budget idiom).
  The cadence rule is now explicit: a device whose best window runs ≥ 30 ms is treated as frame-rate capped
  (Low Power Mode) and judged against 1.25 × that; anything faster is judged against a flat 22 ms, so a Mac that
  opens smoothly and sinks in the heavier chapters always qualifies, and a 48 Hz panel (20.8 ms) never does.
- **Contact: soft passes in one reduced-resolution layer** (`toolkit.beginSoftLayer`). The sky gradient, the
  Milky Way bands and the nine nebula glows — all detail-free — paint at half CSS resolution and land in one
  upscaled blit; source-over is associative, so the composite matches. Speckle, stars and the bloom stay full
  resolution. −73 % of the contact frame (CPU raster, 16" Retina size); max pixel difference 10/255 in the
  nebula wash, mean 1.4.
- **Dev: blit only what is there** (`toolkit.opaqueBounds`). The seven city rows are 87–95 % transparent and the
  core bloom sprite has an empty margin; each is now drawn from the box holding its pixels (read once per bake,
  2 px margin so edge filtering is unchanged). −16 to −31 % of the dev frames; pixel difference ≤ 4/255.
- **Flying chapters measured, left as they are.** Their 2D frames now cost about what the opening costs; the
  largest item is the full-screen sky gradient, which no blit can undercut. The remaining suspect there is the 3D
  layer, which the shared step now covers.

Verified: a forced-slow run with the 3D world steps the WebGL canvas 2560 → 1920 → 1600 px (1280 CSS @ DPR 2)
and the shadow maps 2048/1024/2048 → 1024/512/1024 with no errors; healthy and 30 fps-capped runs stay at full
resolution (dev and production builds); composite pixel diffs over 23 story positions; the 3D sleep, text-plane
rig and all four hero harnesses pass. Not yet verified on real Safari hardware. Tests 407 → 411.

### ADR-087 — Lighter frames for Safari: GPU grain, adaptive canvas resolution, a sleeping 3D layer (2026-10-16)
A report of stutter in Safari on a fast Mac. Safari rasters the 2D canvas largely on the CPU, so the cost of a frame
follows the device pixel count — at a 16" Retina viewport (1728 × 1117 CSS px, DPR 2) that is 7.7 million pixels per
canvas. Measured with CPU raster at that size, four costs stood out:

- **The film grain** was a full-frame `overlay` pattern fill on the canvas every frame — 35–50 % of the whole frame
  in most chapters. It is now a DOM layer (the same noise tile, `mix-blend-mode: overlay`, 5 % opacity) between the
  2D canvas and the 3D stage, blended by the compositor; the loop only steps its offset every 120 ms as a
  transform. Composite captures before/after differ by at most 1/255 at DPR 2 (removing the grain entirely
  differs 30× more on average), so the look is unchanged.
- **Adaptive resolution** (`canvas/resolution.ts`): the 2D world canvas starts at the capped device ratio and,
  only when ≥ 60 % of a 90-frame window run clearly slower than the device's own best cadence seen so far (and
  over 20 ms), steps its backing store to 75 %, then 62.5 % — never below 1×, never back up within a visit. Hero
  build frames, pauses and reduced motion are ignored. A steadily capped frame rate (Low Power Mode at 30 fps, a
  48 Hz panel) is a cadence, not a struggling canvas, and never triggers it. The HUD glass and the 3D layer keep
  full resolution. Measures behaviour, not browser names (the FPS-watchdog idiom).
- **The 3D layer sleeps** in chapters with no 3D theme (calm, bitcoin, dev, offer): a render takeover skips the
  WebGL draw and hides its canvas, so the compositor stops blending an empty full-screen layer — in exactly the
  chapters whose 2D scenes are heaviest. Scene frame callbacks keep running (parking and fades need them).
- **Pointer parallax, landing shake and the ballet depth mask** were custom properties on the document root,
  rewritten every frame — a whole-page style invalidation. They now go onto the text planes only
  (`canvas/camRig.ts`: one inline transform; the mask on the cards).

Result in the same measurement: **−38 % 2D frame cost at full resolution, −57 % once a resolution step applies.**
Verified: composite pixel diffs, a forced-slow run stepping 2 → 1.5 → 1.25 and a 30 fps-capped run staying at 2
(dev and production builds), the 3D layer drawing in origin/sky/contact and sleeping elsewhere, all four 3D hero
harnesses, parallax/shake/mask readback. Not verified on real Safari hardware from here. The bitcoin and dev
scenes remain the heaviest frames (2–4× the rest) — their internal cost is a separate pass. Tests 399 → 407.

### ADR-086 — The solo-dev numbers re-read: billboard since June, counter + 8, a new era heading (2026-10-15)
The one re-read pass that ADR-084 and ADR-085 deferred. **Billboard** re-read off the GitHub API at snapshot
2026-10-15 (`gh-stats-2026-10-15.mjs`): **27 projects · 182 days · 1,485 commits · 1–31 days each**. Same
population as before (every non-fork repo authored, the collaboration repo's own commits only), with two repos
excluded by name: the single-commit public copies of ED Multitool and of the RR Fyzio site, exported from projects
already counted. The 2025-01-01 placeholder commits are dropped in the script now, not by hand. The method was
replayed against the 26 Sep snapshot first: it reproduces 23 · 163 · 1–28 exactly, and the 19 extra commits and
one extra repo are all work done later on 26 Sep, after that snapshot was read.

**The matrix now spans every week since 1 June** (20 columns, day 0 = Mon 1 Jun), not the last fourteen weeks:
June is when the Claude-era work begins, and a rolling window kept cropping the start of the story. The panel
widens sideways by the extra columns (`PANEL_WIDE`) so cells, type and the momentum column keep their size.
Momentum shows the same five months: Jun 233 · Jul 439 · Aug 123 · Sep 237 · Oct 247. Peak day 75 (12 Oct).

**Chapter 08's counter** reads **+ 8** (This Site, Unplottable, Storm Watch, Kite Season, Den, Out of Their Minds,
RR Fyzio centrum, ED Multitool — everything after the five windows).

**The Work panel's era heading** no longer says "five real apps in ~a month — then this site in 4 days, its 3D
version in 6 more": true at launch, stale now. It reads "The Claude-Code era · 13 projects since June — apps,
websites, a game add-on and three novels" (CS "Éra s Claude Code · 13 projektů od června – …"); the count moves
with each new card, "since June" stays true. The site's own build times stay on the This Site card.

### ADR-085 — ED Multitool joins the work; the Claude-era order is reshuffled (2026-10-15)
**ED Multitool** (public repo `Martin8O/ED-Multitool`, MIT, first public release 0.37.0) is an Elite Dangerous
plugin for the EDMarketConnector companion app — routes, trade, services, gear, Powerplay, stats, earnings and
missions in one local browser window. The repo link is the home (releases live there), so no separate `repo`.
No `window` block. `build: {days: 5, commits: 59}` — all author-local days 11 – 15 Oct 2026 up to and including
the first public release. Here the README landed mid-build and features kept coming after it, so "stop before the
README" would have cut off a third of the work. Shots: the project's own README banner (1600×533) and its
four-tab overview (1936×834), each scaled to 760 px; the app is English-only, so one set serves both languages.

**The copy is for people who do not play.** A first, feature-by-feature tagline was too long and
too technical for that reader; the line now is a Swiss Army knife for the space game — routes, trade,
services, gear, politics, stats, earnings and missions — across a faithful copy of a simulated Milky Way. Card,
changelog row (EN function, CS name) and the `llms.txt` line all carry it.

**New Claude-era order:** RL Lab 1 · RR Fyzio centrum 2 · Těnovice 3 · This Site 4 · **ED Multitool 5**
(BrainQuest's old place) · Registrace 6 (just before Storm Watch) · Storm Watch 7 · Kite Season 8 · BrainQuest 9
(RR Fyzio's old place) · Unplottable 10 · Den 11 · Out of Their Minds 12 · ClearFeed 13. Only `workOrder`
moves; the array order stays the dev-scene window contract.

**Deliberately not changed:** chapter 08's counter and the rooftop billboard still wait for their one
re-read pass. The changelog row is anchored to its own commit (`243c9a6`) in a follow-up commit, as ADR-084 did.

### ADR-084 — RR Fyzio centrum joins the work after Kite Season; the 2022 card points at the archive (2026-10-12)
**RR Fyzio centrum** (live at rrfyzio.cz; repo `Martin8O/FyzioCentrum`, private — the content belongs to the
clinic, so no `repo` link) is the new site of a physiotherapy and massage clinic in Kolín after a rebrand: Astro
static output on Cloudflare Workers, rebuilt from scratch to replace the 2022 WordPress site, every old address
kept or redirected, a body map answering "where does it hurt?", a gift-voucher form, no cookies, no tracking. The
card sits **right after Kite Season** at `workOrder: 8` (Unplottable 9, Den 10, Out of Their Minds 11, ClearFeed
12). No `window` block. `build: {days: 15, commits: 69}` — the distinct author-local days 3 Sep – 8 Oct 2026 and
the commits they carry (merge included), stopping before the README, the Kite Season rule. The shot is the
repo's own README hero (live site on a desktop and a phone, 1760×970) scaled to 760 px; the site is Czech-only,
so one image serves both languages. Changelog row (EN function, CS name) and an `llms.txt` line.

**The 2022 card stays, its link does not.** `rrcentrumpolabi.cz` now 301s to `rrfyzio.cz`, so the old card
(pre-Claude, "Created in 2022") would have opened the new site. Martin's call: keep the card as history and point
it at the Wayback Machine's last capture of the original (11 Apr 2026, verified 200, title intact), with one
sentence saying it was replaced; `llms.txt` follows.

**Deliberately not changed (Martin):** chapter 08's "+ 6 more projects since" counter and the rooftop billboard
stay as they are — they are re-read in one pass once more projects have landed. The changelog row is anchored to
its own commit (`9abdb14`) in a follow-up commit, as ADR-080/082 did.

### ADR-083 — Kite Season's copy: natural Czech, and the forecast before the calendar (2026-09-26)
Martin's review of ADR-082: the Czech tagline read as a word-for-word carry-over of the English one ("Jet dnes
na kite, a na jaký? … hodinu srazí"). Both Czech texts (card, changelog) are rewritten as native Czech in the
site's formal "vy" register, not translated. And the card led with the one-tap calendar export — a real
feature, but a minor one — while leaving out what a rider actually opens the app for: the **hour-by-hour
forecast (24 h / 48 h / 3 days)** and the **seven-day overview**. The card (EN + CZ), both changelog rows,
`llms.txt` and the repo README (`8be6700`) now lead with those, and the calendar line is dropped. The week is
described as an overview with each day's daylight hours as a strip, not as "hourly for a week": the hour list
itself stops at three days, and the copy says only that.
**Rule earned:** Czech site copy is written in Czech, never translated sentence by sentence from the English;
and a card names what the user comes for, not the feature that was easiest to describe.

### ADR-082 — Kite Season joins the work after Storm Watch; the billboard is re-read; Czech commit counts learn their plural (2026-09-26)
**Kite Season** (`Martin8O/kiteseason`, live at kiteseason.vercel.app) is a one-file kite forecast for Lo
Stagnone: six Open-Meteo models averaged into one sentence ("today you ride 12 m between 15:00 and 20:00"),
the kite picked from the rider's own bag by weight, board and level, hours marked down for offshore wind,
gusts, rain and darkness. It is Storm Watch's small sibling — the same many-models-one-honest-number idea —
so its card sits **directly after Storm Watch** at `workOrder: 7` (Unplottable 8, Den 9, Out of Their Minds
10, ClearFeed 11). No `window` block. `build: {days: 1, commits: 4}` — the one author-local day it was built
(14 Sep) and the four commits that carry it, stopping before the README, the same rule the book cards follow.

**The shot is the live app, not a mock-up:** three phone screens (Now · Hours · Week) captured off the
production site by headless Chrome and composed side by side, one image per language because the app is
bilingual (`kiteseason` / `kiteseason.cs`, aspect 1.429). The week was near-calm, and the default rider's
verdict read only "light wind all week"; the capture sets a real rider profile (foil, 4.5 m/s floor) so the
verdict, the windows and the kite pick are visible — the repo's README says so under its screenshots.
The repo itself gained a README with those screenshots, a description and topics.

**Billboard re-read** off the live API with the unchanged method, replayed first against 2026-09-08 (it
reproduces 20 projects / 1089 commits exactly): **23 projects · 163 days · 1169 commits · 1–28 days each**,
Sep 88 → 168, matrix day 0 = Mon 22 Jun (ticks at cols 1.29 / 5.71 / 10.14), peak 47 unchanged. One repo is
excluded by name: `kite-season`, an empty duplicate holding only GitHub's own "Initial commit" — a stray, not
a project. Chapter 08's counter goes + 5 → **+ 6**; changelog row EN = function, CS = name; `llms.txt` line.

**Bug caught by driving the page, not by the gate:** `buildLine` hard-coded "commitů" on the assumption every
card has ≥ 5 commits, so Kite Season read "4 commitů". Czech now plurals commits as it already plurals days
(1 commit · 2–4 commity · 5+ commitů), English gets a singular "1 commit", and `strings.test.ts` guards both
(397 → **399**, synced in the proof panel EN/CZ and the README).
The changelog row is anchored to its own commit (`fcedcdb`) in a follow-up commit, as ADR-080 did.

### ADR-081 — The whole-site audit's fixes: proof links that cannot expire, build lines re-read, a guarded Czech overlay (2026-09-09)
The first independent audit of the *whole* site (2026-09-07/09: every factual claim vs. reality, the full
`src/` read at once, a headless drive of production, Lighthouse ×3 desktop + ×3 mobile) found the site
technically sound — 9 of 10 live checks clean, desktop 99·100·100·100 — and its defects almost entirely in
**what the site claims**. This row records what was fixed and, just as deliberately, what was not.

**Fixed.** (1) The Hardenize proof link pointed at one *run id*; Hardenize expires runs, so the "Don't trust
— verify" link had been a 404 for weeks. It now carries the hostname only, which always resolves to the
latest report. (2) The Work cards' build lines are re-read with the house rule (distinct author-local commit
days · commits): RL Lab 23·112 → **27·122** (the project ended 16 Jul; the card had frozen at an 11 Jul
reading), Registrace 17·63 → **27·109** (work resumed 27 Aug–5 Sep). (3) `public/llms.txt` was four releases
behind the Work list — Unplottable, Storm Watch Kolín, *Den, který se nestal* and *Out of Their Minds* now
have their section. (4) The Czech copy is an overlay merged by id with a silent spread, so renaming an id
would hand Czech visitors English copy under a green gate; `copyOverlay.test.ts` makes the overlay
load-bearing (every chapter/project covered, no orphan keys, no English body or tagline copied verbatim) —
the same guard `changelog.test.ts` already gave the changelog. Its first run caught three legitimate
cross-language identities ("2012–2022 · L-159", "Těnovice", "Display pilot"), so the verbatim check covers
prose only. 391 → **397** tests, synced in the proof panel EN/CZ and the README. (5) The language toggle's
accessible name now starts with its visible text ("CZ – Přepnout do češtiny") — Lighthouse's
`label-content-name-mismatch`. (6) The skip link jumped but focus stayed at the top: the contact card is
`visibility: hidden` until the *smoothed* progress catches up, and a hidden element refuses focus, so one
frame was never enough; it now retries for up to 120 frames and stops the moment the CTA holds focus
(verified: lands within 100 ms). (7) ADR-074's queued follow-up: `.body { max-width: 34ch }` → `21.4em`,
because `ch` resolves against the fallback font until the webfont arrives and the measure depended on cache.

**Deliberately not changed (Martin's calls).** The proof panel's Lighthouse 98·100·92·100 stays — re-measured
three times each: desktop 99·100·100·100, mobile 82–83·100·100·100, so the panel is conservative and true.
"3D in 6 more days" stays: six days of building, two of polish. The 14 MB hero-model warm-up on every 3D visit
stays: smoothness on the Bagram beat is worth the bytes. The three `status` notes ("Runs locally", "Not yet
in the store", "Porting to Android") stay hidden on purpose: a project is *live* when it is finished and
open-source to run, store presence is not the bar.

**Rule earned:** a proof link must point at something that does not expire — a hostname report, never a run.
Full findings: `local/tmp/AUDIT_WEB_2026-09-07.md` (+ `audit-claims`, `audit-code`, `audit-live`).

### ADR-080 — A third novel joins the work; the GitHub billboard is re-read and rolls forward a month (2026-09-08)
The eleventh Claude-era card: ***Out of Their Minds*** («Не в своём уме») — a 108,423-word Harry Potter
romantic comedy written by an AI **natively in Russian**, never through an English draft, its terminology
following the Russian ROSMAN editions. It sits at `workOrder: 9`, directly after *Den, který se nestal*
(ClearFeed 9 → 10), with no `window` block — the dev scene keeps its five app windows. The counter pill in
chapter 08 goes `+ 4` → **`+ 5`** and the changelog gains a row.

`build: { days: 4, commits: 14 }` — the four distinct author-local commit days the book was written on
(4, 5, 7 and 8 Sep 2026) and the fourteen commits that carry it, **stopping before the two
publication-housekeeping commits**, exactly as the Unplottable and Den cards do. Note the 6 Sep commit lands
on 7 Sep in the author's own timezone; counted by UTC it would have read five days, and the house rule is
author-local.

**The shot is the book's own generated cover** (`book/cover.png`, 1600×2560), cropped to the band that
carries its identity — the two interlocking rings with the gold point between them, the arcs falling away,
the rule and the Russian title (`local/tmp/oot-cover-bake.mjs` → 760×608, `cover: true` so the alt text says
"book cover" / "obálka knihy" instead of calling it a screenshot). Same reason as its two siblings: the full
portrait page makes a card twice as tall as its row-mates. The first crop clipped the rings; the band was
raised until the signature survives whole.

**With three book covers now in one row the taglines had to stay distinct.** Unplottable borrowed a world;
Den had to invent one; this one had to be *funny on demand* in a language it never translates out of — and
every one of its thirty-five chapters was read end to end by an independent reviewer before it was kept.
The card name is the repository's own English title, not the Russian one, because the link and the display
string carry that name too; the Russian title opens the tagline instead. The changelog keeps the established
split — the Czech row carries the name (*Nejsou při smyslech*, the repository's own Czech rendering), the
English one the function — because `changelog.test.ts` asserts the CS overlay actually differs.

**The card's link was a 404 when it was written**, the same trap ADR-077 hit: `Martin8O/out-of-their-minds`
was private. Found by asking GitHub rather than by trusting the repo's own "for publication" README, raised
to Martin before the card was allowed to ship, and re-verified anonymously after he flipped it: HTTP 200.

**The rooftop GitHub billboard is re-read off the live API** (`local/tmp/gh-stats-2026-09-08.mjs`; it had
stopped on 26 Aug): 18 → **20** projects, 132 → **145** days, 984 → **1089** commits, 1–27 days each
unchanged. Population and method unchanged — every non-fork repo Martin authors in, private ones and the
Lovable bot's commits included, plus his own commits in the Těnovice collab repo, counted by author-local
date — and **proved before trusted**: replayed against the retired 26 Aug snapshot the method reproduces
18 projects, 1–27 days each, and May 102 / Jun 233 / Jul 439 exactly. Four commits stamped 2025-01-01 (a
placeholder date, not work) stay excluded, as they were then; the run still starts at the first real commit,
2026-04-17.

The momentum bars roll forward a month, May–Aug → **Jun 233 · Jul 439 · Aug 123 · Sep 88**, and the matrix
window moves with them (day 0 = Mon 8 Jun, 14 columns, no weekday offset, peak 47 unchanged). August reads
123 rather than the 106 banked on 26 Aug because the month had five days left to run when that snapshot was
taken. **September's bar is a stub for the opposite reason to August's old one** — it is eight days into a
month still being written, not a month that stopped — and the comment beside it now says which. Three month
ticks fit the window again (JUL · AUG · SEP), and the three-week silence in mid-August sits inside the
matrix as a visible gap rather than being cropped out of it.

Gate green: `tsc -b`, eslint 0/0, build, **391/391**. Verified live in both languages by reading the real
DOM, not the source (`local/tmp/oot-verify.mjs`): the card at slot 11 of 20 between *Den, který se nestal*
and ClearFeed, its alt text not calling the cover a screenshot, the link, the build line ("4 days of
building · 14 commits" / "4 dny vývoje · 14 commitů") and the changelog tail in both languages. The
billboard was read back off the rendered canvas as pixels rather than trusted from its constants.

### ADR-079 — Line endings are pinned to LF, because two tests compare generated files byte-for-byte (2026-09-08)
`npm run check` was **red on a clean checkout** before this prompt changed anything: `climbScene.test.ts`
compares `public/climb/climb.json` on disk against what its generator produces, and the generator emits LF
while `core.autocrlf=true` had rewritten the file to CRLF at checkout. The same mechanism had already left
`src/data/testManifest.ts` showing as modified with an empty diff. Nothing was wrong with either file — the
working copy simply did not match the bytes the test recomputes.

A repository with no `.gitattributes` inherits whatever each machine's `core.autocrlf` happens to be, so a
byte-for-byte test is only green by luck of local configuration. `.gitattributes` now sets `* text=auto
eol=lf` with the binary asset types (jpg/png/gif/mp4/glb/woff2) marked binary, and the working copy was
renormalized. *Why the repo and not the test:* loosening the test to ignore line endings would hide a real
class of drift in generated files, which is the only thing that test exists to catch.

Given its own commit and its own row on purpose: it was a leftover found in the tree, not part of the novel
card's work, and a leftover never rides along on someone else's commit.

### ADR-078 — The 3D gate stops trusting core/memory counts on desktop (privacy browsers farble them) (2026-08-26)
**The defect, reported by Martin and reproduced:** Brave on a capable desktop (Ryzen 5, 8 logical cores,
15 GB) was served the **2D fallback** on `svobodamartin.dev` — in a normal window and a private one alike —
while `localhost` served 3D on the same machine, in the same browser, in the same minute. Brave's
fingerprint farbling reported `navigator.hardwareConcurrency: 3`; `isWeakClient` read ≤ 3 cores as a low-end
phone and refused the layer. Brave does not farble local addresses, which is exactly why the preview looked
fine and production did not — the discrepancy *was* the diagnosis. Confirmed by Martin: console read **3** on
the live domain and **8** with the shield off, and `?world=3d` produced 3D throughout (so WebGL2 and the
chunk were never in question — only the gate).

**The fix.** `deviceMemory` and `hardwareConcurrency` are now consulted **only on a touch-first client**
(`(pointer: coarse)` — the PRIMARY pointer, so a touchscreen laptop still reads as desktop). `saveData` and a
≤ 3g `effectiveType` keep counting everywhere: those state intent and the real network, not a guessable
hardware fact. A missing device class reads as desktop — the permissive direction on purpose.

**Why not repair the numbers instead:** a farbled value is indistinguishable from a true one, so they are
only consulted where they were meant to be and where nobody farbles. This is a class, not a Brave quirk —
Firefox with `resistFingerprinting` reports 2 for the same reason, as does the Tor Browser; detecting Brave
by name would have fixed one browser and left the others broken. **The protection that remains is the one
that measures behaviour instead of claims:** the runtime FPS watchdog still drops a desktop that lies its way
past the gate and then genuinely crawls, within ~3 s, remembered for 24 h.

**Verified by reproducing the lie, not by trusting tests** (`local/tmp/brave-gate-verify.mjs`): the counter is
redefined before any page script runs — the moment Brave does it — and the gate's real decision is read off
the live DOM (only the R3F stage holds a WebGL2 context). Five cases; desktop·3-cores and desktop·2-cores+2 GB
go **2D → 3D**, while phone·3-cores, desktop·data-saver and `?world=2d` stay 2D unchanged. The old module was
checked back in and the same harness re-run to prove the two fixed cases really did fail before — a green
matrix that was never red proves nothing. The data-saver case doubles as the canary that the harness can see
2D at all.

**Fallout:** the suite grew 387 → 391, which broke the generated manifest's invariant that the site's own
proof-panel copy states the true count — the check working as designed. Copy synced in both languages and in
the README.

### ADR-077 — A second novel joins the work; the GitHub billboard shows the quiet weeks too (2026-08-26)
The ninth Claude-era card: ***Den, který se nestal*** — an original 53,470-word Czech science-fiction novel
written by an AI in two days on three prompts. It sits at `workOrder: 8`, directly after Unplottable
(ClearFeed 8 → 9), with no `window` block; the counter pill in chapter 08 goes `+ 3` → **`+ 4`** and the
changelog gains a row. `build: { days: 2, commits: 6 }` — two distinct commit days (3–4 Aug), the house rule,
stopping before the publication housekeeping exactly as the Unplottable card does.

**The shot is the book's own generated cover**, cropped to the title block and the red stitch seam
(`local/tmp/den-cover-bake.mjs`, 1600×2560 → 760×608, `cover: true` so the alt text does not call it a
screenshot). Same reason as Unplottable: the full portrait page makes a card twice as tall as its row-mates.
With two book covers now side by side, the two taglines had to stop sharing sentences — the new one names what
separates them: *Unplottable borrowed a world; this one had to invent every rule it then had to obey.*

**The link was a 404 when the card was written, and that was found by checking rather than reading.** The
book's own decision index recorded it as "published as a public GitHub repository"; the repository was
private. Fixed at the source (`Martin8O/Den-ktery-se-nestal@409e663` + the visibility flip, Martin's own
click) before this card was allowed to ship — verified anonymously, HTTP 200. Two absolute paths from
Martin's disk and a set of statistics the book's last editing pass had silently invalidated went out in the
same commit there.

**The rooftop GitHub billboard is re-read off the live API** (it had stopped on 2 Aug): 15 → **18** projects,
108 → **132** days, 914 → **984** commits, 1–29 → **1–27** days each, momentum Aug 34 → **106**. Population
and method unchanged (every non-fork repo Martin authors in, the Lovable bot's commits included, plus his own
commits in the Těnovice collab repo; author-local date) — replayed against the retired snapshot the method
reproduces July exactly at 439, which is what makes the new numbers trustworthy; the old `1–29 days each`
does not reproduce under any definition and is corrected. **The matrix window now ends on the snapshot week
instead of on the last commit** (day 0 = Mon 25 May, 14 columns), so the fortnight of silence after 5 Aug is
visible rather than cropped out. Only three month ticks fit that window — the single May column would collide
with June's label — so the heat ticks are decoupled from the momentum labels beside them, which stay whole
calendar months.

### ADR-076 — Bouřkový hlídač joins the work; its shot is a scenario, not a calm Saturday (2026-08-03)
The eighth Claude-era card: a storm watch for one Czech town — a page plus Telegram notifications, computed
from seven public forecast models and the ČHMÚ radar kept as **two separate sources**. It sits at
`workOrder: 6` (BrainQuest → **Bouřky** → Unplottable → ClearFeed) with no `window` block, the counter pill in
chapter 08 goes `+ 2` → **`+ 3`**, and the changelog gains a row. `build: { days: 3, commits: 41 }` follows the
house rule (distinct commit days: 31 Jul, 1–2 Aug) — the Unplottable exception stays an exception.

*Why the screenshot is a simulated situation:* a true capture of the day it was baked is an empty blue strip
and two dials on zero — accurate, and it shows nothing the application is for. The bake
(`local/tmp/bourky-bake.mjs`) therefore installs a `fetch` wrapper **before the page loads** and hands it
different inputs: the Open-Meteo hourly, quarter-hour and ensemble numbers at +2…+5 h come from the project's
**own named scenarios** (`tests/testdemo.js` → PREHANKA / BOURKA / DEST), and one storm cell is painted into
the measured ČHMÚ radar PNG (inflate → unfilter → bands in the scale's own shades → re-deflate; CRCs left zero,
the page's decoder never reads them), centred so the town sits on its leading edge. The page then computes
everything itself — verdict, sky strip, chips, both dials: **radar 61 · forecasts 66**. Nothing is drawn into
the image and nothing outside the cell is touched. *Alternative rejected:* re-shooting on the next real storm —
unbounded wait for a portfolio card, and the app has a demo suite exactly so the situation need not be waited for.

*Why one image, not two:* the first cut stacked the app's own share image (the real 31 Jul storm on the radar
map) under the page. It doubled the card's height and out-shouted the product (Martin). The cell painted into
the live shot carries the same meaning inside the product's own frame.

*Two facts corrected against the source, both prompted by Martin's doubt:* the card first claimed warnings
**"one to three hours ahead"** (taken from the project's README). The bot's own horizon is `HODIN = 4` — the
running hour and three after it — so the floor is *now*, not one hour: everywhere now reads **"up to three
hours ahead" / "až tři hodiny předem"**, matching what the bot already says to users, and the same line was
fixed in the Bouřky README. Related numbers that must not be conflated: the **page** shows eight hours of
forecast, the **bot** warns up to three hours out, the **radar** measures now plus ČHMÚ's own one-hour
extrapolation in six ten-minute steps (which is how the 31 Jul storm was seen 30 minutes ahead while no model
had it).

*Found on the way, left for its own repo:* the app's `minutesWord()` rounds the leftover minutes to tens
without carrying, so a wait of 1 h 57 min prints as "asi za 1 h 60 min" (first five minutes of any hour). The
bake waits that state out rather than freezing it into the shot; the fix belongs to the Bouřky project.

### ADR-075 — The work list outgrows the five apps: Unplottable, a counter instead of prose, live GitHub numbers (2026-08-02)
The Claude-month shelf was framed as **"five real apps"**, and everything built since had nowhere to land. Three
moves, one shape: the Work panel gains **Unplottable** — a 124,642-word novel written by an AI inside a system
built for it, in English and Russian — chapter 08 gains **one counter pill** where a paragraph would have gone,
and the rooftop GitHub billboard is re-read off the live API.

*Why a card and not a mention:* it is a shipped, public, linkable body of work with a real artefact behind it,
exactly like the apps; it sits at `workOrder: 6`, just ahead of ClearFeed (Martin), and carries no `window`
block — the dev scene keeps its five app windows. *Why the cover is cropped:* the full 2000×3200 portrait made
a card twice as tall as every other one; the lower band (last anomaly marker · rule · title · byline) keeps the
book's identity at the grid's own proportion. `ProjectShot.cover` + the new `coverAlt` string exist so the alt
text does not call a book cover a screenshot.

*Why `build: { days: 4.5 }` breaks the house rule:* every other card counts **distinct commit days**, which
here is 7 (20–25, 28 Jul) and reads as a week of work for what was one long weekend. The honest figure is
elapsed build — **3½ days for the English novel + ~1 day for the Russian edition** — and it deliberately stops
before the 31 Jul / 1 Aug repository housekeeping and the Russian ch04/ch05 style re-test (upkeep, not build).
Caught by Martin, not by me.

*Why a counter, not a sentence (Martin):* "plus x nových projektů" scales — the pill (`actions: [{ id: 'work' }]`,
the intro's own bus) stays one line as the list grows, where prose would need rewriting every time. Bump the
number when a card is added.

*Why the billboard now shows May–August:* it had stopped on 13 July and there is no room for a fifth month —
dropping April (Martin) keeps four bars and shrinks the matrix to 14 week-columns, day 0 = 1 May. Numbers come
straight from the GitHub API — every repo Martin authors in, the Lovable bot included, plus his own commits in
the Těnovice collab repo (other people's there are not his): **15 projects · 108 days · 914 commits · 1–29 days
each**. Method validated against the retired snapshot: replayed to 13 July it yields 597 commits / 88 days
where the old board read 599 / 88. The chips cover the whole run (first commit 17 Apr); the matrix draws only
the last four months of it. August is two days old, so its bar is a stub — kept, on Martin's call.

*Copy, third pass (Martin):* the first tagline claimed **he** wrote the world bible — he did not, the AI did;
and "a ledger tracking 18 planted clues to the page where each pays" is jargon translated word-for-word. It now
reads "we built the machinery first" and describes the ledger as a table pairing each planted hint with the
chapter that pays it off. The changelog row is two sentences down to one; earlier rows are untouched, as a
changelog's rows always are.

### ADR-074 — The intro frames the offer: positioning eyebrow + two quick paths (2026-07-29)
Ninety percent of the story is a life; only chapters 09–10 speak to a client, and they sit at the very end. The
hero now says what the site IS before a single scroll: a mono eyebrow (**"Jet pilot turned builder · websites ·
apps · automations"** / *"Proudový pilot, teď vývojář · weby · aplikace · automatizace"*), a lede that names the
last chapter a **dev workshop** and this site a **work sample**, and a closing line that hands off to two quiet
HUD pills — **My work** (opens the nav's own Work dialog) and **Start a project** / *Projekty · Spolupráce*
(teleports to chapter 09). The English labels went through two corrections by Martin: *"Work with me"* reads as
looking for a colleague or a job rather than offering to a client, and *"Projects · Start a project"* echoed the
same word twice. Czech needs neither fix — *nabídka spolupráce* is the client phrase there. The old eyebrow (`↓ Scroll to travel through time with me`) was dropped: the bobbing `ScrollHint`
and the lede's own last sentence already carry the nudge twice.

*Why buttons and not just the nav:* the nav is a small glass pill top-right and reads as chrome — a visitor who
came for the work had no door on the first screen. *Why the offer target is `index + 0.03`, not the chapter
start:* it lands where the "Your flight plan" card is up **and** panel 01 has just risen at its waypoint
(`offerMath.wpOffset(0) ≈ −0.01`), never on the empty chart. *Why a window-event bus*
(`src/story/workPanelBus.ts`, the `contactFlash` idiom): there is exactly **one** Work dialog on the site and
`SiteNav` owns its state + lazy chunk — an event asks for it instead of lifting that state into the app. The
labels ride the chapter data (`actions`), so behaviour is single-sourced on the id and copy stays bilingual.

Two typographic knobs the intro needed: the lede runs on a **wider measure (56ch)** — 34ch broke its two
sentences into five ragged lines — and the eyebrow is a touch smaller/tighter so the positioning line holds
**one row** on desktop and wraps to two only on phones.

Same pass, EN copy fix (chapter 10 + About): *"a quality build pace measured in days"* → **"a build pace measured
in days, not months"**. The three-noun stack (quality-build-pace) read as machine-translated; the contrast now
does the work, and "quality" is already carried by "built properly, end to end" two lines above. The Czech
("tempo měřené ve dnech") was already natural and stays.

**Follow-up, same day (after Martin read it on the live site):** the lede's line breaks are now **authored**
(`<br>`), two sentences per block with a blank line between them — sazba was breaking them into ragged,
arbitrary lines. That only works if the measure is deterministic, so the intro column moved from `56ch` to
**`34em` (≈533px)**; the longest authored line measures 485px, so it keeps real margin. On phones the blank
line costs a whole row where the card is already the tallest thing on screen, so it carries **`<br class="gap">`**
and is dropped below 600px. (The first attempt hid it with `br + br` — which silently killed *every* later break
too, because the sibling combinator skips text nodes and every `<br>` is therefore adjacent to the previous one.)

**Found on the way, deliberately NOT fixed for the rest of the site:** `.body { max-width: 34ch }` is
**non-deterministic**. When the
`0` glyph isn't available at computed-value time (webfont still loading), CSS falls back to `1ch = 0.5em` →
**266.56px** instead of Inter's **336.33px** — a 27 % narrower measure, and justified text at that width opens
visible rivers. Which one a visitor gets depends on whether Inter was in cache when the value computed; Martin
saw both states side by side on the *same* commit (live site warm, dev preview cold) and reasonably read it as a
regression. Fix = swap the `ch` measure for its em equivalent (`21.4em`); it touches every chapter body, so it
gets its own prompt.

### ADR-073 — About → Changelog: the site's own build history, read off the GitHub log (2026-07-28)
A third quiet window under About: **Changelog** — three dated milestones of *this repo*, each linking to the real
commit it happened in. Built as Credits' twin (same chrome, same manners, own dialog replacing About, focus
returning to the toggle that opened it), so the visitor learns one interaction and it works everywhere.
`src/data/changelog.ts` is the single source — EN canonical + a CS overlay merged by id (the chapters/projects
pattern); adding a milestone is one object.

**Scope decision (Martin):** *this website only.* The first cut also carried a **Vertie** entry ("an animation
studio of its own", 19 Jul); it was pulled — Vertie is an unfinished sister project, and a milestone that reads
as shipped when it isn't is the same class of false claim ADR-071 had to retract. It comes back when it stands on
its own. That also settled the dating: **v2.0 = 2026-07-16**, when the 3D layer landed six days after v1.0 — not
2026-07-23 (E1c, which is opt-in behind `?climb=vertie` and would have badged a flagged path as "the 3D version").

**Two copy traps caught by Martin, both worth keeping written down:** (1) *"hand-drawn canvas chapters"* — the
scenes are **computed by a render function every frame**, no illustrations and no scrubbed video, so the phrase
reads as the opposite of the truth. Now **"procedurally drawn" / "kreslené kódem"**, the exact substitution
`local/souteze/_materials/descriptions.md` already flags for award copy. (2) The 3D list was missing the **dusk
landing break** (`patrolMath.BREAK`, chapter 05) — the 3D beats are climb · ballet · Bagram · airshow pass ·
landing break, and a list that drops one is a quiet undercount of the work.

Dates are formatted by a **pure string function**, never `Date` — a timezone must not be able to shift a
milestone by a day, and it stays trivially testable (`changelog.test.ts`: chronological order, unique ids,
https-only links, no untranslated entry, both date formats). The About foot became a **three-track grid**
(Credits · Changelog centred in the gap · profile links) — measured dead-centre at 375 px and 1280 px.

*Alternative rejected:* a section inside the About body — it would put a build log next to the positioning copy,
the same reason the licences were moved out in the first place (ADR-043).

### ADR-072 — E1c: the chapter-01 climb heroes run on the published Vertie player, behind `?climb=vertie` (2026-07-23)
The masterplan §5 decision — *"the site's hero 3D runs on Vertie"* — made literally true, at the cheapest honest
scope: the graduation ladder (Ulla → Z-142 → L-39) is now rendered by the **published `vertie` npm package**
(`<vertie-scene driver="external">`) instead of by the bespoke `ClimbHeroes` R3F scene. **This is the Website
CONSUMING the player, not developing it** — the cross-repo fence holds (the player's E1a/E1b work shipped in the
Vertie repo in earlier sessions; this commit touches only this repo). The package arrives as a committed
`file:` tarball (`vendor/vertie-0.0.1.tgz`, unpublished) so Vercel installs it with no registry step.

**What moved:** the choreography, wholesale. The same `CLIMB_SEQ` is re-expressed as an open-format document
(`src/vertie/climbScene.ts` — a pure, tested transform → `public/climb/climb.json`) and the player's evaluator
(centripetal Catmull-Rom · slerp · Fritsch–Carlson time-warp) replaces `climbMath`'s. **What the site kept**,
because the format deliberately does not carry it: *when* the beat runs (`driver="external"` — the host owns `t`,
ADR-039; the site still drives the climb run's own localT, the clock the 2D world breathes by, and the player
renders synchronously in that push — no second loop), *how much* of the frame it owns (`skyPresence` × the
white-out swallow, applied as one composited layer opacity instead of per-material alpha), and the golden unlock
rings / type-name flashes / whole environment (still 2D, still projected by `climbMath`, still landing on the
aircraft because `frustum-clamp="0.87"` reproduces `climbXScale` — ADR-038 — to 16 digits).

**Why behind a flag, default OFF (`?climb=r3f`).** The Vertie format expresses lighting **only** as an
environment map (spec §5): no light primitive, no shadow map, no per-node animation. So three things the bespoke
scene does are lost in translation — the morning **key light's own real-time self-shadows** (canopy on spine,
wing on root), and the **spinning propellers** (the site carries prop spin as glTF `extras`; the format animates
whole assets). The morning **direction + colour** survive by being **baked into `public/climb/morning.hdr`** (a
generated equirect — hemisphere wrap + two disc lights, `scripts/gen-vertie-climb.mjs`), so IBL reproduces as
much of the rig as the format can. Flipping the default is therefore a **separate, deliberate** decision on an
award-submitted page, not a side effect of landing the integration; `climbEngine()` mirrors `worldMode`'s
`?world=` override in shape and spirit. Exactly one engine ever flies the aircraft (`SkyPatrols` renders
`ClimbHeroes` only in `r3f` mode); a player that fails to load reports no readiness, so the 2D silhouette hero
keeps flying — the same fallback contract as a failed GLB fetch.

**Verified live, not just built** (the project's pixel-readback + `__`-probe method, hidden pane): the scene
validates through the **published** validator (0 errors); full-document parity of the player's evaluator vs the
bespoke `climbMath` is **≤ 2.16e-14** in-browser (and 1.5e-13 across 400 headless samples on the full 12-key
L-39 leg the old Vertie fixture was missing); the whole relay renders (Ulla parked open → hand-off → L-39 into
the white-out) with the live `frustumClamp.x = 0.845072254165…` matching the origin engine exactly; and the
default path mounts no `vertie-scene` at all. Gate green (382 tests). The proof-panel test count moved 364 → 382
(the number the site tells about itself, kept honest). Detail: `local/bootstrap.md` head.

**Follow-up (same prompt) — the hardened CSP broke it live, twice-hidden:** on the real site the whole climb
rendered **squashed into a corner at 300×150** while the 2D labels stayed correct. Two causes, both from the
site's own hardened CSP, and both invisible to the headless verification pane (which has no CSP): (1) **`style-src
'self'` blocked `<vertie-scene>`'s shadow `<style>` element** — inline CSS — so the canvas lost its
`position/width/height` and collapsed to the intrinsic canvas size in the corner. Fixed **in the player**
(Vertie repo, `adoptedStyleSheets`, which CSP exempts) and re-vendored; the site's CSP stays untouched. (2)
`script-src 'self'` blocks the meshopt decoder's `WebAssembly.instantiate` — a **non-fatal** console error only
on `?climb=vertie` (the quantize-only climb needs no decoder), parked for a lazy-decoder follow-up. ⚠ **Deploy
trap:** the fix didn't reach production until the Vertie package was bumped **0.0.1 → 0.0.2** — npm caches a
`file:` tarball by `name@version`, so Vercel's build silently reused the pre-fix 0.0.1 bundle (the live chunk
stayed byte-identical). Verified after the bump: the deployed `vertie` chunk carries `adoptedStyleSheets` and the
climb renders full-screen (Martin confirmed). Two earlier host-sizing attempts (1px-nudge, explicit px) chased
the wrong layer and were reverted — the cause was always the CSP-blocked shadow stylesheet.

---

### ADR-071 — Pre-flight for the award submissions: three false claims retired at source, the share card re-cut, the GIF killed, the parametric jets archived (2026-07-17)
Preparing the competition entries (`local/souteze/`, gitignored) meant writing down what the site *is* — and
that exercise found **three claims the project had been repeating about itself that were not true**. All three
came from our own docs/comments, all three were caught by **Martin**, and every one would have gone into a jury
submission. That is the headline of this ADR: **the codebase is a source of truth about itself, not about the
world.** (1) **"an interactive globe"** — `CLAUDE.md`'s Shipped paragraph (loaded every session) listed a globe.
There is none: planned in ADR-006, parked as *"likely unneeded"* in ADR-018, **never built** — `react-globe.gl`
has 0 hits in `package.json`/`package-lock.json`. **ADR-006 is now marked SUPERSEDED, NEVER BUILT** (history
kept, not rewritten); the claim is gone from `CLAUDE.md`, the bootstrap head and memory. (2) **"real baked GLB
aircraft"** — wrong three ways: the thing actually *called* "the bake" (the runtime Sobel normal-map pass) was
**retired in ADR-066** (`normalFromMap`/`bakeTuning` are gone), "baked" normally implies baked **lighting** while
ours is **lit in real time** (PMREM `RoomEnvironment` + PCFSoft shadow maps), and it **undersells** — real-time
is the harder thing. Purged from `CLAUDE.md`, `README.md`, `docs/architecture.md`, six 3D source comments and
the live GitHub repo description; the *legitimate* sense ("pre-baked lookup table", "baked manifest") stays.
(3) **the green HUD** — `hud.ts`'s own header said *"The L-159 cockpit HUD … modelled on the real photo"*, so
six places claimed the L-159's actual instrument. Martin: *"našel jsem jen nějaký nejvíc podobný HUD, nevím
odkud, není to kopie L-159."* My fix then **over-corrected** to "drawn from scratch" — also false, because he
*did* supply a reference. **Both extremes were wrong; the truth is the middle:** drawn **procedurally in code**,
layout **modelled on a reference image of unknown origin** (not an L-159), nothing traced, no image shipped —
and the real L-159's HUD *was* green, which is why the green appears only in its moments. `hud.ts` now carries a
`PROVENANCE` block naming **both** wrong versions so it cannot recur. *Lesson recorded: verify the correction,
not just the claim.* **Also shipped, all verified live, not just built:** `og.png` (a whole-page downscale where
the jet was a speck, and predating the 3D layer entirely) → **`og.jpg`**, a tight crop of the 3D L-159 ballet
graded for card size (measured: the airframe sits ~150-215 luma against ~235-255 cloud, so it dissolved at
240 px; an S-curve holds the highlights and pulls the mid-darks) — **815 KB → 116 KB**, `og:image:alt` rewritten
(and the aircraft **verified as L-159 via `CruiseBallet.tsx`'s `loadL159`**, not L-39). **`rl-lab-taxi.gif`
(2.6 MB) → MP4 (195 KB, 13.5×)** — and that was an **a11y bug, not just weight**: `WorkPanel`'s `LoopingClip`
honours `prefers-reduced-motion` (holds a still frame) and **a GIF cannot**, so it was the one piece of motion
on the site defying the contract the whole architecture is built on. **`llms.txt` published the wrong contact**
(a personal Gmail, not `martin@svobodamartin.dev`) — the machine-readable version of a site whose single goal is
one email address. **The parametric jets** (`Jets.tsx` + `jetMath` + `jetGeometry`, 1,045 lines) — built from
code because *"no verifiable-licence model of these exact types exists to fetch"*, an assumption disproved when
the eight CC-BY-4.0 Sketchfab originals were found — are **archived to `local/archive/parametric-jets/`**: they
cost visitors nothing (tree-shaken) but shipped **19 test names into the proof popup for code the site never
runs**, and stood as a trap for the next reader. **Tests 383 → 364**, `TestsPopup` 31,939 → 30,383 B; the
`testManifest.test.ts` guard forced **both EN and CZ** copy to follow. That archive also exposed a real config
hole: **vitest had no `test:` block and was scanning the whole project including gitignored `local/`** — now
`exclude: [...configDefaults.exclude, 'local/**']`. *Verify:* gate green (**364**); `cdp-gif2mp4-verify.mjs` —
taxi renders as a decoded `<video>`, no `<img>`, no `.gif` in `dist/`, `video/mp4` served; `cdp-tests364.mjs` —
the live proof panel reads *"364 automated tests"* and the popup lists **exactly 364** cases with zero
`bakeJet`/`jetPoseAt`; `og.jpg` → 200 `image/jpeg` 116,287 B while the old `og.png` falls through to the SPA.

### ADR-070 — Hero builds kick only for beats AHEAD-or-near (a teleport must not build the whole story) · guaranteed tap pulse (2026-07-16)
**(1) "Tap Contact right after load, then Home, then scroll ⇒ no chip, whole site 2D" (Martin, both phones) — a
real bug, reproduced at 12× throttle by `cdp-teleport-2d.mjs`.** The kick condition was `pos > LOAD_AT_POS` alone,
which is true for EVERY threshold once a nav teleport lands the visitor at pos 11 — so one tap on Contact started
**all four hero builds at once**, on top of the heaviest 2D scene (the contact galaxy). On a weak phone that
sustained enough slow frames to exhaust the watchdog's 15 s excuse budget (ADR-062), so it tripped and branded the
device 2D for 24 h — which is why the 3D never returned after Home and the chip (3D-mode only) never showed. Note
the watchdog itself was blameless and is unchanged: it did exactly what it promises; the TRIGGER was wrong. Fix:
each scene kicks only inside an **ahead-or-near band** — `pos > LOAD_AT_POS && pos < run.end + 1 + PARK_OUT` —
mirroring the GPU parker's own bound, i.e. *never build where the parker would immediately park*. A visitor who
jumps straight to the finale now builds nothing (they also stop paying for heroes they never scroll to), and the
normal scroll pipeline is untouched. Plus a **v2 → v3 auto-key migration** (`site-world-auto3`): every device this
bug wrongly branded — including Martin's two phones — gets one clean retry on first load, the same idiom as v1→v2.
**Verified across EVERY nav path** (`cdp-nav-kicks.mjs`, throttled phone, watchdog armed): Projects and About open
modals without moving `pos` or kicking anything; About's "Get in touch" CTA and the skip-link teleport (both real
`scrollToProgress(1)` calls, like the Contact button) kick nothing; and after Home + a real scroll the pipeline
comes alive normally (climb+cruise ready, desert loading, still 3 canvases, no downgrade). The guard lives in the
scenes, not on a button, so it covers teleports we have not thought of. **(2) "The amber glow never fires on tap"
(both phones).** A quick tap routinely ends before the browser paints `:active` (Chromium shows it ~100 ms into a
press), and the UA's blue flash that used to mask that gap is deliberately off (ADR-068) — so short taps read as
dead. `SiteNav` now runs a restartable CSS animation on click (`tapFlash` → `.tapped`, re-added after a forced
reflow so rapid re-taps restart it): **exactly one guaranteed amber pulse per tap on every device**, independent of
the browser's `:active` timing. `:active` stays for held presses, reduced-motion disables the animation, keyboard
and desktop are unchanged. *Verify:* gate green (383); lint 0/0; `cdp-nav-kicks` ALL PASS; `cdp-teleport-2d` at 12×
= no downgrade, no stray kicks (was: downgrade + all four building); `cdp-watchdog-load` 4× clean; tap-flash probe
confirms the class + running animation + amber background on click; climb2/bagram/patrol + chip-fastscroll +
contact-flash ALL PASS.

### ADR-069 — The chip's ✓ payoff self-clears and only fires for beats still ahead; lint is zero-warning (2026-07-16)
Martin's fast-scroll report ("the 3D indicator hung and rode along to the end of scene 10") reproduced as a real
bug, worse than it sounded: a **permanently stuck "3D ✓"**. The payoff flash's clear-timer lived in the same effect
that reacts to the load snapshot — so every progress tick of an UNRELATED background build (the Bagram hero kept
reporting 1-% steps after the visitor sped past) re-ran that effect's cleanup and **killed the pending timer**; when
the ticks stopped, nothing was left to clear the flash, ever. Two changes in `HeroLoadIndicator`: **(1) the flash
clears itself from its own effect** (keyed on the flash alone — unrelated snapshot updates can no longer cancel it);
**(2) the payoff only fires while that hero's beat is still AHEAD of the visitor** (pure `heroBeatAhead`, +3 tests —
a "3D ready!" at the contact finale for a scene seven chapters back is noise, Martin's UX point). Proven by
`cdp-chip-fastscroll.mjs`: before = ✓ pinned for the whole 25 s watch; after = chip clean at the finale even while
the background build finishes; the normal path (bar narrates the approaching hero, ✓ flashes and clears) re-verified.
**Lint is zero-warning now, the safe way:** the 4 `exhaustive-deps` notes on the GPU-parking effects are
**documented instead of obeyed** — `parker` is memoized on `[gl, res]` and `gl` is renderer-stable, so `[res]`
already covers every real change; those effects tear down 3D scenes, and their verified dep lists (ADR-061) are not
worth touching for a linter's satisfaction (each carries the rationale + a scoped disable). The
`react-refresh/only-export-components` warning was real and fixed properly: `flashContactCta` moved out of
`ChapterCards` into its own `story/contactFlash.ts` (a component file may only export components, or fast-refresh
degrades to full reloads). *Verify:* gate green (**383**, +3 — the count guard forced the EN+CZ proof copy again);
`eslint src` = **0 errors, 0 warnings**; chip-fastscroll + chip-watch + contact-flash + climb2/bagram ALL PASS.

### ADR-068 — The UA's blue tap flash is off site-wide; `:active` is the touch feedback · the boot gate drops the name (2026-07-16)
Two small device-round calls from Martin. **(1) Blue rectangles on tap (both phones).** Android/Chromium paints its
own **`-webkit-tap-highlight-color`** — a blue rounded-rect flash — over any tapped control. It is a UA colour we
cannot theme, it ignores our `border-radius`, and it had nothing to do with our `:hover` work; it simply became
visible as *the only* tap feedback once ADR-064 correctly made hover pointer-only. Switched off globally in
`index.css` and **replaced with the site's own amber treatment via `:active`**, added beside the existing
`:focus-visible` on every touch target (nav, the contact email + Copy, the offer panels, the footer, the dev-window
plates, every modal's close/links). `:active` is the right primitive for touch: it lasts exactly as long as the
touch and **cannot latch** the way `:hover` does — the two rules are complementary, not duplicates. **(2) The boot
gate showed a "Martin" wordmark** one beat before the story's own "Martin" title card, so the name read twice in a
row — removed (the gate is now the bar, the %, and the desktop hint); its orphaned `.mark` style went with it.
*Verify:* `cdp-tap-verify.mjs` — the gate's text carries no "Martin" while still showing the hint + %,
`-webkit-tap-highlight-color` computes to transparent, and a real emulated TAP leaves nothing latched;
`cdp-hover-touch` ALL PASS (desktop hover unchanged); `cdp-contact-flash` 7/7. **Harness honesty:** CDP's synthetic
`Input.dispatchTouchEvent` never builds the browser's active chain, so the amber glow CANNOT be asserted through
emulated touch — the first probe run reported a false FAIL. The rule is proven instead with a real mouse press
(`cdp-active-check.mjs`: idle transparent → pressed amber + shadow) and the CSSOM confirms the selector; Android
Chrome applies `:active` on a real tap. Recorded so the next session does not re-chase this. (iOS never painted a
tap flash, so nothing regresses there; if a future report says an iPhone shows no press feedback, the known cause is
Safari's requirement of a touch listener for `:active` — a separate, tiny call.)

### ADR-067 — The external-link arrow is DRAWN, not typed (the U+FE0E fix failed on the A50) (2026-07-16)
ADR-063 fixed the blue-square emoji arrows on a Galaxy A50 by appending the **text-presentation selector U+FE0E**
to every `↗` (U+2197). Re-tested on the device after deploy: **still blue squares** — Samsung's emoji font claims
U+2197 and **ignores the FE0E selector**, a known vendor quirk. The lesson generalises: any glyph a vendor font
decides is an emoji cannot be forced back to text by a selector, so a *typed* character is the wrong primitive for
a UI mark that must look the same everywhere. The arrow is now **drawn** at all 8 sites, with one shared geometry:
DOM links use an inline SVG (`story/ExternalArrow.tsx` — `currentColor`, sized in `em`, `aria-hidden` at every call
site so the a11y tree is unchanged); the two `OfferPanels` CSS `content` arrows use a `mask` with the same path as
a `data:` URI (CSP-covered — `img-src data:` was already granted for the inline assets, no header change); the
dev-scene canvas arrow is stroked with `ctx` paths instead of `fillText`. No font is involved anywhere, so no font
can hijack it. *Verify:* WebKit over the prod build — the footer/About/Credits/Work arrows render as inline SVG, the
Offer `::after` masks resolve to the data-URI, and **no literal U+2197 remains anywhere in the DOM text**; visual
check shows the thin amber arrow. Real-A50 confirmation is the device check (the FE0E attempt is exactly why this
one is verified by construction — no font path left to fail).

### ADR-066 — The runtime Sobel normal-map bake is RETIRED everywhere (2026-07-16)
ADR-065 dropped the bake on small screens and kept it on desktop pending an eyes-on call. Martin reviewed a
**preview deploy with the bake fully off** on a UHD desktop: the only difference he could find was some extra panel
lines/rivets on the airshow pass and the landing break (the L-159 skin — the one model where the Sobel had real
edges to work with); everywhere else, nothing. Decision: **retire it entirely**. What the bake bought (a subtle
specular relief derived from each base colour's painted lines) never justified its price: **~30 s of a throttled
mid-phone's 37 s Bagram build** and **~96 MB of canvas textures resident for the whole session** (measured, not
estimated — a controlled A/B with GC before each reading: 86 baked maps ≈ 96 MB CPU, GL textures 240 → 154 in-scene).
This also answers Martin's "why didn't the preview's memory drop?": the ~96 MB saving is real but sits under
numbers the bake never touched (183 MB of decoded GLB bitmaps, several DPR-2 canvases), and a preview that builds
scenes ~3.5 s faster per hero simply had MORE scenes resident at the moment of comparison — a transient that
inverts the steady-state saving. The whole Sobel path is gone (`normalFromMap`, the pixel loop, the module cache,
the `bakeTuning` policy + its dev `?bakeCap/?bakeRows` override — nothing left to tune), along with its callers in
climb / Bagram / patrols and the now-dead `normals` plumbing (`makeInstance` signatures lost a parameter, patrols
lost `normalRef`). **NATIVE normal maps in the GLBs are untouched** (L-39 all, Apache/Mi-17/C-17 partial — verified
with @gltf-transform); the bake only ever filled the `!material.normalMap` gap. *Verify:* gate green (380);
`cdp-nobake-verify.mjs` — 0 baked maps on both viewports, Bagram build **mobile 37.4 → 7.4 s (4× throttle)** and
**desktop 6.8 → 3.2 s**; `cdp-park-verify` ALL PASS with a lighter re-warm (Bagram returns at **151** textures, was
237); climb2/bagram/patrol ALL PASS console clean; prod-build smoke in WebKit clean.

### ADR-065 — Small screens skip the runtime Sobel normal-map bake entirely (2026-07-16)
The four hero pipelines bake tangent-space normal maps AT RUNTIME from each model's base-colour texture
(`surface.ts normalFromMap` — Sobel edge-detect turns the painted panel lines into micro-relief; the baked GLBs
mostly ship no native normal maps: ulla 0, Z-142 0, L-159 0, F-16 0 — verified with @gltf-transform; the L-39 is
all-native, Apache/Mi-17/C-17 partially). Measured on a 4×-throttled mid-phone proxy, that bake was **~30 s of the
Bagram build's 37 s** (12 maps × 16 idle-sliced row passes, each slice paying a frame of wait) plus **~64 MB** of
1024² canvas textures — for a relief that a **15-crop A/B review** (`local/tmp/bake-ab`: climb Ulla/Z-142/L-39,
airshow pass, landing break, Bagram Apache+C-17, each at its nearest beat, native-DPR sharpness) could not tell
from "no bake at all" at phone aircraft sizes — the painted lines in the base colour carry the detail. Decision
(Martin, from the crops): **small screens skip the bake entirely**; the policy lives in one place
(`bakeTuning()`: `min(innerWidth, innerHeight) < 720` → no bake), deliberately the SAME `small` predicate the
shadow-map sizes already use (ADR-050) so the site keeps one device-class line, and a dev-only
`?bakeCap/?bakeRows` override serves the A/B tooling. Desktop keeps the full 1024 bake — explicitly unchanged
(Martin; a desktop-no-bake variant goes to a PREVIEW deploy for an eyes-on decision). Native GLB normal maps are
untouched everywhere (the bake only ever filled the `!material.normalMap` gap). *Verify:* end-to-end probe
(`cdp-nobake-verify.mjs`, no dev overrides): mobile viewport = **0** baked maps + Bagram build **37.4 → 7.0 s**
(4×); desktop-size window = **473** materials with baked maps (unchanged). One probe false-alarm worth recording:
headless "1280×800" actually renders a 1262×**704** viewport → the policy correctly classed it small — real
desktop windows sit well above the line, and 1366×768 laptops (~650 px viewports) were ALREADY small-class for
shadows. Gate green (380); climb2/bagram/patrol harnesses ALL PASS console clean.

### ADR-064 — Hover is pointer-only site-wide; the load chip promises one scene ahead, never two (2026-07-16)
Two follow-ups from Martin's second device round. **(1) Sticky highlight — `:hover` latches on touch.** Tapping nav
Home/Contact on a Galaxy A50 left them lit. ADR-063 blamed focus and called `blur()` on pointer clicks — **that
diagnosis was wrong**: the culprit is `:hover`, which a touch browser latches onto the tapped element until the next
tap elsewhere, and no `blur()` can clear it (it is hover, not focus). The site had this bug **everywhere** — every
`.x:hover, .x:focus-visible { … }` pair (nav, the contact email + Copy button, the dev-window plates *and their
tooltips*, the offer panels, the footer, and every modal's close/links); only `WorkPanel`'s card hover was already
guarded. Fix: split each pair so `:hover` lives in `@media (hover: hover)` and `:focus-visible` (keyboard) stays
unconditional. `(hover: hover)` simply never matches a touch screen, so nothing can latch; desktop is untouched. The
dev-window tooltip is deliberately pointer-only too — a tap navigates, so nothing is lost, and a stranded glowing
tooltip over the scene is avoided. Rationale: a hover affordance is a *pointer* affordance; expressing that in the
media query is the fix, not chasing the symptom per element. (The ADR-063 `blur()` stays — harmless, and it still
keeps pointer focus out of the a11y tree.) *Verify:* new `cdp-hover-touch.mjs` asserts BOTH sides — under touch
emulation (`hover: none`) a real `Input.dispatchTouchEvent` tap on Home and Contact leaves them unlit, and on a real
mouse pointer (`hover: hover`) a hover still lights Home (no desktop regression). The probe was **proven to fail on
the pre-fix CSS** (a test that cannot fail is worthless). **(2) The chip promised two scenes ahead.** `HERO_HORIZON`
was 1.6; the real hero windows are climb [1.5, 2.5] · cruise [2.5, 3.5] · desert [3.5, 4.5] · patrol [4.5, 6.5], so
standing mid-ch-01 (pos ≈ 2) the chip already narrated the **Bagram** build at 55 % — two scenes out — while the
climb AND the ballet had both already flown in 3D. A progress bar reads as "wait here", so the visitor waits for a
beat they could have scrolled straight past (Martin's Pixel report). `HERO_HORIZON = 1.0` is exactly "the CURRENT
scene's hero, or the NEXT one": a hero for chapter N owns [N−0.5, N+0.5], so a visitor anywhere in chapter M reaches
hero(M+1)'s window start (M+0.5) at exactly 1.0, while hero(M+2) (start M+1.5) stays quiet until they actually enter
chapter M+1. **Only the indication narrows** — every hero still kicks at its own `LOAD_AT_POS` (climb 0.15 · cruise
1.6 · desert 2.0 · patrol 3.1), i.e. two-plus scenes ahead: loading early is good, promising early is not (Martin's
own framing). *Verify:* gate green (**380**, +2 — a regression test reproducing the exact report: climb+cruise ready
and desert loading ⇒ quiet at mid-climb, speaks up one scene out; plus a two-scenes-away silence case). The
proof-panel count guard did its job and forced the EN+CZ copy 378 → 380. climb2/bagram/patrol harnesses ALL PASS.

### ADR-063 — Load-chip honesty (progress in every phase · watched builds run fast) · contact-arrival pulse · text-presentation arrows (2026-07-16)
Four device reports from Martin's first real post-deploy round (his Pixel 9a, a friend's iPhone 17 Pro and a Galaxy
A50). **(1) The chip froze mid-load ("stops at 55 %, only moves when I scroll on").** Two independent causes, both
real: (a) the Bagram build's **Sobel normal-map bake phase reported no progress at all** — the pipeline jumped
`0.55 → 0.70` around a phase that is several sliced seconds on a mid phone, so the bar sat at exactly 55 % while
work was happening (the patrol bake had the same silent gap); progress is now reported **per baked map**, so no
phase is ever mute. (b) `idleSlice` pacing (ADR from preview #3) intentionally runs a build at the **gentle 150 ms**
timeout unless the visitor is inside that hero's own approach window — correct for a scrolling visitor (smooth
frames win), wrong for a **standing** one who is watching the bar: a build kicked by a threshold the visitor then
retreated from crawled while its progress bar was on screen. Fix: **while the chip is visible it bumps build
urgency** (`HeroLoadIndicator` → `bumpBuildUrgency` on a 300 ms interval — an interval, not a render effect: the
silent phases don't re-render the chip). Rationale: a visible progress bar is a promise; a standing viewer has no
scroll smoothness left to protect, so finishing beats pacing exactly then. **(2) The chip never shows on an iPhone
17 Pro — kept as-is, not a bug:** the post-load prefetch + a fast device make every hero ready long before the
visitor arrives, and the chip narrates only builds *in flight*; showing it on a device with nothing to wait for
would be noise. **(3) Nav "Contact" while already AT the finale looked dead** (the teleport moves nothing) and left
the button visibly highlighted on touch. The nav now detects arrival (`getScrollProgress() > 0.985`) and fires a
`contact-cta-flash` window event; the email CTA pulses amber twice (`ctaFlashOn`, cleared by timeout — not
`animationend`, which never fires under reduced motion, where the class degrades to a static highlight). Both
teleport buttons `blur()` on **pointer** clicks only (`e.detail > 0`) — keyboard focus is preserved for a11y.
**(4) Every `↗` link arrow rendered as a blue-square EMOJI on a Galaxy A50** (Samsung/Google fonts default U+2197
to emoji presentation). All 8 sites (About/Credits/Work/footer links, the two `OfferPanels` CSS `content` arrows,
and the canvas-drawn arrow in `dev.ts`) now carry the **text-presentation selector U+FE0E** — a one-codepoint fix,
no font change, verified present after every arrow in the built bundle. *Verify:* gate green (378); new
`cdp-contact-flash.mjs` 7/7 PASS (flash on arrival-click, scroll unmoved, no sticky focus, class clears, far click
teleports without flashing); `cdp-chip-watch.mjs` reproduces the Pixel scenario (kick Bagram → retreat to mid-ch-01
→ stand, 4× CPU throttle): **before** the bar froze, **after** it runs 13 % → ✓ in ~11 s standing still;
climb2/bagram/patrol harnesses ALL PASS console clean. A50 emoji-arrow confirmation is a device check.

### ADR-062 — 2D/3D toggle retired; runtime downgrade decays; Safari card-mask default-none (M-DEBUG) (2026-07-16)
A friend on a MacBook Air M3 / Safari reported the live site (production `main`): `?world=3d` showed the 3D but ate
**2–3 GB RAM / 60–80 % CPU**; the default showed "no 3D at all"; the nav 2D/3D pill "didn't work"; and the Contact
finale painted the galaxy but dropped its heading + copy + email CTA. Three of these are one story: the OLD watchdog
(pre build-guard) had downgraded him to 2D and **persisted it forever** (`site-world-auto='2d'`), so the default was
2D; and with `?world=` in the URL the pill is out-ranked, so it appeared dead. Decisions: **(1) retire the visitor
2D/3D pill** (Martin — it confused people; a manual world switch invites exactly the stuck/contradictory states
above). The world is now **pure capability detection** — reduced-motion / WebGL2 / weak-client heuristic / the
runtime FPS watchdog — with `?world=2d|3d` as the only (debug/support) lever. The persisted `site-world` choice key
is actively removed on read so no returning tester is steered by a dead preference. **(2) the FPS-watchdog downgrade
now DECAYS** — it stores a timestamp and expires after `AUTO_TTL_MS` (24 h); a device that had one bad session
(thermal throttle, battery-saver, a background-load moment) can never be branded 2D forever now that there is no UI
to undo it, while a genuinely weak device simply re-trips next visit. Legacy plain-`'2d'` values (v1 + v2 pre-TTL
format) read as expired → one clean retry under the build-aware watchdog. Pure `autoDowngradeActive()` is
unit-tested (fresh/expired/legacy/clock-jump). **(3) Safari card-mask** — `ChapterCards` carried an always-on
`mask-image: radial-gradient(circle 0px …)` on the whole text layer (the ballet's near-jet occlusion hole, radius 0
at rest); a degenerate zero-radius gradient composited every frame through Core Animation is a plausible cause of the
whole text layer vanishing under memory pressure, and a standing cost even when correct. The mask now defaults to
**none** (`var(--ballet-mask, none)`) — CruiseBallet publishes the full gradient only during the one beat the hole is
needed. Rationale: fewer manual levers = fewer contradictory states; a self-healing downgrade respects the "never
stick a capable device in 2D" requirement; the mask default removes a per-frame WebKit hazard on every scene.
*Verify:* gate green (378, +21 net over 357 — new watchdog-TTL cases, pill-removed manifest); `cdp-climb2-verify`
asserts the pill is gone; `cdp-watchdog-load` 4× no false downgrade; real WebKit (Playwright) shows the Contact card
+ title + mailto present in 2D and 3D and parses the ballet mask hole. Real-Mac Contact confirmation is post-deploy.

### ADR-061 — GPU parking: hero scenes release GPU resources far off-screen (the 2–3 GB fix) (M-DEBUG) (2026-07-16)
The reported 2–3 GB Safari tab is **not a JS leak** (measured JS heap holds ~19→42 MB across the whole story and
plateaus over unmount/remount cycles) — it is **GPU memory that was never released**. `Stage3D` mounts one scene per
registered theme for the whole session, so once a visitor had scrolled through a hero beat, that scene's GLB textures
+ geometry VBOs + **2048² shadow-map render targets** stayed GPU-resident to the end; the four heroes (climb ladder,
ballet pair, the 5 MB Bagram quartet, the patrol pairs) summed to ~370 MB of texture bytes alone plus shadow RTs — on
Safari, where GPU allocations count into the tab's RSS, that is most of the blowup. Fix — **GPU parking** (`surface.ts`
`createGpuParker` / `releaseSceneGpu` / `markSharedTextures`, wired into all four hero scenes): a scene whose models
are built and whose story window is **> 2.0 chapters** away releases its texture uploads, geometry buffers and the
directional key's shadow map; the CPU-side sources (image bitmaps, attribute arrays, canvases) stay, so three
re-uploads automatically on the next bind, and the parker **re-warms** via `warmTextures` when the story returns
within 1.6 chapters — off the interaction path, so a normal scroll never pays the upload inside the beat. Materials
are **not** disposed (compiled programs stay cached → no shader recompile on un-park); the session `getRoomEnv` PMREM
env is never touched (render-target-backed, unrebuildable, session-lived by design); the l159 skin shared between the
ballet and the patrols is marked shared and exempt from parking so neither scene can delete the other's live copy.
Rationale: the heroes must stay MOUNTED (the 2D→3D flip is per-scroll, an unmount would re-pay the whole build), so
the only lever is releasing the GPU copy of a scene nobody is looking at — a pure resource move, zero change to what
renders on any client. *Verify:* new `cdp-park-verify.mjs` — GL textures 236 → **6** and geometries 109 → **3** at
the contact finale, scroll back to Bagram re-warms (237 tex, actors ready, 171 shadow casters); ALL PASS. Desktop 2D
byte-identical (climb2/bagram/ballet/patrol harnesses ALL PASS). Real-Mac before/after RSS is the post-deploy
confirmation. Full session write-up: `local/m-debug-report-2026-07-16.md`.

### ADR-060 — `llms.txt` added so the Agentic-Browsing / Agent-Accessibility check passes (2026-07-15)
PageSpeed's new **Agentic Browsing** category flagged "llms.txt does not follow recommendations — missing a required
H1 header; contains no links" (site scored 2/3). Root cause: the SPA rewrite (`vercel.json` `/(.*)` → `/`) served
`index.html` (HTML, not markdown) for `/llms.txt`, which the checker parsed as a markdown file with no H1 and no
links. Fix: a real `public/llms.txt` (H1 `# Martin Svoboda`, a blockquote summary, and link sections — Contact /
Live site / Work — built from the real `data/projects.ts` URLs + the `mailto:`). On Vercel a static file in `public/`
is served **before** the rewrite (same reason `robots.txt`/`sitemap.xml`/`og.png` work under the catch-all), so
`/llms.txt` now returns the file and the rewrite no longer shadows it. Rationale: the site's own pitch is
AI-agent-browsable craft; an `llms.txt` describing it is on-brand and closes the check (2/3 → 3/3 after deploy). No
architecture impact — a static asset. *Verify:* `npm run check` green (build copies `public/` → `dist/`); file has an
H1 + many markdown links.

### ADR-059 — Bagram 3D hero flip fires across a wider invisible presence band (slow-scroll fix) (2026-07-15)
On a slow, continuous scroll into the Bagram desert (ch-03) on a mid-range phone (Pixel 9a), the four hero aircraft
showed only in **2D** for the whole first visit — the real GLB (3D) heroes appeared only after scrolling away to
ch-02 and back. Root cause: `BagramActors.tsx` defers the 2D→3D hand-over to a moment when the hero is off-frame
(`rawPresence < 0.01`) so the swap is never seen (2D and 3D fly *different* paths — a mid-scene swap pops, a bug
Martin caught in E4). But the ~5 MB GLBs build through `idleSlice()` (requestIdleCallback), which is starved of idle
time during continuous scrolling, so readiness routinely lands *after* the visitor is already inside the scene
(`presence ≥ 0.01`); the razor-thin off-frame window is then missed until the visitor leaves. Fix: raise the flip
threshold `0.01 → FLIP_MAX_PRESENCE = 0.15`. Both layers fade as `presence³` (2D `condense`, 3D `actorFade`), so at
`presence ≤ 0.15` the hero is invisible on **both** sides (0.15³ ≈ 3.4e-3) — the swap stays unseen, but the invisible
window is ~15× wider, so on a slow fade-in the flip fires during the approach creep instead of only at the off-frame
instant. The anti-mid-scene-pop guarantee is preserved (a rushed entry at high presence still waits for the next
low-presence edge — unavoidable without a visible pop). *Verify:* gate green (357); `cdp-bagram-verify.mjs`
desktop ALL PASS incl. `no-mid-scene-flip` (parks at presence≈1, still no flip) + `flip-after-leaving`, console clean.

### ADR-058 — Model credits completed: the four Bagram base-ops aircraft added to the Credits popup (2026-07-15)
The Credits popup (About → "Credits", `data/credits.ts` → `story/CreditsPopup.tsx`) listed only the **four**
climb/ballet airframes (Piper PA-18, PA-28 Cadet, L-39ZA, L-159A) — it predated the Bagram base-ops beat (ADR-047,
E4), which added **four more** deployed GLB heroes with no credit rows: **C-17 Globemaster III** (KOG_THORNS),
**AH-64E Apache Guardian** (Jeyhun1985), **Mil Mi-17** (42manako), **F-16 Block 70 + Pilot + Animations**
(CreadorDeMu). All four are CC-BY-4.0 like the rest, so the shared `MODEL_LICENSE` row already covers the licence
half of TASL; the fix is data-only — four rows appended to `MODEL_CREDITS`, each Title/Author/Source read verbatim
from the baked GLB's own `asset.extras` metadata (`public/models/*.glb`), never invented, matching the file's
documented "one row per hero" contract. Docstring updated from "all four deployed heroes" → eight (climb/ballet +
Bagram). The AIM-9 store stays uncredited by design (our own procedural geometry). Rationale: CC-BY-4.0 legally
requires attribution for every deployed model; four heroes were shipping uncredited since E4 — a compliance gap, not
a taste call. No architecture impact. *Verify:* gate green (357); live on `:5173` — About → Credits renders all **8**
rows with correct authors + Sketchfab links, licence link → CC-BY-4.0, console clean.

### ADR-057 — Tab identity reworked: bitcoin stealth-delta favicon + name-first "Portfolio & Story" title (2026-07-15)
The old favicon (a thin amber `#FFB000` HUD reticle + ascending flight-path marker) blurred into an orange blob
at 16px — the tab/bookmark size where a favicon actually lives (Martin flagged it as "not representative"). Replaced
with a bold single-shape **stealth-delta** in bitcoin-orange `#F7931A` (`favicon.svg` + a regenerated 180×180
`apple-touch-icon.png`: full-bleed dark bg, no rounded corners, since iOS masks corners and ignores alpha) — crisp
at 16px and it carries the Bitcoin chapter of the story. Tab title reframed from the poetic "Martin — Scroll Through
a Life" to the self-explanatory, **name-first "Martin Svoboda — Portfolio & Story"** (EN `docTitle`) / "Martin
Svoboda – portfolio a příběh" (CZ) — matches the site's own "story = hook, projects = proof" framing; the static
`<title>` + `og:title` + `twitter:title` unified to the EN form. The `og.png` share **image** was left unchanged
(Martin's call — the jets-over-clouds card stays; only the card's title text changed). Rationale: a favicon must read
at tiny sizes, and a tab/bookmark/search title should say **who + what** before it gets poetic. No architecture
impact — a brand/asset decision. *Verify:* gate green (357); live on `:5173` — CZ+EN `docTitle` both correct, the
favicon serves the bitcoin delta, apple-touch-icon renders clean, no console errors.

### ADR-056 — "L2" full-3D fly-through formally retired; the shipped hybrid IS the target state (2026-07-15)
The original plan (ADR-006/007) framed the build as **L1** (a 2D `<canvas>` scrollytelling world + interactive
globe) now, **L2** (a full R3F "fly-through" — the *entire* world rebuilt in 3D, with a real camera flown through
3D space along a Blender-exported path) later, as an additive upgrade. Over phases E1–E3b the site instead grew a
**hybrid**: real baked GLB aircraft heroes (climb ch-01 · ballet ch-02 · Bagram ch-03 + airshow/landing patrols)
and depth starfields (origin · contact) fly as an **additive R3F layer OVER the 2D environments**, gated with the
2D world as the always-complete fallback (worldMode + `owned3d`). The environments themselves (sky, desert, lake,
blockchain, dev-world, finale) stay 2D-canvas. **Decision (Martin, 2026-07-15): L2-as-scoped is never going to be
built — the hybrid IS the dream target state, not a stepping stone.** Rationale: a full-3D rewrite would rebuild
every environment + the camera model for a marginal experiential gain over what the hybrid already delivers, at
real cost to perf and to the pixel-tuned 2D look now locked byte-identical (ADR-050/054); the "3D wow" the story
needed is already shipped. *Consequence:* the "L1/L2" vocabulary is retired from the docs (CLAUDE.md, README,
architecture.md updated to describe the shipped 2D→3D **hybrid**, not a future L2); renderers stay pure/framework-
free not "so L2 can reuse them" but because the additive 3D layer already rides over them with the 2D fallback
underneath. No code change — a scope/vocabulary decision. Any *future* 3D work is a new, separately-justified beat
on the existing additive layer, never a wholesale fly-through.

### ADR-055 — Dperf-4: defer the 3D stage mount + lazy-split the back-half 2D renderers (boot-time main-thread) (2026-07-15)
The last perf layer after the per-frame work (ADR-049/050/054) and the critical path (ADR-051/052): the **boot-time
main thread** — how much download + parse/eval competes with first paint on a throttled phone. A measured throttled
prod trace collapsed the original "product decision" framing (2D-only on mobile) — real FCP is ~1.7 s, and the 2D
world already paints a complete frame on every path (`OWNED_3D` empty, 3D is purely additive) — so this shipped as
the **SAFE version only**: move *when* work happens, **zero change to what renders on any client**. Two independent
halves. **(1) Defer the 3D stage mount** — new `useIdleAfterLoad` hook (two-stage gate: `window.load` + a
`requestIdleCallback` beat, same idiom as ADR-052 DeferredInsights) gates `<Stage3D>` in `Story.tsx`; the 906 KB
three chunk's fetch moves from **+1340 ms (before FCP — it was competing for pre-paint bandwidth ⚠️) → +1781 ms
(after first paint ✅)** and its ~150 ms parse/eval lands in idle slack. The 2D world paints the complete scene
meanwhile (3D fades in), so only the timing moves; reduced-motion / weak-client / `?world=2d` never mount it (gate
unchanged). **(2) Lazy-split the back-half 2D renderers** — `registry.ts` becomes two tiers: EAGER (origin/sky/calm/
offer — a reload can park on any) ride the CanvasStage chunk; LAZY (bitcoin ≈ ch-07, dev ≈ ch-08, contact finale —
the three heaviest, deepest worlds) split into their own chunks, warmed in idle (`prefetchLazyScenes`) and loaded
on demand (`getRenderer`); until a chunk arrives the caller paints the dark stage (the same appearance as every
boot's preloader→first-frame gap), and `rendererEpoch` forces a repaint even on a parked reduced-motion frame the
instant it loads. `warmDevScene` moved from a static import to a dynamic one so `dev.ts` actually leaves the boot
chunk. A compile guard keeps the theme union total (new theme without a tier = build error). *Result:* CanvasStage
chunk **233 → 148 KB (78.8 → 55.0 gz)**, boot-critical JS (by FCP) **167 → 144 KB (−23 KB, −14 %)**; FCP unchanged
(1664 → 1660 ms). *Honest:* the long-task/TBT proxy stayed flat (307 → 300 ms, within noise) — the reorder keeps
total main-thread work similar, it just schedules it after paint/idle; the real win is the boot-window bytes + the
906 KB chunk off the pre-FCP contention (prompt itself said don't chase TBT). **Verify:** gate green (357); A/B
pixel sweep `262/262 byte-identical desktop + 262/262 mobile` (whole 2D story unchanged); new `cdp-lazy-scenes.mjs`
— all back-half positions render non-floor, all three chunks load, console clean; `cdp-climb2-verify` ALL PASS
(first 3D beat + 2D/3D toggle intact after the deferral); reduced-motion → 2D unchanged by construction. New
harnesses (local): `cdp-boot-trace2.mjs` (boot-critical window), `cdp-lazy-scenes.mjs`. **⚠️ desktop Lighthouse ≥ 90
+ a fresh mobile pagespeed are a post-deploy check** (prod headers only show on the live deploy). **Parked (data
says don't):** 2D-only on mobile — saves the ~245 KB + ~150 ms outright but drops the 3D on the device most visitors
use, for a modest measured gain. Model-fit: Opus 4.8 · high (perf + honest scoping over a measured trace).

### ADR-054 — Dperf-3: contact finale bloom — bake per-frame invariants, cull off-canvas, gate the heartbeat (2026-07-15)
The `contact` finale (chapter 09) paints its breathing spiral galaxy with ~20 000 `fillRect`/frame — the last big
steady per-frame cost ADR-049/050 deliberately left alone (it *can* change the look, so it needed its own careful
A/B). Reduced it three ways, all in `contact.ts`, with **zero change to what is drawn**: (1) **bake every per-frame
invariant** — the frame loop recomputed per-filament angle/petal/arm-gain/core + ~1140 `mixHex` colour-string
allocs and every per-dot glow/radial-position/alpha every frame though none depend on time or scroll; now baked
once in `ensureBake` (renamed from `ensureRnd`) into `Float64Array`s + colour-string arrays, inner loop is pure
arithmetic + `fillRect`. (2) **cull fully off-canvas dots** — the bloom overspills the frame; a dot whose whole
footprint (incl. the ±3·size haze and sparkle-cross extents, covered by an 8 px margin) lands off-screen is
skipped — the culled rects had zero pixel coverage, so the paint is unchanged. (3) **gate the heartbeat `Math.exp`**
— the pulse Gaussian is numerically zero past |u−front| = 0.4 (e⁻³²·⁶ ≈ 7e-15 « one 8-bit quantum), so the ~20k
exp/frame only run inside the travelling band. *Byte-identical, not "close":* the deterministic A/B harness
(`cdp-ab-sweep` + `ab-diff`, 262 frames each) is **262/262 desktop + 262/262 mobile** over the whole story, plus a
new contact-specific grid (`cdp-contact-ab.mjs`, 10 positions × 7 times incl. heartbeat-on + reduced-motion t=0) at
**70/70 + 70/70**. A 1-ulp self-inflicted bug was caught + fixed en route (the spiral twist must use the *unrounded*
f64 `s`, matching the pre-bake code where f32 rounding only hit the Float32Array store, not the twist input).
*Result* (`cdp-contact-count.mjs`): at the parked finale (where the visitor sits and reads) fillRect/frame drops
~25 200 → 17 400–20 500 on mobile (−19 to −31 %), 21 400–24 300 on desktop (−4 to −15 %, breath-phase dependent);
mid-scroll bloom (bloom still growing, nothing overspills yet) is unchanged by design. Live-driven finale: mean
6.4 ms/frame desktop, 5.5 ms mobile viewport, console clean, reduced-motion + mailto intact. *Rejected (Martin's
call, against the brief):* a 30 Hz bloom redraw (≈ −50 % more) — a sub-pixel temporal compromise; 40 Hz would be
worse (1.5× cadence judder on 60 Hz for less saving). Gate green (357). Harness artifact fixed (local-only): the
calm meditator PNG decodes async → pre-touch added to `cdp-ab-sweep`.

---

### ADR-053 — Dperf-2: landscape-phone chapter-card top clip (2026-07-15)
Pre-existing bug (present on the untouched baseline, found while verifying ADR-050's offer breakpoint): on a
landscape phone (`max-height: 480px`) the chapter cards are centre-anchored (`top: 50%` − 50%), so a card taller
than the ~390 px viewport pushes its top edge — the eyebrow + start of the title — off-screen. Portrait mobile and
desktop were always correct. Fix reuses the exact idiom the offer proof/process cards adopted in ADR-050: a
`@media (max-height: 480px)` rule caps every `.card` to `max-height: 88dvh; overflow-y: auto` so it stays centred
but its overflow scrolls natively inside the card, and `ChapterCards.tsx` mirrors OfferPanels' `matchMedia`
(`(max-height: 480px)`) to add `data-lenis-prevent` on short viewports so the wheel/touch reaches the card's
internal scroll instead of the page. Zero change on portrait + desktop (no card is capped there). *Verify:* new
`local/tmp/cdp-cards-landscape.mjs` sweeps the whole story, tracks each of the 12 cards' peak-visibility beat and
asserts the whole card box sits inside the viewport + that any scrollable card carries `data-lenis-prevent`:
landscape 826×294 all 12 PASS (tops at 18 px, console clean), portrait 504×748 + desktop 1262×704 A/B all PASS
(no card capped/scrollable → unchanged). Gate green (357).

---

### ADR-052 — Defer Vercel Analytics + Speed Insights until after `window.load` (2026-07-15)
Follow-up to Dperf-1, from Martin's live pagespeed traces. `<Analytics/>` + `<SpeedInsights/>` (in `main.tsx`)
each inject a same-origin Vercel script (`/_vercel/insights/*`, `/_vercel/speed-insights/*`) the instant they
mount — with the app, so their two fetches + execution compete during the boot the visitor waits on. New
`DeferredInsights` component holds the mount until the `load` event (immediate if the doc is already `complete`).
*No data lost:* both libraries read Core Web Vitals via `PerformanceObserver { buffered: true }`, so metrics from
before the mount are still delivered from the browser buffer — only *when* the scripts arrive moves. *Honest
scope:* a small, zero-risk cleanup, **not** the big lever — the two scripts never appeared in the critical-path /
render-blocking / long-task lists of the traces, so the score won't move much; the real mobile cost is boot-time
main-thread work (~3–4 s) + the 906 KB 3D chunk loading on capable phones (a future item). Martin explicitly
wanted a smooth boot over perfect analytics timing, so the deferral is pure upside. *Verify:*
`cdp-defer-insights.mjs` (prod build, CDP) — both scripts fire after `load` (desktop +133 ms, mobile +228 ms),
app boots; gate green (357). *Live re-check after deploy:* the scripts 200 on the platform (404 under
`vite preview`), still fire late.

### ADR-051 — Critical-path: preload the reveal-gating fonts (Dperf-1) (2026-07-15)
The first real network-critical-path pass since D2.1. Verifying the drafted lever list against a real build + the
**live** deploy showed two of the four hoped-for wins were already in place — `/assets/*` is
`max-age=31536000, immutable` in prod (`X-Vercel-Cache: HIT`, so the pagespeed "cache-lifetime 180 KB" finding is
stale or points at Vercel's own `/_vercel/*` scripts), and the 906 KB `Stage3D` 3D chunk is already off the 2D
`modulepreload` set. The 34 KB (6.75 KB gzip) index CSS is too small to justify the visual-risk of manual
critical-CSS inlining. **The one genuine remaining lever:** the boot gate (`Preloader.tsx`) holds the site reveal
on `document.fonts.load` of three faces (`600 Space Grotesk`, `400 Inter`, `500 Chakra Petch`, latin), but those
woff2 are referenced *only* from inside the CSS → discovered a full round-trip late, and the font fetch is the long
pole on a cold mobile link. New Vite plugin `preloadCriticalFonts` injects `<link rel="preload" as="font">` for
**exactly** those three gate faces (hashed names resolved from the bundle, same pattern as `preloadWorldChunks`);
preload-set === gate-set → zero speculative bytes, the three latin-ext faces stay CSS-discovered. `as="font"` maps
to `font-src 'self'` → no CSP/header change; `crossorigin` mandatory (font fetches are CORS-mode). *Why this and
nothing else:* the prompt said verify each move against a real waterfall, not apply blind — most of the list was
already done, so the honest scope is this single surgical hint. *Constraint held:* zero visual/behavioural change
(font-display:swap unchanged; only *when* the identical faces arrive moves). *Verify:* prod build over CDP
(`cdp-fontpreload-check.mjs`), desktop + mobile — 3 faces preloaded, fonts resolve, boot gate lifts, **no
double-fetch, no "preloaded but not used" warning**; gate green (357). *Honest expectation:* removes one round-trip
→ real but modest FCP/LCP gain; the big "78→90" hoped-for jump leaned on the cache finding that was already fixed,
so whether fonts alone reach 90 needs a post-deploy pagespeed run. *Deferred (own prompt, behavioural):* lazy-mount
`<Analytics/>` + `<SpeedInsights/>` after `window.load` so the two `/_vercel/*` scripts stop competing during boot.

### ADR-050 — Deferred canvas micro-opts, round A+B: dead-code removal + per-frame allocation/cache wins (2026-07-14)
The follow-up to ADR-049's deferred list — the same hard constraint (**the visitor sees nothing change**), verified
this time with a **deterministic pixel A/B** (seeded `Math.random`, killed rAF, hand-driven `__paintFrame`, canvas
`toDataURL`): two baseline runs came back byte-identical, so every post-change pixel delta is real. The decisions:

1. **The dev scene's "gravitational waves" were deleted outright.** Each of the five project cards, on touchdown,
   re-blitted the whole canvas radially outward five times (an evenodd-clipped scale-blit per sub-band) — a
   full-frame read-back ×25 in a quick salvo, for a warp Martin judged *"zbytečně náročné a téměř nepostřehnutelné."*
   Removed the block, its `tRaw`/`landA` locals and the stale devMath comment. *Why:* the only per-frame cost in
   this pass that bought nothing — the honest fix is deletion, not optimisation.
2. **`drawGlow` gradient cache.** The busiest scenes call it ~150×/frame (sunset), each building a fresh
   `RadialGradient` + three rgba stop strings. Now one *unit* gradient per colour, drawn through a translate/scale
   transform with the caller's alpha folded into `globalAlpha` — mathematically identical for the α < 1 case (the
   overwhelming majority); the rare α ≥ 1 over-driven case (where the 0.45 mid-stop saturates independently) keeps
   the per-call build. *Why:* gradient construction, not fill, was the hot allocation.
3. **Dev-scene idle prewarm.** The seven cached city rows + nebula layers + core sprite (the heaviest 2D bake) built
   lazily inside the first paint of the chapter — a scroll-frame stall on arrival. New `warmDevScene(w, h)` runs it
   from CanvasStage on a debounced `requestIdleCallback` after mount/resize. First dev paint **14.1 → 3.8 ms**; pure
   cache fill, same keys as render time.
4. **Allocation-free `project()`.** The bitcoin world projects thousands of vertices/frame, each returning a fresh
   `{nx,ny,s}`. Added an optional `out` param + two module scratch slots (a second slot because the terrain/node
   loops project a cursor-bumped point while the first result must stay readable — `NSS` reads the un-bumped
   perspective factor). `calm.stonePath` (a 240-step arc-length solve) memoised per aspect.
5. **Bagram shadow map 4096 → 2048** (desktop) / 2048 → 1024 (small). ~48 MB VRAM + ¾ of the shadow pass's fill
   back; PCFSoft's blur hides the halved texel density — A/B crops at 4× on the pad shadows are indistinguishable.
   A real render change (not byte-identical), but below perception.
6. **Landscape-phone offer layout.** Deferred item — the offer chapter's two desktop columns can't stand on a
   ~300 px-tall landscape viewport. Extended the mobile one-slot breakpoint with `(max-height: 480px)` (CSS +
   the matchMedia in lockstep). Verifying it surfaced a *baseline* bug the desktop layout hid: the proof card
   (~500 px) overflowed **both** edges and half its content (the Lighthouse gauges) was unreachable — capped
   `.process`/`.proof` to `max-height: 80dvh; overflow-y: auto` with a conditional `data-lenis-prevent` (the
   WorkPanel/About overlay pattern) so the wheel scrolls the card in that layout. Desktop columns never scroll
   internally — untouched.
7. **About "Credits" contrast 34 % → 50 %** of `--fg` (a11y bump; still the intended whisper, now clears AA).

*Rejected:* group C (skip the repaint on a parked frame) — it would freeze the ambient motion, and *"web musí
dýchat."* *Still deferred (its own future prompt):* the contact finale's ~20k `fillRect` bloom. Gate green (357);
all four 3D CDP harnesses (bagram/climb/ballet/patrol) desktop + mobile ALL PASS, console clean. Model-fit: 🔥
Fable 5 (build/verify) + Opus 4.8 (wrap-up). Detail: `local/memory/project_perf_pass_2026-07-14.md`.

---

### ADR-049 — Internals pass: performance + security hardening, build-time test-list popup (2026-07-14)
A full adversarial code/security/perf review (multi-agent, every finding verified) drove a round of hardening
with a hard constraint: **change nothing the visitor sees or how the site behaves** — only the internals. The
load-bearing decisions:

1. **Baked base64 images → real Vite assets.** `devAnims.ts` / `devShots.ts` / `calmSprites.ts` shipped ~290 KB
   of base64 JPEG/PNG *inside the JS*, parsed by the engine on every load. Decoded to real files in
   `src/canvas/scenes/img/` (byte-identical — verified against the git payloads) and imported as hashed,
   immutable-cached assets. **CanvasStage chunk 523 → 233 KB raw.** *Why:* base64 in a JS module is the worst of
   both worlds — no image cache, and it counts as script the main thread must parse/evaluate.
2. **`assetsInlineLimit: 0`.** Vite's default inlines assets < 4 KB as `data:` URIs, which the hardened CSP
   (`font-src 'self'`, no `data:`) silently BLOCKED — three small woff2 subsets never loaded and every page logged
   a CSP violation. Turning inlining off (real files satisfy `'self'`) is the fix that keeps the CSP untouched
   (the alternative, adding `data:` to `font-src`, weakens it — rejected).
3. **Font subsets trimmed to latin + latin-ext.** `@fontsource/*/NNN.css` pulls every world subset (Vietnamese,
   Thai, Greek, Cyrillic…); the site draws only Latin + Czech diacritics. Switched to the per-subset CSS.
   **Index CSS 60 → 34 KB.** No rendering change (both languages covered).
4. **3D load work moved off the interaction path.** The Sobel normal-map bake and material clones ran
   synchronously inside the GLB `onLoad` callback — hundreds of ms of main-thread block right when a model
   finished downloading (the fast-scroll hitch + a big INP contributor). Now sliced across `requestIdleCallback`
   with a GPU texture warm-up (`gl.initTexture` per idle slice) before the scene turns visible, and **one shared
   `getRoomEnv` PMREM bake** replaces four duplicate synchronous environment bakes. The scene reports readiness
   only after all of it lands, and the 2D hero keeps flying until then (the existing fallback contract), so the
   result is invisible — it just no longer blocks. `GLTFLoader` became a dynamic import (its own lazy chunk).
5. **HUD + cloud-sea per-frame cost.** The cockpit HUD re-rasterized a multi-megapixel `shadowBlur` sprite every
   frame (twice during the climb→cruise cross-fade); now memoized at display granularity in a 2-slot cache (blit
   still every frame; pixels identical). The cloud sea hoisted ~550 colour-string parses/frame into per-row
   sprite resolution (16-bucket sun proximity). *Why:* these run through the whole chapter-02/03 scroll — the
   biggest steady main-thread tax on mobile.
6. **Caching + HSTS.** `/models/*.glb` (14 MB), `/shots/*`, `/contact-nebula.mp4` shipped `max-age=0` (re-fetched
   every visit) → 1-day + week SWR. HSTS gained `includeSubDomains; preload`.
7. **`tsc --noEmit` was a no-op** (a solution-style root tsconfig with `files: []` type-checks nothing). The gate
   now runs `tsc -b`, which caught two latent errors already on `main` (and, mid-pass, one runtime-only missing
   import a CDP harness then confirmed). Sourcemaps switched to `'hidden'` (served JS bytes unchanged).
8. **Build-time test-list popup.** The proof panel's test count is now a quiet button opening a Credits-style
   modal that lists every vitest case, from a manifest baked by `scripts/gen-test-manifest.mjs` (`vitest list`
   → `src/data/testManifest.ts`) at the head of `npm run check`. Zero runtime cost (own lazy chunk, no test
   runner shipped); the count in the copy is guarded by `testManifest.test.ts` (the "truth numbers" rule). Count
   moved 354 → **357** because the three guard tests were added. *Why here:* the popup was Martin's deferred
   ADR-048 item ("once the site is final"); this pass is that moment.

Verify: gate green (357); all four CDP 3D harnesses (climb / ballet / patrol / bagram) PASS desktop **and** mobile,
console clean; prod `vite preview` build decodes all 8 GLBs; popup driven in EN + CZ. Model-fit: 🔥 Fable 5
(build/verification) + Opus 4.8 (wrap-up). **⚠️ still run `cdp-prod-check.mjs` against the LIVE deploy after push.**

### ADR-048 — Copy-polish pass: micro-edits across story / offer / About / projects, self-reported numbers truthed, dashes reduced (2026-07-14)
A text-only review pass with Martin (EN + CZ, no choreography touched). Ten source files, all copy/CSS. The
decisions worth recording:

1. **Self-reported numbers made honest.** The "This website" proof panel claimed **200 automated tests** → set to
   the real **354** (the live vitest count) because the panel links a live re-scan of every other metric, so it
   must not overclaim. **Hardenize "all green" → "green"** (one MTA-STS box is a conscious grey — DANE covers
   SMTP, ADR context). **Lighthouse Performance gauge 99 → 98** (the current real score; Martin will re-optimise
   and bump it back rather than leave a stale 99).
2. **Dashes reduced so none strand at a card line-end.** The Work-panel taglines render as PLAIN text (no
   `&nbsp;` protection possible), so an em/en-dash could wrap to the end of a line. Rather than protect them,
   Martin's call was "use fewer dashes": the CZ taglines for Těnovice, This-Site, Due-Deck, Wealth-Deck, RL Lab,
   Registrace, BrainQuest, ClearFeed and STRC (and the EN mirrors he flagged) had their mid-sentence dashes
   rewritten to colon / comma / period / parentheses. Chapter-06 lost two of its three em-dashes the same way
   (`: ` for the list, ` a / and ` before "bez léků / off all medication"); the opener dash stayed.
3. **Wealth-Deck retagged to what it is.** The repo is a client-side **finance-calculator suite** (mortgage,
   savings, pension, investment, yield), not a live "portfolio dashboard" — tagline rewritten to match. Verified
   it runs fully client-side (`usePersistentState` → localStorage `wd:`, no backend / API / env), so both it and
   Due-Deck now say **"runs fully in your browser; your data never leaves your device."**
4. **Highlights lifted where the achievement lives.** The Work-panel Claude-era sub line was muted grey → lifted
   to `--fg`, with the build-fact **"this site in 4 days"** lifted further to amber via a `[[…]]` split-token
   parsed in `WorkPanel.tsx` (same idea as the `{m}` month token). About's speed sentence gained highlights on
   **"a 3D version"** and **"in 4 more / za další 4 dny"**, and a `<br>` before "And fast / A rychle:" so it
   starts its own line. Copy also: 00 sets up "a life in IT" (pays off in 01's "couldn't picture a life in front
   of a screen"); 01 opens "But after two years…" and pins the ~100 hours to the University-of-Defence years; 06
   ends on a dry "literally / doslova"; process-panel foot "quick communication keeps it that way"; trust panel
   "oběma jazyky"; About/contact "quality build pace / tempo kvalitní stavby", CZ drops the redundant "ty";
   BrainQuest "Duolingo-style / ve stylu Duolinga" + "spaced repetition → rozložené opakování"; My Healing Journey
   "Created 2015", RR Centrum "Created 2022".

**Deferred (Martin's call):** making the test number a clickable popup of the test list (Credits-style) — feasible
as a **build-time** manifest generator (vitest JSON reporter → a baked static list, zero runtime cost, no shipped
dependency), to be done once the site is fully finalised. Verify: full gate green (tsc · eslint · build · 354
tests). Model-fit: Opus 4.8 · low (pure copy/review). **NEXT (Martin's call):** the Lighthouse-perf re-optimise
pass (bump 98 → 99+), then optionally the test-list popup + the remaining two CZ dashes.

---

### ADR-047 — Chapter-03 Bagram base-ops beat: 4 flying actors ported to 3D over the panning 2D desert (2026-07-14)
The chapter-03 "sky/desert" (Afghanistan, 2010) gets the climb-style **hybrid** 3D treatment: the 2D desert keeps
painting + panning the whole base while only its four FLYING aircraft — a C-17 departure, an Apache pair arrival,
a Mi-17 pair departure, an F-16 two-ship holding pattern — step to real baked GLBs over a FIXED 55° contain
camera. NOT `OWNED_3D` (the 2D scene is never replaced); `HERO_3D` 'desert' gates off the 2D scene's OWN four
flying aircraft while the 3D layer is live, everything else (mountains, tents, stands, parked rows, perimeter)
stays 2D. New pure `bagramMath.ts` (three-free, unit-tested) + `BagramActors.tsx` (R3F runtime). Iterated over
~11 screenshot rounds with Martin (a real Bagram liaison officer + pilot).

1. **Screen-anchored authoring over one flat ground model.** Poses are viewport-fraction anchors (`anchorPoint`
   back-projects sx/sy + camera distance through `FOV_TAN`) so "on the runway / over the stand / off the top"
   holds on every aspect by construction. ONE ground plane `groundY(d) = GROUND_SLOPE·(−d) − CAM_H` agrees with
   the 2D desert's bands; ground-locked actors inherit the 2D pan drift `PAN_K/d`. The **camera-glued stage**
   copies the flight camera's transform EXACTLY so 3D wheels register to the 2D-drawn heliport marks to the pixel;
   `wheelLift` (per-instance `Box3` at load) drops each rotorcraft's skids onto its mark.
2. **Four baked GLBs, quantize-only (CSP-safe, ADR-042), decimation unlocked by `weldRounded`.** c17 2.02 /
   apache 1.72 / f16 0.47 / mi17 0.27 MB. Engine fans / rotors extracted into spin pivots; the C-17 fans then left
   STATIC at runtime (Martin R6). F-16 control surfaces reset to neutral in the bake.
3. **Real 3D shadows via a FIXED large frustum.** A `ShadowMaterial` catcher plane laid in the ground plane + one
   directional key (the 2D sun) whose ortho box is FIXED and wide (`SHADOW_*`) enough to hold the far C-17, the
   close Apache and the stands AT ONCE — the earlier moving-midpoint frustum popped shadows in/out as an actor
   crossed its edge (Martin R7: shadows correct everywhere, no popping).
4. **2D desert coupling.** `drawHeloStand` = a real two-spot stand with **aspect-proof touchdown marks**
   (`MARK_HALF_R` = a fraction of the SLAB radius, not of viewport width — the old width-fraction poked the marks
   past the concrete on wide/mobile viewports) + four corner tie-downs; roadblock barriers; a `drawPuff` alpha
   leak fenced. The control tower moved LEFT (Martin R10) clear of the C-17's path.
5. **The C-17 departure = the hard-won beat.** Final: takes off SMALL on the FAR runway strip by the horizon
   (`runwayD 450`), one airframe-height clear of the tents, then banks right and **CLIMBS OUT the top** of the
   frame (Martin R10/R11: up into the centre-top, NOT the old dive-to-the-bottom). The far runway needs a raised
   **Stage3D camera far plane 130 → 480** — verified safe: every other 3D scene's geometry sits inside ~130 (star
   clouds bottom out at depth ~80), so the extra range is unused there.

**Also this session (copy):** About gains "well / kvalitně" ("almost anything, well and fast") and reframes the
3D line ("extended into a 3D version" / "rozšíření o 3D verzi"); the preloader gains a localized "For the best
experience, use a desktop" aside with a desktop-icon-with-green-check. **Unchanged (deliberately):** climb chain
(chapters 00–02), timeline/scrollWeight, the 2D desert environment. **Verify:** `cdp-bagram-verify.mjs`
desktop+mobile ALL PASS, console clean; 30 `bagramMath` unit tests; DoD screenshots (roll on the far runway,
climb-out over the top) confirmed. Gate green (354). Model-fit: 🔥 Fable 5 (build/choreography/iteration) +
Opus 4.8 (wrap-up).

### ADR-046 — Chapter-01 climb depth/width reshape + smooth handoff; chapter-00 sun single-arc (2026-07-13)
Review-driven tuning pass over the ADR-045 climb, all through the same `physics.mjs` → `convert.mjs` tool chain
(attitudes always re-derived from the reshaped flight path — never scaled in runtime, or the noses would point
wrong). Plus an unrelated fix to the chapter-00 sun's trajectory. Chapter 01 declared perfect by Martin.

1. **Depth grown ×3, both stretches anchored on the parked Ulla.** `K_DEPTH` 1.0 → 3.0 over three rounds, pivoting
   the Z-scale on `Z_ANCHOR` = the parked Ulla's authored z (−4.5), so the bottom-left start never moves and the
   near craft sits CLOSE while depth grows away from it (the L-39's zoom now recedes to z ≈ −54, camera-distance
   ~60–75, well inside Stage3D far=130). Perspective pulled the mid-flight toward centre, so a new `X_RIGHT` (1.1)
   right-stretch about the Ulla's x (`X_LEFT`) carries the L-39's apex out to ~the centre of the text column
   without leaving frame — while the start stays put. `X_SPREAD` 1.5 → 1.75.
2. **Frame guard now checks EVERY snap, not the widest.** The right-stretch puts the widest-|x| snap DEEP (a
   generous frustum there) while the truly binding point is a NEAR one (the parked Ulla) — a single widest-point
   pin misfired and parked Ulla off-frame. `climbMath.climbXScale` now caps every snap at ~87 % of the
   half-frustum at its OWN depth.
3. **Smooth type handoff = outgoing finishes INTO the incoming's departure attitude.** The old direction (newborn
   inherits the outgoing attitude) parked the newborn off its own spline's tangent frame, which it then snapped
   toward over the short first leg — the z142→l39 "škubnutí". Reversed: the outgoing type rolls into where the
   next type naturally departs, and each type flies its own coordinated frame from birth.
4. **z142.glb diet + label + tag.** The Z-142 flies the deepest of its type (~a few dozen px on screen), so it
   took the hardest bake decimation (ratio 0.3 → 0.05, tex 1024 → 512, error 0.0025 → 0.02): 1.59 → 1.15 MB, no
   visible loss at that distance. Label "L-39C" → **"L-39"** everywhere (converter ROSTER + 2D `GRADUATION`). The
   name-tag offset is CAPPED (`min(sizePx, unit·0.11)`) so the near-camera Ulla's tag hugs the wing instead of
   being flung out by its huge projected length; deep types untouched. Env-drift `hz` weights re-derived for the
   new scales (they compensate the reshape so the approved world response is per-pixel identical).
5. **Chapter-00 sun = ONE smooth arc to the scene's end.** The origin sun's post-dawn march used to accelerate
   ×3 and slide off the right edge past the run's end (read as unnatural sideways motion), then a first fix parked
   it early, then a two-phase rise waved (two chained smoothsteps, flat-to-zero then re-rising). Final:
   x marches linearly to a resting spot reached only as the 00→01 cross-fade finishes (tRaw/1.1); y follows the
   approved sunrise shape to t=0.7, then a quadratic Hermite tail continues with the SAME slope, decaying
   monotonically — the sun keeps climbing ever more gently, no level walk, no wave, no standstill while scrolling.
   Palette/disc-rise stay on the original `elevation` (sky look unchanged). `origin.ts` only.

**Unchanged (deliberately):** timeline/scrollWeight (13.3), GLB roster (same three files; only z142 re-baked),
chapter 01 choreography envelope. **Verify:** `cdp-climb2-verify.mjs` desktop+mobile ALL PASS, console clean;
sun trajectory read off the live site (monotonic-slope climb, no wave). Gate green (324). Model-fit: 🔥 Fable 5
(reshape/build/iteration) + Opus 4.8 (wrap-up).

### ADR-045 — Chapter-01 climb heroes ported to 3D (real Ulla/Z-142/L-39 GLBs) + 2D/3D visitor toggle (2026-07-13)
Martin's re-authored Part-1 climb (Piper "Ulla" → Z-142/PA-28 → L-39) ported into the live site as the
**chapter-01 hero beat**, flying the real baked GLBs below the deck of a stretched chapter 01, ending with the
L-39 melting into the white-out and the **restored 2D punch-out** carrying the story over the sea to the cut into
chapter 02. Additive, gated, 2D-complete as the fallback — the phase strategy holds. Iterated over several
screenshot rounds.

1. **Authored sequence → data, through a two-stage tool chain.** Martin authors in the choreo-lab; a new
   `local/tools/seq/physics.mjs` runs a **flight-model pass** (no new maneuvers — it makes the authored ones
   FLY): re-times each leg to a smooth per-type speed profile (Ulla slow → Z-142 up → L-39 clearly a jet, same
   scene length), rebuilds every attitude from the flight path (nose along the velocity tangent + per-type AoA,
   bank from the **coordinated-turn** model = balletMath's idiom; deliberate aerobatic rolls detected by roll-rate
   and kept, everything else coordinated — the Ulla keeps MORE of her authored left lean so the climbing turn-away
   reads), and re-bases the unlock-effect times onto the new junctions. Then `convert.mjs` re-bases lab units into
   the site's window-t. A new climb = author → `physics.mjs` → `convert.mjs`, pure data swap.
2. **Full-width X + kept depth (Martin's calls, two rounds).** The lab audience camera is 45° FOV, the site's
   Stage3D 55° — the wider camera compressed the deep mid-flight to the centre. Fixed by reshaping the DATA (`X_SPREAD 1.5`, full authored Z so the L-39 still recedes into the distance and sizes breathe ~2×) plus an
   aspect-adaptive runtime scale `climbMath.climbXScale` that pins the widest snap (the parked Ulla) to ~87 % of
   the half-frustum on **every** viewport — full width on desktop, auto-pulled-in on a phone portrait so nothing
   parks off-frame. Environment drift (clouds/horizon/ground) derives from the hero's DISPLACEMENT vector (all
   three axes), so a fast type streams the world proportionally faster; a full velocity read, not hand-tuned.
3. **The white-out transit + the restored above-deck wow.** `heroClimbPunch` (shared by the 2D env and the 3D
   fog-swallow) rises the white through the L-39's amplified zoom, HOLDS white through the canopy-rain transit
   (accelerating droplets + wind-smear + darker vapour wisps, velocity-gated buffet), then the frame punches out
   over the sunlit sea and the ORIGINAL 2D above-deck story (silhouette L-39 → **L-159 unlock ring** → green HUD)
   plays to the hard cut into 02. The 3D→2D hand-over hides entirely in the white, exactly like the 2D
   below→above world swap always has. The cloud DECK now appears+sags only while the L-39 is CLIMBING (Martin).
4. **2D golden rings + name flashes (not a 3D bubble).** The v1 3D unlock sphere + sprite tags are RETIRED; the
   type switches wear the 2D golden-ring language — a fast-dissolving expanding circle + a name close to the
   airframe, both drawn in the 2D layer at the 3D hero's **projected** screen position (`climbScreenAt`). The
   morning light rig (key from the 2D sun's upper-left, real self-shadows via the Stage3D `shadows` PROP — R3F's
   `configure()` re-asserts it every render, so a scene effect can't own it — hemisphere lift as the deck closes).
5. **The 2D/3D visitor toggle + weak-client auto-fallback.** `worldMode.ts` gains a persisted visitor choice
   (localStorage) layered under the hard gates (reduced-motion / no-WebGL2 / `?world=` kill-switch); a **weak
   client** (deviceMemory < 4 GB, ≤ 3 cores, data-saver, ≤ 3g) auto-falls back to 2D unless the visitor
   explicitly chose 3D. Nav shows a `2D`/`3D` pill (hidden when the hard gates make 3D impossible). The chapter-01
   card rides the 3D scene's OWN fade when the hero is 3D-live (`cardFull3d`, gated by `owned3d.heroLive`).
6. **Timing + housekeeping.** Chapter 01 stretched ×2 (total 13.3) to hold Martin's 1:1 HUD pacing + the punch-out
   room; **all** downstream progress anchors re-retuned (eras, EXTRA_ERAS, ballet/COMAO HUD windows — same POS,
   re-based %s — desert/sunset eraFrom, SiteFooter, dev card, the landing blink now on the 60↔61 boundary). GLB
   heroes re-baked **meshopt-free** (quantize only — the CSP lesson from ADR-042) + decimated to the L-159 hero's
   density class; Z-142 (flies deep) on the hardest diet. Loading kicks at pos 0.15 (scene 00) so the flip never
   lands mid-scene. `normalFromMap` extracted to shared `surface.ts`. Copy: "Selfhealing" → **"Self-healing"**
   (06 title); Bitcoin body (07) reworked EN+CZ per Martin. Verified live over CDP (desktop + mobile + `?world=2d`)
   with a new `cdp-climb2-verify.mjs` (fade sync, handoffs, white transit, punch-out, cut, toggle) + the
   re-anchored ballet/patrol harnesses + a prod-bundle GLB-decode check. Model-fit: 🔥 Fable 5 (build/iteration) +
   Opus 4.8 (retunes/wrap-up).

### ADR-044 — Chapter-02 one-circle-fight ballet ported to 3D (real L-159 GLBs) + cockpit-glass depth layer (2026-07-13)
The `l159-ballet-3d` showcase (a coordinated-turn double-helix "one-circle fight") ported into the live site as
the **chapter-02 hero beat**, plus the infrastructure and the many Martin-driven refinements it needed. Additive,
gated, 2D-complete as the fallback — the phase strategy holds.

1. **Pure engine `three/scenes3d/balletMath.ts` (three-free, tested).** The showcase's physics lifted 1:1: the
   analytic breathing/climbing double helix + the **coordinated-turn bank** (required specific force `a − g`,
   lift ⟂ the flight path, bank = signed angle about it — the jets bank INTO the turn as the turn+climb demand,
   never a scripted pose). Beat windows are authored in **HUD %** (Martin directs in the bottom-left readout) and
   converted ONCE through the live weight map, so a re-weighting moves every beat instead of breaking it. The
   orbit camera reproduces Martin's locked "distance 46" through the 44°→55° FOV change, with a fit-guard so the
   pair **never leaves the frame** at any viewport.
2. **Runtime `CruiseBallet.tsx` + shared `l159.ts`/`droptank.ts`/`aim9.ts`.** Real baked `l159.glb` pair, stores
   hung off the real pylons (inner drop tanks, outer AIM-9s — the shared procedural stores now committed), noon
   light rig + **real shadow maps** (one jet shadows the other on close passes), continuous wingtip vapour. The
   showcase's world-space helix + chasing camera become **camera-glued** on the site (the virtual orbit camera is
   inverted onto the ballet group; the real Stage3D camera flies its path untouched).
3. **Cockpit-glass depth layer (`canvas/glass.ts` + `story/CockpitGlass.tsx`).** A second transparent 2D canvas
   sits ABOVE the 3D stage and under the DOM — the green HUD paints THERE, so the ballet flies *behind* the glass
   like a real HUD. During the fight the HUD is a **mid-depth billboard** inside the 3D scene (near jet crosses in
   front, far jet behind); the chapter **text** sits at the same mid-depth via a viewport-space mask hole so the
   near pass reads in front of the copy too. One shared raster (`drawCockpitHudSoft`, HUD_TEX_W) gives the HUD an
   identical look before/during/after the fight (Martin locked that "real-jet" character).
4. **Instant swaps, not fades (Martin's repeated call).** The climb→cruise hand-over is a **hard cut at 19 %**
   (L-39 + white-out → the complete 02 scene in one frame); the solo→ballet and ballet→COMAO hand-overs are
   **binary presence** (any partial alpha turned the big airframes see-through or grainy). The fight flies full
   motion to its last frame then pops out; the golden unlock ring + "L-159" tag continue across the cut on the
   climb's own clock (ring dissolves as it grows, like the Z-142/L-39 rings). Environment continuity across the
   cut is exact (same gradient + the three far cumulus towers carry through — the cut removes nothing but swaps
   the aircraft story).
5. **Timing + housekeeping.** Chapter 02 stretched ×1.6 (total 12.3) to hold Martin's HUD-step choreography; all
   downstream progress anchors retuned (eras, SiteFooter, dev card, the landing blink/shake — now velocity-gated
   so a parked frame never trembles). Landing-break entry re-profiled so the two parked stops show exactly
   Martin's reference frames (close overhead → far pre-break, both jets departing together). Credits-popup flash
   fixed (About↔Credits swap skips the backdrop fade). Contact copy de-specified (dropped "21 years"/"many years"
   of meditation → "the calm of regular meditation"). *Why the whole shape:* the site's beloved moments are
   instant cuts and camera-glued additive beats; a cross-fade or a hashed dissolve on a hero airframe reads as a
   glitch. Verified live over CDP (desktop + mobile + `?world=2d` fallback) across ~7 review rounds. Model-fit:
   🔥 Fable 5 (build/iteration) + Opus 4.8 (retunes/wrap-up).

### ADR-043 — AIM-9 store remodel (accurate procedural L/M) + model credits → About "Credits" mini-window (2026-07-12)
Two Martin-driven refinements to the E3b/ADR-042 layer, both additive.

1. **AIM-9 remodel — `three/scenes3d/aim9.ts` (extracted, still 100 % PROCEDURAL).** The old store was a
   flat-grey body + eight box fins — "hrozná, nepřesná, bezbarvá". Replaced with a recognisable **AIM-9L/M
   Sidewinder**, but built the SAME way (our own THREE geometry, no third-party asset → nothing to credit).
   Signature silhouette = **BIG fins on a SLIM body** (fin spans ~2.5–3.35× body radius, not stubs); slimmed
   the call to `buildAIM9(2.4, 0.066)`. Sections nose→tail: dark-glass IR **seeker dome + chrome retaining
   ring** → dark-olive **Guidance & Control Section** carrying four **swept canards** → **brass joint +
   yellow** live-warhead band → light-grey body + **brown** live-motor band → four **flat swept rear fins**
   + nozzle recess. **Rollerons** (the gyro wheels at the fin tips) were modelled, then **REMOVED at Martin's
   call** (he flew these — the store reads as plain flat fins). Because `buildAIM9` IS the function the scene
   calls in `attachStores`, improving it in place **auto-swaps the store** under the armed pair's outboard
   pylons in the landing break — no separate "fitting" step. Verified close-up on a throwaway RoomEnvironment
   turntable (side / front-¾ / rear-¾), then the harness removed.
2. **Model credits → About "Credits" mini-window; the footer line retired.** LEGAL: all four deployed heroes
   are **CC-BY-4.0** (commercial use allowed; verified from each `license.txt`). The licence asks for **TASL**
   (Title, Author, Source, Licence name+link) **plus a modified-work notice** (we bake / strip / meshopt-free
   the meshes). The old footer credit had T/A/S but **no licence LINK and no modification notice** — a real
   gap. Fixed with `MODEL_LICENSE` + the intro *"based on Sketchfab originals (modified), under CC BY 4.0"* +
   a licence link = full TASL + derivative notice. **Moved OUT of the site footer INTO a dedicated mini-window**
   (`story/CreditsPopup.tsx`) opened from a quiet, deliberately understated **"Credits"** link bottom-left in
   the About panel. Martin's constraint: the licences must **not sit next to the about-me copy** → the popup
   **REPLACES** the About panel (`SiteNav` `open: 'work' | 'about' | 'credits'`), so only **one dialog stands
   at a time (shared `useModalA11y` manners apply cleanly; closing Credits returns to About). Per-model
   optional `note` renders the story stand-in — **"aka Z-142"** on the Piper PA-28 Cadet. The AIM-9 is our own
   geometry → uncredited by design. Gate green (301). Verified live: About→Credits shows only the credits
   (about-me hidden), the four attributions + `note` + licence link, and close returns to About.

*(Unrelated: a parallel session's drop-tank remodel `three/scenes3d/droptank.ts` is separate WIP, not in
this commit.)*

---

### ADR-042 — Locked additions: airliner contrails + two L-159 flypasts; E3b climb v1 retired (2026-07-12)
Content Martin wanted "for sure" on the site, decoupled from the still-uncertain 3D climb. Additive by
construction: the 2D scenes paint their full environments and know nothing of the 3D jets, so `?world=2d`
plays the whole story without them (the L2 fallback contract, upheld).

1. **Airliner contrails (2D, `canvas/scenes/sky/contrails.ts`, both worlds).** A framing detail that opens
   the story (origin dawn) and answers it (sunset landing): two high airliners drawing condensation trails.
   **The trail lives on a FIXED station grid in crossing-space** — each patch of sky keeps its own wobble
   and dissolution (smooth value-noise keyed by the ABSOLUTE station index), and only its AGE grows as the
   plane pulls away, so the trail waves + melts IN PLACE instead of dragging its pattern behind the jet.
   The head draws a PARTIAL segment to the exact condensation-gap point (whole-station steps read as
   "skokově"); `lineCap:'butt'` (round caps double-blend at joints → beads); per-plane `shrink` gives a
   receding lane (segments keep their laid-at size). Sun-proximity tint on the sunset trails (lit up top,
   cooling down-sky). One plane holds a level lane, the other climbs and recedes.
2. **Two L-159 flypasts (3D, `three/scenes3d/SkyPatrols.tsx` + pure `three/patrolMath.ts`, tested).** Real
   baked GLB (`public/models/l159.glb`), camera-glued like the retired climb heroes. **Choreography is pure
   screen-anchored math** (`anchorPoint`/`screenOf` back-project viewport fractions through the stage FOV,
   so a composition — "the 40 % line", "right of the tower" — holds at any aspect; unit-tested round-trip).
   (a) *Airshow head-on pass*: after the 2D display exits (airshow tRaw 1.175–1.455), a GRAY pair straight
   at the crowd in daylight, simultaneous mirrored 3/4 vykrut → opposite knife-edge breaks that CROSS on
   screen at a safe depth split (the near-miss illusion). (b) *Landing break*: an ARMED pair (generic
   tanks + AIM-9s hung on the real pylons at runtime) PUNCHES THROUGH the observer from behind — first seen
   close + huge at the first 57 % stop — and breaks right onto the downwind, leader then wingman one tick
   later over the same fix, the 180° coming out right of the 2D tower while Martin's own jet brakes below.
3. **Homogeneous trails, no ribbon.** Display smoke + wingtip vortices are soft additive POINT-SPRITES
   distributed by ARC LENGTH (equal density through the fast break sweep), with a per-point coverage
   equalizer `aB ∝ 1/d` (the far approach stops piling bright, the near after-pass stops thinning) and a
   width ramp that fattens the plume after the roll. A view-facing ribbon tore into polygonal bowties at
   grazing angles; per-point random jitter tore the dense plume into separated dots → replaced by a smooth
   low-frequency meander so neighbours drift together.
4. **Material correctness (`makeInstance`).** The bake's `dedup` merged look-alike materials, so a shared
   clone let the red beacon tint the canopy. Light + glass meshes now get UNIQUE clones (`SPECIAL_MESH`);
   tip + formation lights emit warm WHITE-YELLOW with a 4-ray sparkle sprite, only the spine beacon is red.
   Per-scene grade + a bespoke light rig each (bright side-sun airshow with a ground-bounce hemisphere;
   low-red-sun dusk) so the gray airframe reads plastic, never flat. **Entry alpha is BINARY** — any
   opacity < 1 on the big close airframes turned them see-through (transparent self-overlap has no
   self-occlusion), and they arrive from off-frame so no fade-in is needed.
5. **The overhead-pass blink, retimed for a stretched chapter (`skyMath.LANDING`).** The 2D landing's black
   flash + camera shake is compressed to a ~2 vh burst centred on the 55↔56 HUD-step BOUNDARY (t 0.5844 =
   55.50 %), so a scroll stop parked ON a readout never catches it humming — it only streaks past mid-glide.
6. **Sunset stretched ×1.7, climb un-stretched (total weight 11.7).** The two new beats need scroll room, so
   `sky-sunset` carries `scrollWeight 1.7` (its t-keyed 2D choreography stretches in sync — both worlds are
   pure fns of the same localT). The E3b 3D climb **v1 is UNMOUNTED** (`SkyScenes` mounts only the patrols;
   `ClimbHeroes.tsx` kept as reference like `Jets.tsx`) and `sky-climb` is back at weight 1 → chapter 01 is
   pure 2D at its ORIGINAL tempo (Martin's call — v1 was never wanted live, a re-choreographed v2 is a
   separate later decision). `climbMath.SCROLL_TO_T` stays pinned to the total-12/weight-2 frame the
   sequence was authored in — restoring v2 means remounting `ClimbHeroes` AND restoring `scrollWeight 2`,
   or the motion plays 2× fast (flagged in `climbMath.ts` + `convert.mjs`). Progress-anchored values
   (era stops, card windows, footer fade) retuned to 11.7; the airshow→sunset hand-over is a real crossfade
   from 53 %.
7. **The sunset overhead-pass artifact removed.** A top-view belly planform slid in before the black blink —
   a top-down silhouette in a head-on scene read as a glitch; deleted (the flash + rear-view reveal carry
   the beat alone, as they already did on mobile).

**Push decision:** `main` was ahead 1 (the E3b commit `6b61bf2`, whose 3D climb this tree unmounts) — this
commit + that one deploy together; prod shows the original 2D climb. **Not the demo's ceiling** — the
patrols are original, math-driven, unit-tested. Model-fit: 🔥 Fable 5 · high (build + iteration).

**Follow-up (same day) — the 3D layer's FIRST real deploy exposed two CSP conflicts.** E3b was only ever
verified on a local `vite preview` build, which does NOT apply `vercel.json` headers, so the models had
never met the hardened CSP (ADR-031) until this push — and rendered NOTHING on prod (GLB 200s, never
decodes). Two independent causes, fixed to disturb the CSP as little as possible:
1. **meshopt decoder needs WebAssembly + a blob worker.** `EXT_meshopt_compression`'s runtime decoder
   trips `script-src 'self'` (no `'wasm-unsafe-eval'`). Rather than grant WASM execution, the bake drops
   `meshopt()` and keeps `quantize()` only — `KHR_mesh_quantization`, which three.js reads NATIVELY, no
   decoder, no WASM (`local/tools/bake/bake.mjs`; l159 407 KB → 731 KB, lazy). The `MeshoptDecoder` wiring
   is removed from `SkyPatrols.tsx`. **No `script-src` change.**
2. **GLTFLoader loads the GLB's embedded texture through a `blob:` URL** (fetch), tripping
   `connect-src 'self'`. The minimal safe grant: **`connect-src 'self' blob:` + `img-src 'self' data: blob:`**
   (in `vercel.json`). `blob:` URLs are same-origin, in-memory, created by our own three.js — no external
   surface; Observatory/SecurityHeaders do not penalize it (unlike `unsafe-*`/`*`), so the A+ grades hold.
   Deliberately NOT `'wasm-unsafe-eval'` (the meshopt-free bake means the more sensitive code-execution
   grant is never needed). Re-verified on the live deploy (real headless Chrome): both flypasts render,
   console clean. **Lesson: the 3D/GLB path must be checked against the REAL deployed CSP, not just a
   preview build** — a preview is CSP-blind.

---

### ADR-041 — E3b: 3D climb heroes + chapter-01 scroll stretch + hero-level flip (2026-07-11)
The FIRST scene to hand its hero to the 3D layer: Martin's authored Part-1 climb (Piper "Ulla" →
Z-142/PA-28 → L-39) flies as real CC-BY GLB models in the R3F layer, below the cloud deck of a
stretched chapter 01, ending with the L-39 melting into the white-out. The 2D world keeps painting the
whole environment and IS the fallback (`?world=2d`).

1. **Sequence is DATA, not code.** A choreo-lab JSON is converted (`local/tools/seq/convert.mjs`) into a
   generated `src/three/climbSequence.ts` (`CLIMB_SEQ`), re-exported by `climbMath.ts`. Re-authoring the
   climb is a one-command data swap — the engine, runtime scene, framing, ownership flip and model bakes
   never change. The converter re-bases the lab's absolute scroll-% into the site's window-t and WARNS if
   the new scene length falls outside the white-out band (→ a 2-line `heroClimbPunch` retune) or uses an
   un-baked model.
2. **Pure pose engine (`climbMath.ts`, three-free, ported 1:1 from the lab, tested).** Snapshots `{p,q,step}`
   → monotone-cubic (Fritsch–Carlson) time-warp `u(t)` over a CENTRIPETAL Catmull-Rom + quat slerp →
   C1-continuous speed, keyframe timing exact. Time base = the climb run's OWN localT (the same clock the
   2D env breathes by), scaled by `SCROLL_TO_T` — so a future chapter re-weight stretches both worlds
   together by construction.
3. **Chapter scroll-weight (`timeline.ts`).** New `chapter.scrollWeight` (climb = 2) warps progress↔pos on
   the half-integer knot grid (the same grid scene windows sit on), so a weighted chapter stretches exactly
   its own scene window; the track gains the extra height so every weight-1 chapter keeps its real pace.
   One `CHAPTER_WEIGHTS` bake threads through App/Story/CanvasStage/Stage3D; era stops + footer retuned.
   Decision: chapter 01 owns the whole authored climb below the deck and ENDS at cloud entry — 01 and 02
   are NOT merged (the above-deck world belongs to 02, which cross-fades in out of the white).
4. **Hero-level ownership flip (`owned3d.ts`).** Finer than `OWNED_3D` (a whole frame): `HERO_3D` +
   `paintsHero2D()` let the 2D climb keep its whole environment and skip ONLY its aircraft story — and only
   while the 3D scene is live (`setHero3DReady`, cleared on unmount / a failed model fetch), so a flaky
   chunk simply leaves the 2D hero flying.
5. **The 3D env answers the flight (Martin's note — the sky must not "approach" when the plane banks/dives).**
   `climb.ts` in flip mode derives its cloud-scrap + ground drift from the HERO's position (a pure fn of
   scroll via the shared tracks), not from raw scroll — fly right → scraps stream left, climb → world sinks.
   2D-only mode keeps the original streaming untouched.
6. **Grade + fidelity.** E3a bakes 3 clean GLBs (`local/tools/bake/`) — normalize-to-10, prop split onto a
   spin pivot (a triangle-plane cut, since the source welds blades into the airframe — the lab's
   component rule only caught the spinner tip), meshopt + webp; 7 MB lazy, ~free at 60 fps. Lab audience
   camera reproduced (contain-framing), 2D-style name tags (below-right, "Ultralight"), unlock spheres
   (grow + dissolve, opacity lifted for daylight), RoomEnvironment + ACES on the hero materials only.
   Parametric fly-bys (`Jets.tsx`) UNMOUNTED — only Martin's real models fly; the code stays as reference.
   CC-BY credits render in the footer (`data/credits.ts`).

### ADR-040 — E2: scroll-flight camera rig + 3D-owned mechanism (2026-07-10)
The 3D layer stops being a set of camera-space fields and becomes a **shared world the camera flies through**.
`scrollProgress → pos → camera pose` along ONE in-code Catmull-Rom path; scenes become world-space *places*.

1. **Flight path (`src/three/flightMath.ts`, pure + three-free, 10 tests).** The path is baked from the SAME run
   windows the 2D timeline uses — a new shared helper `runWindow(run, count)` in `sceneTimeline.ts` is now the
   single definition (`runLocalT` and the flight path both derive from it, so the worlds can't disagree about
   where a scene lives). Per-run easing lives in the **stop spacing, not a time-warp**: inside a registered
   theme's window the camera travels exactly that theme's `TRAVEL` distance (the E1 dolly verbatim — origin 5,
   contact 8), cruising between scenes; because every window edge sits on the 0.5-pos stop grid, the travel across
   a window is EXACT. Catmull-Rom C1-smooths the pace changes; a gentle weave + bank-into-turn (≤ ~5°) is the
   "flight". `dolly` moved out of the starfield spec into `TRAVEL` — one source of truth for pace.
2. **Starfields are world-space places (`Starfield.tsx`).** Each field is anchored at its scene window's START,
   oriented along the window chord (`flightAnchorAt`), and the camera flies through it — the depth read is
   identical to E1's dolly, the motion just belongs to the camera now. Star view-cones gained margin (tanX/tanY,
   +count) so the flight weave never shows a cone edge; the ambient roll moved to an inner group so the anchor
   pose stays put.
3. **Camera rig (`Stage3D.tsx`).** The `FrameController` writes the flight pose into the shared snapshot
   (`frame3d.ts` gains `camera: FlightPose`), aims the camera down the path forward, banks by rolling the up
   vector, and applies the E1 pointer micro-parallax as a translation **along the camera's own right/up axes**
   (composes with any heading; orientation still comes from the pose alone — never the parallax-offset eye).
   Allocation-free (module-level scratch vectors).
4. **3D-owned scene mechanism (`src/three/owned3d.ts`).** The explicit registry flip the phase reserves: a theme
   in `OWNED_3D` is skipped by the 2D stage while the mode is '3d' (`paints2D()`, read through a ref in
   `CanvasStage` so a mode flip never re-inits the loop; in '2d' the 2D world always paints everything). **Ships
   EMPTY on purpose** — no 3D scene outclasses its 2D original yet; a flip is a per-scene product decision (E3+).
   Documented caveat before any real flip: wire 3D-chunk-load failure back into the world mode (mode says '3d'
   even if the chunk failed), or a flaky fetch leaves a hole in the story.

**Contact starfield recolor (same session, Martin's note):** the E1 contact field read too white/large against
the 2D galaxy's small coloured dots → palette swapped to the 2D galaxy hexes (no pure white), sizes 0.04–0.13 →
0.026–0.08, anchor boost 2.2 → 1.7.

Verified live over CDP on dev AND the prod build: camera flies monotonically (z 0 → −67), travels each registered
window by exactly its `TRAVEL` distance (origin 5, contact 8), cruise between; presence still tracks the 2D
cross-fade to 3 decimals (contact 0.583); `?world=2d` + reduced-motion → one canvas, 0 bytes of three; 3D layer
~free (finale 8.4–9.0 ms vs 8.9 ms 2D-only, software GL); console clean. The owned-flip was proven by temporarily
flipping `contact` (2D galaxy vanished, 3D owned the frame; '2d' mode still L1) then reverting to the empty set.
Gate green (234, +14). Scope: `src/three/` (new `flightMath`+`owned3d` +tests, edited `Stage3D`/`Starfield`/
`frame3d`/`registry3d`/`starfieldMath`) + `sceneTimeline.ts` (additive `runWindow`) + `CanvasStage`/`Story`
wire-in. 2D scene renderers untouched.

### ADR-039 — L2 begins: the additive R3F 3D layer (E1) (2026-07-10)
Phase E (the deferred R3F 3D fly-through) opens. The strategy is locked for the whole phase and is the key
decision: **AUGMENT, never rewrite.** A second, transparent R3F `<Canvas>` rides one layer above the shipped 2D
canvas world and adds true depth scene-by-scene via its own theme registry — but the 2D world keeps painting
every scene exactly as before and IS the fallback (reduced-motion / no-WebGL2 / kill-switch). Both layers derive
everything from the SAME `scrollProgress` + `sceneTimeline`, so cross-fades can never desync. A scene only ever
flips to "3D-owned" (2D stops painting it) as an explicit later decision (E2+), never implicitly.

1. **Capability gate (`src/three/worldMode.ts`).** Pure `resolveWorldMode({ webgl2, reducedMotion, override })`
   + a live `useWorldMode()` hook. Order: `prefers-reduced-motion` → 2D (the a11y contract — the 3D layer is
   motion by nature, so it never mounts under reduced motion and its chunk is never fetched); no WebGL2 → 2D
   (one cached throwaway-context probe); `?world=2d` kill-switch → 2D. `?world=3d` states intent but cannot
   override the two hard gates. Story unmounts the whole island the moment the hook returns '2d'.
2. **Stage3D (`src/three/Stage3D.tsx`) — the transparent augmentation stage.** A lazy R3F island between the 2D
   canvas and the DOM layers: `flat` (no tone mapping → shader hexes match the 2D palette), `dpr=[1,2]`,
   `alpha`, `pointer-events:none`, `aria-hidden`. A `FrameController` (`useFrame` priority −1) reads
   `getScrollProgress()` imperatively (zero per-frame React), resolves the SAME `resolveSceneFrame`, and writes
   one shared mutable snapshot (`frame3d.ts`, allocation-free) that every scene reads the same frame. Owns the
   eased-pointer channel (CanvasStage semantics) → camera micro-parallax (a pure translation; near stars answer
   more than far ones = the depth read; zero on touch / at presence 0).
3. **Depth starfield — the first true-3D content.** Pure `starfieldMath.ts` (seeded star bake → `Float32Array`s
   + per-theme presence curves — origin's **mirror the 2D dawn math exactly** so the deep stars die with the 2D
   star layers; contact's ramp in ahead of the galaxy `bloomT0` and hold) + a `Starfield` scene: one additive
   `THREE.Points` draw, soft round sprite + per-star twinkle computed in the fragment shader (no textures/assets),
   `depthWrite:false`. Scroll dollies the field toward the camera = real depth parallax. Registered for `origin`
   + `contact` in `registry3d.ts` (total over `Theme`, `null` = 2D carries it alone).
4. **three pinned to r182.** R3F v8 (the React-18 line; v9 needs React 19) uses `THREE.Clock`, which three r183
   deprecates with a runtime console warning → r182 is the last clean release. `chunkSizeWarningLimit` 700 → 900
   (the three chunk is ~880 kB raw / 237 kB gz, code-split — the initial shell bundle is unchanged).

Verified live over CDP on dev AND the prod build (real headless Chrome — the in-app Browser pane can't size R3F,
no ResizeObserver): `?world=2d` + reduced-motion → one canvas, **0 bytes of three fetched**; 3D mode → the
starfield presence tracks the 2D cross-fade weights to 3 decimals (contact 0.583 = the exact slot alpha); the
3D layer costs ~0 ms (finale 7.8–8.4 ms/frame vs 8.4 ms 2D-only, in software GL); console clean; pointer eases
0 → 0.994. Gate green (220, +14). Model-fit: 🔥 Fable 5 · high.

---

### ADR-038 — Offer-scene polish, chapter-10 nav reframe, RL public (2026-07-10)
Follow-up refinement of the ADR-037 flight-plan scene, the contact finale reframed to *close* the flight
metaphor, and the RL Lab repo going public. Many live review rounds with Martin (desktop + mobile, EN/CZ),
verified over CDP by driving the offer band and reading rendered geometry/text.

1. **Proof-panel "design A" — the name is the only link.** A long description rendered as one amber underlined
   hyperlink read as an overloaded "giant orange link". Split it: the project **name** is the amber link (new
   `label` field + `.nameLink`), the **description** trails as smaller muted text (`.itemDesc`). Same on the
   "This website" *Open source* line — **only "read the code" / "zde" is the anchor** (new `linkText` on
   selfItems), the bold lead stays plain text.
2. **Card 04 = the proof / flagship stack.** RL Lab + Data Lab leads as the flagship (links to the now-public
   `Martin8O/RL-Lab`), then Registrace, then Těnovice — each with an **accurate, feature-rich description sourced
   from the real repo** (Těnovice's fundraising features fetched from `AnnaRozumova/Tenovice_fund_page`: pledge
   calculator, anonymous public pledges, account/Cognito editing, serverless AWS). "No tracking" moved into the
   "This website" block (bolded to match its neighbours). As the card grew, its centre was re-tuned so its
   **bottom stays aligned with card 02** (top → 58.4 %).
3. **Hover/focus lights a card up.** `:hover` + `:focus-within` on a panel brightens the frame and **enlarges the
   amber glow** (30 → 60 px, symmetric, zero offset = no drop shadow — Martin's "no shadows").
4. **Mobile offer layout — per-card edge anchoring (mobile only; desktop untouched).** The panels take turns in
   one slot but each at its own spot: 02/04 top-anchored under the flight-plan title, 03 centred ~⅓ up, 01
   bottom-anchored just above the bottom HUD (TickScale is `display:none` on mobile → the era HUD *is* the "time
   axis"). The anchor (`--ty` 0 / −50 % / −100 %) picks which edge lands, so any card height tucks correctly.
   Mobile also gets **shorter self-copy** (`htmlMobile`: drops "accessibility"/"přístupnost", trims "No tracking")
   + a tighter "This website" gap — freeing the vertical lines the tall card can't spare on a phone.
5. **Chapter 10 reframed to close the flight metaphor.** "Your idea could be next" felt detached from the 09
   flight plan. Retitled **"Set your destination" / "Zadejte svůj cíl"** (the plotted route's DESTINATION = the
   visitor's project); opening line reworked ("Your destination can take any form — a website, an app, a tool, an
   automation"). List order unified to **web · app · tool · automation** in chapter 10 + the About panel, whose
   p2 was synced to the same copy ("I take on the small-to-medium projects, built properly, end to end"); "What I
   bring" split onto its own paragraph.
6. **RL Lab public.** `projects.ts` `live:false → true`, "private while licensing" status dropped; the CZ RL
   tagline now says **"AI"** rather than "agentům posilovaného učení" (accessible framing, Martin).

---

### ADR-037 — "Ground Control": the flight-plan offer scene (chapter 09) (2026-07-10)
A **new canvas theme `offer`** inserted between `dev` (08) and `contact` (10) — the site's first outright
*call-to-action* scene. Chapter count 11 → 12; the contact finale renumbered 09 → **10 · Now**. Many live
review rounds with Martin; the shape below is where it settled.

1. **A night-mode, full-bleed IFR/enroute chart, NOT a combat reticle.** The first build was a cockpit
   targeting reticle locking onto the visitor; Martin steered it to a **civil ATC / SID-chart idiom** —
   airways between five-letter fixes, sector polygons with altitude blocks, a red-hatched LKR, a VOR compass
   rose — re-inked for the site's night palette. **No geography** (aeronautical charts carry airspace, not
   terrain/rivers/towns). The scene runs **edge to edge** — the earlier rounded "plate" with dark margins was
   removed at Martin's call (`mx=0, my0=0`, full-screen wash, no border/clip).
2. **A plotted VFR route = the four mission cards.** FOUR waypoints, one per card, drawn as you scroll:
   **START(1) → 2 → 3 → DEST(4)**. Panel *N* reveals the instant the pencil reaches waypoint *N* — the panel
   windows are **derived from the route arc-length** in `offerMath` (one timing source for canvas + DOM), so
   the choreography can never drift from the drawing.
3. **Card layout measured off Martin's sketch.** Final positions are the **centres** of the red boxes he drew
   (fractions read off the image), anchored via `--tx/--ty:-50%` so the fit holds at any content height:
   01 (20 %, 33 %) · 02 (29 %, 76.5 %) · 03 (53 %, 44 %) · 04 (83 %, 61 %). A flowing diagonal cascade, not
   four rigid corners (earlier iterations tried corners; the reticle centre; a centre-column zig — all
   rejected).
4. **Ambient ATC traffic — five airliners.** Each flies a **4-point airway (two junction turns, always
   forward)** at a pace **proportional to its own airspeed** (250–400 kt); one rides the **LEMBI↔USUPA bottom
   corridor run out to both screen edges**. Marker = a small aircraft glyph; **history = four fading, shrinking
   copies of that glyph** trailing behind; a **speed vector**; a data tag (registration · speed · squawk,
   fictional Czech `OK-` marks). **KEY FIX:** the speed vector "peeled off" the flown line because the heading
   was computed in **fraction space** but drawn in **screen space** on a non-square viewport — corrected to
   `atan2(h·segDy, w·segDx)` so marker, vector and history sit **exactly on the track**. All motion rides
   `time`, so **reduced motion freezes it** (unit-tested).
5. **Copy + card semantics (Martin's calls).** ① "web apps and websites" leads card 01. ② The licence line was
   **de-MIT'd** — the client owns and decides ("**the code is yours — full handover, you own it, no lock-in**"),
   MIT is only for *this* open-source site. ③ Card 03 renamed **Trust → "Good to know" / "Dobré vědět"** — a
   broad heading the ownership/privacy/language/remote items actually fit. ④ Card 04's **"this website" facts
   (200 tests · WCAG · open source) moved under a "This website" sub-block** with the Lighthouse gauges + the
   security grades; the "independently checked" sub-heading was **dropped** (tests/source are self-reported, not
   independently verified). Security grades read **amber label · green score · darker-amber arrow**, every one a
   live re-scan link (Observatory A+ 125/100 · SecurityHeaders A+ · Hardenize all green; Lighthouse
   99/100/92/100). The scene card itself carries only eyebrow + title (**no lede** — the route threads the
   centre where a lede would sit).
6. **Global-% retune for +1 chapter.** All hard-coded scroll fractions rescaled for 12 chapters: `eraFrom`
   (0.23→0.209, 0.585→0.532), `EXTRA_ERAS` (0.2→0.182, 0.62→0.564), `SiteFooter` fade (0.975→0.984), plus the
   `activeEra` test %s. Scene local-`t` means no *visual* beat moved (bitcoin impulse, dev landings verified
   unchanged). Data-driven: a new `Theme` + one registry entry; `data/offer.ts`(+`.cs`) + `OfferPanels.tsx`
   + `scenes/offer.ts` + pure `offerMath.ts` (Vitest). Gate green (206). Verified live over CDP (desktop
   EN/CZ/reduced-motion + mobile), card centres measured to 0.1 %.

### ADR-036 — Text pass: achievement framing, scope humility, symmetric card 00 (2026-07-10)
A bilingual (EN+CZ) copy pass plus one typography pattern, all verified live:
1. **Card 00 (School & Pascal) reframed to achievement, not absence.** Was "…chess … but it couldn't come up with a
   single move. The first lines of code, with no idea where they would lead" — which promoted ignorance / lack of
   confidence. Now the chess is Martin's **school-leaving project that enforced every rule of the game**. CZ centres
   the lead line "Maturita z matematiky a programování." over a justified block; EN "Graduated in maths and
   programming." — content-matched.
2. **Card 00 layout = centred header + justified block + centred footer.** New **global `.lead`** class
   (`display:block; text-align:center`) centres the first sentence; **`.body:has(:global(.lead)) { text-align-last:
   center }`** centres the last line too, scoped to card 00 only. Standard justify leaves the last line ragged-left;
   here we want symmetry on a short card.
3. **Intro** "One life, many worlds" → "**many chapters**" (the "world" metaphor was over-reused / a touch lofty).
4. **Contact 09 de-grandiosed + scope-honest.** Title "The next world could be yours" → "**Your idea could be
   next**"; "Worlds come in all sizes" → "**Whatever you need built** comes in all sizes"; added "**I take on the
   small-to-medium ones and build them properly, end to end**" (honest scope = a trust asset, not a weakness). "What
   I bring" unchanged.
5. **About panel tightened.** Dropped "seventeen of them flying"; the Bitcoin clause "…what I trust — trust grounded
   in deep technical understanding, not in promises —" → "…what I trust: **technical understanding over promises**";
   "And now Claude Code turned the computer screen I once walked away from…" → "And now, with Claude Code, **we've
   built** a hyper-efficient workshop…" (partnership framing; the screen callback stays in the story chapters); "a
   full platform" → "a website".
6. **Healing 06** — dropped the colonoscopy mention (proof stays via the CTA to mojecestakezdravi.cz).
**Justify RETAINED site-wide.** A left-align experiment was tried and **reverted at Martin's call** — the decision is
that line-end stretch is solved by *wording* (arranging words so lines fill) and, on short cards, by `<br>`/`.lead` +
`text-align-last`, NOT by dropping justify. **Learning:** numeric justify-stretch measurement (word-gap ratios via
Range) throws false positives around accent-span boundaries + off-screen cards → trust the eye; only card 00 was
genuinely stretched (Martin's first screenshot confirmed it). Gate green (187).

### ADR-035 — Contact finale legibility + About-copy chronology (2026-07-09)
Polish on the contact finale and a chronology fix in the About panel:
1. **The email address leads with amber + a strong tight black halo.** It was light blue (`#8ec6ff`) and got lost
   in the colourful galaxy behind it. Now a light-amber tint (`amber 58% + fg`, matched to the profile links), a
   touch larger (`clamp(0.86rem, 2vw, 1.02rem)`), and — after trying a blue glow (blurred it) — the site's own
   **black text-shadow idiom dialled up**: 8 stacked near-solid rings that hug the glyphs (max ~7px radius, so the
   halo never bleeds down into the Copy button below). Hover → full amber.
2. **GitHub/LinkedIn proof links are stronger amber.** The `#contact-now` `SiteFooter` links (bottom-right) went
   from muted grey to `amber 82% + fg` (+ a heavier amber underline) so the proof reads clearly as the HUD orange,
   not buried. (An earlier tint on the *About-panel* footer links was reverted — Martin meant the contact page.)
3. **About-panel chronology corrected.** The self-healing came *during* the flying career (~2014), not after, and
   Claude Code is *now* — so "Then a self-healing" → **"Mid-career, a self-healing"** (CZ "Pak" → "Uprostřed toho")
   and **"and now Claude Code"** (CZ "a teď Claude Code"). The one long cumulative sentence stays (deliberate).
Verified live via computed styles (colour/size/shadow, footer match) + a contact-finale screenshot. Gate green (187).

### ADR-034 — Contact finale: Copy stacks under the email on every width, address shown lowercase (2026-07-09)
Two small polish calls on the `#contact-now` sign-off:
1. **Copy button drops below the email on desktop too** (was side-by-side; only phones stacked it). The `.ctaRow`
   is now `flex-direction: column`, centred — email on top, Copy beneath, the whole block centred under the copy.
2. **The address renders lowercase.** The apparent capitals were never in the data (`chapters.ts` label has always
   been `martin@svobodamartin.dev`) — `.cta` carries a global `text-transform: uppercase` for outbound CTAs, and it
   was catching the email. Overrode it to `text-transform: none` on `#contact-now .cta` only; an email should read
   exactly as typed. Verified live (computed styles: column/centre/gap, `text-transform: none`, lowercase text).
   Gate green (187).

---

### ADR-033 — Mobile-parity fixes: canvas branches keyed to width, no auto-hyphenation, centred contact sign-off (2026-07-09)
Martin's mobile review turned up a set of portrait-only defects; each fix is width-gated so **desktop is
byte-identical**. Durable decisions:
1. **Canvas mobile branches key on `w < 720`, matched to the DOM breakpoint.** The contact galaxy now blooms from
   the dev singularity (`w*0.5, ~h*0.55`) and rides its own bloom-reach up to the phone resting spot, instead of
   appearing pre-parked at the top — it emerges from the singularity exactly like desktop. The ch-05 L-159 belly
   sweep (sized off `w`) is skipped entirely on phones, where it read as a small aircraft hanging in the sky rather
   than a shadow blotting it out; the black veil + rear view carry the pass alone. The calm meditator shifts right
   (`0.875w→0.93w`) + a touch down so both legs sit on the bank (the figure height rides `h`, the bank geometry
   rides `w`, so they drift apart on tall viewports).
2. **No automatic hyphenation anywhere.** Dropped `hyphens: auto` from the three justified blocks (Work cards,
   About body, dev-window tooltips). Justify keeps the block edges; splitting words at line ends read badly,
   especially on narrow phones. Real in-sentence dashes are unaffected.
3. **Contact address is a plain string, sign-off is centred.** Removed the decorative `[ … ]` brackets around the
   email (they wrapped onto their own lines on phones and guard nothing — the address is plaintext in the `mailto:`
   href regardless; it's a public contact by design). The `#contact-now` sign-off block (eyebrow + email + Copy +
   hint) now centres under the copy on every width (ID rules out-rank the card's `.alignLeft` edge-pins, which stay
   for the galaxy); on phones the Copy button drops below the full-width address.
4. **Copy accuracy.** Airshow CZ "desetitisíce lidí dole" → "desetitisíce diváků"; ch-05 meditation line to the
   present tense in both languages ("Meditation **has** been… now it **has** more room" / "Meditace **patří**… teď
   **má** víc prostoru") — it's ongoing, not past.
*Why gate on width, not a runtime device check:* the site already draws its mobile DOM layout at 720px; keeping the
canvas seams on the same number means one mental model and a provably-untouched desktop. Verified live over the CDP
mobile harness (390×844) + desktop (1280×800). Gate green (187).

### ADR-032 — Biography fact-check: accurate dates/terminology, a non-chapter era schedule, humbler claims (2026-07-09)
A full fact-check of every claim on the site (Martin's review), reconciled against the sources of truth — his own
health site and his corrections — not memory. Durable decisions:
1. **Terminology: "military jet pilot" (EN) / "pilot proudových letounů" (CZ), never "fighter pilot" / "stíhací
   pilot".** Martin flew jet trainers + the L-159 (advanced *light-combat*), not an air-superiority fighter
   (Gripen/F-16); "fighter" over-claims to ex-colleagues. Applied everywhere incl. `index.html` OG/meta; chapter 02
   eyebrow "Fighters" → "Military jets" / "Proudové stroje".
2. **Dates corrected from the sources.** Illness: diagnosed Jan 2014, remission confirmed by colonoscopy Feb 2016
   (mojecestakezdravi.cz) → era `2014–2016`, dropped the unverifiable "no medication since 2014". Fighters split:
   L-39 `2005–2012`, L-159 `2012–2022` (flown to end of career); service split `2020–2022` / `2022–2026`. About:
   "20 years in the Air Force, 17 flying" (was "20 years a fighter pilot").
3. **Non-chapter era stops (`EXTRA_ERAS`).** The pilot arc needs more year-labels than chapters (L-39 then L-159
   inside one "cruise" chapter; service-end then free-years inside "sunset"). `timeline.activeEra` now merges chapter
   eras with a small `EXTRA_ERAS` list; the L-159 label is synced to the golden unlock ring (climb localT 0.8 =
   pos 2.3 = 23 %), and the "L-159" tag rides with the jet in the climb scene.
4. **Humbler, truthful claims.** "eight builds in five weeks" → "five real apps in about a month" (matches the five
   canvas windows). Dropped "everything public and verifiable on GitHub" (dev-brain + RL-Lab are private) — the
   per-card GitHub links already carry verifiability. Bagram kept to "liaison officer" (self-defining non-flying).
5. **Dev-window interactive layer.** The clickable/hover overlay now ends at 98 % (was 99.5 %, still hover-lit under
   the contact nebula); hover is glow-only (no lift/frame/black shadow); the info popup sits below every window, text
   justified, with an OUTWARD neon glow (a negative box-shadow spread had hidden the glow inside the box).
6. **Crash guard:** `getNebulaLayers` clamps a ring radius to ≥ 0 — a ≈1px (unlaid-out) canvas collapses `unit` and
   `arc()` throws (`IndexSizeError`).
**Deferred:** the dev scene's dark atmospheric edges (the outer cards sit against them) — a scene-composition tweak
for another session. Gate green (187 tests). Model-fit: Opus 4.8 · medium.

---

### ADR-031 — Security-header + DNS hardening pass: green everything that has no downside, leave two grey on purpose (2026-07-08)
Prompted by a Hardenize/Red Sift scan of `svobodamartin.dev`. Verified live state first (DNS = Cloudflare, mail =
Cloudflare Email Routing, web = Vercel DNS-only → Let's Encrypt certs). The durable decisions:
1. **DNS-layer hardening lives in Cloudflare, not the repo.** Added **CAA** (`0 issue "letsencrypt.org"` for Vercel's
   CA + an `iodef` mailto); Cloudflare auto-injects its own CA set (digicert/ssl.com/pki.goog/comodoca) once any CAA
   exists — benign and prevents future breakage. Added **TLS-RPT** (`_smtp._tls` TXT). **DNSSEC** was already on (parent
   `.dev` has a valid DS, algo 13; `dns.google` returns `AD:true`). None of this touches the codebase.
2. **`X-XSS-Protection: 0`, not `1; mode=block`.** The header is deprecated and the legacy auditor could itself
   introduce XS-Leaks in old engines; `0` is the OWASP-recommended value. Real XSS defense is the strict
   `default-src 'none'` CSP. One line in `vercel.json`.
3. **SRI left grey on purpose.** Adding `integrity=` via a Vite plugin is fragile under code-splitting / modulepreload /
   any post-build transform (a drifted hash hard-fails the whole page), for a marginal gain on same-origin assets
   already locked by `script-src 'self'`. Downside > benefit → not worth one green square.
4. **MTA-STS deferred on purpose.** **DANE is already green**, which covers SMTP transport; MTA-STS in `enforce` can
   delay/reject *inbound* mail if the policy drifts from the MX, and needs a hosted `mta-sts.` subdomain — moving parts
   for redundant protection.
5. **HSTS untouched.** The whole **`.dev` TLD is in the browsers' HSTS preload list**, so per-domain `preload`/
   `includeSubDomains` is redundant; Vercel's `max-age=63072000` is already maxed for this domain.
Net: the only grey squares left (SRI, MTA-STS) are deliberate, defensible calls, not unfinished work. Gate green.
Model-fit: Opus 4.8 · low.

---

### ADR-030 — Projects panel: file-served hi-res shots, an ambient nebula, a hover lift-zoom; HUD era on a data-driven schedule (2026-07-08)
Batched with the P-side status-sync of `projects.ts` (the repos are public now → real links + a secondary `GitHub ↗`
per card + build stats refreshed against the live repos + a `strc-check` card). The durable decisions:
1. **Work-panel screenshots are files under `public/shots/`, not inlined data-URLs** — this *reverses* C1's data-URL
   choice. At the resolution a hover-zoom needs to reveal real detail (760 px, was 460), inlining bloated the
   code-split Work chunk to ~1.3 MB (830 KB gzip). Files keep the chunk ~5 KB and load lazily per card, browser-cached.
   `gen-projectshots.mjs` keeps the same CDP+Jimp pipeline, now `getBuffer`→`writeFileSync` into `public/shots/`.
2. **The HUD year label switches on a data-driven schedule** (`chapter.eraFrom` + pure `timeline.activeEra`), not the
   uniform chapter midpoint. With no overrides it exactly reproduces `nearestChapter`'s switch points; an `eraFrom`
   lets a label flip when the scene actually *arrives* (the L-159 leads at 24 %, the sunset lands at 59 %) instead of
   at the mechanical boundary. Pure + unit-tested (3 tests).
3. **The contact-scene nebula is reused as a looping `<video>` (`public/contact-nebula.mp4`)** — both the This-Site
   card's second shot and the panel's ambient backdrop (full-detail, colour-boosted, dimmed) so the negative space
   isn't flat black. Muted autoplay + a mount `play()` fallback; `prefers-reduced-motion` → a still first frame.
   Baked at native **1262 px** (a 640 px source looked blurry upscaled across the ~1120 px backdrop). Required a CSP
   fix: the strict `default-src 'none'` in `vercel.json` needed **`media-src 'self'`** or the browser blocks the video
   in production (flagged by a parallel hardening pass; the dev server has no CSP so it only bites once deployed).
4. **Cards lift + zoom 1.18× on hover**, gated to fine-pointer + ≥760 px (a phone tap never triggers it, and a single
   full-width card never overflows); horizontal gutter ≥2rem + `overflow-x: clip` guarantee no clipping, no scrollbar.
Gate green (187 tests). Model-fit: Opus 4.8 · medium.

---

### ADR-029 — Czech typography conventions + a centered-lede opt-out for the justified body (2026-07-08)
A copy pass surfaced two durable rules, both about the fact that the site's chapter bodies are set `text-align: justify`.
1. **Czech uses the en-dash "–" (with NBSP), English the em-dash "—".** The em-dash is an Anglo convention; the Czech
   norm is the shorter pomlčka. All CZ copy was converted; EN keeps "—". (An over-abundance of em-dashes also reads as
   machine-written to a Czech eye — a second reason to switch.)
2. **Single-letter prepositions/conjunctions (k s v z o u a i) are bound to the following word with a NBSP** so they
   never strand at a line end (standard Czech typography).
3. **A spaced en-dash still stranded at line ends despite the NBSP** — because U+2013 carries Unicode line-break class
   *break-after*, which Blink honours under `justify` even across a following NBSP (the GL glue loses to the BA break).
   NBSP alone therefore can't hold a dash off a line edge. The fix is a global `.nw { white-space: nowrap }` that binds
   a flagged dash into an unbreakable run with its neighbours (`hráče – znaly`). Applied only where a dash actually
   stranded at the reviewed width; the mechanism generalises if more surface at other widths.
4. **`Chapter.centerBody` opts a body out of the justified default into `text-align: center`.** Used only by the intro's
   two-line lede (a short tagline, not a paragraph); every other body stays justified. Data-driven so it's one boolean,
   no per-chapter CSS. Verified live by measuring each card's rendered line-end geometry over CDP in both languages.
   Gate green (184 tests). Model-fit: Opus 4.8 · medium.

---

### ADR-028 — D2.1: self-host the fonts, tighten the CSP, immutable asset cache, CORS + tooltip a11y (2026-07-08)
The post-review hardening batch — the four items D2 flagged as worth doing, done together. The decisions:
1. **The three brand fonts are self-hosted (`@fontsource`), not loaded from the Google Fonts CDN.** This removes the
   *last* third-party runtime dependency: no visitor IP handed to Google (the GDPR angle behind the 2022 German
   "Google Fonts" ruling), no CDN-outage/blocked-origin risk, and it closes the SRI gap a remote stylesheet can't
   (Google serves the CSS dynamically, so a hash never matches). The weight set mirrors the old Google `<link>`
   exactly (Space Grotesk 400/500/600/700, Inter 400/500/600, Chakra Petch 400/500/600) so rendering is unchanged.
   The one real risk is Czech diacritics: each `@fontsource` per-weight file carries `latin-ext` via `unicode-range`,
   so ě/š/č/ř/ž render in the real face — verified by force-loading the glyphs over CDP (`before:false → after:true`
   proves coverage, not just fallback). Imported from `src/fonts.ts` before `index.css` so the faces register first.
2. **With the CDN gone, the CSP tightens to `'self'` for style and font** (both Google origins dropped) — a stricter
   policy that still holds because the fonts now ship from our own origin. Verified: a full scroll under the new CSP
   produced zero violations and zero external font requests.
3. **Hashed build assets get `immutable, max-age=31536000`; the CDN default was `max-age=0, must-revalidate`.**
   Content-hashed files (JS/CSS/woff2 under `/assets/`) never change, so revalidating them every visit was pure
   waste — a real (if modest) repeat-visit win. Vercel does *not* add `immutable` automatically to a Vite build's
   `/assets/*` (confirmed on production), so it's an explicit `vercel.json` rule.
4. **`Access-Control-Allow-Origin` pinned to the site's own origin, replacing Vercel's default `*`.** Cosmetic for
   this threat model — a no-auth, no-cookie public site leaks nothing via a lax CORS policy, and `*` can't even be
   combined with credentials — but it clears the securityheaders.com flag and is semantically correct (no cross-origin
   JS needs to read these assets). **Also:** the dev-window tooltip tagline is now wired to its anchor via
   `aria-describedby` (the stack is left out — a screen reader would read it verbatim every time).
   Deferred as before: re-reading `prefers-reduced-motion` on a mid-session OS toggle (theoretical; cost > benefit).
   Gate green (184 tests). Model-fit: Opus 4.8 · medium = fit (font-subset care + live verification, not creative).

### ADR-027 — D2: pre-launch code + security review — chunk error boundary, modal focus trap, security headers (2026-07-08)
The launch-readiness review (full code, not just a diff), run as a 31-agent ultracode workflow: seven parallel
reviewers across security + correctness dimensions, every finding adversarially verified by two independent lenses
(reproduce + refute) before it counted. The security surface came back **clean** — the two `dangerouslySetInnerHTML`
sinks render only first-party compile-time strings, every external link already carries `rel="noopener noreferrer"`,
no secrets in the bundle or git history, supply chain is three runtime deps. The decisions on what to *change*:
1. **Both code-split islands get an error boundary; a failed chunk never blanks the site.** The canvas world and the
   Work panel are `React.lazy`; with no boundary, a rejected import unmounts the *entire* root — a blank page — which
   defeats the whole design intent that the canvas is decorative and the DOM story stands alone. Two real triggers:
   a flaky mobile fetch, and **deploy skew** (an open tab requests an old hashed chunk after a redeploy; the SPA
   rewrite serves it `index.html`, which fails the module MIME check and rejects the `import()`). One tiny
   `ChunkBoundary` (class component — boundaries have no hook form) wraps both: the world falls back to `null` (the
   dark stage already covers it), the Work panel to a localized "failed to load — reload" alert.
2. **The modal scroll-lock became a counter, not a boolean.** Reusing the preloader's Lenis gate for the dialogs
   meant two independent holders (preloader, an open dialog) could overlap, and a boolean lock let one release steal
   the other's hold. `setScrollLocked` now increments/decrements a count and only drives Lenis on the 0↔1 edges;
   each holder balances its own acquire/release. This also fixed "the story scrolls behind an open dialog"
   (`data-lenis-prevent` stops wheel *inside* the panel, but nothing had stopped the page).
3. **Security headers live in `vercel.json`, and the CSP is tight because the code earns it.** Production served only
   HSTS. The added CSP is `default-src 'none'` with each source enumerated — crucially **no `'unsafe-inline'` for
   scripts or styles**, because the build emits zero inline scripts and the components use zero `style=` string
   attributes (verified in the built `dist/`), so the strict policy actually holds. `img-src` allows `data:` (the
   baked sprites), `style-src`/`font-src` allow the two Google Fonts origins. Plus `nosniff`, `X-Frame-Options:
   DENY` + `frame-ancestors 'none'`, `Referrer-Policy`, `Permissions-Policy` (camera/mic/geo off), `COOP`, and a
   day-long cache for the un-hashed public media (the 2.6 MB GIF was re-fetched every visit). Verified before
   shipping by serving `dist/` locally under the *exact* headers and driving a full scroll headless: zero CSP
   violations, zero console errors.
4. **`vitest` bumped 2.1.9 → 4.1.10 to clear the audit, kept out of the launch-critical path.** All five npm-audit
   findings were dev-toolchain-only (the vitest→vite→esbuild chain, zero visitor exposure), but the major bump is
   clean and low-risk here (pure-logic tests): `npm audit` now reports **0 vulnerabilities**, 180 tests unchanged.
   Verification harnesses (`local/tmp/csp-test-server.mjs`, `cdp-csp-verify.mjs`, `cdp-review-verify.mjs`) are the
   reusable proof that the headers and the a11y fixes actually hold in a real browser. Deferred as taste/post-launch
   calls: self-hosting the fonts (drops the last third-party origin, no SRI possible on a CDN stylesheet) and
   re-reading `prefers-reduced-motion` on mid-session OS toggle.

### ADR-026 — D1: ship L1 — code-split the world, show+copy+mailto contact, mobile-only repositioning, Cloudflare domain+email (2026-07-08)
The launch pass. The decisions:
1. **The canvas world is code-split behind `React.lazy`; React is its own vendor chunk.** The 2D world (six scene
   renderers + all baked sprite/shot/pose/worldMap data) is the heaviest thing on the page and is purely decorative
   (`aria-hidden`), so it's the natural split point. Result: the initial JS drops **720 kB → 62 kB** app shell + 142 kB
   cacheable React vendor; the ~514 kB world fetches during the preloader hold, and the dark stage background covers the
   gap until the first frame. This is the real LCP/TBT lever (the DOM `<h1>`/cards paint without waiting for the world to
   parse). The Work panel was already lazy (C1).
2. **Contact = show the address + a Copy button + `mailto:` — no form, no backend, no GDPR.** Martin's question: is a bare
   `mailto:` a blocker (it opens the visitor's mail client, and does nothing if none is set up)? The answer that keeps the
   no-backend/no-data-collection stance: render the full address as selectable text, keep `mailto:` as the click, and add
   a clipboard Copy button (bilingual, graceful `catch` when the clipboard is blocked). A form service would put a third
   party in the data path — rejected. The address is **`martin@svobodamartin.dev`** (Martin's pick), email light-blue.
3. **Mobile-only repositioning, desktop byte-identical — via a CSS `--ty` var + per-chapter id overrides and `w<720` /
   `aspect<1` branches in the scenes.** The text cards gained an overridable vertical anchor (`--ty`, default `-50%`) so a
   `@media (max-width:719px)` block can drop 01/02/07/09 to the bottom, lift 03/05/06 into the sky — desktop keeps the
   centred default. The canvas scenes each got one mobile branch: `bitcoin` map pushed below the nav, `dev`'s
   `windowLayout(aspect)` drops RL Lab + BrainQuest to the bottom corners in portrait and the GitHub dashboard lifts above
   the HUD, `contact`'s spiral centres + lifts its nucleus into the free space above the bottom-anchored copy. Gotcha
   banked: a CSS var feeding a `calc()` with a px term **must carry a unit** (`--ty:0px`, not `0`) or the whole transform
   is dropped.
4. **Domain + email both on Cloudflare (DNS stays there), not moved to Vercel.** Web: `CNAME → cname.vercel-dns.com` for
   apex + `www`, **proxy OFF (grey cloud)** so Vercel issues its own cert (orange-cloud proxy + Vercel SSL conflict).
   Email: Cloudflare **Email Routing** (free) forwards `martin@svobodamartin.dev` → Martin's personal mailbox — no mail
   server, no data stored. (Sending *from* the address: ADR-101.) *Why:* Martin already runs the domain on
   Cloudflare; both are free records there and web (CNAME) + mail
   (MX) are independent.

### ADR-025 — B5: SEO/social meta + a branded OG image rendered from the site's own DNA; safe-area via `env()`; a11y already carried by C2/C4 (2026-07-08)
The reduced-motion / a11y / SEO / perf pass. The decisions:
1. **The social card is generated, branded, and legible — not a scene screenshot, not a placeholder.** `public/og.png`
   (1200×630) is rendered headless (same CDP pattern as the verification harness) from a self-contained card built in the
   site's own DNA — dark `#06070a`, the amber HUD corner frame, "Martin" in Space Grotesk, and the climbing flight-path
   with one coloured waypoint per era ending in the reticle mark. A raw scene grab has no title text and reads as noise at
   thumbnail size; a designed card is deterministic and on-brand. The same mark ships as `favicon.svg` (scalable) +
   `apple-touch-icon.png` (180). Full OG + Twitter `summary_large_image` tags, `theme-color`, `canonical`, `robots.txt`,
   `sitemap.xml`.
2. **Canonical / OG url / sitemap point to the decided production domain `svobodamartin.dev` before it resolves.** D1
   wires the domain + email; the intended prod URL is a *decision already made* (domain bought), not an invented
   placeholder, so baking it now means D1 flips DNS and the metadata is already correct. The contact email stays the
   `hello@example.com` placeholder until launch (that string rides the domain).
3. **Mobile safe-area is folded into the existing edge offsets via `env(safe-area-inset-*)`.** Each fixed/absolute chrome
   element (nav, skip-link, footer, HUD, scroll-hint) gets `calc(<existing gap> + env(...))`; on desktop the insets are 0
   so nothing moved, on notched phones the chrome clears the cutout. `viewport-fit=cover` lets the world reach under the
   notch. No `100vh` traps exist (the world is one `position:fixed; inset:0` stage), so no `dvh/svh` swap was needed.
4. **A11y + reduced-motion were already Done-criteria met by C2/C4 — B5 audited and confirmed, it didn't rebuild them.**
   Skip-link is the first tab stop, single `<main>`, real `<h1>`/`<h2>` text, labelled `<nav>`, decorative canvas
   `aria-hidden`; reduced motion freezes ambient canvas time to a static per-scroll frame with native scroll and zero
   micro-motion. *Deferred to D1 (not a B5 miss):* the 720 kB main JS chunk (all scene renderers + baked data-URL assets)
   — the real Lighthouse/LCP lever is code-splitting the scenes, which belongs with the production perf pass. Perf
   confirmed healthy here (≤ 7.96 ms/frame every scene, headless CPU).

### ADR-024 — C4: preloader gates the journey, the accent GLIDES with the scene cross-fade, pointer micro-parallax (2026-07-08)
The cohesion/polish pass. The decisions:
1. **A preloader gates scroll on real critical-asset signals.** A dark amber boot gate (wordmark · hairline bar · mono
   `LOADING %`, the HUD's own voice) holds the journey until the three brand fonts have actually loaded (`document.
   fonts.load(...)` per family — `fonts.ready` alone resolves before an unused face even starts fetching), the window
   `load`, and a short minimum hold have all fired. The scroll lock is a **new `scrollStore` channel** (`setScrollLocked`/
   `registerScrollLock`): Lenis owns wheel/touch so `lenis.stop()/start()` IS the lock, and the Preloader additionally
   `preventDefault`s the keyboard scroll keys. A **4 s failsafe** unlocks no matter what, so a wedged font CDN can never
   brick the site. Reduced motion → no sweep, the overlay just stands briefly and leaves. Verified live: real wheel +
   PageDown while it stands leaves `scrollY` at 0; after it leaves the same input scrolls.
2. **The DOM accent is a continuous function of the scene timeline, not a per-chapter step.** The stage `--accent`
   (HUD, tick scale, vignette) used to jump at each chapter boundary while the canvas cross-faded smoothly underneath;
   the 0.6 s CSS colour transitions only *smeared* that step. New pure `accent.ts` (`mixHex` + `accentAt`) samples the
   **same `resolveSceneFrame`** the canvas uses and blends the two theme hexes by the exact cross-fade alpha — so the
   chrome glides in lock-step with the painted hand-over, `enterFade` overrides included. The now-redundant CSS
   transitions were removed (they'd lag the per-frame value). 7 tests.
3. **Micro-interactions ride the existing eased pointer channel — one signal, DOM + canvas.** `CanvasStage` already
   smooths a pointer with a presence scalar; C4 publishes two CSS vars from it (`--par-x/--par-y`, quantised to 0.1 px)
   and the chapter-cards container drifts a few px *against* the pointer, so the text floats a plane above the world the
   scenes already answer. Folded into the same `translate3d` as the B2.3d landing shake. Zero under reduced motion, on
   touch (presence fades out on pointer-up), and at rest. The tick scale gained a matching continuous read: the current
   tick brightens and glows in the (blended) accent as the scroll works through it — "gaining altitude". A shared
   `--ls-eyebrow` token unifies every mono eyebrow's letter-spacing, and a global `a:focus-visible` ring (accent-tinted)
   makes keyboard focus consistent. Frame cost unchanged (contact still ~7.9 ms with the pointer live).

### ADR-023 — C2: bilingual CZ/EN via copy overlays (supersedes ADR-003), a real nav with teleport jumps, finale-gated footer (2026-07-08)
C2 grew the site chrome: nav (🏠 Home · Work · Contact · About · CZ/EN), skip-link, an "About me" dialog, a
GitHub/LinkedIn footer — and, on Martin's call at review, the site went **bilingual**. The decisions:
1. **CZ/EN with a toggle — SUPERSEDES ADR-003 (English only).** Martin's audience is both Czech clients and
   international; the story loses nothing dubbed. Architecture: **EN stays canonical** — every timing/choreography
   field (`enterFade`, `cardFull`, `lateWord`, `workOrder`, window hints) exists exactly once on the EN data; Czech
   rides as **copy overlays keyed by id** (`chapters.cs.ts`, `projects.cs.ts`, one `strings.ts` for UI), merged at
   read time into per-language cached arrays (stable identities — the toggle never re-initializes the canvas, which
   keeps reading the static EN array since it needs no copy). Language persists in `localStorage`, seeds from
   `navigator.language`, drives `<html lang>` + `document.title`. Where content genuinely differs per language it
   lives in the overlay (the Bitcoin article is two DIFFERENT articles: medium.seznam.cz vs medium.com). Register:
   vykání, except the canonical motto "Nevěř — ověřuj."
2. **Nav jumps TELEPORT (`lenis.scrollTo(..., immediate)`)** — the first build glided through all nine scenes and
   Martin killed it: a nav jump is navigation, not storytelling. One `scrollToProgress()` relay in `scrollStore`
   (ScrollProvider registers the Lenis driver) keeps components Lenis-free; the skip-link and About-CTA reuse it.
3. **Dialogs portal to `<body>`** — the nav pill's `backdrop-filter` makes it a **containing block for
   fixed-position descendants** (CSS spec, easy to forget): both panels rendered inside the nav collapsed into the
   pill. `createPortal` is the durable fix, not removing the blur.
4. **Per-language, multi-image project shots; heavy animation stays out of the bundle.** `PROJECT_SHOTS` became
   `Record<id, ProjectShot[]>` — an array per card (images stack vertically), with `id.cs` keys for Czech variants
   (fallback = EN). Stills bake to 460 px data-URL JPEGs; the RL-Lab taxi GIF (2.6 MB, animated) ships as a
   `public/` asset loaded on demand — inlining would have tripled the lazy chunk and data-URLs can't be justified
   for megabyte animations.
5. **The "footer" of a scrollytelling site is the finale.** GitHub + LinkedIn (from `profile.ts`) render
   bottom-right only as the contact chapter settles (fade 97.5→99.5 %, hidden from pointer/tab until visible) — the
   corner stays clean for the whole journey, and LinkedIn stays deliberately quiet until Martin refreshes the
   profile. Work cards additionally carry **real build stats** (`build: {days, commits}` from the GitHub snapshot's
   `buildTimes` — honest distinct-commit-day counts), and Work-panel display order is an explicit `workOrder` field
   because the PROJECTS array order is the dev-scene window-slot contract and must not move.

### ADR-022 — Work section: `projects.ts` as the one Work source of truth, surfaced two ways from the same data (2026-07-08)
C1 formalized the Work items. Before, the same five projects were hard-coded in **three** places (the dev-scene window
metadata, the clickable link overlay, and a dead A2 `chapter.projects` string list). The decisions:
1. **One typed catalog drives everything.** `src/data/projects.ts` (`Project[]`, both eras: 6 pre-Claude + the 5
   Claude-month apps) is the single source. The five apps carry a `window` block (canvas tint/kind/shot/crop hints);
   `DEV_PROJECTS` (filtered + ordered) is consumed by BOTH the canvas (`dev.ts` `DEV_WINDOWS` is now a `.map` of it) and
   the DOM anchors (`DevWindowLinks`). A project's content — name, one-liner, stack, real link — lives once; the render
   is byte-identical to before (verified live). The dead `chapter.projects` field was removed.
2. **Portfolio surfaces in two places, both from the data (Martin's call — the story alone wasn't enough).** The
   original design was "the story IS the portfolio" (only the 5 windows in chapter 08). Martin wanted a real overview of
   *all* work, so: (a) a **Work overview panel** — a modal opened from a quiet nav "Work" trigger (`SiteNav`), listing
   every project with screenshot + tagline + stack chips + live link, grouped by era; (b) **hover/focus detail** on the
   five chapter-08 windows (tagline + stack), same copy. Both read `projects.ts`.
3. **Real screenshots, bundled; the heavy module is code-split.** A new `projectShots.ts` bakes 10 real shots to
   downscaled data-URL JPEGs (`gen-projectshots.mjs`: 7 from disk assets, the 3 Lovable apps captured **live** headless
   over CDP) — the `devShots.ts`/`calmSprites.ts` pattern. The panel + its ~230 KB of shots load only on open
   (`React.lazy`), so the main bundle grew ~2.5 KB. The Bitcoin article (Medium blocks bot capture) renders as a clean
   text card rather than a fake shot.
4. **Two small, load-bearing fixes.** The panel wouldn't wheel-scroll because Lenis owns the global wheel — fixed with
   `data-lenis-prevent` on the overlay (confirmed the installed Lenis honours it). And a fresh headless-Chrome profile
   under `local/tmp/` dropped a vendored extension bundle that broke `eslint .`; `local/` is now in the eslint ignores
   (it is gitignored scratch, never source).

Links were verified live (HTTP status); private repos (ClearFeed, RL Lab, BrainQuest) 404 to the public and carry
`live: false` + a status note — they still render per Martin's "link every repo, publish over time" policy (he'll make
them public later; the shots are also his to refine). Gate green (172 tests). Model-fit: Opus 4.8 · medium (data +
integration + the live-capture pipeline) = fit.

---

### ADR-021 — Contact finale as a breathing spiral galaxy: story-coloured particles and everything painted with dots not lines (2026-07-07)
> **Update (2026-07-08):** the cursor gravitational-wave interaction (point 2 below) was **removed** at Martin's call —
> "the breathing spiral is the experience on its own; the gravity ruins it." The scene now ignores `cfg.pointer`
> entirely (`gravFront`/`WAVE` deleted). Same round unified the card font size site-wide (the pilot-arc titles were
> 5.5rem — too big and inconsistent with the trimmed 08/09 cards; all chapters now share one 2.8rem cap, no
> compact/regular split). Point 2 is kept below as the historical record.

C3 replaced the last placeholder (`contact`, chapter 09 — "Now") with the site's closing world: after the dev city
dissolves, the whole journey settles into one slow, full-screen **spiral galaxy** the visitor sits inside while they
read the CTA. Built to Martin's reference (`local/ode mne/pulsing bottom or end style.jpg`) but taken far past it over
seven live review rounds. The load-bearing decisions:
1. **The colour IS the story, carried by structure not labels.** ~20k particle dots fan into a **two-arm spiral**
   (per-dot twist pre-baked as cos/sin into a `Float32Array`, so the inner loop is pure arithmetic + `fillRect` — the
   only way ~20k dots hold 60 fps), ringed by the palette of the worlds just lived (origin gold → sky amber → calm
   cyan → bitcoin-orange → dev magenta, `storyMix` wheel). A quiet warm nucleus (the amber `#FFB000` through-line) sits
   off-centre RIGHT so the left-aligned card never fights it. The background is a real cosmos: Milky-Way band, breathing
   nebula clouds, drifting speckle + two parallax star layers, and a slow **fly-through dust cluster** (`dust()` — far
   motes are pinpricks, near ones streak past the frame edge) so the whole screen has depth, not a centred object.
2. **The cursor is a gravitational-wave source — the dev scene's "bend the world, don't paint it" carried forward.**
   Two invisible fronts leave the hand half a cycle apart (`gravFront`): one stays **anchored** where it was born and
   finishes its journey behind you, the other **travels** with the cursor — each bends nearby particles outward and
   lights them as it passes. Plus BTC-style depth tilt. The anchor is ephemeral pointer memory (module state, re-sampled
   on cycle wrap), NOT story state — scenes stay pure functions of `(alpha, localT, time, cfg)`.
3. **Nothing in the scene is a drawn line (Martin's steer).** Earlier revs tried a constellation web, inward threads,
   cursor→sun links and radial rays; once the bloom spanned the frame they all read as **wires hanging across the sky**.
   Final rule: dots, glows and displacement only — connection is carried by shared colour and motion, the heartbeat is a
   per-dot brightening front (no ring), the visitor is a soft glow (no links). Cheaper and calmer.
4. **The card moved left, and "much bigger on Vercel" was a composition illusion, not a size bug.** The nucleus holding
   the right of the frame let the card take the left (`align: 'left'` + a data-driven `ctaEyebrow` "+ Get in touch" and a
   mailto-aware `target`). When Martin saw the *deployed* (old, centred, on-black) card as "much bigger," a computed-style
   check proved title/body are byte-identical (57.6 px / 17 px) to the new build — the old **centred 640 px column on
   near-black** just reads larger than the new **512 px column over a galaxy**. Deploying the new version is the fix;
   no font change. Email stays a placeholder until the domain (two strings in `chapters.ts`).

New pure `contactMath.ts` (28 tests: breath/wave/bloom/petal/spiral-glow/dust/gravFront/storyMix). Verified live via the
headless-Chrome CDP harness (canvas + full-page + frame-cost + a computed-style probe against the live Vercel URL). Gate
green (175 tests), ~8 ms/frame headless-CPU (dev-scene class → comfortably inside budget on GPU). Model-fit: 🔥 Fable 5 ·
high (7 revs) + Opus 4.8 (copy/wrap-up). `placeholder.ts` retired — every theme has a real renderer now.

---

### ADR-020 — Dev scene as a diegetic proof-of-work: a Tron/Matrix city on black glass, real project assets baked offline, and a staircase explosion whose motion the story can't skip (2026-07-07)
B3c built chapter 08 (`dev` — "Solo developer") as the site's climax: the Claude-Code month, where the five real apps
are the point. Eleven review rounds with Martin (reference-driven: `local/ode mne/solodev/tron*.{jpg,png}`,
`brainquest.png`, `github-stats.json`, each repo's README hero). The load-bearing decisions:
1. **The proof is real, not evoked.** Each project window shows the app's actual README hero shot; RL Lab plays two
   trained-agent GIFs (Lunar Lander + Breakout); BrainQuest runs a living knowledge-graph traced from Martin's own
   screenshot. All are **baked offline into data-URL sprites / JPEG filmstrips** (`devShots.ts`, `devAnims.ts` via
   `gen-devshots.mjs` / `gen-devanims.mjs`) and decoded lazily in the browser — the `calmSprites`/`worldMap` pattern,
   so the runtime stays image-free and Node-importable for tests. The GitHub numbers ride the scene **diegetically**
   (a dashboard built from the static `github-stats.json` snapshot, amber `#FFB000` through-line), not as another card.
2. **The glass mirror is a self-blit, and the gravity wave is an invisible pixel-warp — never re-drawn, never coloured.**
   The reflection re-blits the finished upper half of the frame, flipped + faded (pixel-exact, ~2 drawImages); windows
   carry their own scratch-canvas reflections that inherit the flight's mirror state and only appear once low enough to
   land on the glass. Touchdown fires a **spacetime ripple that re-samples the already-painted background through an
   expanding annulus scaled outward** (the old screensaver warp) — Martin's explicit steer: bend the world, don't paint
   rings.
3. **The explosion is a STAIRCASE so the story owns the motion.** Five cards launch on five scroll steps and all touch
   down together at 100 %, each position a clean fraction at every step (`windowSpawn` linear-per-leg, unit-tested to
   Martin's 1/5 · 2/5+1/4 · … table). This fixed two problems at once: a one-step spawn was too fast to read the
   per-card 180°-per-step mirror cartwheel, and a mid-flight landing window was thin enough to scrub past — landing at
   the scroll's end means the waves fire reliably, forward and back. Beats are tuned to the **rounded HUD %** (the
   readout is the source of truth, ADR-019 lesson): landings + waves live inside "95", copy snaps full at "96".
4. **Clickable windows are a DOM layer over the canvas, mirroring its geometry.** `DevWindowLinks` lays real `<a>`
   anchors over the five painted windows (positions from `devMath.windowLayout`, widths as CSS `min(vw,vh)` fractions —
   no per-frame JS), giving cursor/focus/hover-glow + outbound links. It is the C1 Work-section's data made tangible
   early; C1 will formalize it into `src/data/projects.ts` and both layers will read from there.
5. **Chapter 09 (contact) added now as a data + DOM placeholder.** The approved copy v2.5 rewrote every chapter's body
   and added `09 — NOW` ("The next world could be yours.", email CTA + hint). It renders over the shared placeholder
   world; the real particle-field contact scene is C3. Adding it re-scaled the global HUD % (10→11 chapters) but scenes
   are timed in local `t`, so nothing visual shifted — only the % labels moved. **The globe (B4) is parked** (Martin:
   likely unneeded), so the visual build is effectively complete bar the contact finale.

### ADR-019 — Bitcoin as a living 3D valley: a scroll-driven genesis impulse, a bundled world map, and an engine-wide pointer channel (2026-07-07)
B3b built chapter 07 (`bitcoin` — "Bitcoin rabbit hole") not as a coin but as a **living network world**: a dense
wireframe data-valley (one perspective projection in `bitcoinMath.ts`) under a dot-matrix **world map** that seethes
with transactions, a peer **network** whose node icons are tiered by real connection count, and — Martin's central
ask — something **pulsing and reactive to the mouse**. Sixteen review rounds; the load-bearing decisions:
1. **The scene has NO central object.** Early cuts placed a glowing ₿ coin, then a ₿ chip (traced from the official
   logo). Martin rejected both — a coin "is a lure toward money, away from the technology," and any logo is a lure.
   The epicentre is now **pure energy**: at 87 % a **genesis impulse** strikes the valley centre (a translucent,
   round-ended bolt), and everything radiates from that. The lesson: for a philosophy-first subject, resist the
   obvious brand mark; let the *behaviour* carry the meaning.
2. **The story is a scroll-driven WAVE, not a per-node timeline.** `storyWaveR(t)` is the impact front's world radius,
   linear in scroll across 87→89 %; `nodeLit(dist, t)` lights a peer the instant the front reaches it, and the same
   front lifts a crest + trailing trough into the terrain (`waveBand` with tunable half-width). Terrain deformation,
   node ignition and edge reveal are ONE function of the wave — scrub-safe, reversible, and self-synchronising (no
   drift between "the ground bulges" and "the node wakes").
3. **A pointer channel added to the engine, presence-smoothed, opt-in per scene.** `SceneConfig.pointer = {x,y,a}` is
   eased in `CanvasStage` (position lerp + presence `a` that fades in on first move, out on leave/blur/touch-lift, 0
   under reduced motion). Scenes stay pure; the smoothing + lifecycle live once in the engine. Bitcoin uses it for a
   true-3D camera parallax, a terrain swell under the cursor, and orange "you are a node" links — but only *after* the
   impulse lands (`pointer.a` gated by the story), so the arrival is bare mountains with no interactivity.
4. **Generated data, baked offline, kept out of the runtime hot path.** `worldMap.ts` is a 256×112 land mask sampled
   from a NASA-derived equirectangular image (`gen-worldmap.mjs`); the ~8 900 static land dots are further baked into a
   per-viewport canvas layer at render time (cache keyed to the pointer-free horizon so a hover never rebuilds it),
   with only a sparse live subset shimmering on top. The map "breathes" on its own clock (a time-based brightness
   swell), never on scroll.
5. **Physics belongs to matter, not to light.** First-cut transaction lights used ballistic/eased travel; Martin
   correctly flagged that electromagnetic signalling has no such physics. Every travelling light — map arcs, city
   feeders, mesh edges — now moves at **constant pixel/world speed regardless of segment length and runs both
   directions**, so a short hop flies exactly as fast as an ocean crossing. Node **tiers follow designated hubs**
   (every 12th core peer gets 7 links, others 2, periphery 1) so the big circular icons sit on genuinely
   high-degree nodes, not on chance.

Cards gained two data-driven fields used here and reusable later: `cta` (a real outbound link under the body — the
Medium intro / his healing site) and `lateWord` (a title word that fades in on its own scroll cue — "Bitcoin"
appears exactly when the HUD's *rounded* % flips to 88). Bodies are set justified. Gate green throughout (122 tests,
+23 in `bitcoinMath.test.ts`). Verified live frame-by-frame via the frame sink at every % of the choreography.

---

### ADR-018 — The healing lake: scroll choreographed in global %, photo figures as bundled bitmaps, and physics-first water (2026-07-07)
B3a built chapter 06 (`calm` — "Selfhealing") as a still pre-dawn lake, from Martin's own mojecestakezdravi.cz
motifs: a stepping-stone path ("krok za krokem") from a near bank to a small tree island, the tree flowering as the
path arrives, an aurora, drifting dandelion seeds, fireflies, and a seated meditator from his photo. Ten review
rounds shaped it; five decisions are load-bearing (renderer `calm.ts` + pure `calmMath.ts`, unit-tested where pure):
1. **The story is choreographed in GLOBAL scroll % (the HUD readout), not chapter-local `t`.** Martin directs by the
   on-screen %; a scene's `t` is `pos − chapterIndex`, and `pos = frac·(count−1)`, so global % ≈ `pos/(count−1)`. The
   mismatch cost a full round (his "72 %" was my `t≈0.75`). Marks now derive from % and are converted once:
   `enterFade` on the *incoming* chapter is expressed in the predecessor's local-`t`, and the sunset→calm hand-over is
   tuned so the lit airfield **dims to black by ~73 % global** (a `handoff = 1 − smoothstep(0.98,1.05, tRaw)` applied
   to every light channel *and* a night veil, because tRaw only passes ~1 inside that cross-fade). The aurora lives
   76→79→83 % (rise/fall envelopes), the opposite arc to the tree's growth+bloom; the card holds full until 83 %; the
   next scene may enter only at 84 % (`bitcoin.enterFade`).
2. **Martin's photo figures are bundled as PIXEL-EXACT bitmaps — a deliberate exception to the B2.2 "runtime is pure
   vector" rule (ADR-013).** Repeated attempts to *trace* the meditator into a polygon always broke the lower body
   (the photo's rock ledge merged into the crossed legs → spiky base, uneven knees). So `make-meditator-sprites.mjs`
   flood-fills the figure out of the photo (keeping its own soft AA edge + original RGB) and inlines it as a data-URL
   PNG in `calmSprites.ts` — no network fetch, bundle self-contained. The renderer decodes it lazily (browser-only, so
   `calm.ts` stays importable by the Node math tests) and `drawImage`s it. Cost: ~+22 KB gzipped, accepted for
   fidelity to a real person in a scene *about* that person.
3. **The card can hold at full strength across a window, not peak at the chapter centre.** New data-driven
   `chapter.cardFull` + `cardOpacityWindowed(pos, i, [a,b])` (pure, tested) keeps the Selfhealing text fully lit from
   the lake settling (~76.5 %) until the tree stands in full bloom (83 %), easing out by 84 % — the words stay with the
   scene's whole arc instead of fading as the reader is still reading.
4. **Water disturbances are one dispersive physics model, shared by stone-drops and ambient rain.** `rippleTrainAt(dt)`
   emits a *train* of rings: the leading ring launches first and fastest, decelerates as it spreads, and its amplitude
   falls off ~`1/r`; trailing rings follow on a delay, stay tighter, thin out, and die sooner. Both a stone landing
   (`rippleTrain(i, t)`) and the idle raindrops read the same function, so every ripple obeys the same physics. The
   surface also carries a slow multi-band "tremble" and the reflections/light-column breathe — the lake is never a
   frozen mirror (all `time`-gated → still under reduced motion).
5. **Layered translucent water tints fade in on vertical gradients, never on hard seams.** Three colour bands
   (warm teal / deep blue / aqua) drift over one another with wavy edges at different speeds; each is filled with a
   top→down gradient anchored on its seam so the colour *arrives* gradually — a churning, multi-hued surface with no
   readable colour line. The tree is a depth-7 recursive build whose fine outer branches extend (and then blossom) only
   once the path arrives; its base structure is mirrored, softened, into the lake.

### ADR-017 — The sunset landing is a glidepath POV: a warped-depth projection, a black-blink flythrough, and one shared shake source (2026-07-07)
Chapter 05's sunset was rebuilt from a side-on landing into a **first-person approach**: the camera sits far back and
high on the extended centreline, looking down the runway, and the L-159 flies *through* the camera and recedes onto
the threshold. It's a scene of pure projection maths, and four decisions carry it (all in `skyMath.ts` + `sunset.ts`,
unit-tested where they're pure):
1. **One warped-depth projection owns the whole ground plane.** `landingDepth(s) = max(s, 0.004)^0.72` maps a single
   along-runway station `s` (observer→threshold gap = 1 unit) to screen size and drop-below-horizon; every object,
   marking, light and the rolling jet reads `yAt`/`xAt`/`spanAt`/`halfW` off it, so they stay mutually consistent at
   any distance. The exponent < 1 is a deliberate wide-angle cheat so the far half of the runway (and the stopped jet)
   stay readable. The low `max` floor matters: it must not clamp the just-past-the-camera jet, which has to project
   across the whole screen.
2. **The flythrough is a black BLINK, then only shrinking — no on-screen motion.** `landingPov(t)` runs the approach
   on `tau^1.77` (the jet leaves the camera slowly, so the silhouette fills the screen as the blink lifts, then most
   of the shrink happens over the next few ticks). Because the camera IS on the glide line and the line ends on the
   piano keys, the airborne jet is pinned to screen-centre-over-threshold and *only scales down* — no lateral drift,
   which reads as "flying straight at the aim point" (Martin: žádné skoky, jen zmenšování). The belly→tail-on view
   swap hides entirely inside the full-black window, exactly like the climb's cloud-punch hides its world swap.
3. **Touchdown is an EVENT, not a C1 seam.** The brakes bite at the wheels (`BRAKE_BITE = 0.45` of approach speed),
   then a cubic eases that reduced speed monotonically to a dead stop at the runway's physical half — the tests now
   assert the roll starts noticeably slower than the approach ends (a felt touchdown) rather than velocity-matching.
4. **The camera shake is ONE source, shared by canvas and DOM.** `landingShake(t, time)` (envelope strictly inside
   67–68 %, killed before the HUD readout can round up to "68 %") drives both the canvas transform in `sunset.ts` and
   two CSS variables the engine writes each frame, so the chapter text rocks with the world. Reduced motion zeroes it.
Also here: the far ridge runs full-width and only *dips* through the sun's lane (`laneDip`) so the disc sets **behind**
the last hill layer; every horizon town's base is evaluated from a terrain surface function so nothing floats; the
overhead-pass belly is `drawL159Belly`, the gear-down rear (with painted 44° flaps welded to the measured wing
underside) is `drawL159Rear`. Extends ADR-016 (`L159_REAR_GEAR` was baked there for this) and ADR-012 (`tRaw`).

### ADR-016 — Aerobatics from a multi-view pose set (not one silhouette rotated); roll = a real elevation ladder; the display runs on unclamped progress; a scene may set its own enter-fade (2026-07-06)
The airshow two-ship (chapter 05) flies a full **opposing display** — head-on entry with a roll each, a huge
mirrored loop (foot on the runway line, top near the sky's ceiling), a wingover reversal, a second low pass,
then a rolling farewell climb streaming flares. It reads as a real aircraft rolling and looping because the jet
is no longer one side silhouette spun in-plane. Five decisions are load-bearing:
1. **A rolling aircraft is drawn from a MULTI-VIEW pose set, not one silhouette flipped/rotated.** Martin's
   ANIMACE render pack (`local/ode mne/animace/`) is a 5×7 grid — camera elevation {0, ±45, ±90} × azimuth
   {0…180} — traced offline (`local/tmp/trace6.mjs` + `gen-sil6.mjs`) to `src/canvas/scenes/sky/l159poses.ts`
   (GENERATED; kept OUT of `silhouettes.ts`). The gear was un-retractable in the viewer, so it's erased per pose
   with tight `erase` rects (repaired against the `skin` renders, iterated on Martin's marked-up montage); the
   hand-orbited camera drifts a few %, so every frame is re-scaled to its Az column's el-0 width (horizontal
   extent depends on azimuth only) in units of the side-view LENGTH — so `size` means aircraft length for every
   pose and relative view sizes stay true. Az-90 frames anchor on the nose-tip (the roll axis) so the el ladder
   rolls without bobbing. Gear-ON tail views (`L159_REAR_GEAR`) are kept for the B2.3d landing.
2. **A continuous roll maps onto the elevation ladder — real belly views, no faked far half.** `poseFold(bank)`
   returns a continuous camera elevation + a `flipY`: one full roll walks side → below → inverted → above → side,
   every quarter on real traced geometry (supersedes the B2.2 `rollFrame`, which mirrored the top frames to fake
   the bottom). The painter shows the NEAREST ladder frame and, on a step change, dissolves the OLD frame over the
   new for ~130 ms of ambient time — so a parked scroll always rests on ONE clean pose, never a translucent
   in-between (Martin's 52/59/61 % "two ghosted poses" catch), and the flat fill can't over-darken.
3. **The whole choreography is one pure function, unit-tested — position/heading/roll/flare from scroll t.**
   `opposingDisplay(t, w, h)` returns jet A's full state; jet B is its pixel mirror. Because the pair flies the
   same script mirrored, "normal attitude while flying left" is the *flipped* pose (bank ≈ π), which is why the
   half-rolls that bring them upright for the low passes fold to `flipY`. Tests assert mirror symmetry, the three
   centreline meetings, completed vykruts, and the ±attitude at each pass.
4. **The display runs on the airshow's UNCLAMPED progress (`tRaw`), not the chapter's clamped t.** Once the
   chapter's own t saturates at 1 the jets would freeze and hang in a corner waiting for the hand-over (Martin's
   catch); driving the figure on `cfg.tRaw` lets the farewell climb continue past 1 and the pair leaves the frame
   at full speed while the scene still owns it. Flares carry each spark's own ballistic trajectory (velocity at
   its ejection instant, drag bleed, gravity) and are clamped to touch down on the RUNWAY, never the crowd.
5. **A scene can override where the NEXT scene fades in over it (`enterFade` on the chapter).** Default is the
   `[0.3, 0.7]` window; the sunset landing sets `[0.76, 0.97]` so it holds back until the airshow pair has flown
   clean off and the flares have dropped — i.e. it only starts appearing at ~64 % of the whole scroll. *Why:* a
   data-driven per-scene handover point keeps the story beats (aerobatics finish → flares fall → landing) in
   order without a special case in the timeline resolver, and the same `enterFade` will carry into the B2.3d
   sunset rebuild untouched. Extends ADR-012 (`tRaw` continuity) and ADR-013 (scratch-canvas layer compositing).

### ADR-015 — Airshow as a major airbase; crop-enabled sheet tracer; static-display fleet keeps its resting rotors; landmark towns grounded to the horizon (2026-07-06)
The airshow scene (chapter 05) was rebuilt from an aeroclub strip into a **Čáslav-class major airbase** seen from
the crowd line: a hazy two-ridge hill horizon, hardened-shelter humps, a five-hangar line, the **Čáslav control
tower** (tapering shaft, flared two-deck cab, balcony rails, antenna masts) with its ops building, an apron
**full of organic static display** across a marked runway + taxiway (yellow line + connectors + windsock), and a
crowd at **tens-of-thousands scale** (six depth rows, marquee tents, flags, camera flashes). The two-ship display
(entry → loop → exit, colored smoke) is unchanged. Four decisions are load-bearing:
1. **The offline tracer gained a `crop` rect so one silhouette SHEET yields many craft** (`local/tmp/trace5.mjs`,
   jobs in `trace5-jobs.json`, baked via `node local/tmp/gen-sil5.mjs`). Extends the ADR-014 pipeline; a `fill`
   band (mirror of `erase`) repairs watermark holes before the boundary walk. From `heloes side.jpg` +
   `mil jet mix.jpg` + front-view vectors: `f18front`, `rafalefront`, `f35front`, `f35park`, `chinook`, `uh1`.
2. **A static-display craft is traced AS-IS and keeps its resting rotor blades — never spin a procedural rotor
   over it.** The opposite of ADR-014's flying rotors: parked helicopters (chinook, uh1) only ever sit, so their
   traced blades are correct and a procedural spin would be wrong. Bad traces are dropped from the bake, not
   shipped damaged (su24park + blackhawk had watermark scars; v22 + c130 lacked wheels — kept in the JSON for a
   future retrace, excluded from `SILHOUETTES`).
3. **Parked aircraft sit by their silhouette's own ground reach, not a shared magic number.** `groundReach(kind)`
   caches the max y of ring 0 (procedural-gear jets use a fixed `JET_GEAR_REACH`), so every kind's wheels land
   exactly on the stand regardless of how its trace was centred — a mixed static line stays level.
4. **A distant landmark silhouette must run its feet down PAST the horizon line, and reads best framed in a gap
   between nearer buildings.** Čáslav (the Gothic tower of St. Peter & Paul) and Kutná Hora (St. Barbara's three
   concave tent roofs + the Jesuit onion dome, per `kutna hora silueta.jpg`) sit tiny and hazy on the far hills;
   Martin's review drove them *smaller, more distant, grounded* (base at h·0.7215, under the grass line, so no
   town floats) and *framed between two hangars each* (the hangar line was re-spaced to open a gap around each
   town). *Why:* a venue that reads as Martin's real home base, a trace pipeline that scales to whole reference
   sheets, and honest omission over shipping a broken silhouette. Extends ADR-014.

### ADR-014 — Bagram as a lived-in airbase; procedural rotors carry no static blade; offline Node tracer (2026-07-06)
The desert scene (chapter 04) was rebuilt from Martin's Bagram photos into a **30k-person airbase seen from the
ground**: two towering Hindu-Kush ranges with **snow caps**, a runway on the horizon with a **C-17 lifting off**
right of the tower as the scene opens (gone right; a slower Apache pair drifts in from the left; the Mi-17
transport pair enters as the Apaches near the tower), a **tent city** of barrel-vaulted rows, clamshell hangars,
a control tower, a **taxiway + apron pads** full of parked aircraft (a dense nose-on F-16 flightline behind a
side-profile row, C-17s towering among them), and the **perimeter up close** — concrete T-wall runs with guard
towers + concertina alternating with chain-link. Three rules emerged from Martin's review rounds and are
load-bearing:
1. **A procedural rotor must never carry a permanent static blade.** An always-drawn blade laid under a spinning
   one reads as a *stopped* rotor (Martin caught it on both the Apache main rotor and, via a stale bake, the
   Mi-17). The fix: the main rotor is a blur lens + **two blade pairs 90° out of phase** (one strong, one faint);
   the tail rotor (disc faces camera in side view) is a faint disc + **N blades spinning in the screen plane**
   around the traced hub. At `time` 0 (reduced motion / parked craft) both rest crossed like a real stopped
   rotor. The static blades were **erased from the traces** so nothing is doubled. Shared helpers `mainRotor` /
   `tailRotor` dress both the Apache (4-blade tail) and Mi-17 (3-blade tail).
2. **A stepped snow-line must be an opaque, pre-mixed fill clipped along a wavy edge — never a translucent pass.**
   Painting snow translucent over rock double-paints where the two ridge seeds overlap and stripes visible alpha
   bands across the taller face (Martin's "bílý pruh"). Each snow step is a colour **pre-mixed toward the rock**
   (opaque), and its clip runs along a gentle sine wave at its own phase, so three steps read as one soft,
   organic transition.
3. **The silhouette tracer moved off the browser into an offline Node/jimp pipeline** (`local/tmp/trace4.mjs`,
   jobs in `trace4-jobs.json`, baked via `node local/tmp/gen-sil4.mjs`). Same algorithm as ADR-013 (colour-key →
   boundary walk → Douglas-Peucker → normalize) plus a `mirror` flag and rectangular `erase` bands to cut
   spinning rotor blades out of a source before tracing. Reproducible without the dev server; f16park / f16front
   / c17front / c17side added, apache + mi17 re-traced blade-free. *Also:* the preview screenshot channel wedged
   mid-session, so verification ran through a **dev-only frame sink** — the page POSTs `canvas.toDataURL()` to a
   tiny local `http` receiver (`local/tmp/framesink.mjs`) that writes PNGs to `local/tmp`, driven by the same
   `window.__paintFrame` hook. *Why:* real geometry + a base that reads as *lived in* (Martin's standing
   constraint), correct motion cues, and a trace pipeline that survives the browser channel breaking. Extends
   ADR-013.

### ADR-013 — Real aircraft as baked vector silhouettes; layered cockpits composited, not alpha-thresholded (2026-07-06)
Every aircraft is a **real silhouette traced from Martin's reference pack** (`local/ode mne/siluety/`) and baked
to `src/canvas/scenes/sky/silhouettes.ts` (generated — regenerate with `node local/tmp/gen-sil3.mjs`): browser-
assisted contour extraction on the dev server (`/@fs/` image → per-photo colour keying → connected components →
pixel-edge boundary walk → Douglas-Peucker with a closed-ring split), normalized (nose +x, y down, x-extent = 1,
bbox-centred). **The runtime stays pure vector — no images load in the app.** Rings: 0 = outer, later = holes
(canopy) or detached parts, filled `evenodd`. The L-159 stores render is split into **body + canopy glass +
seats** so a real glass cockpit layers over the L-39 / clean L-159 too; the ultralight is hand-authored (its 3/4
photos would not key); the Mi-17 rotor is fully procedural (overhangs the unit box).
Two rules emerged from Martin's review and are load-bearing:
1. **A fading craft that layers parts (glass, seats, rotor, separate wing) must be composited, not painted
   layer-by-layer with an alpha threshold.** Translucent layers accumulate opacity where they overlap (the seats
   read darker than the body mid-dissolve — Martin caught it). The earlier fix (skip the cockpit below 0.85
   alpha) created a visible "silhouette first, cockpit pops on a beat later" step. Real fix: paint the craft
   **opaque on a scratch canvas and stamp it down once** at the craft's alpha (`drawAircraft`, `LAYERED` set) —
   cockpit present from the first translucent frame, whole aircraft dissolves as one image.
2. **A donor cockpit sunk into a different fuselage needs a body-colour fairing at its aft cut**, not a raw
   overlay: the L-159 glass ends in a vertical edge that the low L-39/clean-L-159 spine doesn't continue, leaving
   a step against the sky ("schod"). A small `turtledeck` quadratic sweeps the glass onto the spine, and the
   seats are clipped to the glass so no sliver pokes past the windscreen as a dark speck.
*Also:* the green cockpit HUD **snaps on at full intensity** the instant the L-159 unlock fires at the top of the
climb (no fade — an instrument power-up) and rides centred through the cruise; the L-39→L-159 swap moved earlier
(climb top-out) so the modern jet gets a long level run before the one-circle fight. *Why:* real geometry over
free-hand shapes (Martin's standing constraint), and correct compositing so cross-fades read clean. Roll-animation
frames are traced + parked (`L159_ROLL`, `rollFrame`) for the airshow vykrut once the site stands. Extends ADR-012.

### ADR-012 — Sky family: one renderer, sub-mood dispatch, and cross-scene continuity via a shared arc + `tRaw` (2026-07-06)
The whole pilot arc (chapters 01–05) is **one registry entry** (`renderSky`) that dispatches on `cfg.sky` to
five scene modules under `src/canvas/scenes/sky/` (climb / cruise / desert / airshow / sunset), each pure. Story
beats that must be physically right are **pure, unit-tested math** in `skyMath.ts` (graduation ladder, cloud-punch
white-out, one-circle-fight helix, landing pose) — 17 tests. Two structural rules emerged from Martin's live
review and are now load-bearing:
1. **Ambient world motion must not freeze at a cross-fade.** The scene timeline exposes **`tRaw`** — `localT`
   left *unclamped*, continuous across a run's window edges — alongside the clamped `localT`. Story beats use
   `localT`; anything that streams (the cloud sea's drift) uses `tRaw`, so during a hand-over both scenes paint
   the *same* moving world instead of one frozen copy doubling the other. Adjacent windows advance at equal rate,
   so a shared field (climb↔cruise sea) stays phase-continuous. (`SceneSlot.tRaw`, `SceneConfig.tRaw`.)
2. **One object spanning many scenes = one shared function of global position, not per-scene state.** The section
   sun is `sunArc(pos)` (piecewise waypoints, unit-tested continuous + strictly monotone); all five scenes
   evaluate it at `winStart + tRaw`, so the sun glides through every seam with no freeze and no ghost. Same
   principle retired the earlier "hold the hand-over point" hack.
*Also:* sprite/colour caches that receive scroll-mixed colours must **quantize keys** (and clamp green ≤ max(r,b)
— nothing in the sky is green) or they grow unbounded and tint grey clouds sage. *Why:* keeps renderers pure and
data-driven for L2 reuse while making multi-scene continuity provably correct rather than eyeballed. Extends
ADR-010.

### ADR-011 — Domain: svobodamartin.dev (2026-07-05)
Martin bought **svobodamartin.dev** ("prozatím"); `svobodamartin.ai` is available but expensive — deferred.
Production deploy + the contact email (site is email-only) ride on this domain, wired at D1. *Why:* unblocks
the launch checklist early; `.dev` fits the builder positioning. Supersedes the "domain TBD" half of ADR-005.

### ADR-010 — Canvas world: one stage, theme registry, scene runs with cross-fades (2026-07-05)
The visual world is **one fixed 2D `<canvas>`** (`src/canvas/CanvasStage.tsx`): a single rAF loop reads
`scrollProgress` imperatively from the store (zero React re-renders per frame), DPR-capped at 2, rebuilds on
resize, pauses when the tab is hidden, and under `prefers-reduced-motion` freezes ambient time + repaints only
when scroll moves. Scenes are **pure, framework-free renderers** `render(ctx, alpha, localT, time, cfg)`
dispatched via the total **`Record<Theme, Renderer>`** registry (`src/canvas/registry.ts`) — a new visual kind
is one entry, and a missing entry is a compile error. Chapters group into **scene runs** (contiguous same
theme; `sky` splits per sub-mood) with a smoothstep **cross-fade at 0.3–0.7 of a boundary chapter** and a
`localT` window reaching ±0.5 chapter beyond the run — pure, unit-tested math in `src/canvas/sceneTimeline.ts`.
The shared toolkit (`src/canvas/toolkit.ts`) keeps particles **deterministic** (seeded hash, ambient time only
for twinkle) so scrubbing is exact. *Why:* honors the L1→L2 seam (renderers reusable as the 3D fallback), keeps
story motion scroll-derived per ADR-009, and makes B2/B3 pure content work. *Layer-order lesson (B1):* light
effects must be occluded by geometry via **draw order** (e.g. crepuscular rays painted before the ridges while
the sun is behind them), never by alpha thresholds.

### ADR-009 — Timeline contract: track = N×110vh, story derived from `scrollProgress` (2026-07-05)
The story's shape is locked to the data + one number. Scroll-track height = **`N × 110vh`** (`N` = chapter
count); the pure `resolveTimeline(progress, count)` maps `scrollProgress` → `{ index, localT }`, and cards fade
by smoothstep distance from their center (`cardOpacity`). All of it lives in **`src/timeline.ts`** (framework-free,
unit-tested), so adding/reordering a chapter is one object in `chapters.ts` with zero render-code edits (proven
live at A2). *Why:* keeps `scrollProgress` the single source of truth and the math reusable by the L2 renderer;
no wall-clock story animation, so scrub stays perfect. Per-chapter accent comes from a data `THEME_ACCENT` map.

### ADR-008 — Deploy pipeline: Vercel, moving to GitHub-linked auto-deploy (2026-07-05)
A1 proved the pipeline with a one-off **Vercel CLI** deploy (project `martin-website`, live at
`martin-website-beta.vercel.app`). Going forward the site deploys via **GitHub → Vercel** integration: push to
`github.com/Martin8O/Website` auto-builds and deploys, so no more manual CLI. Repo stays private (ADR-005).
*Why:* Martin's preferred flow — Git is the single source of truth and every commit ships itself; CLI stays only
as a fallback. *Note:* Vercel's auto project-name derivation hit a `---` validation error, fixed with an
explicit `martin-website` name.

### ADR-007 — Visuals are original + far richer than the demo (2026-07-05)
The demo (`local/ode mne/martin-journey.html`) is a **structural + content reference, NOT a visual ceiling.**
Theme environments are built original and much richer/more beautiful (layered depth, particles, atmosphere,
light), iterated live in the browser until they "wow." *Why:* Martin wants far more than the demo's basic
sketch; the visuals are the product's heart, so the model budget concentrates in Phase B.

### ADR-006 — Globe ships in L1, built alongside the site (2026-07-05) — ⚠️ SUPERSEDED, NEVER BUILT
> **Reversed by ADR-018 (2026-07-07): "The globe (B4) is parked (Martin: likely unneeded)."** It was never
> built — `react-globe.gl` was never installed (verified: 0 hits in `package.json` / `package-lock.json`).
> **There is no globe on the site and there never was.** The Bitcoin scene's flat dot-matrix world map
> (`canvas/scenes/worldMap.ts`) is a different, unrelated thing. Kept here as the record of a decision we
> reversed; the paragraph below describes a plan, not the site. *(Flagged 2026-07-17 — the stale claim had
> survived in `CLAUDE.md` and was about to be repeated in award submissions.)*

The interactive globe (travel arcs grow on scroll, visited countries glow) ships in **L1**, not deferred to L2.
Implemented as an isolated **`react-globe.gl`** widget (pulls `three` — self-contained, does NOT trigger the
whole-site R3F rewrite) with a **2D `d3-geo`** fallback for reduced-motion. Data-driven `places.ts` seeded with
known places (airshow CZ/SK/RO/UK/SE; Bagram); Martin adds Buddhist-travel places later. *Why:* Martin wants it
from the start; it's data-driven + reads the same `scrollProgress`, so it slots in cleanly and de-risks L2.

### ADR-005 — Repo private for now; domain deferred (2026-07-05)
Repo stays private during development; we decide public visibility at launch. Domain is TBD — build on a Vercel
subdomain so nothing is blocked; pick the real domain before public launch (candidates in
`local/domain-brainstorm.md`). *Why:* no reason to commit to either early; keeps momentum.

### ADR-004 — Contact = email only; no donation button (2026-07-05)
The only contact channel is a single email (the bracketed `[ email ]` in the pulsing finale). GitHub + LinkedIn
are profile/proof links (footer/cards), not contact channels. No buy-me-a-coffee/tips anywhere on this site.
*Why:* one punchy channel is clearer + more efficient for client comms; a donation ask reads cheap on a personal
portfolio. Tips belong only to Martin's *other* projects (a separate masterplan item).

### ADR-003 — Site language: English only (2026-07-05)
All user-facing copy is English; the data shape is EN-only (no `{cs,en}`, no i18n library). *Why:* the audience
is international clients/peers; bilingual scaffolding would add cost for no gain. (Chat with Martin stays Czech —
unrelated.) *Cost:* going bilingual later would be a real retrofit — accepted.

### ADR-002 — Build path: L1 (2D) first → L2 (3D) later (2026-07-05)
**⤷ Partly superseded by ADR-056 (2026-07-15):** L1 shipped and grew an additive 3D layer (the hybrid); the full
"L2" fly-through is now formally retired — the hybrid is the target state, not a stepping stone.
Ship a production-grade 2D scrollytelling site first, then upgrade to an R3F 3D fly-through as an *additive*
layer. *Why:* the demo already proves L1; going live fast de-risks and gives real feedback; the data-driven +
single-`scrollProgress` architecture makes L2 an upgrade, not a rewrite. *Alternative rejected:* commit to L2
now (weeks before anything is live, more risk).

### ADR-001 — Stack: Vite + React + TS, CSS Modules (no Tailwind), Lenis, canvas 2D (2026-07-05)
Vite + React + TypeScript; styling in plain CSS + custom properties / CSS Modules; smooth scroll via Lenis;
backgrounds as 2D `<canvas>` theme renderers; Vitest for pure logic. *Why:* Martin already knows React/Vite; it's
the exact base R3F/L2 sits on (no rewrite); a bespoke animated art-site is cleaner in hand-authored CSS than
Tailwind; the canvas renderers double as the L2 fallback. Static SPA → Vercel; no backend.
