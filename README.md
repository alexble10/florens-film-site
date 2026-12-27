# Florens Film & Productions website

Static site with no build step and no dependencies. Open `index.html` through any web server, or upload the
`site/` folder to Netlify, Vercel, GitHub Pages or any regular host.

```
site/
  index.html        all page content and copy
  css/styles.css    design tokens at the top (colours, fonts, sizes)
  js/main.js        hero video paths, portfolio list, player, menu, booking form
  assets/img/       Joel's photos (WebP + JPG), logo mark, favicon, share image
```

## Still to replace before launch

| What | Where |
|---|---|
| Contact details (done: email, phone, @florensfilm, Salt Lake City) | `index.html` booking section + footer, `BOOKING_EMAIL` in `js/main.js` |
| Prices (from `Florens Services and Pricing.pdf`) | `index.html`, `#pricing` section. Monthly plan prices live in the `data-p3` / `data-p6` / `data-p12` attributes on each plan row; the price shown and the "upfront" total (term × price − 5%) are calculated from them in `js/main.js` |
| Hero video (done: Joel's intro reel) | Files in `assets/video/intro-reel-720.mp4` (7.5 MB) + `intro-reel-540.mp4` (4.9 MB), poster `assets/img/intro-poster.webp`; paths in `HERO_VIDEO` in `js/main.js` |
| Portfolio films | `PROJECTS` in `js/main.js`. Done with Joel's own footage: Autumn Walk, Still Water, Founder Interview, First Snow (`local:` entries, files in `assets/video/films/` and `assets/img/work/`; all videos are silent, with no audio track). Entries with only an `id` are still Mixkit placeholders |
| Footer placeholder note | `index.html`, delete the `.placeholder-note` span once real footage is in |

## Adding Joel's own films

Each portfolio entry in `PROJECTS` looks like this:

```js
{ id: 40627, title: 'Garden Vows', client: 'Private client', year: 2026,
  type: 'weddings',          // cinematic | corporate | events | lifestyle | weddings
  ratio: '16:9',             // the film's REAL ratio: 2.39:1, 1.85:1, 16:9, 4:5, 9:16 …
  size: 'xl',                // grid width on desktop: xl | lg | md | sm
  offset: false,             // true nudges the tile down for rhythm
  desc: 'One or two plain sentences: what it was, what we did.' }
```

At the moment `id` builds Mixkit URLs. For real films, swap the `mix()` and `mixPoster()` calls in
`js/main.js` for your own fields, such as `poster`, `preview` and `src`:

- **Full films** go on a streaming host with adaptive playback: Vimeo Pro/Business with branding off,
  Bunny Stream, Mux or Cloudflare Stream. Upload the highest-quality master (ProRes or high-bitrate H.264/H.265)
  at its original frame rate and ratio.
- **Hero and hover loops** (10–15 s, silent) can live in `assets/video/`. Export WebM (VP9) plus MP4 (H.264),
  about 1920 px wide for desktop and about 960 px for mobile, with no audio track. Keep them at 3–5 MB on desktop
  and under 1.5 MB on mobile.
- **Posters**: pick a strong frame (not a black first frame) and export it as WebP plus JPG at the film's exact ratio.
- **Captions**: add a `.vtt` file for anything with dialogue.
- **File names**: `project-slug_type_ratio_resolution.ext`, for example `garden-vows_loop_16x9_1920.webm`.

The service-row numbers and filter counts are calculated from `PROJECTS`, so they update on their own.

## How playback behaves

- The hero reel (Joel's intro video, silent, looping) autoplays muted, pauses when scrolled off screen and has a visible
  pause button. If the visitor has reduced motion or data saving turned on, it shows the poster and waits for a tap.
- Hover previews only load on desktop, and only when the pointer rests on a tile.
- Films open in a lightbox with native controls (keyboard and iOS fullscreen work). Esc or a click on the
  backdrop closes it, stops playback and returns focus to the tile. Only one video plays at a time.

## Booking form

The form checks the required fields, then opens the visitor's email app with the request filled in, addressed to
`BOOKING_EMAIL`. To receive submissions without relying on the visitor's email app, point the form at a form
service (Formspree, Netlify Forms) or replace the button with a Calendly link.
