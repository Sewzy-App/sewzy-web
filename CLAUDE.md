# Sewzy website: instructions for Claude Code

This folder holds the public website for **Sewzy**, the Android app for tailoring shops. It is a 3-page static site hosted on **GitHub Pages**:

- `index.html`: the home page
- `story.html`: My story
- `privacy.html`: the privacy policy (Google Play needs this URL)

The owner approved every detail below, often after several rounds. **Match `reference/` exactly**, and don't "improve" anything that isn't asked for. Read this whole file first.

## To do now

The `index.html`, `privacy.html` and `style.css` in this folder are the **old simple version** (commit 381a9eb). The approved design is in `reference/`.

1. Copy these from `reference/` into this folder, replacing what is there:
   - `index.html`
   - `story.html`
   - `privacy.html`
   - `style.css`
   - `tape.js`
   - the `screens/` folder
   - the `fonts/` folder
2. Keep the existing `icon.svg` (the real app icon).
3. Delete any old font files left in `fonts/` (`fraunces-*`, `bricolage-*`). Keep only `instrument-400.woff`, `instrument-700.woff` and `InstrumentSans-OFL.txt`.
4. Check everything listed under "Check before you finish".
5. Commit as "Website: fashion-house redesign".

If any of these files go missing later, copy them from `reference/` again.

## Files

```
website/
  index.html  story.html  privacy.html  style.css  tape.js  icon.svg
  fonts/      instrument-400.woff, instrument-700.woff, InstrumentSans-OFL.txt   (Instrument Sans, stored with the site, OFL licence)
  screens/    540×1169 WebP app screenshots, about 40 KB each:
              customers, new-order, orders, calendar, order-detail, new-order-measure,
              business, employee, shops, backup
  reference/  the approved build (do not edit): the same files, plus
              home-*.png, story-*.png, privacy-*.png      (desktop 1280 px and phone 390 px)
              hero-shuffle.gif      the hero phones swapping places
              horizontal-swipe.gif  the feature cards sliding sideways
              tape-drag.gif         dragging the tape pointer to scroll
              tape-lens.gif         the glass magnifying the tape
```

## Hard rules

1. **Static HTML + CSS, plus one small local script, `tape.js`**, for the tape scroll bar only.
   - No frameworks, no build step, no npm.
   - No other JavaScript. Every other movement is CSS.
2. **Nothing loaded from other websites:**
   - The font and the script are local files.
   - No CDNs, cookies, analytics or trackers.
   - The only outside links are the Google Play listing `https://play.google.com/store/apps/details?id=com.sewzy.app` and the Google API policy link on the privacy page.
3. **Light mode only.**
4. **No real shop data:**
   - Screenshots use a made-up shop: "Meera Boutique" (logo "M"), a second shop "Meera Designs" ("MD"), order numbers "MB-…", and customers such as Anitha, Sunita, Deepa, Kavya and Rohini.
   - Never show "Dreams", "DRM-", "Amma" or the owner's or his mother's name.
   - Screenshots have an **Android** status bar (10:30, wifi, signal, battery), never an iPhone one (9:41).
   - To make a new screenshot, render the app design board with those replacements.
5. **Never write these:**
   - a "Made for …" tagline
   - anything about languages
   - prices, or claims the app doesn't back up
6. **Keep all text exactly as in "Exact text" below.** The privacy policy is a legal document: never change its facts.
7. **Readable for shop owners aged 35+:**
   - body text 17–19 px
   - high contrast
   - tap targets at least 44–48 px
   - visible keyboard focus
8. Respect `prefers-reduced-motion`: the hero phones and the card swipe stop. The tape still works, because it only moves when you scroll.

## Look: "fashion house"

Light, editorial, big elegant type, generous margins, thin rules.

The owner rejected all of these:
- serif fonts
- bold display headings
- heavy shadows
- rounded "SaaS" cards
- a dark hero
- glows and floating cards
- a paper order slip
- full 3D spins
- a separate lookbook strip of phones

### Font

**Instrument Sans** (`fonts/instrument-*.woff`), used for everything.
- **Headings:** regular weight 400, large and tight (letter-spacing −0.035 to −0.055em).
- **Bold:** only for the brand name, badges and links.
- **Fallbacks:** -apple-system, Segoe UI, Roboto, Noto Sans Malayalam.

