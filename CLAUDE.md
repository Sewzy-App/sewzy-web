# Sewzy website: instructions for Claude Code

This folder holds the public website for **Sewzy**, the Android app for tailoring shops. It is a 3-page static site (home, My story, privacy policy) hosted on **GitHub Pages**. The pages have two jobs:

1. Give Google Play a **privacy policy URL**.
2. Show off the app with a modern, fashion-magazine look.

Read this whole file before changing anything.

## To do now

The `index.html`, `privacy.html` and `style.css` in this folder are the **old simple version** (commit 381a9eb). The owner approved a fashion redesign, which is in `reference/`.

1. Copy these from `reference/` into this folder, replacing the old ones:
   - `index.html`
   - `story.html` (new)
   - `privacy.html`
   - `style.css`
   - the `screens/` folder
   - the `fonts/` folder
2. Keep the existing `icon.svg` (the real app icon).
3. Open both pages at 390 px and 1280 px wide and compare them with `reference/*.png`.
4. Commit as "Website: fashion redesign".

If any of these files go missing later, copy them from `reference/` again.

## Files

```
website/
  CLAUDE.md            this file
  index.html           home page
  story.html           My story: why Sewzy was made
  privacy.html         privacy policy (Google Play links here)
  style.css            one shared stylesheet
  icon.svg             app icon
  fonts/
    fraunces-600.woff2   display font, stored with the site (18 KB)
    Fraunces-OFL.txt     its licence (SIL Open Font License); keep it next to the font
  screens/             app screenshots (540×1169 WebP, about 40 KB each)
    calendar.webp, orders.webp, order-detail.webp, customers.webp
  reference/           approved design (do not edit)
    index.html, privacy.html, style.css, screens/, fonts/
    home-*.png, story-*.png, privacy-*.png (desktop and phone)
```

## Hard rules (do not break)

1. **Plain static HTML + CSS only.** No frameworks, no build step, no npm and **no JavaScript at all**. All movement is CSS (keyframes, `:hover`, `:active`).
2. **Nothing loaded from other websites:**
   - No web-font services, CDNs, scripts, cookies, analytics, tracking pixels, or embedded maps or videos.
   - The font is a local file in `fonts/`.
   - The only outside links are the Google Play listing `https://play.google.com/store/apps/details?id=com.sewzy.app` and the Google API policy link on the privacy page.
3. **Light mode only.** Do not add dark-mode styles. The dark "Inside the app" band is part of the design, not a dark mode.
4. **No real shop data in screenshots.** The screenshots use a made-up shop: logo letter "M", order numbers "MB-…", greeting "Good morning, Meera". They must never show "Dreams", "DRM-" or the owner's name. To make new screenshots, render the app design boards with those replacements.
5. **No stock photos, no photos of people, no garment drawings.** The only pictures are app screens in Android phone frames and tailoring **tools**: needle, thread, spool, scissors, buttons, measuring tape, stitch lines, grid paper and woven linen texture.
6. **Do not mention languages** (no "English and Malayalam"). The owner removed that line. "Made for small tailoring and boutique shops in India" stays, in the hero pill.
7. **Keep every sentence of text exactly as written in "Exact text" below.** Do not add claims, features, prices or testimonials. The privacy policy is a legal document: never change its facts.
8. **Readable for shop owners aged 35+:**
   - body text at least 18 px, feature text 19 px
   - high contrast
   - tap targets at least 48 px
   - visible keyboard focus
9. Relative links only for our own files, so the site works on GitHub Pages under `/<repo>/`.
10. Respect `prefers-reduced-motion`: when it is set, nothing moves by itself.

## Brand tokens

| Token | Value | Use |
|---|---|---|
| `--purple` | `#6A3FB5` | accent, links, tape, stitches, every second marquee word |
| `--lilac` | `#EFE8FA` | tape ticks, scissor rings, captions on dark |
| `--linen` | `#E7DCF8` | woven fabric panels (hero stage, Get Sewzy box) |
| `--paper` | `#FAF8FE` | page background |
| `--ink` | `#1F1B2B` | text, Google Play button, nav pill, dark band |
| `--muted` | `#625B74` | secondary text |
| `--stitch` | `rgba(106,63,181,.38)` | 2 px dashed seams between sections and features |

