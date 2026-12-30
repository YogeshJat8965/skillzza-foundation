# Home page redesign: plan (v2)

**Status:** Plan v2, 29 Dec 2026. Approved direction; is version ke baad build Phase 1 se.
**Reference:** samparkfoundation.org. Usse flow aur principles liye hain, look copy nahi karna.
**Content:** sirf ma'am ka naya home content (29 Dec). **Purane home ka ek bhi section ya line nahi aayegi.**
**Scope:** sirf home page. Inner pages aur navbar ke options baad mein dekhenge.

---

## 1. Goals

1. **Ma'am dekhte hi khush ho jaayein.** Pehli screen hi poori site ka standard set kare.
2. **Normal size.** Purana home desktop par 18,400px (~20 screen) aur mobile par 21,800px tha. Naya home: **desktop ~8,000px (~9 screen), mobile ~11,000px**.
3. **Connected lage.** Har section agle section ki taraf le jaye. Ek hi visual language ho, aur sections ke beech koi jhatka na lage.
4. **AI-generated na lage.** Asli jaisi photos sabse aage rahengi. **Icons lagbhag zero** (purane home mein 134 SVG icons the; naye mein ~10, sirf controls aur arrows). Content chhota rahega.
5. **Achhi animations.** Har animation ka ek kaam ho (dhyan khinchna, kahani aage badhana). Sajawat wali koi animation nahi.

## 2. Purana content: kuch nahi aayega

Ye sab **hat jayega**:
- Hero "Learn. Earn. Lead."
- Marquee bands
- Why we exist
- Pathway
- Girls & Women First / Career-to-Campus / Young Founders stack
- Skillzza Labs
- AI for Impact
- Programmes grid
- Mission 2030
- Why different
- Stories of change
- Partners placeholders
- Get Involved cards
- Donate band

Code mein bhi hatega: `src/components/sections/*` (29 files) aur `BelowFold.jsx`. Naya content alag file `src/data/home.js` mein hoga.

Home par sirf do cheezein purani rahengi, kyunki woh poori site ki hain: **navbar** aur **footer**. Footer mein abhi purani tagline "Learn. Earn. Lead." hai. Use abhi nahi chhed raha, aap bolo to badal dunga. Neeche ki floating button bar par naye home ke buttons honge ("Partner with us", "Explore our initiatives").

## 3. Page ka flow: 9 sections

| # | Section | Content (ma'am ka) | Visual | Desktop height |
|---|---|---|---|---|
| 1 | **Hero slider** + **numbers strip** | "Empowering India's next generation" · H1 "Building an AI-ready India, one student at a time." · sub line · 2 buttons · "Working with educators, governments and technology partners across India". Neeche: 5 Lakh+ Students trained · 30,000+ Teachers empowered · 50+ University partners · 7 States reached | **Full-screen auto slider, 3 photos** | 100svh |
| 2 | **Who we are** | "Making AI education accessible, inclusive and impactful." + 2 paragraphs + 4 lines ("For every learner – Equitable access to future skills" …) | **Ek badi photo** (4:5), side mein. Chaar lines sirf typography mein: patli line, bold label, ek chhoti line. Koi icon nahi. | ~900 |
| 3 | **Imagine. Learn. Create.** | Imagine. Learn. Create. · "AI for everyone" · Creative AI · Digital Skills · Future Skills · AI Learning · "Creativity meets intelligence. Learning that opens possibilities." | **Full-bleed background photo** | ~650 |
| 4 | **What we do** | "Creating opportunities. Building capabilities. Transforming futures." + 6 initiatives (title + ek line + "Explore programme →") | **Badi photo jo initiative ke saath badalti hai** (desktop). Mobile par har initiative ki apni photo. Numbering 01–06, koi icon nahi. | ~1,100 |
| 5 | **Our impact + Our approach** | "Taking future skills to every corner of India." + 7 states · "Local reach. National ambition." + 5 approach points + "Build impact with us →" | **India map** (states ek-ek karke bharte hain) + approach ki numbered list | ~950 |
| 6 | **Government partnerships** | "Scale the impact." · "Partnering with governments to build an AI-ready India." · MoU text · 3 points · Chhattisgarh / Tripura | **Full-bleed photo** par navy band | ~650 |
| 7 | **Higher education + Talent Twin** | "From education to employability." + universities text + 5 bootcamp topics · "Talent Twin" + 4 features · "Explore collaboration →" | **Campus photo** + ek saaf "Talent Twin" product card (CSS se, koi fake data nahi) | ~900 |
| 8 | **Our ecosystem** | "Strong partnerships. Greater possibilities. Wider impact." + 10 partners | **Naam ki patti** (wordmarks + category), dheere chalti hui. Koi photo ya icon nahi. | ~350 |
| 9 | **News & recognition** + **Final CTA** | "Stories of change. Recognition of impact." · "In the news" line · "View media coverage →" · "Be a catalyst for India's AI education revolution." + text + "Partner with us" | **Photo carousel** (6 photos), phir **full-bleed CTA photo** | ~800 + 550 |