### Colours

| Name | Value | Use |
|---|---|---|
| white | `#FFFFFF` | page |
| ink | `#16131F` | text, Google Play badge, footer, strong rules, the tape pointer |
| muted | `#6B6578` | secondary text |
| line | `#E6E1EE` | thin rules |
| purple | `#6A3FB5` | links, pull quote |
| lilac | `#EEE7FA` | the "studio wall" behind phones: hero panel, feature cards, story panel |

### Sizes

| Element | Size |
|---|---|
| Hero headline | `clamp(44px, 7.2vw, 92px)`, line-height 0.95, max-width 10ch |
| Section heading ("Everything in Sewzy") | `clamp(34px, 4.8vw, 60px)` |
| Feature card title | 24–30 px |
| Story band heading | `clamp(32px, 4.2vw, 54px)` |
| "Get Sewzy" | `clamp(52px, 8.5vw, 112px)` |
| Page titles (story, privacy) | `clamp(46px, 7.5vw, 96px)` |

The owner asked for these sizes to be smaller than the first try, so don't make them bigger.

### Phone frames

- Flat: dark `#121019` frame, 34 px radius, 1.5 px inner edge, punch-hole camera.
- No drop shadow, except for the two hero phones (see below).

### Store badges

- **Google Play:** an ink badge, "Get it on / Google Play". It is a link to the Play listing.
- **App Store:** transparent, with a dashed border and muted text, "Coming soon to the / App Store". Not a link, `aria-label="App Store, coming soon"`.
- **Icons:** plain outlines, never hand-drawn copies of the Google Play or Apple logos. The owner may later swap in the official badges, unchanged:
  - Google Play: https://play.google.com/intl/en_us/badges/
  - App Store: https://developer.apple.com/app-store/marketing/guidelines/

## Home page, top to bottom

1. **Nav:**
   - logo + "Sewzy" (bold)
   - small muted links: Features (`#features`), My story, Privacy policy (the current page is underlined)
   - a bold underlined "Get the app" link to Google Play
   - a 1 px line under the nav
   - On phones only the logo and "Get the app" show.
2. **Hero** (two columns from 1000 px):
   - **Left:**
     - the headline "The simple app for tailoring shops."
     - a 1 px ink rule
     - the muted subline
     - the two badges
   - **Right:** a tall lilac panel with **two phones that take turns coming to the front**, like shuffling two cards (Orders and Order details). Copy `@keyframes shuffle` from `reference/style.css` as is.
     - **They face left, towards the headline:** `rotateY(-16deg)` to `rotateY(-26deg)`, with a slight `rotateZ` lean, inside `perspective: 1200px` and `transform-style: preserve-3d`.
     - **Front position:** `translate3d(-16%, 0, 60px)`.
     - **Back position:** behind and to the right, `translate3d(24%, -6%, -160px) scale(.94)`.
     - **While waiting:** each phone drifts gently, a few degrees more turn and a slight rise.
     - **To swap:** the front phone swings out to the right and behind, while the back one comes round from the left. Never a full rotation.
     - **Timing:** a 12 s loop, ease-in-out, with the second phone delayed by 6 s.
     - Thin side edge on the right of each phone (stacked 1 px hard shadows).
     - With reduced motion, they rest in the front and back positions.
     - See `reference/hero-shuffle.gif`.
3. **Everything in Sewzy** (`#features`): **horizontal swipe cards**.
   - **Head:** the title "Everything in Sewzy" with "Ten things the app does for your shop." on the right, then a 1 px ink rule.
   - **10 cards in one row.** Each card is 340 px wide on desktop and up to 78vw on phones, and has:
     - a lilac panel with the flat phone, cropped by the panel's bottom
     - a small number 01–10
     - the title
     - a muted line of text
   - **Desktop (1000 px and up, with `animation-timeline: view()`):**
     - The section `.hs` is 340vh tall and names a view timeline `--hs`.
     - `.hs-sticky` sticks at 100vh and keeps the heading on screen.
     - The track slides left as you scroll down: `animation-range: contain 0% contain 100%`, from `translateX(0)` to `translateX(calc(-100% + min(1232px, 100vw - 48px)))`.
     - **The cards stay inside the content width**, the same width as the rule above them. The track sits in `.wrap > .hs-window { overflow: hidden }`, so nothing goes off the screen on either side.
     - A 2 px progress line under the cards fills on the same timeline.
   - **Phones, older browsers and reduced motion:** a normal sideways swipe row with scroll-snap. The next card peeks in from the edge.
   - See `reference/horizontal-swipe.gif`.
