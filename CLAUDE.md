# Sewzy website: instructions for Claude Code

This folder holds the public website for **Sewzy**, the Android app for tailoring shops. It is a 3-page static site hosted on **GitHub Pages**:

- `index.html`: the home page
- `story.html`: My story
- `privacy.html`: the privacy policy (Google Play needs this URL)

Read this whole file before changing anything.

## To do now

The `index.html`, `privacy.html` and `style.css` in this folder are the **old simple version** (commit 381a9eb). The approved redesign is in `reference/`.

1. Copy these from `reference/` into this folder, replacing what is there:
   - `index.html`
   - `story.html`
   - `privacy.html`
   - `style.css`
   - the `screens/` folder
   - the `fonts/` folder
2. Keep the existing `icon.svg` (the real app icon).
3. Delete any old font files from `fonts/` (fraunces, bricolage). Open all three pages at 390 px and 1280 px wide, compare them with `reference/*.png`, scroll each page, and and check that the feature cards slide sideways as you scroll on desktop and swipe on a phone.
4. Commit as "Website: redesign".

If any of these files go missing later, copy them from `reference/` again.

## Files

```
website/
  index.html  story.html  privacy.html  style.css  icon.svg
  fonts/instrument-400.woff, instrument-700.woff + InstrumentSans-OFL.txt   the site font, stored with the site
  screens/   app screenshots, 540×1169 WebP, about 40 KB each:
             customers, new-order, orders, calendar, order-detail, new-order-measure, business, employee, shops, backup
  reference/ approved design (do not edit): the html/css/screens/fonts, plus
             home-*.png, story-*.png, privacy-*.png (desktop and phone)
```

## Hard rules

1. **Plain static HTML + CSS only.** No frameworks, no build step and **no JavaScript at all**. Every movement is CSS.
2. **Nothing loaded from other websites:**
   - The font is a local file in `fonts/`.
   - No CDNs, cookies, analytics or trackers.
   - The only outside links are the Google Play listing `https://play.google.com/store/apps/details?id=com.sewzy.app` and the Google API policy link on the privacy page.
3. **Light mode only.**
4. **No real shop data:**
   - Screenshots and the example cards use a made-up shop: logo "M", order numbers "MB-…", customers Anitha, Sunita and others, greeting "Good morning, Meera".
   - Never show "Dreams", "DRM-" or the owner's or her mother's name.
   - Screenshots have an **Android** status bar (10:30, wifi, signal, battery), not an iPhone one.
5. **No stock photos, no photos of people, no garment drawings.**
6. **Do not mention languages.**
7. **Keep the text exactly as in "Exact text" below.** The privacy policy is a legal document: never change its facts.
8. **Readable for owners aged 35+:**
   - body text 18–20 px
   - high contrast
   - tap targets at least 48 px
   - visible keyboard focus
9. Respect `prefers-reduced-motion`.

## Design: "fashion house" (approved 30 Nov)

The owner picked a **fashion-house, editorial** look: light, big elegant type, generous margins and thin rules. It rejected the paper slip, serif fonts, heavy shadows and a dark hero.

- **Font:** **Instrument Sans**, self-hosted (`fonts/instrument-400.woff` and `fonts/instrument-700.woff`, a Latin subset of about 20 KB each, with the OFL licence beside them), and used for everything.
  - Headings are **regular weight (400), very large and tight** (letter-spacing −0.035 to −0.06em).
  - Bold is only used for the brand name, badges and links.
  - Fallbacks: -apple-system, Segoe UI, Roboto, Noto Sans Malayalam.
- **Colours:**

| Name | Value | Use |
|---|---|---|
| white | `#FFFFFF` | page |
| ink | `#16131F` | text, Google Play badge, footer, strong rules |
| muted | `#6B6578` | secondary text |
| line | `#E6E1EE` | thin rules between rows |
| purple | `#6A3FB5` | links, pull quote, scroll bar |
| lilac | `#EEE7FA` | the "studio wall" behind phones: hero panel, feature cards, story panel |
| mist | `#F7F4FC` | scroll bar track |

