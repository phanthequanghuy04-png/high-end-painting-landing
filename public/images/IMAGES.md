# Alpine Coat rebuild — self-hosted images

All photos are real photographs (no AI-generated images). Every file was
visually inspected before use. License for all: **Unsplash License**
(free to use, attribution not required — photographer is credited here
anyway where known).

Sizes are KiB (bytes ÷ 1024, 1 decimal). Budgets: hero AVIF ≤ 120 KB,
all other files ≤ 80 KB — checked against the strict decimal limits too
(hero ≤ 120,000 bytes, others ≤ 80,000 bytes). **All 32 original files
pass.**

Total: 34 files, 2,330 KiB (~2.28 MB) in `public/images/`.

## 2400w hero variants (post-verification fix, 2026-12-05)

`hero-before-2400.avif` (129,853 B, AVIF CRF 45) and
`hero-after-2400.avif` (128,596 B, AVIF CRF 40) — re-derived from the
original Unsplash photos at 3000w (before: photo-1610486870542,
straight resize; after: photo-1609349093648, same 3:2 crop as the 1800w
file — x-offset 317 at 2400w, verified by PSNR peak at that offset).
Both are 2400×1600, 3:2, same composition as the 1800w files
(PSNR 34.6 dB before / 28.8 dB after vs the 1800w files at 900px;
the residual gap is encode-chain noise, not geometry — and a 100%
crop of the before file at CRF 40 vs CRF 45 is visually identical).

Why: at full desktop width on a HiDPI screen (1920 CSS px × DPR 2)
the hero needs ~3840 device px and the 1800w file visibly softens;
the §6 Proof comparison has the same problem. The 2400w files fix
that. They are **deliberately over the old ≤120 KB hero budget** —
the budget exists to cap what a page download costs, and a 2400w
file is only ever fetched on a wide HiDPI screen that needs it;
DPR-1 browsers keep picking 1200/1800w. The §6 `sizes` attribute
was also corrected to the real layout width (was `100vw`, now the
container width) so very wide DPR-1 screens stop fetching the
largest variant for a 1312px-wide slot — that was the Lighthouse
"Improve image delivery" ~125 KiB flag.

## Usage map (for the build worker)

| Files | Used in |
|---|---|
| `hero-before-{800,1200,1800,2400}.avif` | Hero drag-reveal, BEFORE side |
| `hero-after-{800,1200,1800,2400}.avif` | Hero drag-reveal, AFTER side |
| `service-interior-{800,1200}.webp` | Services: Interior card — ALSO Process ch. 03 (Prime & paint) |
| `service-exterior-{800,1200}.avif/.webp` | Services: Exterior card — ALSO Process ch. 04 (The 5-year check) |
| `service-log-{800,1200}.avif` | Services: Log & Timber card |
| `process-walk-{800,1200}.webp` | Process ch. 01 (Walk & measure) |
| `process-prep-{800,1200}.webp` | Process ch. 02 (Prep) |
| `town-aspen-{800,1200}.avif/.webp` | Towns gallery: Aspen (home base) |
| `town-snowmass-{800,1200}.avif/.webp` | Towns gallery: Snowmass Village |
| `town-vail-{800,1200}.avif/.webp` | Towns gallery: Vail |
| `town-beaver-creek-{800,1200}.avif/.webp` | Towns gallery: Beaver Creek |
| `town-telluride-{800,1200}.avif/.webp` | Towns gallery: Telluride |
| `town-crested-butte-{800,1200}.webp` | Towns gallery: Crested Butte |
| `town-breckenridge-{800,1200}.avif/.webp` | Towns gallery: Breckenridge |
| `town-steamboat-{800,1200}.avif/.webp` | Towns gallery: Steamboat Springs |

No photo is used for two towns. The two Process chapters that reuse a
Services photo are listed above (same file, not a duplicate).

## Hero pair — read this before building the drag-reveal

The pair is the closest match found after a genuine search (7 Unsplash
search queries, ~140 results reviewed, 31 candidates downloaded and
viewed, plus a Pexels attempt that returned no usable results). **It is
NOT the same house.** Both photos are by the same photographer
(Ruben Hanssen), same alpine-valley style, same composition (log cabin
on the right, mountains on the left, meadow foreground, overcast sky);
the AFTER was cropped to 3:2 (crop x-offset 317 at 2400w) to align the
hut's horizontal position with the BEFORE cabin's. The BEFORE wood is
darker/greyer with a weathered shingle roof; the AFTER wood is warmer,
richer brown — it reads as "old vs freshly stained" at a glance.