4. **Story band:** the big line "It started with one tailoring shop: my mom's." On the right: a short muted paragraph and a bold "Read my story" link.
5. **Get Sewzy:**
   - a huge "Get Sewzy"
   - on the right: "For Android phones. iPhone is coming soon.", the badges, and "Questions? Write to sewzy.dev@gmail.com"
6. **Footer** (dark ink): logo, My story, Privacy policy, the email, and "© 2026 Sewzy".

**Story and privacy pages:** the same nav and footer, then a huge 400-weight title above a 1 px ink rule, with a muted kicker.
- **Story:**
  - chapters separated by thin rules
  - the pull quote is large and purple
  - "So I built Sewzy" sits beside a lilac panel with the Order details phone
- **Privacy:** from 760 px, each heading sits on the left and **all** of its paragraphs on the right (`section > :not(h2) { grid-column: 2 }`).

## Scroll bar: the measuring tape (all 3 pages, `tape.js`)

The browser's own scroll bar is replaced by a quiet measuring tape on the right edge, with a black pointer and a small liquid-glass magnifier.

- **Markup** (on every page, right after `<body>`), with `<script src="tape.js" defer></script>` in `<head>`:
  ```html
  <div class="scrolltape" aria-hidden="true"><div class="tape-strip"></div><span class="ptr" title="Drag to scroll"><i class="tri"></i><span class="lens"><span class="zoom"><span class="copy"></span></span></span></span></div>
  ```
- **The tape's length matches the page.** `tape.js` draws an SVG tape (36 px wide on screens 760 px and wider, 28 px on phones) the height of the window.
  - Total centimetres = page height ÷ 37.8 px (the CSS centimetre), with a minimum of 5. So a long page reads to a high number and a short one to a low number. Today the home page is about 115 cm, My story about 54 cm and Privacy about 60 cm.
  - Numbers appear every 1, 2, 5, 10, 20, 25, 50, 100 or 200 cm, whichever keeps them at least 26 px apart.
  - Millimetre ticks show when there's room; otherwise half-centimetre ticks.
  - The tape is redrawn on resize and whenever the page height changes (ResizeObserver).
- **The tape is light but readable:** 1 px ticks at 10–22% ink, numbers 9 px at 38% ink (7.5 px on phones). Labels stay at least 36 px apart. The owner first asked for it light and thin, then (2 Dec) for everything a bit larger.
- **The pointer:** a **black triangle** (12×15 px, 10×13 on phones) pointing at the tape. It moves from top to bottom as you scroll.
- **The glass:** a 44 px circle (38 px on phones) to the right of the triangle, **centred on the tape numbers** (the number column, about x = 10 of the 36 px tape), that shows the tape **magnified 1.4×**, so the current number sits in the middle of the glass. Made larger with the rest of the tape on 2 Dec.
  - `.copy` holds a second copy of the tape SVG. `tape.js` sets `copy.style.top = -(pointerY − glassHeight/2)px` on every scroll, so the enlarged copy stays exactly lined up with the tape under the glass.
  - The magnified ticks and numbers are darker.
  - **Liquid-glass look, with no hard outline:**
    - a white radial fill
    - `backdrop-filter: blur(3px) saturate(180%)`
    - a bright inner rim at the top left and a soft lilac one at the bottom right
    - red and blue inner fringes (chromatic aberration)
    - a thin rainbow `conic-gradient` ring masked to the edge
    - a small shine
    - red and blue `drop-shadow` ghosts on the magnified tape