Kul ≈ 8,000px + footer.

### Size control ke liye content ka faisla
- "5L+ Students reached" aur "5L+ Students trained" duplicate the: sirf **5 Lakh+ Students trained**.
- Numbers sirf ek baar (hero ke neeche). "Our impact" mein repeat nahi.
- "Imagine…" + "AI for everyone" + 4 skills + "Creativity meets intelligence" + "Learning that opens possibilities" → ek band (section 3).
- "Our impact" + "Our approach" → ek section (5).
- "Government partnerships" + "Working together" → ek section (6). Iski tagline "Practical, inclusive and future-focused…" band ka sub line banegi.
- "Talent Twin" + "Higher education" → ek section (7). Talent Twin ke 4 features ek line mein, beech mein "·".
- "Learning today. Leading tomorrow." → news carousel ka caption.
- Hata diya: "Add verified newspaper clippings…" (yeh instruction thi), aur content ke saare symbols (✳ ⌘ ✦ ◎ ♧ ♡ ✧ ◈).

## 4. Icons: sirf ye
- Buttons aur links par chhota arrow →
- Hero slider ka pause/play button aur dots
- Carousel ke prev/next arrows
- Map ke dots

Initiatives, numbers, approach, government points, partners aur "For every…" lines mein **koi icon nahi**. Unki jagah numbering (01, 02…), patli lines, bold type aur photos.

## 5. Animations (har ek ka kaam)

| Kahan | Animation | Kyun |
|---|---|---|
| Hero | Photo crossfade (1.2s) + slow zoom (Ken Burns). Headline line-by-line neeche se mask ke andar aati hai. Active dot par progress line bharti hai. | Pehli impression, aur slider ka time dikhta hai |
| Numbers strip | Hero ke upar chadh kar slide-up, aur numbers 0 se count-up | Hero aur page ko jodta hai |
| Who we are | Photo upar se wipe hokar khulti hai (clip-path) + halka parallax. Text aur chaar lines stagger fade-up. | Photo kahani ke saath aati hai |
| Imagine band | Scroll ke saath "Imagine." → "Learn." → "Create." ek-ek karke ubharte hain. Background photo parallax. | Page ka "wow" moment |
| What we do | Row par hover/scroll se photo crossfade, active row ke neeche line bharti hai, number accent colour mein. Mobile par row ki photo wipe-reveal. | 6 cheezein bina cards ke ek-ek dikhti hain |
| Impact map | States ek-ek karke rang se bharte hain, dots pulse karte hain. Approach points stagger. | "Har kone tak" ka feel |
| Government band | Background photo dheere zoom-out, text reveal | Weight aur bharosa |
| Higher education | Photo wipe. Talent Twin card halka upar-neeche float karta hai (desktop par mouse se thoda tilt). | Product ko zinda dikhana |
| Ecosystem | Naam ki patti dheere chalti hai, hover par ruk jaati hai | Bahut saare partners kam jagah mein |
| News carousel | Auto-scroll strip, drag/swipe se bhi chalti hai | Photos ki gallery |
| Final CTA | Background photo zoom-out jab section aata hai, heading word-by-word | Achha ending |
| Poora page | Lenis smooth scroll (pehle se hai). Sections ke beech halki overlap (agla section pichle par thoda chadhta hai). | "Ek flow" ka feel |

