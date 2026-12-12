# Skillzza Foundation: About Us Inner Pages Plan

**Status:** About Us ke saare 6 pages ban gaye (12 Dec 2026). Leadership & Board par naam, role, bio, photos aur founder ka message abhi [placeholders] hain - client data aate hi data/about/leadership.js me bharna hai. Careers par roles aur CV email bhi client se aane hain.
**Scope:** About Us ke 6 inner pages. Har phase me ek page poora banega.
**Base:** Home page jaisa hi design system, fonts, colors aur animations ([PLAN.md](PLAN.md)). Inner pages usi family ke lagne chahiye, lekin har page ka apna ek "wow" moment hoga.

---

## 0. Ek nazar me

| # | Page | URL | Is page ka kaam | Signature moment |
|---|---|---|---|---|
| 1 | Our Story | `/about/our-story` | Hum kyun hain, aur **5 focus areas** ke goals | Sticky "goal reel": 5 focus areas scroll par ek-ek karke aate hain |
| 2 | Vision, Mission & Values | `/about/vision-mission-values` | Hum kahan pahunchna chahte hain, aur kaise kaam karte hain | Pin code roller: alag-alag shehron ke pin code ghoomte hain |
| 3 | Mission 2030 | `/about/mission-2030` | 2030 tak ke 4 targets, focus areas se jude hue | "Number as window": bade number ke andar se photo dikhti hai, phir zoom out hoti hai |
| 4 | Our Partners | `/about/partners` | Kaun saath kaam karta hai, aur kaise judein | Connection map: 6 partner types centre ke petal se judte hain |
| 5 | Careers | `/about/careers` | Humare saath kaam karo | Photo reel jise drag kar sakte hain + open roles list |
| 6 | Leadership & Board | `/about/leadership` | Mission ke peeche ke log | Founder's note + petal-shaped portrait cards |

`/about` khulega to seedha `/about/our-story` par jayega. Mega menu ka "Read our story →" bhi wahin jayega.

**Kya order hai aur kyun:** Our Story sabse pehle, kyunki ma'am ke 5 focus areas wahin hain. Leadership sabse last, kyunki uske liye real naam, photos aur bio client se chahiye.

---

## 1. Ma'am ke must-haves, aur plan me wo kahan hain

| Ma'am ne kya kaha | Plan me kahan aur kaise |
|---|---|
| Goal clear hona chahiye | Har focus area ke saath ek **"GOAL"** label aur ek line ka goal. Mission 2030 page par har target ke neeche wo focus areas dikhenge jo us target ko poora karte hain. |
| 5 cheezein dikhni chahiye: Girl Education, School Upskilling, Women Empowerment, College Upskilling, AI Upskilling | **Our Story** page ka main section (sabse bada, sabse zyada photos). Inke chhote chips **Mission 2030** aur **Vision** page par bhi dikhenge, taaki har About page se goal dikh jaye. |
| Images attractive aur goal-oriented | Section 4: photo rules. Har photo me **result** dikhna chahiye (girl lab me kuch bana rahi hai, woman apni dukaan chala rahi hai), sirf problem nahi. |
| Pages chhote, content kam, images zyada | Har page par max **5–6 sections**, max **~200 words** visible text (nav aur footer chhod ke). Desktop par 3–4 screen scroll. Home page ~23 screens ka hai, inner pages uska 1/5. |
| Content AI-generated nahi lagna chahiye | Section 3: writing rules, banned words ki list, aur har line ka "bol ke padho" test. |
| Home page jaisi unique aur attractive designs/animations | Wahi tokens, petal corner, reveal animations, marker sweep. Har page ka ek signature moment (upar table). |
| Mobile responsive, sab screens par achha | Section 6 aur har page ke andar alag "Mobile" note. 320px se 2560px tak test. |

---

## 2. 5 Focus Areas: rang, icon aur goal

Ye 5 focus areas poori About section me ek hi rang aur icon ke saath dikhenge, taaki visitor ko yaad rahein.

| Focus area | Rang (logo se) | Icon (Phosphor duotone) | Goal (draft) |
|---|---|---|---|
| **Girl Education** | Violet `#7B4BD2` | `PiStudentDuotone` | No girl leaves school for want of fees, books or someone to back her. |
| **School Upskilling** | Blue `#0A8FF0` | `PiChalkboardTeacherDuotone` | A government school classroom that keeps pace with the world outside it. |
| **Women Empowerment** | Red `#E31E24` | `PiStorefrontDuotone` | Her own income, her own savings, her own say at home. |
| **College Upskilling** | Orange `#FF8A00` | `PiGraduationCapDuotone` | Graduates who leave college with a skill an employer is hiring for. |
| **AI Upskilling** | Navy `#0B2254` | `PiCpuDuotone` | A student in a small town builds with AI, the same as one in a metro. |

**Rang kyun aise:** home page par violet = girls & women, blue = Learn (schools), orange = Earn (campus aur careers), red = Lead (women-led enterprise), navy = AI for Impact. Wahi logic yahan bhi, isliye home se jump nahi lagega.

