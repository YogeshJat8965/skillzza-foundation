# Navbar: har link kahin na kahin jaye

**Status:** Built 13 Dec 2026 — 4 naye pages live, koi navbar link `#` nahi. Lint + build OK, 93/93 tests pass. Commit pending (user ke bolne par).

## 1. Audit (navbar ke saare clickable items)

| Menu | Link | Pehle | Ab |
|---|---|---|---|
| About Us | 6 links + CTA | Apne pages | Same (theek) |
| Programmes | 11 links + CTA | Apne pages / `#programmes` | Same (theek) |
| Labs | AI / Virtual / Innovation Labs + CTA | Home `#labs` (card highlight) | Same (theek) |
| Scholarships | About the Scholarship | Home `#girls-women-first` | Same (section maujood hai) |
| Scholarships | **Eligibility & How to Apply** | `#` (kahin nahi) | **Naya page** `/scholarships/how-to-apply` |
| Scholarships | Scholar Stories | Home `#stories` | Same |
| Impact | Impact Dashboard, Where We Work | Home `#impact` (+ map highlight) | Same |
| Impact | **Community Projects** | `#` | **Naya page** `/impact/community-projects` |
| Impact | **Reports & Publications** | `#` | **Naya page** `/impact/reports` |
| Impact | Stories of Change | Home `#stories` | Same |
| Impact | **News & Events** | `#` | **Naya page** `/impact/news-and-events` |
| Get Involved | 6 links + CTA | Home `#get-involved` / `#donate` | Same (theek) |
| Contact Us | button | Footer `#contact` (har page par) | Same |

Rule: home par section hai to wahi scroll (focus highlight ke saath); kahin nahi hai to naya page.

## 2. Naye pages (4)

Sab ek common frame me (`HubPage`): hero + us menu ke siblings ka sub-nav (home anchors bhi) + sections + closing band + next + footer. Hash links (`/impact/reports#transparency`) seedha section par khulenge.

| Page | Signature | Home facts used | Placeholder (ma'am se) |
|---|---|---|---|
| Eligibility & How to Apply (violet) | Checklist jo tick hoti hai + "application ticket" jis par "Up to 90%" stamp lagta hai | Up to 90% scholarship, JEE & NEET, underprivileged families, Apply for scholarship | Class/year, income limit, form link, documents, selection process |
| Community Projects (gold) | Pin-board: 4 project cards jo board par pinned hain | Labs in communities, Adopt a District, campus chapters, AI for real problems, 7 states | Project write-ups |
| Reports & Publications (navy) | Report covers ka shelf (3D) + registrations list | Outcomes not attendance, every rupee visible, 80G, programme designs on request, impact data line | Report years, registration numbers, grievance officer |
| News & Events (red) | Tear-off calendar tiles | National pitch day, innovation challenges, campus hiring days, masterclasses | Dates, cities, media contact |

Footer ke "Transparency" links (Annual reports, Financial statements, Registrations, Board & governance, Grievance) bhi `#` the; ab Reports page ke sections / Leadership page par jayenge (sirf href).

## 3. Kya NAHI karenge
- Fake reports, fake news, fake dates, fake registration numbers: sab `[bracket]` me.
- Home ka text nahi badlega (sirf href).

## 4. Check
- Test: navbar me koi link `#` par na ho; 4 pages ka copy desktop + mobile; a11y.
- 390 / 768 / 1440 screenshots, overflow 0, errors 0.
