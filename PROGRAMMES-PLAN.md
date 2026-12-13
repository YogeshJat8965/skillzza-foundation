# Skillzza Foundation: Programmes Inner Pages Plan

**Status:** All 4 phases built (Phase 0-4: 11 programme pages), 13 Dec 2026. Phase 3: Young Founders, Changemaker Fellowship. Phase 4: AI for Sustainable Development, Salus AI, AI for Good Fellowships, SDG Launchpad. Waiting on ma'am's review and the details in section 8.
**Scope:** Navbar ke "Programmes" menu ke 11 programmes ke inner pages, 4 groups me.
**Base:** Home aur About Us pages jaisa hi design system (fonts, colors, petal corner, motion). About pages ke shared pieces (page wipe, sub-nav, next card, image pipeline) yahin reuse honge. Detail: [PLAN.md](PLAN.md), [ABOUT-US-PLAN.md](ABOUT-US-PLAN.md).

**Phase ka matlab:** ek phase = navbar ka ek poora group (us group ke saare programme pages ek saath).

---

## 0. Ek nazar me

| Phase | Group (navbar label) | Pages | Group colour |
|---|---|---|---|
| 0 | Setup | Programme template, routes, group sub-nav, navbar links | - |
| 1 | EDUCATION & UPSKILLING | Skillzza Schools · Padho Aage - Girl Education · SkillUp Bharat - Youth Skilling | Blue |
| 2 | EMPLOYABILITY & CAREERS | Career-to-Campus · Her Rise - Women in Leadership | Orange |
| 3 | ENTREPRENEURSHIP & INNOVATION | Young Founders · Changemaker Fellowship | Red |
| 4 | AI FOR IMPACT | AI for Sustainable Development · Salus AI - Innovative Healthcare · AI for Good Fellowships · SDG Launchpad | Navy |

URLs: `/programmes/<programme-id>`. `/programmes` khole to home ke "Our programmes" section par jayega (`/#programmes`), kyunki saare programmes ka overview wahi hai.

---

## 1. Ma'am ke must-haves, programmes par kaise lagenge

| Ma'am ne kya kaha | Programmes pages me kaise |
|---|---|
| Content kam aur achha | Har page **~150–220 words**. Programme ka approved home text hi base hai; usse tod kar 3–4 chhote points banayenge, naya claim nahi. |
| 5 focus areas main focus | Har programme page ke hero me **"Focus area"** chips (Girl Education, School Upskilling, Women Empowerment, College Upskilling, AI Upskilling). Har page par ek line ka **"Goal"** jo Our Story ke goal se juda ho. |
| Images attractive, goal-oriented | Har page ~6–8 photos. Har photo me **result** dikhe (padhti hui ladki, lab me kuch banata student, certificate pakde trainee), sirf "log baithe hue" nahi. |
| AI-generated na lage | Neeche section 3 ke writing rules (About wale hi). Koi "empower, transform, holistic, journey, unlock potential" nahi. |
| Unique design + animations | Har page ka apna ek **signature moment** (section 5). Baaki template common, taaki site ek family lage. |
| Mobile responsive | Har section ka mobile layout plan me likha hai. Check 390 / 768 / 1024 / 1440 par. |

---

## 2. Har programme ka focus area aur goal

Goal lines Our Story ke focus-area goals se li gayi hain, taaki poori site me ek hi baat dohrayi jaye.

| Programme | Focus area chips | Page ka goal line |
|---|---|---|
| Skillzza Schools | School Upskilling · AI Upskilling | A government school classroom that keeps pace with the world outside. |
| Padho Aage | Girl Education | No girl leaves school for want of fees, books or someone in her corner. |
| SkillUp Bharat | College Upskilling · AI Upskilling | Every young person leaves with a skill an employer is hiring for. |
| Career-to-Campus | College Upskilling | Every graduate leaves with a skill an employer is hiring for. |
| Her Rise | Women Empowerment | Her own income, her own savings, her own say at home. |
| Young Founders | Women Empowerment · College Upskilling | *(Phase 3 me draft)* |
| Changemaker Fellowship | College Upskilling | *(Phase 3 me draft)* |
| AI for Impact (4) | AI Upskilling | A student in a small town builds with AI, the same as one in a metro. |

---

## 3. Content rules (About wale hi, short me)

