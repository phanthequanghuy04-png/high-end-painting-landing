/**
 * Content for the Alpine Coat demo (rebuild v2).
 * The company is fictional. Place names are real Colorado towns (geography),
 * figures are demo figures for this portfolio piece, and the testimonials
 * are explicitly labelled sample copy in the component that renders them.
 *
 * All photos are self-hosted in public/images/ (Phase 0 output — read only).
 * See public/images/IMAGES.md for the manifest, photographers and budgets.
 * Hero pair is ILLUSTRATIVE — two different alpine cabins, same valley
 * style — and the UI copy says so wherever the pair is used.
 */

const B = `${import.meta.env.BASE_URL}images/`;

type Ext = "avif" | "webp";

/** One responsive image set: <picture> sources + fallback <img> src. */
export interface ImgSet {
  /** Intrinsic size of the largest variant (for width/height attributes). */
  width: number;
  height: number;
  sources: { type: `image/${Ext}`; srcset: string }[];
  /** Fallback img src: largest webp variant if one exists, else largest avif. */
  img: string;
}

/**
 * Build an ImgSet from [width, height, ext] variants.
 * Variants are grouped by format so <picture> can offer AVIF first.
 * Note: 9 of the 1200w files are AVIF (WebP could not meet ≤80 KB);
 * the 800w of the same photos are WebP — hence per-format srcsets.
 */
function build(
  stem: string,
  variants: [number, number, Ext][],
): ImgSet {
  const byType = new Map<Ext, string[]>();
  for (const [w, , ext] of variants) {
    const list = byType.get(ext) ?? [];
    list.push(`${B}${stem}-${w}.${ext} ${w}w`);
    byType.set(ext, list);
  }
  const sources = [...byType.entries()].map(([ext, list]) => ({
    type: `image/${ext}` as const,
    srcset: list.join(", "),
  }));
  const sorted = [...variants].sort((a, b) => b[0] - a[0]);
  const fallback = sorted.find((v) => v[2] === "webp") ?? sorted[0];
  return {
    width: sorted[0][0],
    height: sorted[0][1],
    sources,
    img: `${B}${stem}-${fallback[0]}.${fallback[2]}`,
  };
}

/** Hero pair: 3:2, AVIF only, 800/1200/1800/2400w. The 2400w variants
    (added in the post-verification fix) are for wide HiDPI desktops —
    at 1920 CSS px × DPR 2 the hero needs ~3840 device px and the 1800w
    file visibly softens; browsers on DPR-1 screens never fetch them. */
export const HERO_BEFORE = build("hero-before", [
  [800, 534, "avif"],
  [1200, 800, "avif"],
  [1800, 1200, "avif"],
  [2400, 1600, "avif"],
]);
export const HERO_AFTER = build("hero-after", [
  [800, 534, "avif"],
  [1200, 800, "avif"],
  [1800, 1200, "avif"],
  [2400, 1600, "avif"],
]);

export const PHONE_DISPLAY = "(970) 555-0148";
export const PHONE_HREF = "tel:+19705550148";

export const SERVICES = [
  {
    id: "interior",
    title: "Interior",
    img: build("service-interior", [
      [800, 422, "webp"],
      [1200, 634, "webp"],
    ]),
    alt: "Warm living room with a grey sofa, wood floor and tall windows",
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
    img: build("service-exterior", [
      [800, 672, "webp"],
      [1200, 1006, "avif"],
    ]),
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
    img: build("service-log", [
      [800, 450, "avif"],
      [1200, 676, "avif"],
    ]),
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
    img: build("process-walk", [
      [800, 600, "webp"],
      [1200, 900, "webp"],
    ]),
    alt: "Bright living room with a leather sofa and a wall of framed prints",
    body: "We measure every surface, take moisture readings on exterior wood (anything above 15% waits), and photograph every crack, knot and nail pop. You get a written quote in 24 hours — line items, not a single round number.",
  },
  {
    n: "02",
    title: "Prep — where the job is won",
    when: "Days 1–3 — about 60% of our hours",
    img: build("process-prep", [
      [800, 558, "webp"],
      [1200, 838, "webp"],
    ]),
    alt: "Paint roller laying a band of paint on a white wall",
    body: "Wash, scrape, sand to a feathered edge, caulk, mask, prime bare wood the same day it is exposed. Paint sticks to prep, not to promises — so we spend most of the job on the part nobody photographs.",
  },
  {
    n: "03",
    title: "Prime & paint",
    when: "Days 4–7 — two coats, always",
    // Reuses the Interior service photo (same file, not a duplicate).
    img: SERVICES[0].img,
    alt: "Warm living room with a grey sofa, wood floor and tall windows",
    body: "One coat is a colour change; two coats is a finish. Four hours minimum between coats, cut-in by hand, rolled in a single direction so the sheen reads the same from every window. We walk the job with you at the end of each day.",
  },
  {
    n: "04",
    title: "The 5-year check",
    when: "Year 5 — free, on our calendar",
    // Reuses the Exterior service photo (same file, not a duplicate).
    img: SERVICES[1].img,
    alt: "Modern home with white stucco and cedar timber cladding under a blue sky",
    body: "We call you, we come back, we walk the house with a moisture meter and a camera. Touch-ups inside the warranty are free. A paint job should be judged at year five, not on the day the ladders come down.",
  },
];

export const AREAS = [
  {
    town: "Aspen",
    note: "Home base — 400 E Hopkins Ave",
    img: build("town-aspen", [
      [800, 534, "webp"],
      [1200, 800, "avif"],
    ]),
    alt: "A home in Aspen, Colorado",
  },
  {
    town: "Snowmass Village",
    note: "12 miles · 20 min",
    img: build("town-snowmass", [
      [800, 534, "webp"],
      [1200, 800, "avif"],
    ]),
    alt: "A home in Snowmass Village, Colorado",
  },
  {
    town: "Vail",
    note: "72 miles · 1 hr 25 min",
    img: build("town-vail", [
      [800, 534, "webp"],
      [1200, 800, "avif"],
    ]),
    alt: "A home in Vail, Colorado",
  },
  {
    town: "Beaver Creek",
    note: "78 miles · 1 hr 30 min",
    img: build("town-beaver-creek", [
      [800, 526, "webp"],
      [1200, 790, "avif"],
    ]),
    alt: "A home in Beaver Creek, Colorado",
  },
  {
    town: "Telluride",
    note: "210 miles · 4 hr 10 min",
    img: build("town-telluride", [
      [800, 534, "webp"],
      [1200, 802, "avif"],
    ]),
    alt: "A home in Telluride, Colorado",
  },
  {
    town: "Crested Butte",
    note: "118 miles · 2 hr 40 min",
    img: build("town-crested-butte", [
      [800, 530, "webp"],
      [1200, 796, "webp"],
    ]),
    alt: "A home in Crested Butte, Colorado",
  },
  {
    town: "Breckenridge",
    note: "104 miles · 2 hr 5 min",
    img: build("town-breckenridge", [
      [800, 510, "webp"],
      [1200, 764, "avif"],
    ]),
    alt: "A home in Breckenridge, Colorado",
  },
  {
    town: "Steamboat Springs",
    note: "168 miles · 3 hr 20 min",
    img: build("town-steamboat", [
      [800, 600, "webp"],
      [1200, 900, "avif"],
    ]),
    alt: "A home in Steamboat Springs, Colorado",
  },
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
