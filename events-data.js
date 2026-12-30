/**
 * ============================================================================
 * CHAKRAVYUHA ’27 — OFFICIAL WEBSITE DATA (15 LOCKED EVENTS — FINAL)
 * ============================================================================
 * Dates: Thursday, Feb 25 & Friday, Feb 26, 2027
 * Total Cash Prize Pool: ₹57,500 — Immediate On-Spot Handover
 * Launch Banner: Paid Registrations Open Jan 5
 * GST Rule: All fees are 100% Inclusive of 18% GST.
 *
 * Pending items (plug in when ready):
 *   1. Replace "To Be Announced" in `venue` fields with final rooms.
 *   2. Add rulebook PDF paths to `pdf` fields when ready.
 *   3. Add phone numbers for Vasantha & Mukesh in SITE_CONFIG.contactRouting.
 *   4. Update the 3 Google Form links in window.CHAKRA_FORMS if URLs change.
 * ============================================================================
 */

window.CHAKRA_FORMS = {
  robotics: {
    title: 'Robotics Events',
    subtitle: 'Line Follower · Robo Race · Robo Soccer (Day 1 — Feb 25)',
    url: 'https://docs.google.com/forms/d/e/1FAIpQLSeQQED54lVo7DFKVnCFZc7AHKCVGSQ2HU1r6-pDHjRocoagoQ/viewform?usp=sharing&ouid=116378546171527540986'
  },
  workshops: {
    title: 'Workshops',
    subtitle: 'Hands-on Robotics · EV & HV · Bosch Industry (Day 1 — Feb 25)',
    url: 'https://docs.google.com/forms/d/e/1FAIpQLSdoS7h7kYyQNp2vcxkVtnXJtkxImScIf0z8d-i5MHOVA02FDw/viewform?usp=dialog'
  },
  events: {
    title: 'Technical & Non-Tech Events',
    subtitle: 'Day 2 — Feb 26 · Combos: 2NT ₹450 · 1T+1NT ₹550 · 2T ₹650',
    url: 'https://docs.google.com/forms/d/e/1FAIpQLSe6yEvhKGe1gpEP79diDBtttjoTFHDNgm8qOlZ4bdIcak-ooQ/viewform?usp=sharing&ouid=116378546171527540986'
  }
};

window.SITE_CONFIG = {
  eventTitle: 'CHAKRAVYUHA ’27',
  subtitle: 'National-Level Technical Symposium',
  institution: 'Department of Mechatronics Engineering, KPR Institute of Engineering and Technology (KPRIET), Coimbatore',
  organizers: ['KPRIET', 'MI-QUINIX', 'IEEE RAS', 'IEEE VTS'],
  dates: 'February 25 & 26, 2027',
  day1Date: 'Thursday, Feb 25, 2027',
  day2Date: 'Friday, Feb 26, 2027',
  launchBanner: 'Paid Registrations Open Jan 5',
  registrationsOpenDate: 'January 5, 2027',
  onlineCutoffDate: 'Thursday, February 18, 2027',
  totalPrizePool: '₹57,500',
  totalPrizePoolAmount: 57500,
  prizeHandoverNote: 'Immediate On-Spot Handover',
  pricingPolicy: {
    gstInclusive: true,
    taxNote: 'All fees are 100% inclusive of 18% GST and non-refundable.',
    day2Combos: [
      { code: '2NT', label: '2 Non-Tech (1 FN + 1 AN)', price: 450, savings: 50 },
      { code: '1T+1NT', label: '1 Tech + 1 Non-Tech (1 FN + 1 AN)', price: 550, savings: 50 },
      { code: '2T', label: '2 Tech (1 FN + 1 AN)', price: 650, savings: 50 }
    ],
    passTypeNote: 'Single-Day Standalone Passes (no hostel / overnight accommodation).'
  },
  contactRouting: {
    paymentSupport: {
      label: 'UPI, UTR & Registration Support',
      name: 'MARIMBI SHAKILA K',
      phone: '+91 89460 30784',
      whatsappLink: 'https://wa.me/918946030784?text=Hi%2C%20I%20need%20help%20with%20UPI%20/%20UTR%20payment%20verification%20for%20CHAKRAVYUHA%20%E2%80%9927.',
      email: 'miquinix@kpriet.ac.in'
    },
    leadership: [
      { name: 'VASANTHA PRABHU C', role: 'President, MI-QUINIX', phone: null },
      { name: 'MUKESH KANNA B R', role: 'Secretary, MI-QUINIX', phone: null }
    ],
    facultyAdvisor: {
      name: 'Mr. E. Joel',
      role: 'Faculty Advisor, MI-QUINIX'
    },
    email: 'miquinix@kpriet.ac.in'
  }
};