**Naming:** ma'am ke naam word-for-word use honge. Home page ke marquee me "Youth Skilling" hai, yahan "College Upskilling" hoga. Ye theek hai kyunki dono alag jagah hain. Agar ma'am chahein to home ka marquee bhi baad me match kar denge (Section 10, sawaal 7).

---

## 3. Content: kaise likhenge taaki AI-generated na lage

**Important change:** home page ka content client ka tha, isliye wo word-for-word use hua. Inner pages ka content client ne nahi diya, isliye **main draft likh raha hun**. Neeche har page ka poora draft copy hai. Ma'am approve karein ya badlein, uske baad hi page banega.

### 3.1 Rules

1. **Chhota:** hero intro ≤ 35 words, card text ≤ 20 words, ek page ≤ ~200 words.
2. **Seedhi baat, asli cheezein:** "Class 11", "ITI", "Tier-3 town", "JEE & NEET", "pin code", "first salary". Generic baatein jaise "bright future" ya "endless possibilities" nahi.
3. **Chhote sentences.** Ek sentence me ek baat. Kabhi-kabhi ek 3-word sentence bhi chalega.
4. **Home page ki aawaz:** home par jo lines pehle se approved hain (jaise "Talent is everywhere; opportunity isn't."), unhe jahan fit ho wahan reuse karenge. Isse naya content bhi usi aawaz me lagega.
5. **Punctuation home jaisa:** spaced hyphen " - " use hoga, em dash (—) nahi. Bahut zyada colon aur exclamation nahi.
6. **Teen-teen ki list har jagah nahi:** "X, Y and Z" pattern har line me AI ki pehchaan hai. Kabhi 2, kabhi 4.
7. **"Not just X, but Y" aur "It's not about X, it's about Y" nahi.** Ye AI ka sabse common pattern hai.
8. **Facts nahi banayenge:** founding year, founder ka naam, partner naam, job openings, salary, perks, current numbers: jo pata nahi hai wo `[brackets]` me placeholder rahega, bilkul home page ki tarah.
9. **Bol ke padho test:** har line zor se padhi jayegi. Agar koi asli insaan aise nahi bolta, to line badlegi.

### 3.2 Banned words (in me se koi bhi copy me nahi aayega)

