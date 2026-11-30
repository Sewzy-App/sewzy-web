# Sewzy website: instructions for Claude Code

This folder holds the public website for **Sewzy**, the Android app for tailoring shops. It is a 2-page static site hosted on **GitHub Pages**. The main job of the site is to give Google Play a **privacy policy URL**. Its second job is a home page that looks like a fashion magazine.

Read this whole file before changing anything.

## Files

```
website/
  CLAUDE.md          ← this file
  index.html         ← home page
  privacy.html       ← privacy policy (Google Play links here)
  style.css          ← one shared stylesheet
  icon.svg           ← app icon (purple rounded square, white needle + thread)
  reference/         ← approved design: screenshots + the approved build
    home-desktop.png, home-phone.png, privacy-desktop.png, privacy-phone.png
    index.html, privacy.html, style.css   (approved copies, do not edit)
```

**To do now:** the `index.html`, `privacy.html` and `style.css` in this folder are the OLD simple version (commit 381a9eb). The owner asked for the fashion version. Replace those three files with the approved copies in `reference/`, check them against the screenshots, then commit as "Website: fashion redesign". Keep the existing `icon.svg` (the real app icon). If any of the three files go missing later, copy them from `reference/` again. They are the approved build. Any change must still look like the screenshots in `reference/`.

## Hard rules (do not break)

1. **Plain static HTML + CSS only.** No frameworks, no build step, no npm, no JavaScript at all.
2. **Nothing external:** no web fonts, no CDNs, no scripts, no cookies, no analytics, no tracking pixels, no embedded maps or videos. Only one outside link: the Google API policy link on the privacy page.
3. **Light mode only.** Do not add `prefers-color-scheme: dark` styles.
4. **No stock photos, no images of people.** The pictures are drawn with inline SVG and CSS.
5. **Keep every sentence of text exactly as written in "Exact text" below.** Do not add claims, features, prices, testimonials or a store link. The privacy policy is a legal document: never change its facts.
6. **Readable for shop owners aged 35+:** body text at least 18 px, high contrast, tap targets at least 48 px, visible keyboard focus.
7. Relative links only (`index.html`, `privacy.html`, `style.css`, `icon.svg`) so it works on GitHub Pages under `/<repo>/`.
8. Respect `prefers-reduced-motion` (no animation when it is set).

## Brand tokens (match the app)

| Token | Value | Use |
|---|---|---|
| `--purple` | `#6A3FB5` | accent, buttons, links, tape, chalk labels |
| `--lilac` | `#EFE8FA` | contact band, tape tick marks |
| `--paper` | `#FAF8FE` | page background |
| `--ink` | `#1F1B2B` | text |
| `--muted` | `#625B74` | secondary text |
| `--rule` | `#E6E0F0` | footer border |
| `--stitch` | `rgba(106,63,181,.38)` | dashed "stitched" dividers |

- Top gradient: `#E8DDFA` → `#F1EAFC` → `#FAF8FE`, with a faint **pattern-paper grid** on top (24 px squares, purple lines at 6% opacity).
- Fonts (system fonts only):
  - Body: `-apple-system, "Segoe UI", Roboto, "Noto Sans Malayalam", sans-serif`
  - Display serif: `"Didot", "Bodoni 72", "Bodoni MT", "Noto Serif Display", "Noto Serif", Georgia, serif`. It is used regular weight (400), never bold, for the headline, feature titles, the "Contact" title, policy headings and the hang tag.
- Button: purple fill, white bold text, radius 14, at least 56 px tall.
- Layout width: max 1120 px, 22 px side padding. Breakpoint at 820 px.

## Design: the fashion look

The idea: **a tailor's pattern sheet.** Most of the boldness is in the hero. Everything below it stays calm.

### Home page (`index.html`), top to bottom

1. **Stitch line:** a dashed purple thread (14% opacity, dashes 7/7) curving across the top right. It **sews itself in once on page load**: an SVG mask stroke animates `stroke-dashoffset` from 1200 to 0 over 2.4 s. This is the only motion on the site.
2. **Header:** `icon.svg` (44 px, radius 12) + "Sewzy" in the display serif, 30 px.
3. **Hero** (two columns on desktop, stacked on phone):
   - Left: the headline in the display serif, `clamp(50px, 12vw, 104px)`, line-height 0.98, max-width 14ch. Under it, the subline at 20 px in muted text.
   - Right: an **inline SVG blouse pattern piece** (front bodice):
     - solid ink outline as the cut line
     - dashed purple seam line inside it
     - a dart
     - 4 buttons along the front edge
     - a grainline arrow
     - armhole notches
     - dimension arrows labelled in italic serif "chalk": "Bust 34", "Waist 28", "Front", "cut 1 on fold"
     - The SVG has `role="img"` and an `aria-label`. Use the SVG markup from `reference/index.html` as is.