1. **Source pehle:** programme ka home text (`content.js` → `programmes`, `girlsWomen`, `careerToCampus`, `youngFounders`, `labs`, `aiForImpact`). Inke shabd aur facts hi use honge.
2. **Koi naya number nahi.** "Up to 90% scholarship" jaisa jo home par hai wahi. Baaki numbers `[bracket placeholder]`.
3. **Chhote vakya, asli cheezein:** "Class 11", "ITI trainee", "JEE & NEET" jaise specific shabd. Abstract nahi.
4. **Har section me max 1 heading + 1–2 lines.** Points 3–4 se zyada nahi.
5. **Banned:** empower(ing), transform(ative), holistic, journey (home ke approved text ke alawa), unlock potential, cutting-edge, seamless, leverage, synergy, game-changer, "in today's world", "we believe".
6. Hindi programme naam (Padho Aage) ka matlab ek baar, simple: "Padho Aage means *study further*."

---

## 4. Images: rules aur process

- **Har programme ka photo brief** section 5 me hai (kya dikhna chahiye).
- Pexels se, real Indian settings, natural light. Stock-studio, gore-chitte office models, logo/branding wali photos nahi.
- Ek photo poori site me **ek hi baar** (home ki photos reuse sirf zaroorat par, aur tab bhi alag page par).
- Har photo `scripts/photos.json` me (alt + focus point), `npm run images` se AVIF/WebP 480–1600 + blur placeholder + CREDITS.
- Selection: har slot ke liye 6–12 candidates ki contact sheet, phir best. Check: chehre saaf, emotion, kaam hota dikhe, crop 4:5 aur 16:9 dono me chale.

**Photo count:** Phase 1 ≈ 20, Phase 2 ≈ 13, Phase 3 ≈ 13, Phase 4 ≈ 18 (4 page chhote).

---

## 5. Page-by-page plan

### Common template (har programme page)

| # | Section | Kya hai | Mobile |
|---|---|---|---|
| A | **Programme hero** | Breadcrumb `PROGRAMMES · <GROUP> · <NAME>`, H1 = programme name, subtitle (home), ek promise line, focus-area chips, 1–2 buttons, photo composition (har page alag) | Text upar, photo neeche |
| B | **Group sub-nav** | Sticky pill bar: us group ke programmes + "All programmes" | Horizontal scroll, active centre me |
| C | **Goal strip** | `GOAL` label + goal line (section 2), focus area colour | Wrap |
| D | **Signature section** | Har page ka apna (neeche) | Har page ka mobile version likha hai |
| E | **What we do** | 3–4 points, har point ke saath photo/icon | Stack |
| F | **CTA band** | Home ke approved CTA (partner / apply / sponsor) | Buttons full width |
| G | **Next programme** | Group ka agla programme; group ka last ho to agle group ka pehla | Same |

Footer + floating UI sab pages par.

---

### Phase 1: EDUCATION & UPSKILLING (blue group)

#### 1.1 Skillzza Schools `/programmes/skillzza-schools`

- **Accent:** blue · **Focus:** School Upskilling, AI Upskilling
- **Home source:** "Future-ready schools: AI, digital and creative learning for students, professional development for teachers, and AI, virtual and innovation labs - free for government and low-income schools."
- **Hero:** H1 *Skillzza Schools* · subtitle *School Education Upskilling* · line: *Future-ready schools, free for government and low-income schools.* · Buttons: *Request a partnership deck* (home) · *Set up a lab* (home)
- **Hero visual:** ek badi classroom photo + do chhoti "window" photos (lab, teacher) jo upar se khul ke aati hain, jaise school ki khidkiyan.
- **Signature: "One school, three upgrades"** (sticky scroll story)
  - Left: sticky photo frame; right: 3 blocks scroll hote hain. Har block aate hi photo badalti hai aur ek progress rail bharti hai.
  - 1 **Students:** AI, digital and creative learning.
  - 2 **Teachers:** Training that keeps them ahead of their students, not behind.
  - 3 **Labs:** AI, virtual and innovation labs inside the school.
  - Mobile: sticky nahi; har block ki apni photo card.
- **What we do → Labs strip:** home ke 3 labs (AI Learning Labs, Virtual Labs, Innovation Labs) chhote cards, home text ke saath.
- **Statement band:** *Free for government and low-income schools.* (marker sweep, home phrase)
- **CTA:** *Bring a programme to your state, school, campus or company* + *Request a partnership deck* (home)
- **Photos (6):** classroom with engaged students · teacher training session · students in AI/computer lab · kids coding/creating · virtual lab on tablet/phone · innovation/maker lab

#### 1.2 Padho Aage - Girl Education `/programmes/padho-aage`

