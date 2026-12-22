# Smart G-ID — Official Research Project Website

A responsive, content-adapted version of the original Deep End website. The original editorial identity is retained—palette, typography, section composition, fixed rail, navigation treatment, and scroll animation language—while type scales and layouts have been tuned for desktop, tablet, and mobile screens to prevent oversized text and overlap.

## Run on Windows PowerShell

```powershell
npm.cmd install
npm.cmd run dev
```

Open the local URL printed by Vite (usually http://localhost:5173/).

## Typography

The original typefaces are optional and can be fetched with Git Bash:

```bash
bash download-assets.sh
```

The site has system fallbacks and runs without downloading them.

## Platform screenshots and live link

The Platform section includes three screenshot frames ready for the actual application images. Add approved screenshots to `public/img/platform/` using these names:

- `dashboard.webp` — farmer dashboard
- `listing.webp` — marketplace listings
- `profile.webp` — individual goat profile

The image frames automatically show the supplied images; otherwise, clearly labelled placeholders remain visible. Do not present fabricated UI as live platform screenshots. The live platform URL has not yet been supplied, so the current CTA directs visitors to the project contact section. Update the CTA in `src/components/Platform.tsx` once the verified live URL is available.

The same section explains illustrative workflows for posting a goat, discovering and buying a goat, and responding to an inquiry and completing a sale. These are presented as sample user journeys, not a claim that every step is currently deployed.

## Build checks

```powershell
npm.cmd run lint
npm.cmd run build
```

## Research scope

Smart G-ID is an internally funded research project of Mindanao State University–Iligan Institute of Technology, supported by OVCRE-DR. The current emphasis is the software platform for goat profiles, record maintenance, marketplace listings, buyer discovery, and farmer–buyer communication. The site does not claim that the proposed physical chute, RFID capture, sensor measurements, or automated verification are currently deployed.

### Scroll-driven platform journey

On desktop, the “Made for the people” sequence pins briefly while normal vertical scrolling advances through each platform step horizontally. On touch devices, the cards remain swipeable horizontally for a more natural mobile interaction. Reduced-motion preferences disable the pinned sequence.

## Changing website images

All website image files are stored in `public/img/`. Most image choices are mapped in one place: `src/content.ts`. You can replace an image without changing the layout by keeping its filename and extension the same, then overwriting the matching file in `public/img/`.

| Website area | File(s) to replace |
| --- | --- |
| Main hero | `public/img/hero.svg` |
| Project / manifesto photo collage | `public/img/pile-1.svg` through `pile-6.svg` |
| Large statement / mosaic images | `public/img/pill-1.svg` through `pill-4.svg` |
| Farmer and buyer journey cards | `public/img/reg-margaret.svg`, `reg-tomasz.svg`, `reg-priya.svg`, `reg-joe.svg`, `reg-ines.svg`, `reg-kwame.svg`, `reg-elsie.svg` |
| Farmer / buyer section image | `public/img/club-huts.svg` |
| Research team portraits | `public/img/team/` — see `public/img/team/README.txt` |
| Actual platform screenshots | `public/img/platform/` — see `public/img/platform/README.txt` |

### Replacing an SVG with a photograph

If you want to use a JPG, PNG, or WebP instead of an SVG, copy the new file into `public/img/`, then update that image's `src` in `src/content.ts` to match its filename. For example, change `img/hero.svg` to `img/hero.webp`. Keep the image's subject and crop appropriate for its frame; the site uses `object-fit: cover` for most image slots.

### Recommended image quality

Use original, approved photographs or genuine platform screenshots. For editorial photos, use high-resolution images (ideally 1600 px or wider for large frames), natural lighting, and a consistent documentary style. Avoid text baked into photos, watermarks, and stretched images. For the team, use real approved portraits only. For the Platform section, use screenshots captured from the actual application rather than mockups presented as live UI.