- **Interactive:**
  - **Drag** the triangle or the glass up and down to scroll. The grab area is 69×54 px, using pointer events, so it works with a mouse and a finger.
  - **Tap or click anywhere on the tape** to jump there.
  - Dragging uses `behavior: 'instant'`, so the page follows the finger exactly.
  - While dragging, the glass grows slightly.
- **Safe fallback:** `tape.js` adds `has-tape` to `<html>`, and only then is the browser's scroll bar hidden. Without the script, the normal scroll bar stays.
- On phones the tape is 28 px wide and the glass 38 px.
- See `reference/tape-drag.gif` and `reference/tape-lens.gif`.

## Exact text

### Home

- `<title>`: Sewzy: the simple app for tailoring shops
- Headline: The simple app for tailoring shops.
- Subline: Customers, measurements, orders and payments in one place, on your phone. Works without internet.
- Nav link: Get the app. Badges: "Get it on / Google Play" and "Coming soon to the / App Store".
- **Everything in Sewzy:** Ten things the app does for your shop.
  1. **Customers:** Every customer with their phone number and open orders. Search by name or phone.
  2. **Orders and measurements:** Save each customer's sizes once. Every order keeps its own copy, with photos and the due date.
  3. **Work in the right order:** Orders are listed in the order to start them, so work finishes on time.
  4. **Reminders on time:** A reminder every morning at 8 of what is due, late or waiting. If orders are still not done, it comes again at 1 pm and 6 pm. (Changed 5 Dec, when the app got reminders at 8:00 AM, 1:00 PM and 6:00 PM.)
  5. **WhatsApp messages:** Tell customers their order is received or ready, with the bill. You tap send yourself.
  6. **Payments:** Note the price and the advance. Sewzy works out the balance and shows who still owes.
  7. **Business:** Money in, money out and profit for each week, month or year, with monthly bills and staff pay.
  8. **Employees:** Assign orders to your tailors and keep track of what you pay them.
  9. **More than one shop:** Run more than one shop or branch, each with its own customers, orders and money.
  10. **Your data stays yours:** Everything stays on your phone. A backup goes to your own Google Drive, nowhere else.
- **Story band:** It started with one tailoring shop: my mom's.
  - She found it hard to keep track of payments, and harder still to keep track of measurements. Sewzy was built for her shop first.
  - Link: Read my story
- **Get Sewzy:** For Android phones. iPhone is coming soon. · Questions? Write to sewzy.dev@gmail.com
- **Footer:** My story · Privacy policy · sewzy.dev@gmail.com · © 2026 Sewzy

### My story

- Title: My story. Kicker: Sewzy started with one tailoring shop: my mom's.
- **The shop:** My mom runs a tailoring shop. Every day, customers come in with clothes to stitch, and every order comes with measurements, a due date and a payment.
- **Pull quote:** Keeping track of payments was hard. Keeping track of measurements was harder.
- **The problem:**
  - She found it hard to keep track of it all. Who had paid, who still owed, and how much was left.
  - And most of all, the measurements. A size that is lost or written down wrong means a garment that does not fit.
- **So I built Sewzy:**
  - Sewzy keeps every customer's measurements in one place, and every order keeps its own copy.
  - It remembers who has paid and who still owes, and reminds her every morning what is due.
  - It works on her phone, even without internet.
- **Now for your shop too:** What helps my mom can help other tailoring and boutique shops too. (Then the badges.)

### Privacy policy

Title "Privacy policy", kicker "Last updated: 30 November 2026". The 11 sections, word for word:

1. **Who we are:** Sewzy is an app for tailoring shops, made by Sewzy (contact sewzy.dev@gmail.com).
2. **What the app stores:** The information the shop owner types or takes: customer names and phone numbers, measurements, orders, photos of clothes, payments, bills, expenses and employees. It is stored only on the owner's phone.
3. **No servers:** Sewzy has no server and no account with us. We (Sewzy) cannot see, collect or receive any of this data.
4. **Google Drive backup (optional):**
   - If the owner connects their own Google account, Sewzy saves a backup and a Google Sheets copy in that person's own Google Drive.
   - Sewzy uses the "drive.file" permission, so it can only see files it created itself, not anything else in the Drive.
   - The owner can disconnect at any time in the app, and remove access in their Google account settings.
   - Sewzy's use of information received from Google APIs follows the Google API Services User Data Policy (https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.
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