window.CHAKRA_EVENTS = [
  // ================= DAY 1: WORKSHOPS (THU, 25 FEB 2027) =================
  {
    sno: 1,
    id: 'hands-on-robotics-workshop',
    name: 'Hands-on Robotics Workshop',
    category: 'Workshops',
    icon: 'fa-solid fa-robot',
    day: 1,
    session: 'FULL_DAY',
    sessionLabel: 'Full Day',
    dateLabel: 'Thu, 25 Feb 2027',
    timeOnly: '10:15 AM – 3:30 PM (Report 8:30 AM)',
    venue: 'To Be Announced',
    team: 'Individual',
    seatCap: '50 Seats',
    feeBase: 350,
    feeUnit: 'per head',
    feeLabel: '₹350 / head',
    day2ComboEligible: false,
    prizePoolAmount: 0,
    prize: 'KPRIET Cert',
    prizeDisplay: 'KPRIET Workshop Certificate',
    pdf: null,
    tagline: 'Full-day hands-on lab covering autonomous robot architecture, sensor interfacing, actuator control, and live firmware execution.',
    desc: 'A full-day guided laboratory workshop covering autonomous robot architecture, optical and ultrasonic sensor interfacing, PWM actuator control, and live firmware compilation, debugging, and supervised autonomous task execution.',
    highlights: [
      'Morning: System architecture, optical/ultrasonic sensor interfacing & PWM actuator control',
      'Afternoon: Live firmware compilation, debugging & supervised autonomous task build',
      'Strictly capped at 50 seats — verified KPRIET Certificate upon full-day attendance'
    ],
    publicCoordinator: {
      name: 'HARIKRISHNA V',
      phone: '+91 93441 80186',
      whatsappLink: 'https://wa.me/919344180186?text=Hi%20Harikrishna%20V%2C%20I%20have%20a%20query%20regarding%20Hands-on%20Robotics%20Workshop%20at%20CHAKRAVYUHA%20%E2%80%9927.'
    }
  },
  {
    sno: 2,
    id: 'coe-ev-hv-workshop',
    name: 'COE EV & HV Workshop',
    category: 'Workshops',
    icon: 'fa-solid fa-bolt',
    day: 1,
    session: 'FULL_DAY',
    sessionLabel: 'Full Day',
    dateLabel: 'Thu, 25 Feb 2027',
    timeOnly: '10:15 AM – 3:30 PM (Report 8:30 AM)',
    venue: 'To Be Announced',
    team: 'Individual',
    seatCap: '50 Seats',
    feeBase: 350,
    feeUnit: 'per head',
    feeLabel: '₹350 / head',
    day2ComboEligible: false,
    prizePoolAmount: 0,
    prize: 'KPRIET Cert',
    prizeDisplay: 'KPRIET COE Workshop Certificate',
    pdf: null,
    tagline: 'Centre of Excellence training on EV powertrain architecture, High-Voltage safety, BMS, and BLDC/PMSM motor drives.',
    desc: 'Hands-on Centre of Excellence training exploring electric vehicle traction packs, inverters, DC-DC converters, High-Voltage safety procedures, BMS cell balancing/diagnostics, and trainer-led BLDC/PMSM motor drive rig demonstrations.',
    highlights: [
      'Morning: EV traction packs, inverters, DC-DC converters & mandatory HV safety briefing',
      'Afternoon: BMS cell balancing/diagnostics & trainer-led BLDC/PMSM rig demos',
      'Closed-toe footwear recommended; strictly capped at 50 seats with KPRIET Cert'
    ],
    publicCoordinator: {
      name: 'KIRTHIKKRAJ J S',
      phone: '+91 94875 02186',
      whatsappLink: 'https://wa.me/919487502186?text=Hi%20Kirthikkraj%20J%20S%2C%20I%20have%20a%20query%20regarding%20COE%20EV%20%26%20HV%20Workshop%20at%20CHAKRAVYUHA%20%E2%80%9927.'
    }
  },
  {
    sno: 3,
    id: 'bosch-industry-workshop',
    name: 'Bosch Industry Workshop',
    category: 'Workshops',
    icon: 'fa-solid fa-gears',
    day: 1,
    session: 'FULL_DAY',
    sessionLabel: 'Full Day',
    dateLabel: 'Thu, 25 Feb 2027',
    timeOnly: '10:15 AM – 3:30 PM (Report 8:30 AM)',
    venue: 'To Be Announced',
    team: 'Individual',
    seatCap: '50 Seats',
    feeBase: 500,
    feeUnit: 'per head',
    feeLabel: '₹500 / head',
    day2ComboEligible: false,
    prizePoolAmount: 0,
    prize: 'Bosch Cert',
    prizeDisplay: 'Co-Branded Bosch Certificate',
    pdf: null,
    tagline: 'Flagship industry-led workshop by an external Bosch specialist on industrial automation, fluid power, and Industry 4.0.',
    desc: 'A flagship industry-led full-day training delivered by an external Bosch specialist covering PLC/industrial automation, live electro-hydraulics and pneumatics on Bosch rigs, Industry 4.0 smart manufacturing, condition monitoring, and interactive Q&A.',
    highlights: [
      'Morning: PLC/industrial automation & live electro-hydraulics/pneumatics on Bosch rigs',
      'Afternoon: Industry 4.0 smart manufacturing, condition monitoring & interactive Q&A',
      'Strictly capped at 50 seats — Bosch Certificate upon full-day attendance'
    ],
    publicCoordinator: {
      name: 'BAGADHEESHWARAN M',
      phone: '+91 97893 25891',
      whatsappLink: 'https://wa.me/919789325891?text=Hi%20Bagadheeshwaran%20M%2C%20I%20have%20a%20query%20regarding%20Bosch%20Industry%20Workshop%20at%20CHAKRAVYUHA%20%E2%80%9927.'
    }
  },

  // ================= DAY 1: ROBOTICS (THU, 25 FEB 2027 · ₹28,000 POOL) =================
  {
    sno: 4,
    id: 'line-follower',
    name: 'Line Follower',
    category: 'Robotics',
    icon: 'fa-solid fa-route',
    day: 1,
    session: 'FULL_DAY',
    sessionLabel: 'Full Day',
    dateLabel: 'Thu, 25 Feb 2027',
    timeOnly: '10:30 AM – 2:30 PM (Inspect: 8:30 AM)',
    venue: 'To Be Announced',
    team: '2–3 / team',
    seatCap: '15 Teams',
    feeBase: 800,
    feeUnit: 'per team',
    feeLabel: '₹800 / team',
    day2ComboEligible: false,
    prizePoolAmount: 8000,
    prize: '₹8,000',
    prizeDisplay: '₹8,000 (1st: ₹4,000 | 2nd: ₹2,500 | 3rd: ₹1,500)',
    pdf: null,
    tagline: '100% autonomous custom mobile robots navigating sharp turns, loops, and intersections on an indoor high-contrast track.',
    desc: 'Build and tune a 100% autonomous custom line-following robot to conquer sharp turns, loops, and intersections on an indoor matte flex arena. No LEGO kits or manual control allowed — precision sensors and PID tuning win the clock.',
    highlights: [
      'Specs: Max 25×25×25 cm, 2.0 kg, ≤ 12V DC on-board battery; custom build only (no LEGO kits)',
      'Indoor arena: 2.5–3.0 cm black line on white matte flex; 4-min run limit, max 3 resets (+10s)',
      'Mandatory 8:30–9:30 AM Bot Tech Inspection; immediate on-spot cash handover'
    ],
    publicCoordinator: {
      name: 'HEMANATH R',
      phone: '+91 63696 93410',
      whatsappLink: 'https://wa.me/916369693410?text=Hi%20Hemanath%20R%2C%20I%20have%20a%20query%20regarding%20Line%20Follower%20at%20CHAKRAVYUHA%20%E2%80%9927.'
    }
  },
  {
    sno: 5,
    id: 'robo-race',
    name: 'Robo Race',
    category: 'Robotics',
    icon: 'fa-solid fa-flag-checkered',
    day: 1,
    session: 'FULL_DAY',
    sessionLabel: 'Full Day',
    dateLabel: 'Thu, 25 Feb 2027',
    timeOnly: '10:30 AM – 3:30 PM (Inspect: 8:30 AM)',
    venue: 'To Be Announced',
    team: '4 / team',
    seatCap: '15 Teams',
    feeBase: 1000,
    feeUnit: 'per team',
    feeLabel: '₹1,000 / team',
    day2ComboEligible: false,
    prizePoolAmount: 10000,
    prize: '₹10,000',
    prizeDisplay: '₹10,000 (1st: ₹5,000 | 2nd: ₹3,000 | 3rd: ₹2,000)',
    pdf: null,
    tagline: 'All-terrain individual timed trials testing torque, traction, and driver precision across ramps, gravel, and obstacles.',
    desc: 'Push your custom RC robot across an outdoor all-terrain obstacle track featuring ramps, gravel patches, and precision hazards. Individual timed qualifiers send the Top 6 into the Championship Final.',
    highlights: [
      'Format: Individual Timed Trials (R1 Qualifier → Top 6 Championship Final); 5-min run limit',
      'Specs: Max 30×30×30 cm, 5.0 kg, ≤ 24V DC; wireless preferred (wired min 5m slack); no toy RC cars',
      'Penalties: +10s reset (max 3), +20s obstacle skip (max 2); mandatory 8:30 AM Bot Inspection'
    ],
    publicCoordinator: {
      name: 'MURALI MURUGAN R',
      phone: '+91 99430 08448',
      whatsappLink: 'https://wa.me/919943008448?text=Hi%20Murali%20Murugan%20R%2C%20I%20have%20a%20query%20regarding%20Robo%20Race%20at%20CHAKRAVYUHA%20%E2%80%9927.'
    }
  },
  {
    sno: 6,
    id: 'robo-soccer',
    name: 'Robo Soccer',
    category: 'Robotics',
    icon: 'fa-solid fa-futbol',
    day: 1,
    session: 'FULL_DAY',
    sessionLabel: 'Full Day',
    dateLabel: 'Thu, 25 Feb 2027',
    timeOnly: '1:30 PM – 4:45 PM (Inspect: 8:30 AM)',
    venue: 'To Be Announced',
    team: '4 / team',
    seatCap: '16 Teams',
    feeBase: 1000,
    feeUnit: 'per team',
    feeLabel: '₹1,000 / team',
    day2ComboEligible: false,
    prizePoolAmount: 10000,
    prize: '₹10,000',
    prizeDisplay: '₹10,000 (1st: ₹5,000 | 2nd: ₹3,000 | 3rd: ₹2,000)',
    pdf: null,
    tagline: 'Flagship Day 1 showstopper: 16-team 1v1 robotic soccer knockout across intense timed halves.',
    desc: 'Go head-to-head in our flagship Day 1 showstopper — a 16-team 1v1 robotic soccer knockout arena testing pushing power, U-scoop ball control, tactical driving, and clutch penalty shootouts.',
    highlights: [
      'Specs: Max 30×30×30 cm (U-scoop ≤ 5×15 cm), 5.0 kg, ≤ 18V DC; zero weapons or ball trapping (>5s)',
      'Matchplay: 2×3 min halves + 1-min timeout; Golden Goal → 3-kick Penalty Shootout tie-breaker',
      'Mandatory 8:30 AM Bot Inspection; immediate on-spot cash handover & trophies'
    ],
    publicCoordinator: {
      name: 'SHARUHASAN S',
      phone: '+91 81485 48574',
      whatsappLink: 'https://wa.me/918148548574?text=Hi%20Sharuhasan%20S%2C%20I%20have%20a%20query%20regarding%20Robo%20Soccer%20at%20CHAKRAVYUHA%20%E2%80%9927.'
    }
  },

  // ================= DAY 2 FORENOON (FRI, 26 FEB 2027 · 9:30 AM – 12:30 PM) =================
  {
    sno: 7,
    id: 'project-expo',
    name: 'Project Expo',
    category: 'Technical',
    icon: 'fa-solid fa-microchip',
    day: 2,
    session: 'FN',
    sessionLabel: 'Forenoon (FN)',
    dateLabel: 'Fri, 26 Feb 2027',
    timeOnly: 'Forenoon (9:30 AM – 12:30 PM)',
    venue: 'To Be Announced',
    team: '2–3 / team',
    seatCap: null,
    feeBase: 350,
    feeUnit: 'per head',
    feeLabel: '₹350 / head',
    day2ComboEligible: true,
    prizePoolAmount: 7000,
    prize: '₹7,000',
    prizeDisplay: '₹7,000 Cash Prize — Immediate On-Spot Handover',
    pdf: null,
    tagline: 'Flagship Day 2 exhibition showcasing working hardware prototypes and mechatronic systems before an industry & faculty jury.',
    desc: 'Exhibit your working hardware prototype or mechatronic system directly before an industry and faculty jury. Setup runs from 8:45–9:30 AM, followed by a focused 7-minute jury walkthrough (5-min demo + 2-min Q&A).',
    highlights: [
      'Working physical prototype mandatory (PPT-only entries ineligible); 7-min jury walkthrough (5m demo + 2m Q&A)',
      '1 table, 2 chairs & 1×230V AC socket provided (bring own extension board); setup 8:45–9:30 AM',
      'Day 2 Combo eligible: 1T+1NT ₹550 | 2T ₹650 (incl. GST)'
    ],
    publicCoordinator: {
      name: 'DEENADAYAL S',
      phone: '+91 98940 99590',
      whatsappLink: 'https://wa.me/919894099590?text=Hi%20Deenadayal%20S%2C%20I%20have%20a%20query%20regarding%20Project%20Expo%20at%20CHAKRAVYUHA%20%E2%80%9927.'
    }
  },
  {
    sno: 8,
    id: 'fusion-forge',
    name: 'FUSION FORGE',
    category: 'Technical',
    icon: 'fa-solid fa-cubes',
    day: 2,
    session: 'FN',
    sessionLabel: 'Forenoon (FN)',
    dateLabel: 'Fri, 26 Feb 2027',
    timeOnly: 'Forenoon (9:30 AM – 12:30 PM)',
    venue: 'To Be Announced',
    team: '2 / team',
    seatCap: null,
    feeBase: 350,
    feeUnit: 'per head',
    feeLabel: '₹350 / head',
    day2ComboEligible: true,
    prizePoolAmount: 3000,
    prize: '₹3,000',
    prizeDisplay: '₹3,000 Cash Prize — Immediate On-Spot Handover',
    pdf: null,
    tagline: 'Two-round Autodesk Fusion 360 CAD recreation and live FDM 3D printing showdown under strict printability caps.',
    desc: 'Go from 2D blueprint to physical PLA part in a high-speed Autodesk Fusion 360 showdown. Recreate engineering drawings accurately on KPRIET PCs in Round 1, then design and 3D-print live in Round 2 under strict bounding-box and slicer limits.',
    highlights: [
      'R1 (40 mins): Recreate 2D drawing in Fusion 360 on KPRIET PCs (Top 4 qualify)',
      'R2 (45 mins): Live design & PLA 3D print (45×45×45 mm bounding box, ≤ 25-min slicer cap)',
      'Day 2 Combo eligible: 1T+1NT ₹550 | 2T ₹650 (incl. GST)'
    ],
    publicCoordinator: {
      name: 'SAKTHIVARDHAN S',
      phone: '+91 89038 88445',
      whatsappLink: 'https://wa.me/918903888445?text=Hi%20Sakthivardhan%20S%2C%20I%20have%20a%20query%20regarding%20FUSION%20FORGE%20at%20CHAKRAVYUHA%20%E2%80%9927.'
    }
  },
  {
    sno: 9,
    id: 'idea-pitch',
    name: 'Idea Pitch',
    category: 'Technical',
    icon: 'fa-solid fa-lightbulb',
    day: 2,
    session: 'FN',
    sessionLabel: 'Forenoon (FN)',
    dateLabel: 'Fri, 26 Feb 2027',
    timeOnly: 'Forenoon (9:30 AM – 12:30 PM)',
    venue: 'To Be Announced',
    team: '2–3 / team',
    seatCap: null,
    feeBase: 350,
    feeUnit: 'per head',
    feeLabel: '₹350 / head',
    day2ComboEligible: true,
    prizePoolAmount: 5500,
    prize: '₹5,500',
    prizeDisplay: '₹5,500 Cash Prize — Immediate On-Spot Handover',
    pdf: null,
    tagline: 'Time-bound engineering & startup pitch arena defending technical feasibility, architecture, and impact.',
    desc: 'Take the stage to pitch your boldest engineering or startup concept before faculty and industry judges. Defend your technical feasibility, system architecture, and real-world impact inside a sharp 7-minute slot.',
    highlights: [
      'Max 8 content slides (16:9 PDF/PPTX submitted before 9:15 AM)',
      'Strict 7-min stage slot: 5-min pitch (4-min bell) + 2-min rapid jury Q&A',
      'Day 2 Combo eligible: 1T+1NT ₹550 | 2T ₹650 (incl. GST)'
    ],
    publicCoordinator: {
      name: 'FATHIMA B',
      phone: '+91 73389 09351',
      whatsappLink: 'https://wa.me/917338909351?text=Hi%20Fathima%20B%2C%20I%20have%20a%20query%20regarding%20Idea%20Pitch%20at%20CHAKRAVYUHA%20%E2%80%9927.'
    }
  },
  {
    sno: 10,
    id: 'memory-master',
    name: 'Memory Master',
    category: 'Non-Tech',
    icon: 'fa-solid fa-brain',
    day: 2,
    session: 'FN',
    sessionLabel: 'Forenoon (FN)',
    dateLabel: 'Fri, 26 Feb 2027',
    timeOnly: 'Forenoon (9:30 AM – 12:30 PM)',
    venue: 'To Be Announced',
    team: '1–2 / team',
    seatCap: null,
    feeBase: 250,
    feeUnit: 'per head',
    feeLabel: '₹250 / head',
    day2ComboEligible: true,
    prizePoolAmount: 1500,
    prize: '₹1,500',
    prizeDisplay: '₹1,500 Cash Prize — Immediate On-Spot Handover',
    pdf: null,
    tagline: 'Three-round cognitive challenge testing visual recall, spatial observation, and pattern sequencing.',
    desc: 'Put your focus and recall to the test across three escalating rounds of visual collages, pattern sequencing, and rapid-fire memory grids — with a strict zero-device rule.',
    highlights: [
      'R1: 60s visual collage recall (Top 12) → R2: 3 pattern/sequence challenges (Top 5)',
      'R3 Finale: 10 rapid-fire visual memory grids (15s per prompt); strict zero-device rule',
      'Day 2 Combo eligible: 2NT ₹450 | 1T+1NT ₹550 (incl. GST)'
    ],
    publicCoordinator: {
      name: 'NIKITHAA T',
      phone: '+91 94988 97758',
      whatsappLink: 'https://wa.me/919498897758?text=Hi%20Nikithaa%20T%2C%20I%20have%20a%20query%20regarding%20Memory%20Master%20at%20CHAKRAVYUHA%20%E2%80%9927.'
    }
  },
  {
    sno: 11,
    id: 'word-rush',
    name: 'Word Rush',
    category: 'Non-Tech',
    icon: 'fa-solid fa-spell-check',
    day: 2,
    session: 'FN',
    sessionLabel: 'Forenoon (FN)',
    dateLabel: 'Fri, 26 Feb 2027',
    timeOnly: 'Forenoon (9:30 AM – 12:30 PM)',
    venue: 'To Be Announced',
    team: '1–2 / team',
    seatCap: null,
    feeBase: 250,
    feeUnit: 'per head',
    feeLabel: '₹250 / head',
    day2ComboEligible: true,
    prizePoolAmount: 1500,
    prize: '₹1,500',
    prizeDisplay: '₹1,500 Cash Prize — Immediate On-Spot Handover',
    pdf: null,
    tagline: 'High-speed Standard English vocabulary sprint featuring Word Chains, Taboo clues, and rapid-fire verbal duels.',
    desc: 'Race the clock through Word Chain sprints, Taboo clue battles, and a 60-second finale of rapid-fire definitions, anagrams, and associations in Standard English.',
    highlights: [
      'R1: 10s Word Chain Sprint (Top 12) → R2: 90s Taboo Clue Challenge (Top 5)',
      'R3 Finale: 60s rapid-fire definitions, anagrams & associations; Standard English only',
      'Day 2 Combo eligible: 2NT ₹450 | 1T+1NT ₹550 (incl. GST)'
    ],
    publicCoordinator: {
      name: 'MARIMBI SHAKILA K',
      phone: '+91 89460 30784',
      whatsappLink: 'https://wa.me/918946030784?text=Hi%20Marimbi%20Shakila%20K%2C%20I%20have%20a%20query%20regarding%20Word%20Rush%20at%20CHAKRAVYUHA%20%E2%80%9927.'
    }
  },

  // ================= DAY 2 AFTERNOON (FRI, 26 FEB 2027 · 1:30 PM – 4:30 PM) =================
  {
    sno: 12,
    id: 'quiz-to-bid',
    name: 'Quiz to Bid',
    category: 'Technical',
    icon: 'fa-solid fa-gavel',
    day: 2,
    session: 'AN',
    sessionLabel: 'Afternoon (AN)',
    dateLabel: 'Fri, 26 Feb 2027',
    timeOnly: 'Afternoon (1:30 PM – 4:30 PM)',
    venue: 'To Be Announced',
    team: '2–3 / team',
    seatCap: null,
    feeBase: 350,
    feeUnit: 'per head',
    feeLabel: '₹350 / head',
    day2ComboEligible: true,
    prizePoolAmount: 4000,
    prize: '₹4,000',
    prizeDisplay: '₹4,000 Cash Prize — Immediate On-Spot Handover',
    pdf: null,
    tagline: 'Core engineering quiz fused with high-stakes point bidding across 15 technical prompts.',
    desc: 'Clear the 30-minute written engineering prelims to reach the Top 8 auction stage — then wager from your 1,000-point purse across 15 high-stakes technical prompts where confidence multiplies your score.',
    highlights: [
      'R1 Prelims: 30-min written engineering quiz (25 Qs; Top 8 teams qualify)',
      'R2 Auction: 1,000-pt starting purse, 50-pt bid increments; Correct +2× bid / Wrong −1× bid',
      'Day 2 Combo eligible: 1T+1NT ₹550 | 2T ₹650 (incl. GST)'
    ],
    publicCoordinator: {
      name: 'KANISHKA SRI V',
      phone: '+91 93845 60186',
      whatsappLink: 'https://wa.me/919384560186?text=Hi%20Kanishka%20Sri%20V%2C%20I%20have%20a%20query%20regarding%20Quiz%20to%20Bid%20at%20CHAKRAVYUHA%20%E2%80%9927.'
    }
  },
  {
    sno: 13,
    id: 'riddle-circuit-build',
    name: 'Riddle Circuit Build (RCB)',
    category: 'Technical',
    icon: 'fa-solid fa-puzzle-piece',
    day: 2,
    session: 'AN',
    sessionLabel: 'Afternoon (AN)',
    dateLabel: 'Fri, 26 Feb 2027',
    timeOnly: 'Afternoon (1:30 PM – 4:30 PM)',
    venue: 'To Be Announced',
    team: '2 / team',
    seatCap: null,
    feeBase: 350,
    feeUnit: 'per head',
    feeLabel: '₹350 / head',
    day2ComboEligible: true,
    prizePoolAmount: 3000,
    prize: '₹3,000',
    prizeDisplay: '₹3,000 Cash Prize — Immediate On-Spot Handover',
    pdf: null,
    tagline: 'Core EEE/ECE prelims followed by a 60-min memory-based Observer–Builder breadboard finale.',
    desc: 'Conquer a 45-minute EEE/ECE written prelim, then team up in a thrilling 60-minute Observer–Builder breadboard finale: one teammate memorizes the hidden circuit across three 60-second visits and guides the other verbally to build it live.',
    highlights: [
      'R1: 45-min paper test (30 EEE/ECE Qs; Top 5 qualify) → R2: 60-min Observer–Builder finale',
      '3 timed Observer visits × 60s in closed room (zero phones/pens); verbal-only guidance & KPRIET kit',
      'Day 2 Combo eligible: 1T+1NT ₹550 | 2T ₹650 (incl. GST)'
    ],
    publicCoordinator: {
      name: 'ROKESH KANNAN K',
      phone: '+91 88072 91695',
      whatsappLink: 'https://wa.me/918807291695?text=Hi%20Rokesh%20Kannan%20K%2C%20I%20have%20a%20query%20regarding%20Riddle%20Circuit%20Build%20%28RCB%29%20at%20CHAKRAVYUHA%20%E2%80%9927.'
    }
  },
  {
    sno: 14,
    id: 'ipl-auction',
    name: 'IPL Auction',
    category: 'Non-Tech',
    icon: 'fa-solid fa-trophy',
    day: 2,
    session: 'AN',
    sessionLabel: 'Afternoon (AN)',
    dateLabel: 'Fri, 26 Feb 2027',
    timeOnly: 'Afternoon (1:30 PM – 4:30 PM)',
    venue: 'To Be Announced',
    team: '2–3 / team',
    seatCap: null,
    feeBase: 250,
    feeUnit: 'per head',
    feeLabel: '₹250 / head',
    day2ComboEligible: true,
    prizePoolAmount: 2500,
    prize: '₹2,500',
    prizeDisplay: '₹2,500 Cash Prize — Immediate On-Spot Handover',
    pdf: null,
    tagline: 'IPL trivia prelims followed by a live ₹100 Cr franchise paddle auction to draft the highest-rated Playing XI.',
    desc: 'Crack the 25-minute IPL Trivia Quiz to enter the Top 8 franchise table, then manage a ₹100 Crore purse in a live paddle auction to draft the highest-rated balanced Playing XI under strict overseas and role limits.',
    highlights: [
      'R1: 25-min IPL Trivia Quiz (25 Qs; Top 8 qualify) → R2: Live ₹100 Crore paddle auction',
      'Mandatory XI balance: min 3 Bat, 1 WK, 2 AR, 3 Bowl (max 4 Overseas); rated out of 100',
      'Day 2 Combo eligible: 2NT ₹450 | 1T+1NT ₹550 (incl. GST)'
    ],
    publicCoordinator: {
      name: 'PRAGADEESH E',
      phone: '+91 74189 86150',
      whatsappLink: 'https://wa.me/917418986150?text=Hi%20Pragadeesh%20E%2C%20I%20have%20a%20query%20regarding%20IPL%20Auction%20at%20CHAKRAVYUHA%20%E2%80%9927.'
    }
  },
  {
    sno: 15,
    id: 'lyric-decode',
    name: 'Lyric Decode',
    category: 'Non-Tech',
    icon: 'fa-solid fa-music',
    day: 2,
    session: 'AN',
    sessionLabel: 'Afternoon (AN)',
    dateLabel: 'Fri, 26 Feb 2027',
    timeOnly: 'Afternoon (1:30 PM – 4:30 PM)',
    venue: 'To Be Announced',
    team: '2 / team',
    seatCap: null,
    feeBase: 250,
    feeUnit: 'per head',
    feeLabel: '₹250 / head',
    day2ComboEligible: true,
    prizePoolAmount: 1500,
    prize: '₹1,500',
    prizeDisplay: '₹1,500 Cash Prize — Immediate On-Spot Handover',
    pdf: null,
    tagline: 'Curated 75% Tamil / 25% English music battle spanning BGM clips, missing lyrics, and a buzzer finale.',
    desc: 'A high-energy 75% Tamil / 25% English music showdown moving from BGM clip recognition and missing-lyric decodes into a thrilling 15-prompt Grand Buzzer Finale with audio mashups.',
    highlights: [
      'R1: 15 BGM clips (Top 10) → R2: 10 Missing Lyrics Decode prompts (Top 5)',
      'R3 Grand Buzzer Finale: 15 audio/mashup prompts (+10 correct / −5 wrong or premature buzz)',
      'Day 2 Combo eligible: 2NT ₹450 | 1T+1NT ₹550 (incl. GST)'
    ],
    publicCoordinator: {
      name: 'SIDDHARTH S J',
      phone: '+91 95004 06046',
      whatsappLink: 'https://wa.me/919500406046?text=Hi%20Siddharth%20S%20J%2C%20I%20have%20a%20query%20regarding%20Lyric%20Decode%20at%20CHAKRAVYUHA%20%E2%80%9927.'
    }
  }
];