Reduced-motion users ke liye sab animations band, sirf content dikhega. Hero slider ke liye pause button hoga (WCAG).

## 6. Images: har line ke hisaab se

**Kul 18 photos.** Har photo usi baat ko dikhaye jo uske saath likhi hai.

| Slot (key) | Saath ki line | Photo mein kya dikhe | Shape |
|---|---|---|---|
| `home-hero-1` | "Building an AI-ready India, one student at a time." | Govt school ke bachche laptop/tablet par, chehre par curiosity. Left side khali ho. | 16:9 full |
| `home-hero-2` | (Empowering teachers) | Teacher training: teachers laptop par seekhte hue | 16:9 full |
| `home-hero-3` | (Future-ready generations) | College students lab mein kaam karte hue | 16:9 full |
| `home-about` | "Making AI education accessible, inclusive and impactful." | Trainer ek chhote group ko screen par kuch dikhata hua, sab dhyan se dekhte hue | 4:5 |
| `home-imagine` | "Imagine. Learn. Create." | Bachche kuch bana rahe hain (drawing, design ya tablet), haathon par focus, saaf background | 21:9 full |
| `home-wwd-creative` | Creative & AI Skills | Student tablet/laptop par creative kaam (design, story) | 4:3 |
| `home-wwd-teachers` | Teacher Capacity Building | Teachers workshop mein, ek trainer samjhata hua | 4:3 |
| `home-wwd-bootcamps` | Future Technology Bootcamps | Undergrads coding ya data par kaam karte hue | 4:3 |
| `home-wwd-beti` | Beti Badhao | Ladkiyan computer par, aatmavishwas ke saath | 4:3 |
| `home-wwd-glow` | Lead to Glow | Ek mahila confident hokar group se baat karti hui. **Koi chot ya injury nahi dikhani.** | 4:3 |
| `home-wwd-playground` | AI Playground & Talent Twin | Student screen par AI tool explore karta hua | 4:3 |
| `home-govt` | "Scale the impact." | Govt school classroom ka wide shot, bahut saare bachche | 21:9 full, dimmed |
| `home-higher-ed` | "From education to employability." | Campus mein students saath mein, laptop ke saath | 4:3 |
| `home-news-1..4` | "Stories of change. Recognition of impact." | Workshop, group photo, certificate ka moment, classroom | mix 3:4 / 4:3 / 1:1 |
| `home-cta` | "Be a catalyst…" | Bachche/students khush, upar ya camera ki taraf dekhte hue | 21:9 full |

**Rules:**
- Indian setting, natural light, garam rang. Tech dikhe (laptop, tablet, screen). Corporate stock jaisa posed shot nahi.
- **Photo slot ki shape ke hisaab se chuni jayegi.** Landscape photo ko portrait slot mein nahi thoosna.
- Har slot ka desktop aur mobile ka alag focal point. Hero aur bands ka mobile par alag crop hoga, taaki chehra kabhi na kate. Har breakpoint (390 / 768 / 1440) ka screenshot dekh kar confirm karenge.
- Full-bleed photos 2400px wide tak banegi. Pehli hero photo turant load hogi, baaki lazy.
- Photo kahin bhi repeat nahi hogi.
- **Asli photos aane par:** `assets-src/photos/<key>.jpg` par file rakho → `npm run images`. Code nahi badlega. Ek chhoti list dunga ki kaunsi key kahan dikhti hai.