**Keep the policy true to the app.** If the app ever adds a permission, a server, ads, analytics or any SDK that sends data, the policy changes first. Tell the owner and update the date.

**Google Play link:** it only works once the app is published. Remind the owner before release, and change the links if the package name changes.

## Check before you finish

- **Pages:** open all three at 390 px and 1280 px.
  - Nothing sticks out sideways.
  - All screenshots load.
- **Home hero:** the two phones face left and take turns coming to the front.
- **Feature cards:**
  - On desktop they slide sideways while you scroll, and stay inside the rule's width.
  - On a phone they swipe.
- **Tape, on every page:**
  - The numbers fit the page's length (a longer page shows higher numbers).
  - The pointer and glass follow scrolling.
  - Dragging them scrolls the page, and tapping the tape jumps.
  - The glass shows the tape enlarged and lined up.
- **Files:**
  - No `<script>` other than `tape.js`.
  - No `http` except the Play Store and Google policy links.
  - No "Dreams", "DRM-", "Amma", "9:41" or "Made for" in pages or screenshots, and no mention of languages in visible text. "Noto Sans Malayalam" in the font list is fine.
- **Reduced motion:** the hero phones and the card swipe don't animate.

## Publish on GitHub Pages

The owner is a beginner, so explain each step in plain words.

This folder is its own Git repo (`Sewzy-website`), separate from the app repo (`Dreams`, GitHub `Sewzy-App/sewzy-app`, private). Both repos live in the GitHub organization **Sewzy-App** (`github.com/Sewzy-App`), owned by `sewzydev-cpu` with `nazeebahmed` as a second owner. The website files are already at the top level.

1. The public repo is `Sewzy-App/sewzy-web` (already made, `main` pushed).
2. Go to Settings → Pages, deploy from branch `main`, folder `/ (root)`.
3. The site goes live at `https://sewzy-app.github.io/sewzy-web/`. The privacy URL for the Play Console is `…/privacy.html`.
4. Commit or push only when the owner asks.

## Update 2 Dec 2026 (approved changes, already in the files)
- **Pages:** 4 now: `index.html`, `story.html`, `suggestions.html` (new), `privacy.html`.
- **Top menu:** Home · Features · My story · Suggestions · Privacy policy (current page underlined, `aria-current="page"`). On screens under 760 px the links fold into a **Menu** button (`<details class="menu">`, no script). Footer links: My story · Suggestions · Privacy policy · email.
- **Hero:** no more shuffling. One phone in front plays a short tour of the app (Calendar → Orders → one order, about 3.5 s each, the next screen slides up and fades in) with three small progress dots under it; a second, smaller phone rests behind it (the measurements PDF). Both float gently and face the headline; nothing leaves the lilac panel. `prefers-reduced-motion`: no float, the first screen only.
- **Screenshots:** all `screens/*.webp` re-taken from the latest app design (pink for money, clear red for late, Meera Tailors sample data). New: `family.webp`, `share.webp`.
- **Feature cards:** card 07 is now "Know your real profit"; card 10 is now "Family together" (family members share one phone number). Backup moved to its own section below.
- **New section after the cards: "Your shop's data stays yours"**: works without internet · backup to your own Google Drive · a copy in Google Sheets · nobody else can see it. Must match the privacy policy (Drive + Sheets, `drive.file`).
- **My story** rewritten in 6 numbered chapters (it is a real sequence): The shop · The notebook · What went wrong · Building it with her (her 4 rules as a dashed list) · What changed (with the order screen) · Now for your shop too (links to Suggestions). No "boutique" anywhere.
- **Suggestions page:** a form that opens the visitor's email app (`<form action="mailto:sewzy.dev@gmail.com" method="get" enctype="text/plain">`, radio `subject` + textarea `body`; no script, nothing stored). Right column: what a good suggestion tells.
- **Tape:** the `.wrap` gets 40 px (phone) / 60 px (wider) right padding while the tape is on, so text never sits under it.

