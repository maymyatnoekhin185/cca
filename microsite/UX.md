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
4. **Welcome from the team** (as in the wireframe): portrait of the store owner (neutral placeholder until the store sends one), the quote "Thanks for stopping by. We'd love to help with your home.", the store's team paragraph, "Drop into the showroom at <street> …", a signature (Store owner, <store name>) and "Read our story" (About us). Address and hours are in the footer and on About us.
5. **What we do**: a card for each Carpet Court category the store offers (Carpet, Hard flooring, Blinds & curtains, Rugs), then "Also at this store: …" for its other services. Not clickable on Home. Mobile: swipe sideways.
6. **Google reviews**: summary card (score, stars, "Read them on Google", opens in a new tab) and review cards. Desktop: arrows + dots. Mobile: swipe. Quotes cut at 4 lines.
7. **Where would you like to start?**: About us, Areas we service, and Book a visit (blue, opens the booking popup). Whole card is clickable.
8. **Follow us**: title on the left, Facebook / Instagram / LinkedIn pill links on the right (new tab), then six of the store's own photos.
9. **Footer** (carpetcourt.com.au style): light grey page, white card with rounded top. Left: "VISIT OUR <STORE> SHOWROOM", address, phone, Get a free quote, Get directions, social icons. Columns with blue uppercase headings: Our store (page links), Opening hours (today in bold). Blue credits bar at the bottom.