- **No shadows.** Phone frames are flat: dark frame, 1.5 px inner edge, punch-hole camera.
- **No rounded cards.** The structure comes from 1 px rules: ink under the nav, the hero text and section heads; line colour between rows.
- **Motion:** the hero phones swapping places (above), the horizontal swipe of the feature cards, and the scroll tag. All CSS. **No full spins:** the owner rejected phones spinning all the way round.
  - **Desktop (1000 px and up, where `animation-timeline: view()` is supported):**
    - The features section `.hs` is 340vh tall and names a view timeline `--hs`.
    - Inside it, `.hs-sticky` sticks to the top at 100vh and holds the section heading and the row of 10 cards.
    - As you scroll down, the card row (`.hs-track`, `width: max-content`) slides left with `animation-timeline: --hs; animation-range: contain 0% contain 100%`.
    - **The cards stay inside the content width** (the same width as the rule above them). The track sits in `.wrap > .hs-window { overflow: hidden }` and moves from `translateX(0)` to `translateX(calc(-100% + min(1232px, 100vw - 48px)))`. The first card starts at the rule's left edge, the last card ends at its right edge, and nothing goes off the screen on either side. The owner asked for this.
    - A 2 px progress line under the cards fills from left to right on the same timeline.
  - **Phones, and browsers without scroll timelines:** the same cards sit in a normal sideways swipe row (`overflow-x: auto`, `scroll-snap-type: x mandatory`), with the next card peeking in from the edge.
  - With reduced motion, the desktop effect is off and the plain swipe row is used.
  - `reference/horizontal-swipe.gif` shows the intended motion.

## Home page, top to bottom

1. **Nav:** logo + "Sewzy" (bold), then the small links Features, My story, Privacy policy (the current page is underlined), then an underlined bold "Get the app" text link to Google Play. There's a 1 px rule under the nav.
2. **Hero** (two columns from 1000 px):
   - **Left:**
     - the headline "The simple app for tailoring shops.", `clamp(44px, 7.2vw, 92px)`, weight 400, line-height 0.95, max-width 10ch (the owner asked for it smaller than the first try)
     - a 1 px ink rule
     - the subline (muted)
     - the store badges
   - **Right:** a tall lilac panel with **two overlapping phones** (Orders and Order details) that **take turns coming to the front**, like shuffling two cards. This is a 12 s loop, and the second phone is delayed by 6 s.
     - Both phones **face left, towards the headline** (`rotateY(-16deg)` to `rotateY(-26deg)`, a slight `rotateZ` lean, `perspective: 1200px`, `transform-style: preserve-3d`).
     - The front phone sits at `translate3d(-16%, 0, 60px)`. The back phone sits behind and to the right at `translate3d(24%, -6%, -160px) scale(.94)`.
     - While waiting, each phone **drifts gently**: a few degrees more turn and a slight rise, then back.
     - To swap, the front phone swings out to the right and behind, while the back one comes round from the left to the front. **Never a full rotation.**
     - Each phone has a thin side edge on its right.
     - With reduced motion, they rest still in the front and back positions.
     - The owner approved this exact motion: see `reference/hero-shuffle.gif` and copy the `@keyframes shuffle` from `reference/style.css`.
3. **Feature cards** (`#features`):
   - Head: "Everything in Sewzy" (`clamp(34px, 4.8vw, 60px)`) with "Ten things the app does for your shop." on the right, then a 1 px ink rule.
   - **10 cards in one horizontal row** (see Motion). Each card is 340 px wide on desktop and up to 78vw on phones. A card has:
     - a lilac panel with the feature's phone, flat and cropped by the panel's bottom edge
     - a small number 01–10 (an index)
     - the title (400 weight, 24–30 px)
     - a muted line of text
   - The order and screens are:
     1. customers
     2. new-order
     3. orders
     4. calendar
     5. order-detail
     6. new-order-measure
     7. business
     8. employee
     9. shops
     10. backup
4. **Story band:** a big line "It started with one tailoring shop: my mom's." on the left. On the right: a short muted paragraph and a bold "Read my story" link.
5. **Get Sewzy:** a huge "Get Sewzy" on the left. On the right: "For Android phones. iPhone is coming soon.", the badges, and "Questions? Write to sewzy.dev@gmail.com".
6. **Footer:** dark ink, with the logo, My story, Privacy policy, the email, and "© 2026 Sewzy".

**Story and privacy pages:** the same nav and footer, and a huge 400-weight title above a 1 px ink rule, with a muted kicker.
- **Story:** chapters separated by thin rules. The pull quote is large and purple. "So I built Sewzy" sits beside a lilac panel with the Order details phone.
- **Privacy:** from 760 px, the heading sits on the left and all of its paragraphs on the right.

## Store badges