- **Grid (2 Dec, second pass):** one content width with **equal margins on both sides**: 36 px on phones, 56 px from 760 px, 80 px from 1200 px (variable `--m`; the right margin also clears the tape). Content is at most 1280 px. From 1000 px the page uses **12 columns with 24 px gutters**: every two-part section (hero, data, story band, Get Sewzy, Suggestions) splits **columns 1–7 + 8–12**; the reading pages (My story, Privacy) sit on **columns 3–10**, privacy headings on 3–4 and text on 5–10. Section spacing is one value, `--sec`: 64 px on phones, 96 px wider. Don't add other column ratios.
- Feature cards have no numbers (they are not a sequence). "Ten things the app does for your shop." sits under its heading.
- Footer copyright uses class `copyright` (the tape owns `.copy`).
- Privacy policy date: 2 December 2026.

## Update 5 Dec 2026 (approved changes, already in the files)
- **My story drawings:** each of the 6 chapters has a line drawing (`<svg class="ch-art">`) right under its chapter label: 1 shop front, 2 open notebook, 3 a dress made of puzzle pieces with one piece missing, 4 a woman with a bun holding a phone, 5 a phone with a line ending in a heart, 6 three shops joined by a thread. Smooth ink lines (#1E1B26), with the shapes filled in brand shades (#E6DCF7, #CDB9F0, #A68AD9) shifted 3 px off the line. Small looping CSS movements (plant sways, blouse swings, heart beats, piece drifts…), all inside `prefers-reduced-motion: no-preference`. No script.
- **Chapter 3 is now "One missing number"** (a missing or wrong measurement means a garment that does not fit; money slips the same way). Keep this text as it is in `story.html`.
- **Feature cards on phones and tablets (under 1000 px), changed 5 Dec by the owner:** no more sideways swipe, "Swipe to see all 10" label or progress bar. The cards stand in one column and **stack**: the heading "Everything in Sewzy" (with its line and rule) **stays pinned at the top** while you scroll through the cards, and each card sticks at the same place just under it (`top: var(--head-h) + 14px`; `--head-h` is 116 px, 146 px under 390 px, 178 px under 360 px, 130 px from 760 px) and the next one slides up over it and covers it fully. **No lines or edges peek out above** (the owner asked for this: stacked top lines looked messy). The covered card shrinks back to 90% while the next one comes in, and each card has a soft 30 px white fade above its top edge (no hard edge as it slides over) (CSS view timelines `--k2`…`--k10`, only with `prefers-reduced-motion: no-preference`; with reduced motion they still stack, without shrinking). Each card is plain white with no top rule; its lilac panel is `min(40svh, 420px)` tall (30svh under 360 px) so the whole card fits on a 667 px phone. Desktop (1000 px and up) keeps the sideways slide; desktop browsers without it show the swipe row with the "Swipe to see all 10" label.
- **Back to top (all 4 pages):** a 52 px round glass button (48 px on phones) at the bottom right, just left of the tape, in the same liquid-glass look as the tape's magnifier, with the tape's black triangle turned to point up and "TOP" under it. It is a plain link, `<a class="to-top" href="#top" aria-label="Back to top">` (no script; there is no element with id `top`, so the browser goes to the top of the page, smoothly). It fades in after about 240–420 px of scrolling (CSS scroll timeline); browsers without that show it all the time.
- **Reminders card (card 4, "Reminders on time"):** the Calendar phone shows the app's reminders of the day on top, like a lightbox: the screen dims (ink at 50%) and three white Sewzy notifications drop down from the status bar one after the other, stay, then fade, on an 11 s loop: **8:00 AM** "Overdue · MB-1126-040 · Rohini · Saree fall was due 13 Nov" (from the app design `04-DueReminder`), **1:00 PM** "Still due today: 2 orders · 1 due today · 1 late", **6:00 PM** "Before you close · 2 orders not done · 1 ready and not picked up". The wording matches the app exactly (app built 5 Dec: 8:00 AM summary; 1:00 PM and 6:00 PM only if orders due today or late are still not ready or delivered; nothing left means nothing sent; both on by default; times can be changed). Never claim more than that. Sized in `cqw` inside `.device.has-notif` so they scale with the phone. Reduced motion: shown still, no movement. The canvas boards Home · phone and Home · desktop show the same.