4. **Measuring tape:** a full-width purple band, 64 px tall. The tick marks are drawn with CSS repeating gradients: mm every 3 px, half-cm every 15 px, cm every 30 px, on the top and bottom edges. The **numbers 1–80** sit in a small inline SVG (one `<text>` every 30 px). It is decorative, so mark it `aria-hidden`.
5. **Features:** an editorial list, **not cards**.
   - Each row has the title (serif, 34 px) and the text (19 px). On desktop they sit side by side, in a 5fr / 7fr grid.
   - Rows are separated by a **2 px dashed stitch line**.
   - No numbers, icons or boxes.
6. **Made for:** the language line, in italic serif at 26 px, next to a **hang tag** that reads "Coming soon on Google Play".
   - The tag is white, with a 1.5 px purple border, radius 16 and a dashed inner stitch.
   - It has a punched hole and a thread (small SVG), and is rotated −3°.
   - It is not a link, because there is no store link yet.
7. **Contact:** a lilac band with "Contact" in serif at 44 px and a purple button `mailto:sewzy.dev@gmail.com`.
8. **Footer:** "Privacy policy" link and "© 2026 Sewzy".

### Privacy page (`privacy.html`)

- Same stitch line, grid-paper top and header as the home page.
- Title "Privacy policy" in the display serif (`clamp(46px, 10vw, 84px)`), then "Last updated: 30 November 2026" in muted text.
- 11 sections. Each has a serif heading (28 px) and the body text. On desktop they sit side by side, in a 4fr / 8fr grid. Sections are separated by dashed stitch lines.
- Section 6 is a bullet list.
- Same footer.

### Avoid

- Rounded "SaaS cards" with shadows
- All-caps labels
- Numbered 01/02/03 markers on the features
- Gradients used as decoration beyond the top
- Bold serif headlines
- Fade-in animations on sections
- Hover effects everywhere
- Dark mode

## Exact text

### Home page

- `<title>`: Sewzy: the simple app for tailoring shops
- Headline: **The simple app for tailoring shops**
- Subline: Customers, measurements, orders and payments in one place, on your phone. Works without internet.
- Features:
  1. **Orders and measurements:** Save each customer's sizes once. Every order keeps its own copy, with photos and the due date.
  2. **Reminders on time:** A morning reminder of what is due, late or waiting, so nothing is forgotten.
  3. **WhatsApp messages:** Tell customers their order is received or ready, with the bill. You tap send yourself.
  4. **Your data stays yours:** Everything stays on your phone. A backup goes to your own Google Drive, nowhere else.
- Line: Available in English and Malayalam. Made for small tailoring and boutique shops in India.
- Tag: Coming soon on Google Play
- Contact: sewzy.dev@gmail.com (mailto link)
- Footer: Privacy policy (→ privacy.html) · © 2026 Sewzy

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

## Check before you finish

- Open both pages at 390 px and 1280 px wide. Nothing touches the screen edge, nothing overlaps, and the headline is 3–4 lines on desktop.
- Compare the pages against `reference/*.png`.
- Every page has `<meta name="viewport">`, `lang="en"`, a `<title>` and `<link rel="icon" href="icon.svg">`.
- Search the files: there should be no `http` except the one Google policy link, and no `<script>`.
- All links work: logo → index.html, footer → privacy.html, mailto.

## Publish on GitHub Pages

The owner is a beginner. Explain each step in plain words.

1. Create a **public** repo, for example `sewzy`, under the owner's GitHub account.
2. Put `index.html`, `privacy.html`, `style.css` and `icon.svg` at the **top level** of the repo. The `reference/` folder and this file can stay or be left out.
3. In the repo, go to Settings → Pages → Source: "Deploy from a branch", choose branch `main` and folder `/ (root)`, then Save.
4. After about a minute the site is live at `https://<username>.github.io/sewzy/`. The privacy policy URL for the Google Play Console is `https://<username>.github.io/sewzy/privacy.html`.
5. Commit or push only when the owner asks.
