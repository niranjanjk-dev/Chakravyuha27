# CHAKRAVYUHA ’27

Official website for **CHAKRAVYUHA ’27** — the National-Level Technical Symposium organized by **KPRIET**, **MI-QUINIX**, **IEEE RAS**, and **IEEE VTS** (Thursday, Feb 25 & Friday, Feb 26, 2027).

- **Paid Registrations Open:** January 5, 2027
- **Total Cash Prize Pool:** ₹57,500 — Immediate On-Spot Handover *(Robotics: ₹28,000 · Technical: ₹22,500 · Non-Tech: ₹7,000)*
- **GST Rule:** All fees are 100% inclusive of 18% GST
- **Day 2 Combos (FN + AN, ₹50 off):** 2NT ₹450 · 1T+1NT ₹550 · 2T ₹650

---

## Project Structure

```text
Chakravyuha-main/
├── index.html           # Main homepage
├── event.html           # Single unified events directory & detail page
├── events-data.js       # 15 locked events, pricing, coordinators & Google Forms
└── assets/
    ├── transition.mp4   # Fixed full-page looping background video (1.83 MB)
    ├── bg.webp          # Fail-safe fallback background (if video fails)
    ├── logo.webp        # Main logo (navbar, hero, favicon)
    ├── kpriet.webp      # KPRIET logo (Battle Allies card)
    ├── kpriet-campus.*  # KPRIET campus photo (About → Host Institution card)
    ├── mechatronics.*   # Dept. of Mechatronics image
    ├── mi-quinix.webp   # MI-QUINIX logo
    ├── ieee-ras.webp    # IEEE RAS logo
    ├── ieee-vts.webp    # IEEE VTS logo
    └── events/          # Drop event banner images here (optional)
```

---

## How to Name & Upload Images

All images use **lowercase kebab-case names** and **auto-detect extensions** (`.jpg`, `.jpeg`, `.png`, or `.webp`). You can replace any image with a different format using the same name — no code changes needed!

### 1. Homepage Images (place in `assets/`)

| File Name (any ext) | Used For |
| :--- | :--- |
| `bg` | Full-page background (`assets/bg.jpeg`) |
| `logo` | Navbar logo, hero logo & browser favicon (`assets/logo.png`) |
| `kpriet` | KPRIET logo in Battle Allies card (`assets/kpriet.png`) |
| `kpriet-campus` | KPRIET campus photo in About → Host Institution card |
| `mechatronics` | Department of Mechatronics card |
| `mi-quinix` | Battle Allies card |
| `ieee-ras` | Battle Allies card |
| `ieee-vts` | Battle Allies card |

### 2. Event Images (place in `assets/events/`)

Drop an image named after the exact event ID (any `.jpg`, `.jpeg`, `.png`, or `.webp`):

| Day & Session | Event Name | File Name |
| :--- | :--- | :--- |
| Day 1 · Full Day | Hands-on Robotics Workshop | `hands-on-robotics-workshop` |
| Day 1 · Full Day | COE EV & HV Workshop | `coe-ev-hv-workshop` |
| Day 1 · Full Day | Bosch Industry Workshop | `bosch-industry-workshop` |
| Day 1 · Full Day | Line Follower | `line-follower` |
| Day 1 · Full Day | Robo Race | `robo-race` |
| Day 1 · Full Day | Robo Soccer | `robo-soccer` |
| Day 2 · Forenoon | Project Expo | `project-expo` |
| Day 2 · Forenoon | FUSION FORGE – Design Model Print | `fusion-forge` |
| Day 2 · Forenoon | Idea Pitch | `idea-pitch` |
| Day 2 · Forenoon | Memory Master | `memory-master` |
| Day 2 · Forenoon | Word Rush | `word-rush` |
| Day 2 · Afternoon | Quiz to Bid | `quiz-to-bid` |
| Day 2 · Afternoon | Riddle Circuit Build (RCB) | `riddle-circuit-build` |
| Day 2 · Afternoon | IPL Auction | `ipl-auction` |
| Day 2 · Afternoon | Lyric Decode | `lyric-decode` |

*(Events without an uploaded image automatically display a clean dark-gold icon banner.)*

---

## Pending Items (Plug In When Ready)

1. Replace `"To Be Announced"` in `venue` fields inside `events-data.js` with final rooms.
2. Add rulebook PDF paths to `pdf` fields inside `events-data.js`.
3. Add phone numbers for **Vasantha Prabhu C** and **Mukesh Kanna B R** in `window.SITE_CONFIG.contactRouting.leadership`.
4. Update the 3 Google Form links in `window.CHAKRA_FORMS` if needed (and plug in the verified UPI QR on Jan 4).

---

## Run Locally

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Then open **http://127.0.0.1:8000/** (or **http://127.0.0.1:8000/event.html** for all 15 events).
