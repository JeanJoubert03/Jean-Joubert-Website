# Jean Joubert — Mekor Suzuki Cape Gate | Website

A 6-page personal sales site for Jean Joubert, Sales Executive at Mekor
Suzuki Cape Gate: Home, About, Client Handovers (gallery), Book a Test
Drive, Contact, and a Linktree-style Links page for Instagram/social bios.

Plain HTML/CSS/JS — no build step, no framework, no server required. Open
`index.html` in a browser, or host it anywhere (see "Going live" below).

**Everything is ready to go live as-is** — real photos, real video, and a
working test-drive booking flow are all in place.


## What's in this pack

```
index.html          Homepage — hero, trust bar, about teaser, handover
                     preview, video, test-drive promo, contact + map
about.html           Jean's story, "how buying works" process, mini gallery
gallery.html         All client handovers, full grid
test-drive.html      Book a Test Drive — pick a model, request routes to Jean
contact.html         Contact panel, map, WhatsApp-powered contact form
links.html           Linktree-style bio-link page (great for Instagram bio)
css/style.css         Full design system (colours, type, components)
js/main.js            Scroll reveals, counters, nav, mobile menu, video play
js/test-drive.js      Vehicle picker + WhatsApp-routed booking form
assets/images/        All photos (see mapping below)
assets/video/intro-video.mp4   Jean's intro video
assets/jean-joubert.vcf   Downloadable contact card ("Save my contact" button)
```


## Book a Test Drive page

`test-drive.html` lists all 16 current Suzuki models (Swift, Swift Sport,
Baleno, Celerio, S-Presso, Ignis, Fronx, Grand Vitara, Jimny, Jimny
5-Door, Ciaz, Dzire, Ertiga, XL6, Eeco, Super Carry) as tappable cards.
Tapping one highlights it and carries through to the booking form below.
Submitting the form opens WhatsApp with a pre-filled message — name,
number, vehicle, preferred date/time, trade-in status, and any notes —
addressed straight to Jean's number. No booking system, database, or
backend involved.

To add or rename a model later: open `js/test-drive.js` and edit the
`VEHICLES` array at the top — every card, dropdown option, and icon is
generated from that one list.


## Where each of your photos ended up

| Your file                                         | Site filename                     | Used for |
|-----------------------------------------------------|------------------------------------|----------|
| IMG_6904.jpeg (Jean, arms crossed, Cape Gate sign)   | `assets/images/jean-hero.jpg`      | Homepage hero photo card, About page portrait |
| Suit photo, looking back over shoulder               | `assets/images/jean-avatar.jpg`    | Nav badge (every page), footer badge, Links page avatar, favicon |
| 53f751f3-...jpeg (Jean beside the silver Fronx)      | `assets/images/jean-fronx.jpg`     | Homepage "About Jean" teaser photo |
| DD6DDADE-...png (Jean beside the red Swift)          | `assets/images/jean-swift.jpg`     | About page mini-gallery |
| IMG_5103.jpeg (handover, "Youth Night" t-shirt)      | `assets/images/handover-01.jpg`    | Homepage + Gallery |
| IMG_6885.jpeg (handover, older man, blue ribbon)     | `assets/images/handover-02.jpg`    | About + Gallery |
| IMG_6891.jpeg (handover, woman, red ribbon)          | `assets/images/handover-03.jpg`    | Homepage + Gallery |
| IMG_8415.jpeg (handover, black hoodie, red ribbon)   | `assets/images/handover-04.jpg`    | About + Gallery |
| IMG_8431.jpeg (handover, bucket hat, red ribbon)     | `assets/images/handover-05.jpg`    | Homepage + Gallery |
| bd2c3c10-...jpeg (handover, woman, black top)        | `assets/images/handover-06.jpg`    | Gallery |
| FDownloader_...mp4 (intro video)                      | `assets/video/intro-video.mp4`     | Homepage "Meet Jean" video section |

**Want to swap a photo later?** Overwrite the file at that path with a
new one of the same name — no HTML/CSS changes needed.


## Design notes (v2 — modernised)

- **No more grid/blueprint texture.** The dark sections (hero, page
  headers, footer, video section, Links page) now use a layered "mesh
  glow" background — soft red and blue radial glows over a deep navy
  gradient, plus a very subtle film-grain texture — instead of the flat
  graph-paper grid from the first draft.
- **Rounder, softer, glowier.** Buttons, photo frames, cards, and the
  contact panel all moved from sharp 2–4px corners to a proper radius
  scale, with softer, larger-blur shadows and a subtle glow on the
  primary red button. The nav gets a frosted-glass blur when scrolled.
- **Real photo everywhere an avatar appears.** The "JJ" text monogram is
  gone — the nav badge, footer badge, Links page avatar, and the
  browser favicon all use the same cropped photo now.
- **Hero layout:** deliberately built as text-beside-photo (not
  text-over-photo) because the source photo includes dealership signage
  with its own phone number — putting headline text on top of it hurt
  legibility. The framed photo card approach keeps both fully readable.
- **Video:** Jean's intro clip is vertical (shot for social/Reels), so
  the player is framed as a portrait "phone" card rather than a
  stretched landscape box, with a real extracted frame as the poster.
- **Fonts:** Big Shoulders Display (headlines), Inter (body), Space Mono
  (labels/stats) — loaded from Google Fonts via CDN.
- **Google Maps:** the map embed and "Get Directions" links use Google's
  public no-API-key embed/URL pattern — no API key needed or to manage.
- **Suzuki trademark:** the site doesn't reproduce Suzuki's logo anywhere
  (that's Suzuki Motor Corporation's registered IP) — it links out to
  the official Suzuki Cape Gate site for official branding/range info.


## Going live

Any static host works — pick whichever's easiest for you:

- **Netlify / Vercel:** drag-and-drop this whole folder onto
  netlify.com/drop for an instant live link.
- **GitHub Pages:** push this folder to a repo and enable Pages in repo
  settings.
- **Existing web hosting (cPanel etc.):** upload everything into your
  `public_html` (or equivalent) folder via FTP/File Manager.

Once live, put the `links.html` page's URL in your Instagram bio
(e.g. `yourdomain.co.za/links.html`) as your "link in bio."


## Editing copy or numbers later

Everything is plain HTML — open any `.html` file in a text editor and the
text is right there to change (headlines, stats, bio copy, etc.). The
"100+" handover count, phone number, email, and Instagram handle each
appear in a few places across the files — search-and-replace across all
files if any of those ever change.