## 7. Links (home ke andar)
- "Explore our initiatives" → section 4. "Partner with us" / "Build impact with us" / "Explore collaboration" → enquiry form (sahi topic ke saath).
- "Explore programme →":
  - Creative & AI Skills aur Teacher Capacity Building → Skillzza Schools page
  - Future Technology Bootcamps → Career-to-Campus page
  - Beti Badhao → Padho Aage page
  - Lead to Glow → enquiry form
  - AI Playground & Talent Twin → section 7
- "View media coverage" → News & Events page.
- Partners abhi sirf naam aur category mein. Logos ma'am ke confirm karne ke baad.
- Navbar ke jo links purane home sections par jaate the, unhe sabse nazdeeki naye section par bhej dunga, taaki koi dead link na ho. Navbar ke options badalne ka kaam baad mein.

## 8. Build phases

| Phase | Kaam |
|---|---|
| 1 | 18 photos dhundhna aur chunna (har slot ke 2-3 candidates, line ke hisaab se best). Purana home hatana. `home.js`. India map mein UP + Odisha (Gujarat, Delhi hatenge). |
| 2 | Hero slider + numbers strip + Who we are + Imagine band (pehli 4 screen, sabse zaroori) |
| 3 | What we do + Impact/Approach + Government band |
| 4 | Higher education/Talent Twin + Ecosystem + News carousel + Final CTA |
| 5 | Polish: animation timing, 390/768/1440 screenshots, crop check, page height check (~8,000px), tests |

Har phase ke baad screenshots dikhaunga.

---

## 9. Phase 1: ho gaya (29 Dec 2026)