- **Google Play:** an ink badge, "Get it on / Google Play". It is a link.
- **App Store:** transparent, with a dashed border and muted text, "Coming soon to the / App Store". Not a link, `aria-label="App Store, coming soon"`.
- The icons are plain outlines. The official badges can be swapped in later, unchanged.

## Scroll bar = measuring tape

- **The scroll bar:** 16 px wide, a mist track with purple ticks, and a purple thumb with white ticks.
- **The tag:** a small ink tag at the right edge counts up from 0 to 150 cm while scrolling (12 → 18 px).
  - It is pure CSS: `@property` with `animation-timeline: scroll()`, inside `@supports`.
  - On phones it is 10 px.

## Avoid

- Serif fonts, bold display headings and heavy shadows.
- Rounded cards and dark hero sections.
- A paper slip, floating cards or glows.
- A separate lookbook strip of phones (the owner removed it, since it repeated the feature cards).
- Any "Made for …" tagline, or any mention of languages.
- iPhone frames or status bars.
- An App Store badge that looks clickable.

## Exact text

### Home

- `<title>`: Sewzy: the simple app for tailoring shops
- Headline: The simple app for tailoring shops.
- Subline: Customers, measurements, orders and payments in one place, on your phone. Works without internet.
- Nav link: Get the app. Badges: "Get it on / Google Play" and "Coming soon to the / App Store".
- Features head: **Everything in Sewzy**, then "Ten things the app does for your shop."
  1. **Customers:** Every customer with their phone number and open orders. Search by name or phone.
  2. **Orders and measurements:** Save each customer's sizes once. Every order keeps its own copy, with photos and the due date.
  3. **Work in the right order:** Orders are listed in the order to start them, so work finishes on time.
  4. **Reminders on time:** A morning reminder of what is due, late or waiting, so nothing is forgotten.
  5. **WhatsApp messages:** Tell customers their order is received or ready, with the bill. You tap send yourself.
  6. **Payments:** Note the price and the advance. Sewzy works out the balance and shows who still owes.
  7. **Business:** Money in, money out and profit for each week, month or year, with monthly bills and staff pay.
  8. **Employees:** Assign orders to your tailors and keep track of what you pay them.
  9. **More than one shop:** Run more than one shop or branch, each with its own customers, orders and money.
  10. **Your data stays yours:** Everything stays on your phone. A backup goes to your own Google Drive, nowhere else.
- **Story band** (heading `clamp(32px, 4.2vw, 54px)`): It started with one tailoring shop: my mom's.
  - She found it hard to keep track of payments, and harder still to keep track of measurements. Sewzy was built for her shop first.
  - Link: Read my story
- **Get Sewzy:** For Android phones. iPhone is coming soon. · Questions? Write to sewzy.dev@gmail.com

### My story

- Kicker: Sewzy started with one tailoring shop: my mom's.
- **The shop:** My mom runs a tailoring shop. Every day, customers come in with clothes to stitch, and every order comes with measurements, a due date and a payment.
- **Pull quote:** Keeping track of payments was hard. Keeping track of measurements was harder.
- **The problem:**
  - She found it hard to keep track of it all. Who had paid, who still owed, and how much was left.
  - And most of all, the measurements. A size that is lost or written down wrong means a garment that does not fit.
- **So I built Sewzy:**
  - Sewzy keeps every customer's measurements in one place, and every order keeps its own copy.
  - It remembers who has paid and who still owes, and reminds her every morning what is due.
  - It works on her phone, even without internet.
- **Now for your shop too:** What helps my mom can help other tailoring and boutique shops too.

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

**Google Play link:** it only works once the app is published. Remind the owner before release.

## Check before you finish

- All 3 pages at 390 px and 1280 px:
  - nothing sticks out sideways
  - the tape tag counts up
  - the phones and screenshots load
- No `<script>`, and no `http` except the Play and Google policy links.
- No "Dreams", "DRM-", "Amma" or "9:41" in the pages or screenshots, and no mention of languages in the visible text. "Noto Sans Malayalam" in the font stack is fine.
- With reduced motion on, nothing moves by itself.

## Publish on GitHub Pages

The owner is a beginner, so explain each step in plain words.

1. Create a public repo, for example `sewzy`.
2. Put `index.html`, `story.html`, `privacy.html`, `style.css`, `icon.svg`, `fonts/` and `screens/` at the top level.
3. Go to Settings → Pages, deploy from branch `main`, folder `/ (root)`.
4. The site goes live at `https://<username>.github.io/sewzy/`. The privacy URL for the Play Console is `…/privacy.html`.
5. Commit or push only when the owner asks.