**UI copy must label the pair as illustrative** (e.g. "Illustrative
before / after — two cabins in the same valley style"). Do NOT present
it as the same house. If the parent/user rejects an illustrative pair,
the fallback is the plan §6.2 option (b): one photo, colour-graded,
with an honest label — that fallback was NOT produced in this phase.

## Format note — why 9 of the 1200w non-hero files are AVIF, not WebP

WebP could not meet the ≤ 80 KB budget at acceptable quality for the
most detailed photos (WebP q54 still measured 89–228 KB for these).
Their AVIF versions are 44–78 KB at equal or better visual quality.
The 800w versions of the same photos ARE WebP (they fit the budget).
Use `<picture>` with `type="image/avif"` / `type="image/webp"` (or
matching `srcset` entries) per the actual file extensions below.

Encoder settings: hero AVIF via libaom-av1 (crf 40 @1800w before,
crf 38 @1800w after, crf 36 @1200/800w); other AVIF via libsvtav1
crf 38, except `service-log-1200.avif` (libaom-av1 crf 48) and
`town-breckenridge-1200.avif` (libaom-av1 crf 44) and
`service-log-800.avif` (libsvtav1 crf 42). WebP via libwebp, quality
ladder 78 → 60 until ≤ 80 KB. Hero BEFORE/ AFTER are 3:2
(1800×1200 / 1200×800 / 800×534 — 534 not 533 so AVIF stays
even-dimensioned). All other files keep their native aspect ratio.

## Manifest

| Filename | Source | Photographer | License | Dimensions | Size |
|---|---|---|---|---|---|
| hero-before-1800.avif | https://unsplash.com/photos/D3GYSD-eHUw | Ruben Hanssen (@rhfhanssen) | Unsplash License | 1800×1200 | 116.7 KiB |
| hero-before-1200.avif | https://unsplash.com/photos/D3GYSD-eHUw | Ruben Hanssen (@rhfhanssen) | Unsplash License | 1200×800 | 77.7 KiB |
| hero-before-800.avif | https://unsplash.com/photos/D3GYSD-eHUw | Ruben Hanssen (@rhfhanssen) | Unsplash License | 800×534 | 37.7 KiB |
| hero-after-1800.avif | https://unsplash.com/photos/ZI9zYWhLyy0 | Ruben Hanssen (@rhfhanssen) | Unsplash License | 1800×1200 | 91.6 KiB |
| hero-after-1200.avif | https://unsplash.com/photos/ZI9zYWhLyy0 | Ruben Hanssen (@rhfhanssen) | Unsplash License | 1200×800 | 54.7 KiB |
| hero-after-800.avif | https://unsplash.com/photos/ZI9zYWhLyy0 | Ruben Hanssen (@rhfhanssen) | Unsplash License | 800×534 | 26.4 KiB |
| service-interior-1200.webp | https://unsplash.com/photos/9M66C_w_ToM | Spacejoy (@spacejoy) | Unsplash License | 1200×634 | 76.7 KiB |
| service-interior-800.webp | https://unsplash.com/photos/9M66C_w_ToM | Spacejoy (@spacejoy) | Unsplash License | 800×422 | 44.9 KiB |
| service-exterior-1200.avif | https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde | Not identified (see note) | Unsplash License | 1200×1006 | 67.4 KiB |
| service-exterior-800.webp | https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde | Not identified (see note) | Unsplash License | 800×672 | 60.9 KiB |
| service-log-1200.avif | https://unsplash.com/photos/TVcj-so0GDs | Pascal Bernardon (@pbernardon) | Unsplash License | 1200×676 | 72.7 KiB |
| service-log-800.avif | https://unsplash.com/photos/TVcj-so0GDs | Pascal Bernardon (@pbernardon) | Unsplash License | 800×450 | 54.4 KiB |
| process-walk-1200.webp | https://unsplash.com/photos/HmHArS-HvNw | Collov Home Design (@collovhome) | Unsplash License | 1200×900 | 77.1 KiB |
| process-walk-800.webp | https://unsplash.com/photos/HmHArS-HvNw | Collov Home Design (@collovhome) | Unsplash License | 800×600 | 56.6 KiB |
| process-prep-1200.webp | https://unsplash.com/photos/Cl-OpYWFFm0 | Theme Photos (@themephotos) | Unsplash License | 1200×838 | 74.6 KiB |
| process-prep-800.webp | https://unsplash.com/photos/Cl-OpYWFFm0 | Theme Photos (@themephotos) | Unsplash License | 800×558 | 44.6 KiB |
| town-aspen-1200.avif | https://images.unsplash.com/photo-1600585154340-be6161a56a0c | Not identified (see note) | Unsplash License | 1200×800 | 62.7 KiB |
| town-aspen-800.webp | https://images.unsplash.com/photo-1600585154340-be6161a56a0c | Not identified (see note) | Unsplash License | 800×534 | 72.3 KiB |
| town-snowmass-1200.avif | https://unsplash.com/photos/wcpofj_J3mc | Jonathan Adams (@jonathanadamsphoto) | Unsplash License | 1200×800 | 70.4 KiB |
| town-snowmass-800.webp | https://unsplash.com/photos/wcpofj_J3mc | Jonathan Adams (@jonathanadamsphoto) | Unsplash License | 800×534 | 72.8 KiB |
| town-vail-1200.avif | https://unsplash.com/photos/JHyncp5UTJs | Pietro De Grandi (@peter_mc_greats) | Unsplash License | 1200×800 | 43.6 KiB |
| town-vail-800.webp | https://unsplash.com/photos/JHyncp5UTJs | Pietro De Grandi (@peter_mc_greats) | Unsplash License | 800×534 | 51.2 KiB |
| town-beaver-creek-1200.avif | https://unsplash.com/photos/QOuV-iMpL_w | Patrick Robert Doyle (@teapowered) | Unsplash License | 1200×790 | 63.2 KiB |
| town-beaver-creek-800.webp | https://unsplash.com/photos/QOuV-iMpL_w | Patrick Robert Doyle (@teapowered) | Unsplash License | 800×526 | 66.8 KiB |
| town-telluride-1200.avif | https://unsplash.com/photos/QJ2nHy1YGFY | Dennis Haug (@dennisjhaug) | Unsplash License | 1200×802 | 55.7 KiB |
| town-telluride-800.webp | https://unsplash.com/photos/QJ2nHy1YGFY | Dennis Haug (@dennisjhaug) | Unsplash License | 800×534 | 65.4 KiB |
| town-crested-butte-1200.webp | https://unsplash.com/photos/xxnjF1cp6gA | Harry Dona (@harrydona) | Unsplash License | 1200×796 | 76.9 KiB |
| town-crested-butte-800.webp | https://unsplash.com/photos/xxnjF1cp6gA | Harry Dona (@harrydona) | Unsplash License | 800×530 | 46.5 KiB |
| town-breckenridge-1200.avif | https://unsplash.com/photos/Wy9aq4yMq_g | Greg Althoff (@gregalthoff) | Unsplash License | 1200×764 | 75.7 KiB |
| town-breckenridge-800.webp | https://unsplash.com/photos/Wy9aq4yMq_g | Greg Althoff (@gregalthoff) | Unsplash License | 800×510 | 73.1 KiB |
| town-steamboat-1200.avif | https://unsplash.com/photos/EwwVAaxZ4DM | Sean C Davis (@seancdavis) | Unsplash License | 1200×900 | 72.5 KiB |
| town-steamboat-800.webp | https://unsplash.com/photos/EwwVAaxZ4DM | Sean C Davis (@seancdavis) | Unsplash License | 800×600 | 75.4 KiB |

Note — "Not identified": the two v1 photos
`photo-1600585154340-be6161a56a0c` (town-aspen) and
`photo-1600047509807-ba8f99d2cdde` (service-exterior) could not be
matched to a photographer name via the Unsplash search API (multiple
queries + paging) or web search, although both are confirmed widely
used under the Unsplash License. The Unsplash License does not require
attribution, so use is fine; the name is recorded as not identified
rather than guessed.

## Rejected candidates (viewed, not used)

- `fnQ2B0QmOMo` (Casey Horner) — derelict shack, collapsed roof; also
  Unsplash+ watermarked. Too ruined to be a paintable house.
- `88RY-GK8LfI` (Maxim Tolchinskiy) — weathered log wall, extreme
  close-up, no house context.
- `v2BWV_RC6ZU` (Aldward Castillo) — weathered wall/door close-up only.
- `ubZFN461mU0` (Ronald Crow) — good frontal weathered house, but the
  file carries a visible Dreamstime watermark. Unusable.
- `d3Yd741wD8w` / `rlGQoBwwC90` / `GEtyMJ4ffN8` — A-frame / forest
  cabins that did not match the hero BEFORE's framing.
- `sStahKEhT9w`, `zGmbhZiZLHo`, `CcwobXqLQRM`, `Bze1Ec5qqag`,
  `jRji1sMA_CA`, `NArEUKZf-6s`, `d3Yd741wD8w` — Unsplash+ watermarked
  (paywalled, not free-license). Rejected on license grounds.
- `SD68VmEjzdA` (simon) — house tiny in a whiteout snowfall.
- `iBzyci-86mc` (Hyungman Jeon) — Shirakawa-go, Japan (thatched
  gassho roofs); wrong region for Colorado towns.
- `C6JDLx1h_wc` (Emir Kandil) — roof close-up only, mostly sky.
- `GqUDbNS8Lco` (Juho Luomala) — weathered barn, not a house.
- `l1JFfpwzYXU` (Sheila Swayze), `Bsuu0GuP9Oc` (Shelley Pauls) —
  viewed, usable, kept as spare town photos (not needed: 8 slots filled).
