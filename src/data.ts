/**
 * Content for the Alpine Coat demo.
 * The company is fictional. Place names are real Colorado towns (geography),
 * figures are demo figures for this portfolio piece, and the testimonials
 * are explicitly labelled sample copy in the component that renders them.
 */

const u = (id: string, w: number) =>
  `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`;

/** Responsive srcset for one Unsplash photo id. */
export const srcSet = (id: string, widths: number[]) =>
  widths.map((w) => `${u(id, w)} ${w}w`).join(", ");

export const PHOTO = {
  hero: "photo-1600585154340-be6161a56a0c",
  roller: "photo-1562259949-e8e7689d7828",
  interior: "photo-1618221195710-dd6b41faaea6",
  exterior: "photo-1600047509807-ba8f99d2cdde",
  logHome: "photo-1571055107559-3e67626fa8be",
  livingBright: "photo-1600210492486-724fe5c67fb0",
  livingSage: "photo-1616486338812-3dadae4b4ace",
};

export const IMG = {
  hero: u("photo-1600585154340-be6161a56a0c", 1800),
  roller: u("photo-1562259949-e8e7689d7828", 1200),
  interior: u("photo-1618221195710-dd6b41faaea6", 1200),
  exterior: u("photo-1600047509807-ba8f99d2cdde", 1200),
  logHome: u("photo-1571055107559-3e67626fa8be", 1200),
  livingBright: u("photo-1600210492486-724fe5c67fb0", 1200),
  livingSage: u("photo-1616486338812-3dadae4b4ace", 1200),
};

export const PHONE_DISPLAY = "(970) 555-0148";
export const PHONE_HREF = "tel:+19705550148";

export const SERVICES = [
  {
    id: "interior",
    title: "Interior",
    photo: PHOTO.interior,
    img: IMG.interior,
    alt: "Warm beige living room with grey sofa, wood floor and tall windows",
    price: "From $3,800 per home",
    points: [
      "Benjamin Moore Aura, two coats, low-VOC",
      "Walls, trim, doors and cabinets — sprayed or hand-brushed",
      "Dust-free sanding; rooms back in use the same evening",
    ],
    detail:
      "A 2,400 sq ft interior takes our crew of four about five working days, including a full day of prep.",
  },
  {
    id: "exterior",
    title: "Exterior",
    photo: PHOTO.exterior,
    img: IMG.exterior,
    alt: "Modern home with white stucco and cedar timber cladding under a blue sky",
    price: "From $8,500 per home",
    points: [
      "Cedar, stucco and Hardie board — elastomeric primer, two coats",
      "Rated to −20°F; we paint May through October only",
      "Pressure wash, scrape, sand, caulk — prep is 60% of the job",
    ],
    detail:
      "High-altitude UV is brutal at 8,000 feet. We spec paint for it, not for sea level.",
  },
  {
    id: "log",
    title: "Log & Timber",
    photo: PHOTO.logHome,
    img: IMG.logHome,
    alt: "Log cabin with timber balconies and a steep metal roof in autumn",
    price: "From $12,000 per home",
    points: [
      "Media-blast to bare wood, borate treatment, Sikkens Cetol stain",
      "Chinking and log-end sealing included — not an add-on",
      "Re-stain cycle every 5–7 years, scheduled by us",
    ],
    detail:
      "Most log homes we see have been stained over failing stain. We strip first, then build the finish back up.",
  },
];

export const PROCESS = [
  {
    n: "01",
    title: "Walk & measure",
    when: "Day 0 — 90 minutes at your home",
    photo: PHOTO.livingBright,
    img: IMG.livingBright,
    alt: "Bright living room with leather sofa, white chairs and a wall of framed prints",
    body: "We measure every surface, take moisture readings on exterior wood (anything above 15% waits), and photograph every crack, knot and nail pop. You get a written quote in 24 hours — line items, not a single round number.",
  },
  {
    n: "02",
    title: "Prep — where the job is won",
    when: "Days 1–3 — about 60% of our hours",
    photo: PHOTO.roller,
    img: IMG.roller,
    alt: "Paint roller laying a band of blue-grey paint on a white wall",
    body: "Wash, scrape, sand to a feathered edge, caulk, mask, prime bare wood the same day it is exposed. Paint sticks to prep, not to promises — so we spend most of the job on the part nobody photographs.",
  },
  {
    n: "03",
    title: "Prime & paint",
    when: "Days 4–7 — two coats, always",
    photo: PHOTO.interior,
    img: IMG.interior,
    alt: "Warm beige living room with grey sofa, wood floor and tall windows",
    body: "One coat is a colour change; two coats is a finish. Four hours minimum between coats, cut-in by hand, rolled in a single direction so the sheen reads the same from every window. We walk the job with you at the end of each day.",
  },
  {
    n: "04",
    title: "The 5-year check",
    when: "Year 5 — free, on our calendar",
    photo: PHOTO.exterior,
    img: IMG.exterior,
    alt: "Modern home with white stucco and cedar timber cladding under a blue sky",
    body: "We call you, we come back, we walk the house with a moisture meter and a camera. Touch-ups inside the warranty are free. A paint job should be judged at year five, not on the day the ladders come down.",
  },
];

export const AREAS = [
  { town: "Aspen", note: "Home base — 400 E Hopkins Ave" },
  { town: "Snowmass Village", note: "12 miles · 20 min" },
  { town: "Vail", note: "72 miles · 1 hr 25 min" },
  { town: "Beaver Creek", note: "78 miles · 1 hr 30 min" },
  { town: "Telluride", note: "210 miles · 4 hr 10 min" },
  { town: "Crested Butte", note: "118 miles · 2 hr 40 min" },
  { town: "Breckenridge", note: "104 miles · 2 hr 5 min" },
  { town: "Steamboat Springs", note: "168 miles · 3 hr 20 min" },
];

export const TESTIMONIALS = [
  {
    quote:
      "They spent three days on prep before a single coat went on. Our cedar siding looked tired for a decade — now it looks like the year the house was built.",
    who: "Homeowner, Snowmass Village",
    job: "Exterior repaint, 3,100 sq ft cedar home, 2025",
  },
  {
    quote:
      "The quote listed every wall, every door, every gallon. The final invoice matched it to the dollar. I have never had a contractor do that.",
    who: "Homeowner, Aspen",
    job: "Full interior, 2,400 sq ft, 2024",
  },
  {
    quote:
      "They came back in year five, like they said they would, and touched up the south-facing trim for free. That is why we hired them again for the guest house.",
    who: "Homeowner, Vail",
    job: "Log-home stain + 5-year check, 2023",
  },
];