/* Map any event object to its matching Google Form entry */
window.getChakraFormForEvent = function (ev) {
  if (!ev || !window.CHAKRA_FORMS) return null;
  if (ev.category === 'Robotics') return window.CHAKRA_FORMS.robotics;
  if (ev.category === 'Workshops') return window.CHAKRA_FORMS.workshops;
  return window.CHAKRA_FORMS.events;
};

/* =====================================================================
 * Unified Auto-Detecting Image Loader (.webp, .jpg, .jpeg, .png)
 * ===================================================================== */
window.CHAKRA_IMG_EXTS = ['webp', 'jpg', 'jpeg', 'png'];

window.loadAutoImage = function (imgEl, basePath, preferredExt, onSuccess, onFail) {
  if (!imgEl || !basePath) return;
  const exts = preferredExt
    ? [preferredExt, ...window.CHAKRA_IMG_EXTS.filter(e => e !== preferredExt)]
    : [...window.CHAKRA_IMG_EXTS];

  let idx = 0;
  const tryNext = () => {
    if (idx >= exts.length) {
      if (typeof onFail === 'function') onFail();
      return;
    }
    const candidate = `${basePath}.${exts[idx++]}`;
    imgEl.onload = () => {
      if (typeof onSuccess === 'function') onSuccess(candidate);
    };
    imgEl.onerror = tryNext;
    imgEl.src = candidate;
  };
  tryNext();
};

window.autoDetectBackground = function (basePath, preferredExt, onSuccess, onFail) {
  const exts = preferredExt
    ? [preferredExt, ...window.CHAKRA_IMG_EXTS.filter(e => e !== preferredExt)]
    : [...window.CHAKRA_IMG_EXTS];

  let idx = 0;
  const tryNext = () => {
    if (idx >= exts.length) {
      if (typeof onFail === 'function') onFail();
      return;
    }
    const candidate = `${basePath}.${exts[idx++]}`;
    const probe = new Image();
    probe.onload = () => {
      if (typeof onSuccess === 'function') onSuccess(probe, candidate);
    };
    probe.onerror = tryNext;
    probe.src = candidate;
  };
  tryNext();
};