- Purana home hat gaya: `src/components/sections/*` (29 files) aur `BelowFold.jsx` delete. `Home.jsx` abhi skeleton hai (har section ka id + heading), Phase 2 se asli sections.
- Naya content: `src/data/home.js` (ma'am ke shabd, §3 ke merges ke saath). `content.txt` ab naye home + footer ka hai.
- India map: 7 states (Chhattisgarh, Maharashtra, Tripura, Andhra Pradesh, Uttar Pradesh, Rajasthan, Odisha).
- Purane home ke anchors: navbar/footer ab naye sections (`#what-we-do`, `#impact`, `#news`) ya asli pages par jaate hain. Get Involved ke links seedha enquiry form kholte hain (sahi topic ke saath).
- `Photo` mein `focusMobile` (phone ka alag crop) aur full-bleed photos ke liye 2400px file.

### Asli photo kahan lagegi

File `assets-src/photos/<key>.jpg` par rakho, phir `npm run images`.

| Key | Kahan dikhti hai |
|---|---|
| `home-hero-1` | Hero slide 1: school ke bachche robot bana rahe hain (40538008) |
| `home-hero-2` | Hero slide 2: Gujarat ke school ka computer lab (35551091) |
| `home-hero-3` | Hero slide 3: hanste bachche, varnamala ki deewar (20556421) |
| `home-about` | Who we are |
| `home-imagine` | Imagine. Learn. Create. band |
| `home-wwd-creative` | What we do: Creative & AI Skills |
| `home-wwd-teachers` | What we do: Teacher Capacity Building |
| `home-wwd-bootcamps` | What we do: Future Technology Bootcamps |
| `home-wwd-beti` | What we do: Beti Badhao |
| `home-wwd-glow` | What we do: Lead to Glow |
| `home-wwd-playground` | What we do: AI Playground & Talent Twin |
| `home-govt` | Government partnerships band |
| `home-higher-ed` | Higher education |
| `home-news-1` … `home-news-4` | News carousel |
| `home-cta` | Final "Be a catalyst…" band |

## 10. Phase 5: chhoti laptop screens (29 Dec 2026)

Dikkat: ma'am ki MacBook aur 125% Windows scaling wale laptop par sab "zoomed in" dikh raha tha.
Wajah: browser ko wahan ~1440×789 ya ~1536×730 CSS px milte hain, aur type/spacing sirf chaudai (vw)
se badalti thi. Ab headings (`--text-display/h1/h2/h3`), `.section-y` aur home ki spacing (`--home-sy`)
unchai (svh) se bhi judi hain. Badi (1920×1080) screen par kuch nahi badla.

| Screen | Pehle: kul (screens) | Ab | Hero |
|---|---|---|---|
| 1366×657 (HD laptop) | 8575 (13.1) | 7054 (10.7) | 1.14 → 1.00 |
| 1536×730 (FHD @125%) | 8806 (12.1) | 7690 (10.5) | 1.03 → 1.00 |
| 1440×789 (MacBook Air) | 8720 (11.1) | 7983 (10.1) | 1.00 |
| 1920×960 (FHD @100%) | 9024 (9.4) | 8902 (9.3) | 1.00 |

Government band ke 3 points desktop par panel ke neeche ek row mein. What we do (sticky, 6 rows) aur
Impact (map + approach) jaan-boojh kar 1 screen se lambe hain. Naapne ka script: scratchpad `tools/.fit.tmp.mjs`.

Baad mein (29 Dec 2026):
- Footer chhota kiya: desktop 926 → ~580px, mobile 1575 → ~1050px. Programmes ke 8 links desktop par 2 columns mein.
- Numbers strip ab hero ke andar hai. Hero + numbers 1280×720 se 2560×1300 tak har laptop par ek screen mein (1366×600 tak).
- Numbers har baar screen par aane par 0 se chalte hain (CountUp replay).
- Hero photos badli (29 Dec 2026): robotics, computer lab, hanste bachche. Robotics aur hanste bachche About pages se aaye;
  wahan `fa-ai-upskilling` → 10638075 aur `prog-schools` → 18012458 lagi. Purani hero photos (18012456, 40117751, 40259557) ab kahin nahi.

### Phase 5 follow-ups (review round)

- **No cropped photos:** every content photo frame takes the photo's own shape (`photoRatio()` in `src/lib/photoRatio.js`), so nothing is cut. Only the full-bleed hero crops, by design.
- **CTA banner:** warm cream `#fbf3e4`, so it stands apart from the navy footer. On desktop the photo fills the right 50%, and its left edge fades into the cream.
- **Newsletter removed** site-wide (footer, News & Events, Reports, content.txt, tests).
- **Magnet and hover-lift removed** from all buttons.
- **What we do:** the photo stays in the middle of the screen and changes in place.
- **Partners:** real logos in `public/logos/` (from Wikimedia, and Canva/Lovable from official sources). AI LifeBOT is redrawn as SVG from ma'am's screenshot. "50+ Universities" uses a graduation-cap mark. Ask each partner for permission to use its logo before launch.
- **Who we are:** three photos of children laid out like overlapping prints (white border, slight tilt): `home-about` (31447794), `home-about-3` (15119089, the tall one) and `home-about-2` (18012457). Every frame keeps its photo's own shape.
- **Section spacing tightened** (`--home-sy: clamp(40px, min(5vw, 7svh), 72px)`), so one section runs straight into the next.
- **Imagine band:** now a short full-width banner (about 250–295px on laptops). "Imagine. Learn. Create." sits on one line, followed by one line of text and four small tags; the photo fills the right side. The "Creativity meets intelligence" line was removed (user OK'd removing text, 30 Dec 2026; content.txt updated).
- **What we do:** redesigned after the user's tab reference. A centred heading on a soft board, six pill tabs (one row from 1280px, a sideways strip below that), and one white card showing the number, title, text and link beside the photo. The content is unchanged. All cards share one grid cell, so the height never jumps. The content test opens every tab.
- **Impact:** quiet background added: a fading dot field behind the heading, rings spreading from the map, and two soft colour glows. Nothing moves.