- **Fonts:**
  - **Hero headline and nav:** the system sans, bold, set tight. Elsewhere:
  - **Display:** "Fraunces" 600, self-hosted at `fonts/fraunces-600.woff2`, with fallbacks Didot, Bodoni 72, Noto Serif Display, Georgia. Use it for the headline, section titles, feature titles, the marquee and the email link. Set it tight: letter-spacing −0.02 to −0.04em.
  - **Italic accents:** the system serif in italic (Didot, Bodoni 72, Noto Serif, Georgia), for phone captions and the "Contact" label.
  - **Body:** `-apple-system, "Segoe UI", Roboto, "Noto Sans Malayalam", sans-serif`.
- **Woven linen texture:** two `repeating-linear-gradient`s (0° and 90°, 1 px purple lines at 7% every 4 px) over `--linen`, radius 32, with a dashed inner stitch inset 12 px.
- **Top area:** gradient `#E8DDFA` → `#F1EAFC` → `#FAF8FE`, with a pattern-paper grid of 24 px squares in 6% purple lines.
- Layout max width 1200 px, 22 px side padding. Breakpoints are 760 px (nav links and 2-column features) and 980 px (2-column hero and staggered phones).

## Page design (home, top to bottom)

1. **Stitch line:** a faint dashed thread curving across the top right. It sews itself in once on load, using an SVG mask animating `stroke-dashoffset`.
2. **Nav:** logo + "Sewzy" (system sans, bold), then the links (centred in the bar, muted) Features (`#features`), App screens (`#screens`) and Privacy policy. On the right, a dark pill "▶ Get the app" that links to Google Play. On phones the text links are hidden, but the logo and pill stay.
3. **Hero** (centered, in the style of the owner's reference screenshot: a modern app landing page):
   - **Pill** at the top: three small coloured dots, then "Made for small tailoring and boutique shops in India", then a purple "Get the app" chip linking to Google Play. On phones it is one line at 13 px, with no dots or chip.
   - **Headline** in the bold system sans (700), `clamp(40px, 7.4vw, 76px)`, letter-spacing −0.035em, centred, max-width 13ch. "The simple app for" is in ink. The words "tailoring shops" are in a purple gradient (`#4E2C8A → #6A3FB5 → #A64FD1`, `background-clip: text`).
   - Subline at 20 px, muted, centred. Then the **two store badges**, centred.
   - **Round sticker** (desktop only), top right: a purple circle with "Works without internet ·" written round it in white and a needle in the middle. It turns slowly (22 s).
   - **Phone cluster**: a 640×560 box, scaled to 0.56 on phones, 0.8 on tablets and 1 on desktop.
     - Three Android phones in 3D (`perspective: 1600px`): Orders in the middle and in front; Calendar on the left (`rotateY(28deg) rotateZ(-5deg)`); Customers on the right (mirrored).
     - The bottom fades into the page.
     - A small spinning **spool** sits top-left and small snipping **scissors** top-right.
   - **Floating cards** (from 760 px): white frosted cards with a soft shadow, drifting gently up and down:
     - "To collect this month ₹8,450" with little bars
     - "Start today / MB-1126-044 / Sunita · Salwar · due 24 Nov"
     - a green WhatsApp-style bubble "Hi Anitha, your Blouse is ready for pickup."
     - "Measurements 36 Bust 30 Waist"
     - The data in them is made up and matches the screenshots (never "Dreams").
4. **Measuring tape:** a full-width purple band, 64 px tall. CSS gradient ticks every 3/15/30 px, with numbers 1–80 in a small inline SVG. It slides 3 cm when touched or hovered.
5. **Marquee:** huge Fraunces words scrolling slowly to the left (38 s loop): Measurements, Orders, Reminders, Payments, WhatsApp, Backup, Bills, Customers.
   - Words alternate solid ink and solid purple (filled, not outlined; the owner asked for fill).
   - The words are separated by a purple cross-stitch "×" drawn with CSS.
   - The content is duplicated once for a seamless loop. Mark it `aria-hidden`.
6. **Features** (`#features`): 4 pattern pieces in a 2×2 grid (1 column on phones), joined by **dashed stitched seams**.
   - Each piece has a purple line icon (44 px: tape, bell, chat bubble, lock), a Fraunces title (32 px) and the text (19 px).
   - No boxes, shadows or numbers.
7. **Inside the app** (`#screens`): a **dark ink band** with a faint grid.
   - Title "Inside the app" in Fraunces, in white.
   - 4 Android phones: Calendar, Orders, Order details, Customers.
   - Each phone frame has a 36 px radius, a punch-hole camera and a power key.
   - **3D:** the phones are tilted (`rotateY(±20deg) rotateX(8deg)`, alternating left and right) inside a `perspective: 1600px` row. Their thickness comes from 7 stacked 1 px hard shadows, plus a soft drop shadow. A phone turns flat when touched or hovered.
   - Captions in lilac italic serif.
   - On desktop the phones sit in one row with every second phone lowered 56 px. On phones it's a sideways swipe strip with scroll-snap.
   - Every image has a descriptive `alt`.
8. **Cut line:** a dashed line with small scissors that travel back and forth along it while snipping.
9. **Get Sewzy:** a big woven linen box with "Get Sewzy" (Fraunces, up to 110 px) and the two store badges, centred.
10. **Contact:** the italic label "Contact", then **sewzy.dev@gmail.com** as a Fraunces mailto link, `clamp(22px, 4vw, 30px)` (the owner asked for it smaller).
11. **Footer:** small logo + "Sewzy", My story, Privacy policy, the email, and "© 2026 Sewzy".

### Privacy page

- The same top area, nav and footer as the home page.
- Title "Privacy policy" in Fraunces (`clamp(48px, 10vw, 96px)`), then "Last updated: 30 November 2026".
- 11 sections. Each has a Fraunces heading (26 px) and the body text. From 980 px the heading and text sit side by side, in a 4fr / 8fr grid. Sections are separated by dashed seams.

### Scroll bar = measuring tape (all pages)

- **Scroll bar:** the browser's own scroll bar is styled like a tape: 18 px wide, the track lilac with purple tick marks (small every 8 px, big every 40 px), and the thumb purple with white ticks. It uses `::-webkit-scrollbar` (Chrome, Edge, Safari) and `scrollbar-color` (Firefox).
- **Tape tag:** a fixed purple tag (`.scrolltape`) rides down the right edge next to the scroll bar while you scroll, and **counts up in centimetres**:
  - It goes from 0 cm at the top of the page to 150 cm at the bottom, and its text grows from 13 px to 21 px section by section.
  - It is pure CSS: a registered `@property --cm` (integer) and `--fs`, animated with `animation-timeline: scroll(root block)`, and shown through `counter-reset: cm var(--cm)` with `content: counter(cm) " cm"`.
  - It sits inside `@supports (animation-timeline: scroll())`, so older browsers simply don't show it.
  - Phone scroll bars can't be styled, so on phones only the tag shows.

### My story page (`story.html`)

- The same top area, nav and footer as the home page.
- Title "My story" in Fraunces, with the kicker "Sewzy started with one tailoring shop: my mom's."
- A narrow column, 820 px at most, with chapters separated by dashed seams:
  - **The shop**
  - a large purple **pull quote**
  - **The problem**
  - **So I built Sewzy**, next to the Order details screen in a tilted 3D phone
  - **Now for your shop too**, with the store badges
- Do not name the shop or the owner's mother, and add no photos of people. The owner can add these later if they want.

### Avoid

- Rounded cards with drop shadows (except the phone frames)
- All-caps labels
- Numbers on the features
- Gradients beyond the top area
- Fade-in animations on sections
- Hover effects on text blocks (only the tools, the tape and the buttons react)
- Copying Google's Play badge artwork
- iPhone-style frames
- Hand-drawn copies of the Google Play or Apple logos (use the official badges, or the plain icons)

## Exact text

### Home

- `<title>`: Sewzy: the simple app for tailoring shops
- Pill: Made for small tailoring and boutique shops in India · Get the app
- Headline: **The simple app for tailoring shops** ("tailoring shops" in the gradient)
- Subline: Customers, measurements, orders and payments in one place, on your phone. Works without internet.
- Store badges: "Get it on / Google Play" and "Coming soon on the / App Store". The nav pill says "Get the app".
- Features:
  1. **Orders and measurements:** Save each customer's sizes once. Every order keeps its own copy, with photos and the due date.
  2. **Reminders on time:** A morning reminder of what is due, late or waiting, so nothing is forgotten.
  3. **WhatsApp messages:** Tell customers their order is received or ready, with the bill. You tap send yourself.
  4. **Your data stays yours:** Everything stays on your phone. A backup goes to your own Google Drive, nowhere else.
- Screens title: Inside the app. Captions: Calendar, Orders, Order details, Customers.
- "Get Sewzy" box, Contact: sewzy.dev@gmail.com, Footer: Privacy policy · sewzy.dev@gmail.com · © 2026 Sewzy

### My story (exact text)

- The shop: My mom runs a tailoring shop. Every day, customers come in with clothes to stitch, and every order comes with measurements, a due date and a payment.
- Pull quote: “Keeping track of payments was hard. Keeping track of measurements was harder.”
- The problem: She found it hard to keep track of it all. Who had paid, who still owed, and how much was left. / And most of all, the measurements. A size that is lost or written down wrong means a garment that does not fit.
- So I built Sewzy: Sewzy keeps every customer's measurements in one place, and every order keeps its own copy. / It remembers who has paid and who still owes, and reminds her every morning what is due. / It works on her phone, even without internet.
- Now for your shop too: What helps my mom can help other tailoring and boutique shops too.

### Privacy page

Title "Privacy policy", "Last updated: 30 November 2026".

1. **Who we are:** Sewzy is an app for tailoring shops, made by Sewzy (contact sewzy.dev@gmail.com).
2. **What the app stores:** The information the shop owner types or takes: customer names and phone numbers, measurements, orders, photos of clothes, payments, bills, expenses and employees. It is stored only on the owner's phone.
3. **No servers:** Sewzy has no server and no account with us. We (Sewzy) cannot see, collect or receive any of this data.
4. **Google Drive backup (optional):**
   - If the owner connects their own Google account, Sewzy saves a backup and a Google Sheets copy in that person's own Google Drive.
   - Sewzy uses the "drive.file" permission, so it can only see files it created itself, not anything else in the Drive.
   - The owner can disconnect at any time in the app, and remove access in their Google account settings.
   - Sewzy's use of information received from Google APIs follows the Google API Services User Data Policy (link: https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.
5. **Messages to customers:** Sewzy opens WhatsApp or the SMS app with a message filled in; nothing is sent until the owner taps send. Sewzy does not send messages by itself.
6. **Phone permissions and why:** (bullet list)
   - Camera and photos: clothes and logo photos.
   - Notifications: reminders for the owner.
   - Exact alarms: reminders on time.
   - Start after restart: reminders come back after the phone restarts.
   - Internet: only for Google Drive backup.
7. **No ads, no tracking:** No ads, no tracking, no analytics, no selling or sharing of data with anyone.
8. **Deleting data:** Deleting a customer, order or photo in the app removes it from the phone; uninstalling the app removes all data on the phone. Backups in the owner's Google Drive can be deleted by the owner from their Drive.
9. **Children:** Sewzy is a business tool for shop owners and is not meant for children.
10. **Changes:** If this policy changes, the new version will be posted on this page with a new date.
11. **Contact:** sewzy.dev@gmail.com.

**Keep the policy true to the app.** If the Flutter app ever adds a permission, a server, ads, analytics or any SDK that sends data, this policy must change first. Tell the owner and update "Last updated". Do not change it silently.

**Google Play link:** the store links point to `com.sewzy.app`. They only work once the app is published. Remind the owner before release, and change the links if the package name changes.

## Check before you finish

- Open all three pages at 390 px and 1280 px. Scroll each one and check that the tape tag counts up.
  - Nothing touches the screen edge.
  - Nothing overlaps badly. The tools may overlap the hero phone a little, which is intended.
  - The phone screenshots load.
  - The marquee loops smoothly.
- Compare with `reference/*.png`.
- Every page has `<meta name="viewport">`, `lang="en"`, a `<title>` and `<link rel="icon" href="icon.svg">`.
- Search the files: there should be no `<script>`, and no `http` except the Play Store and Google policy links.
- Search for "Dreams", "DRM-", "Amma", "Malayalam": there should be none in the website files.
- With reduced motion turned on, nothing moves by itself.

## Publish on GitHub Pages

The owner is a beginner. Explain each step in plain words.

1. Create a **public** repo, for example `sewzy`.
2. Put `index.html`, `story.html`, `privacy.html`, `style.css`, `icon.svg`, `fonts/` and `screens/` at the **top level** of the repo. `reference/` and this file can be left out.
3. In the repo, go to Settings → Pages → Source: "Deploy from a branch", choose `main` and `/ (root)`, then Save.
4. The site goes live at `https://<username>.github.io/sewzy/`. The privacy policy URL for the Play Console is `https://<username>.github.io/sewzy/privacy.html`.
5. Commit or push only when the owner asks.