## About us: blocks (top to bottom), #2246
Same type, colours, spacing, header and footer as Home.
1. **Page hero** (smaller than Home's): light grey with the soft shape behind, like the Store Details hero (not dark). Breadcrumb Home / About us, "Your local flooring and window furnishing team", one line about the showroom and the team, "Get a free measure & quote" and "Get directions" (Google Maps, new tab). The store's photo on the right (a different one from Home's hero). Mobile: text first, photo under it, full-width buttons.
2. **Our story**: the store's intro and team text from staging, plus one line built from its real ranges and service area ("Our showroom at 216 York St has carpet, timber, … and our team visits homes in 35 suburbs, from Melbourne to St Kilda West."). Photo mosaic on the right: storefront tall, two showroom photos stacked; grey placeholders when a store has fewer photos.
3. **Numbers** (grey cards under the story, as in the wireframe): real data only. Google rating with review count, suburbs serviced, ranges in the showroom, days a week open. A number the store doesn't have is left out (e.g. no rating), and the row adjusts. Mobile: 2 × 2.
4. **Meet the team + Visit the showroom** (as in the wireframe): a bordered card with four team members (round photo, name, role). Staging has no names or photos, so they show a neutral placeholder, "Team member" and a role, the same as Store Details, until the store sends theirs. Beside it, a grey card with the street, full address, open/closed status, grouped hours, phone (tap to call) and Get directions. Mobile: the card comes after the steps.
5. **Google reviews**: the same block as Home.
6. **What's next?**: Areas we service and Book a visit (blue) cards.
7. **Follow us** and the footer, as on Home.

| Scenario | Behaviour |
|---|---|
| Arrives from "Read our story" or the menu | Lands at the top; "About us" is highlighted in the header. |
| Wants to visit now | Directions and today's status are in the hero and the Visit card, phone is tap-to-call on mobile. |
| Store has fewer photos or no Google rating | Grey placeholders in the mosaic; the rating number is left out. Nothing made up. |
| Back to Home | Breadcrumb, header logo or nav; Home's reviews and follow sections are unchanged. |

**Figma (8 Dec):** Style Guide has the About us components: Microsite Page Hero (light, like Store Details), Microsite Stat (card), Microsite Team Card (with the Store pages Team Member Card) and Microsite Visit Card (desktop + mobile), and text styles Microsite/Desktop/Page Title (56/64 Bold), Microsite/Desktop/Stat (48/56 Bold), Microsite/Mobile/Stat (32/40 Bold) and Microsite/Caption (14/20). Reviews, Start Card, Social Link and Footer are reused from Home.

**Needs the store's input:** team names and photos (placeholders until then), "years in the area" and "homes fitted" (in the wireframe; left out rather than made up).

**Home round 3 (May, 8 Dec):** the hero overline is plain small caps text in Primary Blue, no tag (it's the third thing to read, after the title and the intro). The welcome follows the wireframe: owner portrait placeholder, quote headline, owner's message and signature; no address and hours rows. Figma: the Microsite Hero overline is plain text in the Style Guide; the Welcome in both Home screens is rebuilt this way.

**Figma (10 Dec):** the Style Guide About us components are published. The Design file has the South Melbourne About us screens (desktop 1680, mobile 360) in the micro site section, beside Home, built from those components and the real staging photos. The Home screens now use the latest published components (blue overline, black Mon–Fri row).

**About us round 2 (May, 8 Dec):** hero is light like Store Details; numbers are cards; "How we work" replaced by "Meet the team" (as in the wireframe); opening hours no longer turn today's row blue (it looked clickable), on Home and About us.

## Areas we service: blocks (top to bottom), #2247
1. **Page hero** (light, like About us): breadcrumb, "We come to homes all around <suburb>", "Free in-home measure and quote in 35 suburbs, from Melbourne to St Kilda West", "Get a free measure & quote" and "Find your suburb" (jumps to the finder and puts the cursor in the search). The storefront photo on the right.
2. **Find your suburb** (grey band): a search box and every suburb from staging as chips, A–Z (staging has no regions or postcodes, so no made-up groups). Typing filters the chips ("2 of 35 suburbs match"); Enter picks the first. Beside it, the picked suburb's card: Google map of the suburb, what the store brings (from its real ranges), the three promises, "Get a quote in <suburb>" (opens the booking popup with that suburb). It starts on the store's own suburb. The suburb is kept in the address (`?suburb=`), so refresh or a shared link opens the same one. No match: "We don't list <x> yet" and "Ask us anyway" (request a visit, with the typed suburb filled in).
3. **Local partnerships**: filters (All, Sport, Schools, Events, Charity), a featured partner and partner cards (photo, category, what the store does, the suburb as a chip that shows it in the finder). Staging has none, so these are the wireframe's examples marked "Sample", in the store's real suburbs, with grey photo placeholders and no "since" years. Then "Know a local group that needs support?" (group, suburb, email) with inline errors and a thank-you; nothing is sent.
4. **What's next?**: Book a visit (blue) and About us.
5. **Follow us** and the footer.

| Scenario | Behaviour |
|---|---|
| Is my suburb covered? | Type a few letters; the list narrows straight away. Pick it to see the card. |
| Not on the list | "We don't list <x> yet" + "Ask us anyway": the request form opens with "Other suburb: <x>". |
| Phone | The card follows the chips; picking a suburb scrolls to it. Partner cards swipe sideways, filters scroll sideways. |
| Store with no areas on staging (5 stores) | No search or card, just "Ask us whether we come to you" and the request button. |

## Our work: blocks (top to bottom), #2248
1. **Page hero** (light, text only): "Before and after: homes we've transformed", "Projects from homes around <suburb>. Pick a category, then drag the slider to compare before and after."
2. **Category bar** (sticks under the header): All and one chip per range the store sells, with counts.
3. **Featured project** (grey band): the before/after slider (drag anywhere on the image, or arrow keys on it; "Show before", "Side by side", "Show after"), and the project's category, title, story, Suburb / Rooms / Range facts and "Get a quote for something similar" (booking popup with that range picked).
4. **All projects**: cards with before and after thumbnails, "Category · Suburb", title, rooms, "Compare with slider" (loads it into the slider and scrolls up). The one in the slider says "Showing above". Category and project are kept in the address.
5. **Quote band** (blue): "Ready for your own before and after?" + Get a free quote.
6. **Follow us** and the footer.

**Samples:** staging has no project photos or jobs, so projects are the wireframe's examples, only for ranges the store sells, in its real suburbs, marked "Sample", with grey before/after placeholders. No product names or completion dates (not made up).

## Booking popup, #2249
Opens from every "Get a free quote" / "Book a visit" button. Desktop: a centred popup, a side panel (Free in-home measure & quote, "We bring the showroom to you.", consultant placeholder, We come to you, No cost no obligation) and the steps. Mobile: full screen, the side panel becomes a short header.
1. **Pick a day**: month calendar; days the store opens (from its real hours), tomorrow to 5 weeks ahead. Closed days are greyed out.
2. **Pick a time**: Morning / Afternoon slots inside that day's opening hours (sample availability). "Can't find a time that suits? Request a visit instead."
3. **Your details**: the chosen day and time with "Change", what to measure (chips from the store's ranges; prefilled from the card or project that opened it), name, mobile, email, street, suburb (the store's suburbs + "Other suburb"), notes (optional), offers checkbox. Errors show under each field when you confirm, and the cursor goes to the first one.
4. **You're booked in**: day and time, "Your consultant will visit you in <suburb> …", Done / Change booking.
- **Request a visit** (other path): same details + best time to call, then "Thanks, we've got your request", Done / Edit my request.

| Scenario | Behaviour |
|---|---|
| Closes it half way (X, Esc, tap outside) or reloads | Everything typed and picked is kept for that store until the browser tab closes; it reopens on the same step. |
| Opened from a category, project or suburb | That range or suburb is already picked. |
| After "You're booked in" | Done closes it; the next open starts a new booking. |
| Keyboard / screen reader | Focus moves to each step's heading, stays inside the popup, and goes back to the button that opened it. |
| Nothing is sent | It's a prototype: no booking or request leaves the browser. |

**Needs the store's input:** consultant name and photo, how long a visit takes (the wireframe's "XX minutes" is left out), real availability, partner details and photos, project photos and details.

**Figma (14 Dec):** the Style Guide ("💠 Microsite - New Components", section "Microsite components (#2245–#2249)") has the components for these three, desktop and mobile:
- Shared: Microsite Chip (Default / Selected, optional count), Microsite Form Field (label + CC Text Input or Select Field + error), Microsite Fact, Microsite Slot Summary.
- Areas we service: Microsite Area Card, Microsite Partner Card, Microsite Featured Partner, Microsite Nomination Form.
- Our work: Microsite Before After Slider, Microsite Project Card (Default / Showing), Microsite Quote Band.
- Booking popup: Microsite Booking Side Panel, Microsite Booking Calendar (built from Microsite Calendar Day), Microsite Time Slot, Microsite Booking Done.
- New text styles: Microsite/Label (14/20 Medium), Microsite/Desktop/Popup Title (32/38 Bold), Microsite/Mobile/Popup Title (22/28 Bold).
- The light blue (#D8EDFF, brand tint) on chips, calendar days and the slot summary has no Style Guide variable yet.
- The prototype now uses the same sizes: partner and project titles 22 (20 mobile), nomination and quote band titles 28 (22 mobile), the quote band button is the white Secondary button.

## Scenarios
| Scenario | Behaviour |
|---|---|
| First visit | Hero says who and where in one look; the quote button is in the header, the hero, the start cards and the footer. |
| Return visit | Same page; header shows which page you're on (blue, underlined on desktop). |
| Phone, one hand | Main buttons are full width; rows of cards swipe sideways; menu and quote reachable from the sticky header. |
| Open the menu, then change your mind | X, tapping outside or Esc closes it. Choosing a page closes it. The page behind doesn't scroll while it's open. |
| Social or Google links | Open in a new tab so the micro site stays open. |
| Interrupted (switch away, come back) | Nothing typed is lost: the booking popup keeps its answers and step (see #2249). |
| Slow load | Images load lazily below the hero; grey placeholders hold their space so nothing jumps. |
| Reduced motion | Smooth scrolling and hover movement are turned off. |
| Mistake and undo | Every popup and menu closes with X, Esc or tapping outside, and focus goes back to where you were. |

## Prototype notes
- **One micro site per store:** `microsite/#/<store-id>/` (for example `#/south-melbourne/`, `#/abbotsford/about`). No store in the address opens South Melbourne. An unknown id shows "We couldn't find that store" with a link to South Melbourne, and hides the store's nav, quote button and footer. How customers reach a micro site (entry points) comes later.
- All five parts are in the prototype: Home, About us, Areas we service, Our work and the booking popup (14 Dec).

## Real data (4 Dec 2026)
Shared with Store Details: `../store-pages/stores.js`, `details.js` and the store photos in `store-pages/assets/img/`.

| Block | Real | Still sample |
|---|---|---|
| Header, footer | Store name, address, phone, weekly hours (grouped, e.g. "Mon–Fri 9am–5pm"), directions to the real location | |
| Hero | The store's intro text from staging; one of its gallery photos (the 3rd, else the 2nd, else the 1st, else the storefront) | Headline wording |
| Welcome | The store's "team" paragraph and street | Owner photo and name (placeholder "Store owner" until stores supply them) |
| What we do | Categories from the store's real services. Images are the Carpet Court category images from the staging home page (same for every store) | Card descriptions |
| Reviews | **Google rating and review count** from each store's staging page (193 of 201 stores; the other 8 say "See what our customers say on Google") | Review text: staging has none, so the cards say "Sample review" |
| Start cards | Number of suburbs serviced and the first two | |
| Follow us | The store's own photos (after the hero photo), grey placeholders when it has fewer than 6. Social links are the real ones on staging, which go to the national Carpet Court accounts | |

- **Real photos only:** no stock or generated images. Empty slots get a neutral grey placeholder.
- **Ratings:** `microsite/ratings.js`, from the `aggregateRating` on each staging store page. To refresh, fetch every store's page (`url` in stores.js) and read `ratingValue` and `reviewCount`. Store Details still uses generated sample ratings.
- **Figma:** the Home screens in the Design file ("✅ Micro Site" page, section "Microsite - CC Design System") show South Melbourne with its real photos and data. The photos sit in the "South Melbourne photos (staging) + Carpet Court category images" frame beside the section. Figma doesn't show WebP images, so the category images were uploaded as JPEG.

## Home redesign (May's feedback, 4 Dec 2026)
- **Clear hierarchy, bigger type** (Brother 1816, CC colours). Desktop / mobile:
  - Display (hero title) 64/72 Bold / 36/44 Bold, white
  - Section title 40/48 Medium / 28/36 Medium, Primary Black
  - Card title 22–28 Medium · Lead 20/32 / 18/28 · Body 18/28 / 16/26 in Text 60 · Small 16/24
  - Overline 14/20 Bold, 1.5px tracking, uppercase, Primary Blue (white on the hero)
- **Hero readability:** a Primary Black gradient behind the text (92% at the text, fading to 10% over the photo). Mobile: darker towards the bottom where the text sits. Second button is the white Secondary button, not the grey Transparent one.
- **Side padding like carpetcourt.com.au:** content 1408 wide at 1440 (Figma: 1680 frame, 136 side padding, as on the Store pages).
- **Less white space:** sections 72px top and bottom (48 on mobile), headings 32px above their content, two white sections in a row share one gap.
- **Simpler, more premium sections:** category cards are photo + title + text with no box; the welcome shows the photo half width with Showroom / Open rows; start cards are bigger; the three social cards became three pill links.
- **Kept as they are:** Reviews Summary and Review Card from the Store pages, CC buttons.
- **Footer:** no dark footer; it follows the carpetcourt.com.au footer, because this is a Carpet Court store's site. The blue credits bar runs the full width. Opening hours are grouped (Mon–Fri / Sat / Sun) under an "Open today · until 5pm" (green) or "Closed today · opens …" (red) status. All rows are the same colour (8 Dec: a blue today row looked like a link).
- **Round 2 (May, 4 Dec):** hero text has three distinct looks: overline (a blue tag then; plain text from 8 Dec), title white Bold, intro text white 75%. Welcome has less space (56px), a shorter 3:2 photo, and "Read our story" is a Primary button. Category cards are clickable: the whole card opens the quote popup for that category ("Quote for: Carpet"); hover zooms the photo slightly, turns the title blue and nudges the "Get a quote →" arrow.

- **Figma (7 Dec):** Style Guide has "Microsite/…" text styles and the redesigned components (Microsite Hero, Microsite Section Header, Social Link, Category Card with Hover, Start Card, Trust Strip, Header, and the carpetcourt.com.au-style Microsite Footer). The South Melbourne Home screens in the Design file were rebuilt from them (desktop 1680, mobile 360).

## Decisions
- **Booking is a form, not the AI chat.** "Get a free quote" opens a popup: pick a day, pick a time, fill in details, then "You're booked in". The alternative path is "Request a visit": a details form, then "Thanks, we've got your request". (Store Details uses the AI chat. The micro site does not.)
- **Micro site header and footer are its own** (Microsite Header, Microsite Footer in the CC Style Guide), not the Carpet Court site ones.
- **Reuses store-pages components** where they fit: Reviews Summary, Review Card, Social Tile, section headers, Button.
- **Dark colour is Primary Black** (#382E2C) from the CC Style Guide, for the hero overlay. The wireframe's navy is not in the CC palette.
- **Every store gets a micro site** (May, 4 Dec 2026). South Melbourne is the example because it is one of the stores with the most real photos (8) and full content (intro, team text, services, FAQs, 35 suburbs).

## Open questions
- **How do Store Details and the micro site link?** Does Store Details link to the micro site, and does the micro site link back? (Asking the team.)