- **Accent:** violet · **Focus:** Girl Education
- **Home source:** "Scholarships, mentoring and family engagement so girls complete school, enter college and choose careers - including up to 90% scholarships on JEE & NEET preparation." + girlsWomen items (Skillzza Scholarship, Girls in Tech & AI cohorts) + CTAs *Apply for scholarship* / *Sponsor a girl*.
- **Hero:** H1 *Padho Aage* · subtitle *Girl Education* · line: *Padho Aage means "study further". So girls complete school, enter college and choose careers.* · Buttons: *Apply for scholarship* · *Sponsor a girl*
- **Hero visual:** ek ladki ki portrait-style photo (padhte hue) badi, saath me violet petal aur ek chhota "Class 11 → College" tag.
- **Signature: "Her path"** (scroll se banti line)
  - Ek violet path line scroll ke saath neeche draw hoti hai, 3 milestones par rukti hai:
  - **Complete school** → scholarship aur books (photo: schoolgirls in class)
  - **Enter college** → mentoring (photo: girl on campus / with mentor)
  - **Choose a career** → Girls in Tech & AI cohorts (photo: girl at computer/lab)
  - Har milestone par photo petal-mask me khulti hai. Mobile: line left side me, cards right.
- **Highlight: "Up to 90%"** bada odometer number + *scholarship on JEE & NEET preparation for students from underprivileged families* (home) + button *Apply for scholarship*.
- **What we do (3):** Scholarships · Mentoring · Family engagement (har ek ki ek line, photo ke saath). *Family engagement* ke liye photo: maa-beti / ghar par visit.
- **CTA:** *Sponsor a girl* (home) band, violet.
- **Photos (7):** hero girl studying · schoolgirls in class · girl with mentor · girl in college · girl at computer/STEM · mother and daughter · girls group walking to school

#### 1.3 SkillUp Bharat - Youth Skilling `/programmes/skillup-bharat`

- **Accent:** gold/orange · **Focus:** College Upskilling, AI Upskilling
- **Home source:** "AI, digital, creative and life skills for college students, ITI trainees and out-of-school young people, with government-recognised certification."
- **Hero:** H1 *SkillUp Bharat* · subtitle *Youth Skilling* · line: *Skills that get you hired, with a certificate that counts.* · Buttons: *Request a partnership deck* · *See the skill tracks*
- **Hero visual:** 3 photos ek ke upar ek fan (college student, ITI trainee, young woman) - teen audiences.
- **Signature: "Four skill tracks"** (expanding panels)
  - 4 vertical panels: **AI** · **Digital** · **Creative** · **Life skills**. Hover/focus/tap par panel chauda hota hai aur photo + ek line dikhti hai; baaki patle ho jaate hain (bade text label ghoomte hue).
  - Mobile: 4 stacked cards, tap par khulte hain (accordion).
- **Who it's for (3 photo cards):** College students · ITI trainees · Out-of-school young people (home words).
- **Certification card:** certificate-style card, ek seal "stamp" animation ke saath: *Government-recognised certification* (home). Certifying body `[placeholder]`.
- **CTA:** partnership band.
- **Photos (7):** hero 3 (student, ITI trainee, young woman) · AI track · digital track · creative track · life skills (group discussion)

**Phase 1 total:** ~20 nayi photos, ~600 words (3 pages).

---

### Phase 2: EMPLOYABILITY & CAREERS (orange group)

#### 2.1 Career-to-Campus `/programmes/career-to-campus`

- **Accent:** orange · **Focus:** College Upskilling
- **Home source:** programme body + `careerToCampus` section (title *We bring the careers to the campus - not the other way round.*, 4 items, CTA *Bring it to your campus →*).
- **Signature: "The campus map"** - ek illustrated campus (SVG) jisme 4 pins: Masterclass hall, Job simulation room, Virtual internship desk, Hiring day ground. Pin par hover/tap → photo + ek line.
- **Highlight:** *especially in Tier-2 and Tier-3 India* - India map dots (home ke active states).
- **Photos (6–7):** masterclass · job simulation · intern · campus hiring · ITI / polytechnic

#### 2.2 Her Rise - Women in Leadership `/programmes/her-rise`

- **Accent:** red · **Focus:** Women Empowerment
- **Home source:** programme body + girlsWomen *Women's livelihood & return-to-work*.
- **Signature: "Three doors"** - teen doors (Back to work · Into enterprise · Into leadership) jo scroll par khulte hain aur andar photo.
- **Photos (6):** woman on laptop at home · woman in her shop · woman leading a meeting · digital/financial training · return to work

