# UX: micro site prototype

OpenProject: epic #1527. Tickets: #2245 Home (with the micro site header and footer), #2246 About us, #2247 Areas we service, #2248 Our work, #2249 Booking popup.

## What it is
Each store's own small website. **Every store has one** in the prototype, built from its real staging content. South Melbourne is the example store (Figma and the default link). It shows only that store: the Carpet Court logo, but **no Carpet Court top nav, menu, search, account, cart or site footer**, on desktop and mobile. Its own header has the store's pages and "Get a free quote".

## Who uses it
Local homeowners looking for carpet, flooring, blinds, curtains or rugs. They arrive from Google (search or the store's Business Profile), the store's socials, a letterbox drop or QR code. They want to know the store is local and trustworthy, and book a free measure and quote.

## Devices
Both. Mostly phone (arriving from Google or socials). Desktop from 1024px, mobile below. Tablet (1024–1199) keeps the desktop layout with tighter spacing.

## Pages
| Page | Purpose | Main action |
|---|---|---|
| Home | Introduce the store, build trust, point to the next step | Get a free measure & quote |
| About us | Who runs the store, the team, the showroom | Visit the showroom / quote |
| Areas we service | Does the store come to my suburb? Local community | Get a quote for my suburb |
| Our work | Before and after of local jobs | Get a quote for something similar |
| Booking popup | Book a free measure and quote, or request a visit | Book |

## Home: blocks (top to bottom)
1. **Header** (sticky): logo · store name · Home / About us / Areas we service / Our work · Get a free quote. Mobile: menu button opens a full-width menu under the bar.
2. **Hero**: welcome line, headline, one-line intro, "Get a free measure & quote" (booking popup) and "Check we service your suburb" (Areas page).
3. **Trust strip**: four promises with check marks.
4. **Welcome from the team**: storefront photo, "Come and see us at <street>", the store's own team paragraph, address and hours, "Read our story" (About us).
5. **What we do**: a card for each Carpet Court category the store offers (Carpet, Hard flooring, Blinds & curtains, Rugs), then "Also at this store: …" for its other services. Not clickable on Home. Mobile: swipe sideways.
6. **Google reviews**: summary card (score, stars, "Read them on Google", opens in a new tab) and review cards. Desktop: arrows + dots. Mobile: swipe. Quotes cut at 4 lines.
7. **Where would you like to start?**: About us, Areas we service, and Book a visit (blue, opens the booking popup). Whole card is clickable.
8. **Follow us**: six of the store's own photos (open the post in a new tab; hover shows the Instagram icon) and three social cards (Follow buttons open the profile in a new tab).
9. **Footer**: visit the showroom (address, hours, phone), Get directions (Google Maps, new tab), Get a free quote; copyright, socials, page links.

## Scenarios
| Scenario | Behaviour |
|---|---|
| First visit | Hero says who and where in one look; the quote button is in the header, the hero, the start cards and the footer. |
| Return visit | Same page; header shows which page you're on (blue, underlined on desktop). |
| Phone, one hand | Main buttons are full width; rows of cards swipe sideways; menu and quote reachable from the sticky header. |
| Open the menu, then change your mind | X, tapping outside or Esc closes it. Choosing a page closes it. The page behind doesn't scroll while it's open. |
| Social or Google links | Open in a new tab so the micro site stays open. |
| Interrupted (switch away, come back) | Nothing typed is lost (the booking popup keeps its answers, see #2249). |
| Slow load | Images load lazily below the hero; grey placeholders hold their space so nothing jumps. |
| Reduced motion | Smooth scrolling and hover movement are turned off. |
| Mistake and undo | Every popup and menu closes with X, Esc or tapping outside, and focus goes back to where you were. |

## Prototype notes
- **One micro site per store:** `microsite/#/<store-id>/` (for example `#/south-melbourne/`, `#/abbotsford/about`). No store in the address opens South Melbourne. An unknown id shows "We couldn't find that store" with a link to South Melbourne, and hides the store's nav, quote button and footer. How customers reach a micro site (entry points) comes later.
- About us, Areas we service and Our work show "This page is on its way" until their tickets are done.
- "Get a free quote" opens a placeholder popup until the booking popup ticket (#2249).

## Real data (4 Dec 2026)
Shared with Store Details: `../store-pages/stores.js`, `details.js` and the store photos in `store-pages/assets/img/`.

| Block | Real | Still sample |
|---|---|---|
| Header, footer | Store name, address, phone, weekly hours (grouped, e.g. "Mon–Fri 9am–5pm"), directions to the real location | |
| Hero | The store's intro text from staging; one of its gallery photos (the 3rd, else the 2nd, else the 1st, else the storefront) | Headline wording |
| Welcome | Storefront photo, street, the store's "team" paragraph, address and hours | Owner name and photo are gone (no real data) |
| What we do | Categories from the store's real services. Images are the Carpet Court category images from the staging home page (same for every store) | Card descriptions |
| Reviews | **Google rating and review count** from each store's staging page (193 of 201 stores; the other 8 say "See what our customers say on Google") | Review text: staging has none, so the cards say "Sample review" |
| Start cards | Number of suburbs serviced and the first two | |
| Follow us | The store's own photos (after the hero photo), grey placeholders when it has fewer than 6. Social links are the real ones on staging, which go to the national Carpet Court accounts | |

- **Real photos only:** no stock or generated images. Empty slots get a neutral grey placeholder.
- **Ratings:** `microsite/ratings.js`, from the `aggregateRating` on each staging store page. To refresh, fetch every store's page (`url` in stores.js) and read `ratingValue` and `reviewCount`. Store Details still uses generated sample ratings.
- **Figma:** the Home screens in the Design file ("✅ Micro Site" page, section "Microsite - CC Design System") show South Melbourne with its real photos and data. The photos sit in the "South Melbourne photos (staging) + Carpet Court category images" frame beside the section. Figma doesn't show WebP images, so the category images were uploaded as JPEG.

## Decisions
- **Booking is a form, not the AI chat.** "Get a free quote" opens a popup: pick a day, pick a time, fill in details, then "You're booked in". The alternative path is "Request a visit": a details form, then "Thanks, we've got your request". (Store Details uses the AI chat. The micro site does not.)
- **Micro site header and footer are its own** (Microsite Header, Microsite Footer in the CC Style Guide), not the Carpet Court site ones.
- **Reuses store-pages components** where they fit: Reviews Summary, Review Card, Social Tile, section headers, Button.
- **Dark colour is Primary Black** (#382E2C) from the CC Style Guide, for the hero overlay and the footer. The wireframe's navy is not in the CC palette.
- **Every store gets a micro site** (May, 4 Dec 2026). South Melbourne is the example because it is one of the stores with the most real photos (8) and full content (intro, team text, services, FAQs, 35 suburbs).

## Open questions
- **How do Store Details and the micro site link?** Does Store Details link to the micro site, and does the micro site link back? (Asking the team.)