empower (sirf ma'am ke label "Women Empowerment" me chalega) · transform · holistic · leverage · unlock · foster · journey (sirf home ki approved lines me) · landscape · navigate · seamless · cutting-edge · game-changer · tapestry · dedicated to · passionate about · at the heart of (home me ek baar hai, dobara nahi) · ecosystem · synergy · world-class · revolutionize · beacon · catalyst · empowering minds · shaping the future · bridge the gap · make a difference · in today's world

---

## 4. Images: sabse important hissa

### 4.1 "Goal-oriented" ka matlab

Har photo ek **result ya progress ka pal** dikhayegi, problem nahi.

| ✅ Lenge | ❌ Nahi lenge |
|---|---|
| Girl lab me robot/circuit bana rahi hai | Udaas bachche, garibi dikhane wali photos |
| Woman apni dukaan ya workshop chala rahi hai, customer se baat kar rahi hai | Camera ki taraf haath failaye log |
| Student haath utha raha hai, board par solve kar raha hai | Western office, foreign chehre |
| Graduation, pehla din office me, ID card pehne young professional | Posed corporate handshake, generic stock smile |
| Teacher smart board par padha rahi hai | Watermark, text ya logo wali photo |
| Group me laptop/phone par seekhte students | AI-generated chehre (bilkul nahi) |

### 4.2 Quality rules

- **Indian context:** alag-alag regions (north, south, north-east, rural aur urban). Girls aur women zyada.
- **Light aur rang:** natural daylight, warm tones. Home page wala common color grade (`scripts/build-images.mjs`) sab par lagega, taaki saari photos ek set lagein.
- **Resolution:** source kam se kam 2400px wide. Usse chhoti photo reject.
- **Face aur nazar:** chehra saaf dikhe. Hero photos me insaan headline ki taraf dekhe ya kaam me dooba ho.
- **Repeat nahi:** home page ki photos inner pages par **max 2 jagah** reuse hongi. Baaki sab nayi. "Next page" cards us page ki apni hero photo use karenge, unke liye nayi photo nahi chahiye.
- **Source:** Pexels / Unsplash (free license). Har photo ki credit `CREDITS.md` me apne aap aayegi.
- **Leadership aur Careers:** stock photo ko "humari team" bata ke nahi dikhayenge, ye galat hoga. Leadership par real headshots aayenge (tab tak brand-style placeholder). Careers par photos "jahan aap kaam karoge" (classroom, campus, district) dikhayengi, "team" nahi.

### 4.3 Photo chunne ka process (har phase me)

1. Har photo slot ke liye 2–3 candidates dhundhunga.
2. Sab ki ek **contact sheet** (ek image me saari candidates) banake aapko dikhaunga.
3. Aap / ma'am pick karein. Uske baad hi photos page me lagengi.
4. Image pipeline se 4 sizes (480/800/1200/1600) me AVIF + WebP, blur placeholder ke saath. Ye home par pehle se chal raha hai.

### 4.4 Total photos

| Page | Nayi photos | Home se reuse |
|---|---|---|
| Our Story | 12 | 0 |
| Vision, Mission & Values | 11 | 0 |
| Mission 2030 | 6 | 0 |
| Our Partners | 8 | 0 |
| Careers | 8 | 1 |
| Leadership & Board | 1 (sirf hero) + client ke headshots | 0 |
| **Total** | **~46** | **1** |

Har page par 6–12 photos. Contact sheet ke time agar koi page bhaari lage to wahan se kam kar denge.

---

## 5. Sab About pages me common cheezein

Ye Phase 0 me ek baar banengi, phir har page inhe use karega.

### 5.1 Page structure (har About page)

```
Navbar (wahi, home wala)
Page Hero        → breadcrumb + H1 + 1–2 line intro + photo composition
About Sub-nav    → 6 About pages ke beech switch karne ki sticky pill bar
3–4 content sections (page ka asli maal, ek signature moment ke saath)
Next Page card   → agla About page, badi photo ke saath
Footer (wahi, home wala) + back-to-top
```

### 5.2 Page Hero (compact)

- **Height:** desktop par `min(78vh, 760px)`. Home ka hero full-screen hai; inner hero chhota rahega, taaki content jaldi dikhe.
- **Left:** breadcrumb (`About Us · Our Story`, tagline-style spaced caps, colored dot), H1 (`--text-h1` size, display nahi), 1–2 line intro.
- **Right:** photo composition. Har page ka composition alag hoga (page sections me likha hai), lekin sab me logo wala **petal corner** (`28px 28px 28px 6px`) shape.
- **Animation:** H1 word-by-word mask reveal (home jaisa `SplitWords`), photos pillar-color block wipe se reveal, peeche halke petals float.
- **Mobile:** text upar, photo neeche. Photo portrait crop me, poori width.

### 5.3 About Sub-nav (naya component)

- Hero ke neeche ek pill bar: `Our Story · Vision, Mission & Values · Mission 2030 · Leadership & Board · Our Partners · Careers` (menu ke hi labels, isliye koi naya text nahi).
- Scroll karne par ye navbar ke neeche **sticky** ho jayegi.
- Active page par navbar jaisa **liquid pill** background, us page ke rang me.
- **Mobile:** horizontal scroll + snap. Active pill apne aap screen ke beech me scroll ho jayegi. Dono kinaron par halka fade, taaki pata chale aur items hain.

### 5.4 Next Page card

- Page ke end me ek badi card: "Next" eyebrow, agle page ka naam, aur uski hero photo.
- Hover par photo halki zoom hogi, arrow aage khiskega, aur card ka background us page ke rang me fill hoga.
- 6 pages ek loop me: Story → Vision → Mission 2030 → Leadership → Partners → Careers → Story.
- **Mobile:** poori width card, photo upar 16:9.

### 5.5 Page transition (chhota brand moment)

- Ek About page se doosre par jaate waqt logo ke **4 petal colors ki patti** screen par sweep karegi (~600ms), phir naya page aayega.
- Reduced-motion me sirf fade.
- Preloader sirf pehli baar site khulne par (session me ek baar) chalega. Ye pehle se aise hi hai.

### 5.6 Reused from home

`Eyebrow`, `Button`, `ArrowLink`, `RichText` (marker sweep), `SplitWords`, `Odometer`, `Photo`, `Marquee`, `Petals`, `Star`, `Sparkle`, `data-reveal` animations, accent classes (`accent-violet` etc.), `Footer`, `FloatingUI`.

### 5.7 Background rhythm

Har page me light aur navy sections alternate honge, bilkul home jaisa: light hero → white → mist/tint → (ek navy section, agar page me ho) → white → Next card → navy footer.

---

## 6. Responsive rules (sab pages par)

- **Test widths:** 320 · 360 · 390 · 414 · 768 · 1024 · 1280 · 1440 · 1920 · 2560. Teeno browsers (Chromium, Firefox, WebKit/Safari).
- **Pinned/sticky scroll animations** sirf `min-width: 1024px` aur `min-height: 760px` par. Usse chhoti screen par wahi content simple carousel ya stack me. Home ke FocusStack me bhi yahi rule hai.
- **Hover** sirf mouse wale devices par (`@media (hover: hover)`). Phone par koi info hover ke peeche chhupi nahi rahegi.
- **Touch targets** kam se kam 44px. Carousels swipe + snap ke saath, progress dots ke saath.
- **Typography** `clamp()` se fluid. Kisi bhi width par heading toot ke ek akela word nahi chhodegi (`text-wrap: balance`).
- **Photos:** mobile par portrait/square crop (`focus` point har photo ke liye set), taaki chehra beech se na kate.
- **Horizontal scroll bug nahi:** har width par check ki page side me na hile.
- **Reduced motion:** saare signature moments ka ek static version.
- **Landscape phone** (e.g. 844×390): pins off, hero height auto.

---

## 7. Page-by-page plan

> Har page me: sections, draft content (English, site par yahi dikhega), images, design + animation, mobile.

---

### Phase 1: Our Story `/about/our-story`

**Is page ka kaam:** 30 second me samjha dena ki hum kyun hain, aur **5 focus areas ke goals** saaf dikhana. Ye About ka sabse important page hai.

#### 1.1 Hero

- **Breadcrumb:** ABOUT US · OUR STORY
- **H1:** One young person. Every step.
- **Intro:** A scholarship can keep a girl in Class 11 and still not get her to college. A certificate doesn't get a graduate a job on its own. We started Skillzza Foundation to stay with young people through each of those steps.
- **Photos (3):** ek badi portrait photo (girl jo classroom me board par likh rahi hai) + do chhoti overlapping photos (college student laptop par, woman apni workshop me). Teeno ek seedhi diagonal line me, jo school → college → kaam dikhati hai.
- **Animation:** photos ek-ek karke diagonal par slide-in. Mouse ke saath halka parallax (sirf desktop).

#### 1.2 Where young people fall through

- **Eyebrow:** THE GAP
- **Heading:** Most programmes meet them once.
- **3 photo cards** (4:5), har ek ke neeche ek line:
  1. *She got the scholarship. She still dropped out before college.*
  2. *He finished the course. Nobody called him back.*
  3. *She had the idea. She didn't have a mentor, or the first ₹10,000.*
- **Closing line (marker sweep ke saath):** Skillzza Foundation is built to change that. *(Home page ki approved line.)*
- **Design:** teeno cards ke beech ek dashed line jo har card ke baad **toot** jaati hai (red chhota "×" mark). Scroll par cards ek-ek karke upar aate hain.
- **Mobile:** cards vertical stack, photo 4:3, line left side par vertical.

> Note: card 3 me "₹10,000" sirf ek example hai. Agar ma'am ko koi number nahi chahiye to "the first rupee of capital" (home ki line) use karenge.

#### 1.3 Five focus areas ⭐ (signature)

- **Eyebrow:** WHAT WE WORK ON
- **Heading:** Five focus areas. One clear goal for each.
- **5 items** (Section 2 ki table se). Har item me:
  - number (01–05), naam, rang wala icon
  - **GOAL** label + goal line
  - ek line ki detail:
    1. **Girl Education** - Scholarships, mentors and regular talks with her family, including up to 90% scholarships on JEE & NEET preparation.
    2. **School Upskilling** - AI, digital and creative learning for students, training for teachers, and labs set up inside the school.
    3. **Women Empowerment** - Digital and money skills, a way back to work after a break, and help to start something of her own.
    4. **College Upskilling** - Industry masterclasses, job simulations and internships at colleges, ITIs and polytechnics in smaller towns.
    5. **AI Upskilling** - Hands-on AI projects in our labs and on a phone, so distance stops being the reason someone falls behind.
- **Photos (5), har focus area ki ek, goal dikhati hui:**
  1. Girl Education: girls in school uniform, ek ladki haath utha rahi hai / board par solve kar rahi hai
  2. School Upskilling: government school me bachche computer ya smart board par
  3. Women Empowerment: woman apni dukaan ya workshop chala rahi hai, customer ya phone par
  4. College Upskilling: college students mentor ke saath, ya interview/internship ka pal
  5. AI Upskilling: girl ya boy robot/circuit/laptop par AI project bana raha hai
- **Desktop design: "goal reel"**
  - Left column **sticky:** 01–05 ki list. Active item apne rang me bada aur bold, baaki muted. Ek patli progress line neeche bharti jaati hai.
  - Right column: 5 badi photos (4:5, petal corner), har photo par neeche glass card me GOAL line.
  - Jaise-jaise photo screen ke beech aati hai, left me wo item active hota hai aur section ka background us rang ke soft tint me blend hota hai (violet → blue → red → orange → navy).
  - Left list ke item par click karne se smooth scroll us photo tak.
- **Mobile design:** sticky nahi. Har focus area ek poori width card: photo upar (4:3), neeche number + naam + GOAL + detail. Cards horizontal swipe carousel me, neeche 5 colored progress dots. (Agar vertical stack zyada achha lage to wahi; screenshots dekh ke decide.)
- **Reduced motion:** simple 5-card grid, koi tint change nahi.

#### 1.4 Image band with one line

- Ek full-width photo (young woman ek bhare classroom ke saamne bol rahi hai, ya college ki seedhiyon par students ka group).
- Upar badi line: **Talent is everywhere; opportunity isn't.** *(Home page ki approved line.)*
- **Animation:** line ke words text-mask me reveal; photo halki parallax (scroll par slow move).
- **Mobile:** photo 4:5 crop, text neeche overlay gradient par.

#### 1.5 Next page → Vision, Mission & Values

**Word count:** ~190 · **Photos:** 12 (hero 3, gap 3, focus areas 5, band 1)

---

### Phase 2: Vision, Mission & Values `/about/vision-mission-values`

**Is page ka kaam:** ek line ka vision jo yaad reh jaye, ek line ka mission, aur 5 values jo batayein ki hum kaam kaise karte hain.

#### 2.1 Hero

- **Breadcrumb:** ABOUT US · VISION, MISSION & VALUES
- **H1:** Where we're headed, and how we'll get there.
- **Intro:** One idea runs through everything we do. Talent is spread across every district in India. The chance to use it isn't, yet.
- **Photo (1):** ek wide photo (girls school se ghar jaate hue, bags ke saath, road par), petal corner frame me. Peeche ek chhota gold star.

#### 2.2 Vision ⭐ (signature: pin code roller)

- **Eyebrow:** OUR VISION
- **Statement (bada, H2 size):** An India where a young person's pin code doesn't decide how far they go.
- **Design:**
  - Statement ke neeche ek bada **6-digit pin code** odometer (home wala `Odometer` component).
  - Wo alag-alag shehron ke asli pin codes par rukta jaata hai, har ek ke saath us jagah ka naam aur ek photo:
    `799001 Agartala` → `492001 Raipur` → `302001 Jaipur` → `400076 Powai, Mumbai`
    *(Ye wahi states hain jahan Foundation active hai: Tripura, Chhattisgarh, Rajasthan, Maharashtra. Home page ki "Active in" list se.)*
  - Har pin code ke saath photo crossfade hoti hai (alag-alag jagah ke students). Message: jagah badalti hai, bachche ka talent nahi.
  - Ye section view me aane par chalta hai, aur screen se bahar jaate hi ruk jaata hai.
- **Photos:** 4 (alag regions ke students; city ki photo nahi, logon ki)
- **Mobile:** statement upar, pin code roller (thoda chhota, digits 44px+), photo neeche 4:3.
- **Reduced motion / accessibility:** roller nahi ghoomega, ek pin code dikhega. Screen reader ko sirf statement padha jayega, roller `aria-hidden`.

> Note: pin codes ka idea pasand na aaye to fallback: statement word-by-word fill + photo (simple).

#### 2.3 Mission

- **Eyebrow:** OUR MISSION
- **Text:** To stay with India's young people - especially girls and women - from school, to skills, to a first job, to an enterprise of their own. *(Home hero ki approved line se bana.)*
- **Neeche 5 focus area chips** (rang + icon ke saath). Click par Our Story ke us focus area par le jayenge.
- **Design:** left text, right ek tall photo. Chips stagger hokar aate hain.
- **Mobile:** text, chips (2 lines me wrap), photo.

#### 2.4 Values ⭐ (5 cards)

- **Eyebrow:** OUR VALUES
- **Heading:** Five things we won't trade.
- **5 values (title + ek line):**
  1. **We stay.** We don't hand over a certificate and leave. We're still around when the next step gets hard.
  2. **Girls first.** Before we plan anything, we ask how it will work for a girl in a small town.
  3. **Count what changed.** Jobs, incomes, girls still in college. Not how many people sat in a room. *(Home ki "Outcomes, not attendance" se juda.)*
  4. **Open books.** Partners can see where their money went and what it did.
  5. **Work inside the system.** We work with government schools, colleges, ITIs and districts, so the change stays after we leave.
- **Photos (4–5):** har value ki ek chhoti photo card ke top par (mentor aur student baat karte hue, girl cycle par school jaate hue, register/tablet par attendance nahi balki result, teacher training, district office me meeting).
- **Desktop design:** 5 cards ek **fan** (taash ke patton jaisa) me rakhe hote hain. Section scroll me aate hi cards khul ke ek seedhi row ban jaate hain. Hover par card upar uthta hai aur photo rangeen hoti hai (pehle halki desaturated).
- **Tablet:** 2+3 grid.
- **Mobile:** horizontal swipe cards (85% width, agla card thoda dikhta hai), progress dots.

#### 2.5 Next page → Mission 2030

**Word count:** ~200 · **Photos:** 11 (hero 1, pin code 4, mission 1, values 5)

---

### Phase 3: Mission 2030 `/about/mission-2030`

**Is page ka kaam:** 4 targets ko bada aur yaadgaar dikhana, aur har target ko 5 focus areas se jodna, taaki **goal clear** ho.

Numbers home page se hi hain (approved): **1 Crore** young Indians skilled · **10 Lakh** girls kept in school & college · **5 Lakh** first jobs unlocked · **1 Lakh** women- & youth-led enterprises.

#### 3.1 Hero (navy, dark page start)

- **Breadcrumb:** ABOUT US · MISSION 2030
- **H1:** Mission 2030
- **Intro:** Four numbers we've promised India's youth by 2030. We publish them so we can be held to them.
- **Design:** navy background, gold star twinkle, peeche bada outlined "2030". Right side ek photo (bahut saare students ek ground ya hall me, upar se). Home ke Mission 2030 section se alag dikhe isliye yahan photo hai aur numbers neeche apne-apne section me.

#### 3.2 The four targets ⭐ (signature: number as window)

Har target ek full-width panel:

| Target | Photo | Kaun se focus areas |
|---|---|---|
| **1 Crore** young Indians skilled | Bhari classroom / lab me students kaam karte hue | School Upskilling · College Upskilling · AI Upskilling |
| **10 Lakh** girls kept in school & college | Girls college gate se andar jaate hue / college class me | Girl Education |
| **5 Lakh** first jobs unlocked | Young professional office me pehle din, ID card ke saath | College Upskilling · AI Upskilling |
| **1 Lakh** women- & youth-led enterprises | Woman apni dukaan/workshop me, staff ke saath | Women Empowerment |

- **Desktop design:**
  - Panel screen par aate hi pin hota hai.
  - Shuru me sirf ek **bahut bada number** ("1 Crore") dikhta hai, aur photo us number ke **akshar ke andar se** dikhti hai (text mask).
  - Scroll par number zoom-out hota hai aur photo poori screen par khul jaati hai. Number chhota hokar left corner me label ke saath baith jaata hai, neeche focus area chips.
  - Har panel ka accent us target ke main focus area ka rang.
- **Mobile:** pin aur mask nahi. Photo card (4:5) + upar navy gradient, number odometer se roll hokar aata hai, neeche label aur chips.
- **Reduced motion:** seedha final state (photo + number + chips).

#### 3.3 How we'll keep track

- **Heading:** Every step is tracked, so no one falls through the cracks. *(Home ki approved line.)*
- **Text:** Partners and donors get a live view of the learners, campuses and districts they fund. *(Home ki approved line.)*
- **Design:** 2 column: text + ek photo (mentor tablet par student ka progress dikhata hua). Koi fake dashboard ya fake number nahi.

#### 3.4 In step with India's goals

- **Strip:** NEP 2020 · Skill India · Startup India · UN SDG 4 · 5 · 8 · Viksit Bharat 2047 *(home ka content)*
- **Design:** slow marquee badges, hover par pause. Mobile par bhi marquee, pause button ke saath.

#### 3.5 Next page → Leadership & Board

**Word count:** ~120 (numbers bade, words kam) · **Photos:** 6 (hero 1, targets 4, tracking 1)

---

### Phase 4: Our Partners `/about/partners`

**Is page ka kaam:** dikhana ki kaun-kaun saath hai (6 type ke partners), aur naye partner ko seedha raasta dena.

#### 4.1 Hero

- **Breadcrumb:** ABOUT US · OUR PARTNERS
- **H1:** Partners in change *(home ka heading)*
- **Intro:** Governments, technology leaders, universities, employers, foundations and CSR partners. *(home ki line)* Every programme we run is co-designed with them.
- **Photos (2):** ek meeting/workshop photo (log ek table par plan karte hue, Indian office ya school staff room) + ek school ke bahar ka group photo.

#### 4.2 Who we work with ⭐ (signature: connection map)

- **6 partner types,** har ek ke saath ek line:
  1. **Governments** - We work inside state school and skilling systems, so programmes last beyond one grant.
  2. **Technology leaders** - Tools, platforms and volunteers for our AI and virtual labs.
  3. **Universities** - Campuses where Career-to-Campus and our fellowships run.
  4. **Employers** - Masterclasses, internships and first jobs for our learners.
  5. **Foundations** - Co-funding for girls' education and women's livelihoods.
  6. **CSR partners** - Adopt a district or a lab, with milestones tied to outcomes.
- **Desktop design:**
  - Beech me logo ka petal mark. Uske chaaron taraf 6 photo-bubbles (circle-petal photos) ek ring me.
  - Scroll par har bubble se centre tak ek brand-gradient line draw hoti hai, ek-ek karke.
  - Bubble par hover/click se uska card khulta hai: type ka naam, line, aur 3–4 logo slots (`[Govt partner]` jaise placeholders, home ki tarah, jab tak real logos nahi aate).
- **Mobile:** ring nahi. 6 cards ka 1-column stack (photo left square, text right). Logo slots card ke andar.
- **Photos:** 6 (har partner type ki ek: govt school building/district office, tech lab, university campus, office me intern, NGO field visit, CSR volunteer day)

#### 4.3 What partners get

- **3 points (icon + ek line):**
  - **Outcome-linked milestones** - You fund results you can check. *(home se juda)*
  - **Live reporting** - See the learners, campuses and districts you fund. *(home se)*
  - **Co-designed programmes** - Built with you for your state, campus or company. *(home se)*
- **Design:** ek wide navy band, 3 columns, gold star accent.

#### 4.4 Ways to partner

- Home ke Get Involved ke 3 cards (CSR · Governments & Institutions · Employers & Mentors) unke **approved text** ke saath, chhote form me.
- **CTA:** Request a partnership deck *(home ka button)*
- **Mobile:** cards stack.

#### 4.5 Next page → Careers

**Word count:** ~170 · **Photos:** 8 (hero 2, partner types 6)

---

### Phase 5: Careers `/about/careers`

**Is page ka kaam:** sahi log attract karna, aur open roles ya CV bhejne ka raasta dena.

#### 5.1 Hero

- **Breadcrumb:** ABOUT US · CAREERS
- **H1:** Do work you can point to.
- **Intro:** A girl who stayed in college. A first salary. A shop that now employs two people. That's how we measure a good year here.
- **Photos (2):** trainer ek classroom me padhata hua + mentor aur student laptop par.
- **Buttons:** See open roles (neeche list tak scroll) · Send your CV (`[careers email]`)

#### 5.2 Where you'll work ⭐ (signature: drag photo reel)

- **Heading:** Your office, some days.
- **Design:** 6–7 photos ki ek horizontal reel jise mouse ya ungli se drag kar sakte hain (home ke ticker jaisa, lekin badi photos aur alag-alag width). Har photo par ek chhota caption tag: *A government school in Raipur* · *A campus in Agartala* · *A district office* · *Our AI lab* · *A women's self-help group meeting* · *Pitch day*. (Captions final photos ke hisaab se badlenge, jagah ke naam sirf active states se.)
- **Mobile:** swipe reel, snap ke saath.
- **Photos:** 6 + 1 home se reuse (lab)

#### 5.3 What it's like here

- **3 short points** (draft, ma'am confirm karein ki ye sach hai):
  - **You'll be in the field.** Schools, colleges and districts, not just a laptop.
  - **You'll see the numbers move.** Every programme reports outcomes, including yours.
  - **You'll own real work early.** *(Ye tabhi rakhenge agar team chhoti hai aur ye sach hai.)*
- Perks, salary, benefits ke baare me kuch nahi likhenge jab tak client na bataye.

#### 5.4 Open roles

- **Filter pills:** All · Programmes · Partnerships · Technology · Fellowships *(client ke roles ke hisaab se badlenge)*
- **Role row:** `[Role title]` · `[Location]` · `[Full-time / Internship]` · Apply →
- Hover par row tint hoti hai aur arrow aage khiskta hai (mega menu link jaisa).
- **Khaali state** (jab koi role na ho): "No open roles right now. Send your CV to [careers email] and we'll write back when something fits."
- **Mobile:** filter pills horizontal scroll, role cards stack.

#### 5.5 Not looking for a job?

- Ek chhota card jo Changemaker Fellow ki taraf le jaye: **Become a Changemaker Fellow** - Volunteer, lead a campus chapter, or give back as an alumni mentor. *(Home ka approved text.)*

#### 5.6 Next page → Our Story

**Word count:** ~190 · **Photos:** 8 nayi (hero 2, reel 6) + 1 home se reuse

---

### Phase 6: Leadership & Board `/about/leadership`

**Is page ka kaam:** mission ke peeche ke asli log dikhana. Isme sab kuch client ke data par depend karta hai.

#### 6.1 Hero

- **Breadcrumb:** ABOUT US · LEADERSHIP & BOARD
- **H1:** The people behind the mission. *(mega menu ki line se)*
- **Intro:** `[1–2 lines client se, ya hum draft karenge jab team ka pata ho]`
- **Photo:** 1 (kaam ki photo, jaise team ka field visit. Stock photo ko team bata ke nahi dikhayenge.)

#### 6.2 Founder's note

- Badi portrait (petal corner) + quote: `[Founder ka 2–3 line ka message, unke shabdon me]` + naam aur role.
- **Design:** bada violet quote mark, quote line-by-line reveal, signature-style naam.
- **Mobile:** portrait upar, quote neeche.

#### 6.3 Leadership team

- **Card:** headshot (petal mask), `[Name]`, `[Role]`. Hover par card palat ke ek line ka bio aur LinkedIn icon.
- **Grid:** desktop 4 column, tablet 2, mobile 1 (ya 2 column chhote cards).
- **Jab tak photos nahi:** initials wala placeholder, petal shape me, brand gradient par. Kisi stock chehre ka use nahi.

#### 6.4 Board & Advisors

- Same card style, thoda chhota. Alag heading.

#### 6.5 Governance strip

- Registrations (12A · 80G · CSR-1) · Board & governance · Annual reports *(footer ka approved text)*
- Chhoti navy strip, links abhi inert.

#### 6.6 Next page → Our Partners

**Word count:** client par depend · **Photos:** 1 + client headshots

---

### Phase 7: Final QA (poore About section ka)

- Saare 6 pages ek saath: 10 widths × 3 browsers ke screenshots, har ek main khud dekhunga.
- Sub-nav, Next cards aur page transitions ka poora loop click karke check.
- Navbar mega menu ke saare About links sahi page par jaate hain.
- Keyboard-only aur reduced-motion walkthrough.
- axe accessibility scan (0 violations target), console me 0 errors.
- Lighthouse ek line me report karenge, uske peeche nahi bhaagenge (demo pehle).

---

## 8. Technical plan

### 8.1 Routing (Phase 0)

- **React Router** add karenge. Routes:
  - `/` → Home (jaisa hai waisa)
  - `/about` → redirect `/about/our-story`
  - `/about/our-story`, `/about/vision-mission-values`, `/about/mission-2030`, `/about/partners`, `/about/careers`, `/about/leadership`
- Har page **lazy-load** hoga (apna alag JS chunk), isliye home page ki speed par asar nahi.
- **Common layout:** Navbar, Footer, FloatingUI, Preloader ek `Layout` me. Pages uske andar badlenge.
- **Route change par:** scroll top par, Lenis reset, purane page ke GSAP ScrollTriggers saaf, naye ke liye `ScrollTrigger.refresh()`, reveal animations naye page par dobara scan.
- **Inner page se home ke section links** (jaise "Programmes" menu): `/#programmes` par jaayenge, home khulega aur us section tak scroll hoga.
- **Har page ka apna `<title>` aur meta description** (React 19 me seedha component me likh sakte hain).
- **Deploy fallback:** `public/_redirects` (Netlify) aur `vercel.json` (Vercel), taaki `/about/careers` seedha khole ya refresh karein to 404 na aaye.

### 8.2 Navbar changes

- About Us mega menu ke 6 links aur "Read our story →" naye pages par jayenge.
- `/about/*` par navbar me "About Us" active dikhega.
- Inner page par navbar shuru se hi halka solid (white/80 glass), kyunki inner hero ka background alag hai. Scroll behaviour (floating pill, smart hide) wahi.
- Mobile menu me bhi wahi links.

### 8.3 Files ka structure

```
src/
  App.jsx                    → routes
  layouts/SiteLayout.jsx     → Navbar + Outlet + Footer + FloatingUI
  pages/Home.jsx             → abhi wala App ka content
  pages/about/
    OurStory.jsx  VisionMissionValues.jsx  Mission2030.jsx
    Partners.jsx  Careers.jsx  Leadership.jsx
  components/about/
    PageHero.jsx  AboutSubNav.jsx  NextPage.jsx  PageTransition.jsx
    FocusAreas.jsx (goal reel)  PinCodeRoller.jsx  TargetPanel.jsx
    PartnerMap.jsx  PhotoReel.jsx  RoleList.jsx  PersonCard.jsx
    about.css (+ har signature component ki apni css, home jaisa)
  data/about/
    focusAreas.js  ourStory.js  vision.js  mission2030.js
    partners.js  careers.js  leadership.js
```

- **Saara text `data/about/*.js` me,** components me hardcoded nahi. Ma'am koi line badlein to sirf ek file badlegi.
- **Photos:** `scripts/photos.json` me naye keys (`about-story-hero`, `focus-girl-education` …). `npm run images` sab bana dega.

### 8.4 Tests

- Content integrity test ko About pages tak badhayenge: `data/about/*.js` ki har line rendered page par mile, aur koi extra visible text na ho.
- axe test har route par.
- `scripts/shoot.mjs` me page path ka option, taaki har page ke screenshots ek command se.

---

## 9. Har phase ka workflow (ek time me ek page)

1. **Copy final:** is plan ka draft content ma'am se approve (ya badla hua).
2. **Photos:** har slot ke 2–3 candidates ki contact sheet → aap pick karo.
3. **Build:** sections upar se neeche, har section ke baad screenshot dekh ke check.
4. **Signature moment + mobile version.**
5. **QA:** 10 widths, 3 browsers, reduced motion, keyboard, console errors.
6. **Aapko dikhana:** screenshots + local link. Feedback ke changes.
7. **Commit** (aapki permission se), phir agla phase.

**Phase 0 (setup, kisi page se pehle):** routing, layout, PageHero, AboutSubNav, NextPage, PageTransition, navbar links, focus areas data. Iske baad Phase 1 (Our Story) shuru.

| Phase | Kaam |
|---|---|
| 0 | Routing + common components |
| 1 | Our Story (5 focus areas) |
| 2 | Vision, Mission & Values |
| 3 | Mission 2030 |
| 4 | Our Partners |
| 5 | Careers |
| 6 | Leadership & Board (client data aane par) |
| 7 | Final QA poore About section ka |

---

## 10. Ma'am / client se ye chahiye (open questions)

1. **5 focus areas ke goals** (Section 2) approve hain? Koi wording badalni hai?
2. **Foundation ki kahani:** kab shuru hua, kisne shuru kiya, kyun? Kya ye Skillzza (company) se juda hai? Our Story me ek line ke liye chahiye. Na mile to page bina iske bhi chalega.
3. **Leadership & Board:** naam, role, headshot (achhi quality, plain background ho to best), 1 line bio, LinkedIn. Founder ka 2–3 line message.
4. **Partners:** partner ke logos, aur kya unhe website par dikhane ki permission hai?
5. **Careers:** abhi koi open roles hain? CV kis email par aaye? Team chhoti hai ya badi (Careers ki ek line isi par depend hai)?
6. **Mission 2030:** kya koi current progress number hai jo dikha sakte hain? Na ho to sirf targets dikhayenge (fake progress nahi).
7. **Home page marquee:** home par "Youth Skilling", "Career-to-Campus", "Entrepreneurship" hain, ma'am ki list me "College Upskilling" aur "AI Upskilling". Kya home ko bhi ma'am ki list se match karna hai? (Default: home ko nahi chhuenge.)
8. **Pin code roller** (Vision page) ka idea theek hai, ya simple statement chahiye?

---

## 11. Jo jaan-boojhkar NAHI karenge

- **Lambe paragraphs:** koi bhi paragraph 2 lines se zyada nahi (desktop par).
- **Har section me animation:** ek page, ek signature moment. Baaki sirf halke reveals.
- **Stock photo ko team ya beneficiary ka naam dena:** nahi. Stories me naam tabhi aayenge jab real ho.
- **Fake numbers ya fake dashboard:** nahi.
- **Naya font ya naya rang:** nahi. Sab home ke tokens se.
- **Carousel jo apne aap tez chale:** autoplay sirf jahan zaroori, pause control ke saath.