### Phase 3: ENTREPRENEURSHIP & INNOVATION (red group)

#### 3.1 Young Founders `/programmes/young-founders`

- **Home source:** programme body + `youngFounders` (title *Job seekers today. Job creators tomorrow.*, 4 items, CTA *Apply as a founder →*).
- **Signature: "Idea to enterprise"** - 4 stage track (Innovation challenge → Bootcamp → Seed grant → National pitch day), ek rocket/star track par chalta hua.

#### 3.2 Changemaker Fellowship `/programmes/changemaker-fellowship`

- **Home source:** getInvolved *Become a Changemaker Fellow* + pathway *Changemaker Fellows* (Lead step).
- **Signature: "Pay it forward loop"** - circle: Learner → Fellow → Mentor → (back to) Learner.
- Content kam hai, isliye ma'am se fellowship details chahiye (duration, kaun apply kare).

### Phase 4: AI FOR IMPACT (navy group)

4 chhote pages, ek hi dark "lab" style (navy, grid lines, gold). Har page: hero + 3 problem areas + CTA (home ke *Learn more / Apply / Submit an idea*).
- **AI for Sustainable Development:** climate, water, agriculture, resilient communities (home) → 4 tiles.
- **Salus AI:** access, awareness, care → 3 tiles.
- **AI for Good Fellowships:** fellow profile placeholders + *Apply →*.
- **SDG Launchpad:** *idea to scale* ladder + *Submit an idea →*. SDG 4 · 5 · 8 badges.
- **Signature (group):** "signal" animation - dots network jo har page ke hero me alag pattern banata hai.

---

## 6. Technical plan

### 6.1 Data
- `src/data/programmes/index.js` - registry: `{ id, name, group, accent, path, image, ready, fallback }` + helpers `programmeHref(id)`, `groupOf(id)`, `nextProgramme(id)`.
- Har page ka copy alag file: `src/data/programmes/<id>.js`, home text `content.js` se import (copy-paste nahi).

### 6.2 Components (`src/components/programmes/`)
- `ProgrammeHero` (About ke `PageHero` ko reuse karke: crumbs, chips, actions)
- `GroupSubNav` (About sub-nav jaisa, group ke programmes)
- `GoalStrip`, `CtaBand`, `NextProgramme`
- Signature components page-wise (`SchoolUpgrades`, `HerPath`, `SkillTracks`, ...)
- CSS: `programmes.css` (shared) + har page ki chhoti CSS.

### 6.3 Routing aur links
- `App.jsx`: `/programmes/:id` ke liye har ready page ka lazy route; `/programmes` → `/#programmes`.
- `navigation.js`: Programmes menu ke links `programmeHref(id)` se; ready nahi to purana home anchor (`#programmes` + focus).
- Home ka **"Learn more →"** (Programmes section) aur footer ke programme links bhi ready page par jayenge. (Sirf href badlega, home ka text nahi.)

### 6.4 Tests (light, user ke kehne par)
- `tests/programmes.spec.js`: har page ka copy desktop + mobile par dikhe, title sahi.
- a11y spec me naye pages add.
- Ek baar suite + 390/768/1440 screenshots per phase. Cross-browser nahi.

---

## 7. Har phase ka workflow

1. Photos: har slot ke candidates → contact sheet → best choose → `photos.json` → `npm run images`.
2. Data file (copy) → components → CSS.
3. Route + `ready: true` + navbar link.
4. Screenshots 390 / 768 / 1440 (+1024 jahan grid badalta hai), overflow 0, console errors 0.
5. Lint + build + tests ek baar.
6. Plan ka status update, user ko short report (Hinglish).

---

## 8. Ma'am / client se chahiye

1. **Padho Aage:** scholarship apply karne ka process / form link? "Sponsor a girl" kahan jaye?
2. **SkillUp Bharat:** certification kis body ka hai (NSDC / Skill India / koi aur)?
3. **Skillzza Schools:** kitne schools/states me chal raha hai (number dikhana ho to)?
4. **Changemaker Fellowship:** duration, eligibility, kya milta hai.
5. **AI for Impact:** koi real project / partner naam dikha sakte hain?

Jab tak jawab nahi, `[placeholder]` ya home ka approved text hi rahega. Fake numbers kabhi nahi.

---

## 9. Jo jaan-boojhkar NAHI karenge

- Fake testimonials, fake numbers, fake partner logos.
- Har programme ka lamba "About the programme" essay.
- Stock photos jo India ki na lagen ya branding dikhayen.
- Home page ka content badalna (sirf links ke href update honge).
