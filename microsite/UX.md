# UX: micro site prototype

OpenProject: epic #1527. Tickets: #2245 Home (with the micro site header and footer), #2246 About us, #2247 Areas we service, #2248 Our work, #2249 Booking popup (replaced by the booking page, 22 Dec). Matt Owen's feedback (OpenProject #2245, 18 Dec) is applied on branch `microsite/2245-matt-feedback`.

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
| Book a measure and quote (own page, `#/<store>/book`) | Book a free measure and quote, or request a call back | Book my free measure |

**Four pages again (May, 23 Dec 2026).** On 22 Dec About us and Areas we service were folded into Home and Our work (three pages). May reversed that: the micro site keeps its four pages, Home, About us, Areas we service and Our work, each as it was, plus the booking page. Everything else from the #2245 round stays: the full booking page (no popup), Matt's Home and Our work layouts, the Style Guide form fields, no light blue, the grey and white bands at the bottom of Our work, and opening hours grouped as Mon – Fri / Saturday / Sunday. Header, menu and footer list all four pages again.

## Home: blocks (top to bottom)
1. **Header** (sticky): logo · store name · Home / About us / Areas we service / Our work · Get a free quote. Mobile: menu button opens a full-width menu under the bar.
2. **Hero**: welcome line, headline, one-line intro, "Get a free measure & quote" (booking page) and "Check we service your suburb" (Areas page).
3. **Trust strip**: four promises with check marks.
4. **Welcome from the team** (as in the wireframe): portrait of the store owner (neutral placeholder until the store sends one), the quote "Thanks for stopping by. We'd love to help with your home.", the store's team paragraph, "Drop into the showroom at <street> …", a signature (Store owner, <store name>) and "Read our story" (About us). Address and hours are in the footer and on About us.
5. **What we do**: a card for each Carpet Court category the store offers (Carpet, Hard flooring, Blinds & curtains, Rugs), then "Also at this store: …" for its other services. Not clickable on Home. Mobile: swipe sideways.
6. **Google reviews**: summary card (score, stars, "Read them on Google", opens in a new tab) and review cards. Desktop: the slider control under the cards. Mobile: swipe. Quotes cut at 4 lines.
7. **Where would you like to start?**: three cards, see below.
8. **Follow us** (as the wireframe): title and line, six of the store's own photos, then three social cards (Facebook, Instagram, LinkedIn: icon, name, handle, the wireframe line and a Secondary "Follow on …" button that opens the profile in a new tab). Mobile: the cards stack.
9. **Footer** (carpetcourt.com.au style): light grey page, white card with rounded top. Left: "VISIT OUR <STORE> SHOWROOM", address, phone, Get a free quote, Get directions, social icons. Columns with blue uppercase headings: Our store (page links), Opening hours (today in bold). Blue credits bar at the bottom.

## Matt's Home frame (node 27700:5084, applied 22 Dec on `microsite/2245-matt-feedback`)
His frame has the same blocks in the same order as the prototype (hero, trust strip, welcome, What we do, Google reviews, Where would you like to start?, Follow us, footer). What changed:
- **Google reviews**, as his cards: the summary says "Rated on Google", the score large "3.9 / 5", stars, "Based on 73 Google reviews" (real staging numbers), then "Read all reviews on Google" (Primary) and "Leave us a review" (Secondary); both open the store on Google in a new tab (staging has no Google place id for a direct review link). Each review card: an initial in a light blue circle, "Reviewer name", how long ago, stars, the quote, then "Purchased: Carpet" (blue) and "Posted on Google". Review texts are still samples.
- Every quote button now goes to the booking page.
- **Kept, different from his frame:** the light split hero (his is navy), the summary card light (his is navy; May: no dark panels), the slider control under the cards (May's rule: one slider control), "Get a free measure & quote" on the buttons (his header says "Get a free quote"), the CC footer. About us and Areas we service stay their own pages (May, 22 Dec), though Michael's summary puts about us and the team on Home.

## Home uplift (May, 15 Dec)
**Rule: one slider control** (May, 16 Dec): every sliding row (reviews, team, partnerships) has the same control in the middle under it: ‹ dots ›, round white buttons with caret icons; one click moves on by as many cards as fit, one dot per click, greyed out at the ends, gone when everything fits. Mobile: swipe, dots only. Exception: the team's arrows sit under its title on the left, next to "See all". The before and after handles use the same carets.

**Rule: one name for the main action** (May, 16 Dec): "Get a free measure & quote" on every button and card, header included (the wireframe has "Get a free quote" in places). **Icon circles** use Primary Blue at 8% (#F0F5FB, `--blue-tint` in styles.css) so the blue icon stands out.

**Rule: the wireframe's wording is the client's.** Layout and design can change; words don't, and one line stays one line. Home now uses the wireframe text again: hero intro, welcome message and "Whether you're updating…", "Owner name / Owner, Carpet Court <suburb>", "Read our story" as a text link, the Hard flooring line, and Follow us "See our latest local projects / Follow Carpet Court <suburb> for new installs, offers and ideas for your home." Store names read "Carpet Court <suburb>" as in the wireframe.
- **Header** (every page): Carpet Court logo with the store name under it (long names fit), the four pages in the centre at 18px (CC main site nav size), and on the right a Secondary button with the store's phone number and the Primary "Get a free quote" (CC Buttons). 96px high. Mobile: logo + name, a call button and the menu; the menu also has the call button.
- **Hero**: split like the reference. Text on the CC light grey (#F3F3F3) with the soft shape behind (same as the Store Details and page heroes; not black or grey photo overlay), the store's photo to the right edge. Mobile: photo first, then the text.
- **Trust line**: one quiet white line under the hero, small blue icons (house, samples, tools, shield) and the four promises; 2 × 2 on mobile.
- **Welcome**: arch-shaped owner portrait with a light blue offset arch, a blue quote mark, the quote as the biggest text (44/54), then the message, the signature (blue line, name, role) and "Read our story →". Order of focus: quote → message → owner → link.
- **What we do**: CC Category Tile style: photo (rounded, soft shadow), uppercase title, one centred line. No "Get a quote" and no "Also at this store". Not clickable.
- **Follow us**: wireframe title and line. Recommendation: keep the three pill links rather than the wireframe's three social cards, because staging links go to the national Carpet Court accounts (no store handles to show), and the pills match the CC footer's social icons. The photos stay.
- **Footer hours**: plain list (no box, no grey today bar), today in Medium; days in a row with the same hours share one line, "Mon – Fri", single days in full, "Saturday" (May, 23 Dec; the same in Visit the showroom; the full names wrapped in the narrow footer column at 1024); status line and "Public holiday hours may vary." kept.
- **Figma (15 Dec):** Style Guide updated in place: Microsite Header (logo + store name stacked, centred 18px Nav Links, Call + Get a free quote CC Buttons; mobile call + menu), Microsite Hero (split, light), Trust Strip (icons, quiet line), Microsite Footer (Opening Hours List shown plain). The Microsite Category Card is retired: What we do uses the CC Category Tile Small (Module Cards) with its "View products" link hidden (no product pages on the micro site); the prototype tiles use its sizes (18px uppercase title, 12px line). The welcome stays a Design file block (no matching Style Guide component).
- **Round 2 (May, 15 Dec):**
  - Hero title: the store's place ("South Melbourne") in Primary Blue.
  - Trust badges: the four promises in one white card lifted over the bottom of the hero (rounded 16, soft shadow), each with a blue-tint icon circle; 2 × 2 on mobile. They read as badges now, not a quiet line.
  - Welcome: the arch is gone. The owner photo uses the CC rounded frame (16) with a soft shadow, as the category tiles. Signature without the blue rule. "Read our story" stays a text link.
  - What we do: tile lines at 16/24 (15/22 mobile), easier to read than the tile's 12px. In the secondary text colour (Text 60), as the other body text.
  - What we do hover, as carpetcourt.com.au: the photo zooms to 110% inside its rounded frame (0.3s), shadow 0 1px 10px. Only on devices with a mouse. The tiles still have no click (no product pages on the micro site).
  - Follow us: laid out as the wireframe (May): photos, then three social cards with "Follow on …" Secondary buttons. Handles are the real national accounts.

## About us: blocks (top to bottom), #2246
Same type, colours, spacing, header and footer as Home.
1. **Page hero** (its own layout, not Home's split; May, 15 Dec): the store's own front photo across the page (560px; May, 17 Dec: real photo instead of the sample team, people or not; the wireframe asks for "the showroom team", so it can change when a store sends one), and a white card (rounded 16, soft shadow) overlapping its bottom-left with the breadcrumb, "Your local flooring and window furnishing team", the line about the showroom and the team, "Get a free measure & quote" and "Get directions". Mobile: photo 4:3, the card overlaps it by 48px, full-width buttons.
2. **Our story**: title on the left; on the right the store's intro (larger, 22px), the team text and the line built from its real ranges and service area.
3. **Photos, then four number cards** (May, 16 Dec, as the wireframe; replaces the blue panel and the mixed photo and number grid): a row of three showroom photos (one wide, two narrow; the storefront is in the hero now, so it isn't shown again; stores with no other photo leave the row out), then a row of light grey cards with a blue number and its label, and a star beside the Google rating. Real data only; with a number missing, the other cards widen. Mobile: the wide photo on top with two under it, then the cards 2 × 2.
4. **Meet the team**: title on the left, four portrait cards on the right (CC rounded photo frames 4:5, name, role), a white card with a person icon until the store sends its own photos (May, 17 Dec: no sample portraits any more); no note under them. Up to four people: one row (2 × 2 on mobile), no controls. **More than four** (May, 16 Dec): still exactly four cards in view; ‹ › and "See all 14 people" sit on the left under the title. One click on an arrow moves on by four; quick clicks add up. "See all" continues the same cards in rows of four, the arrows go, and the title with "Show fewer" stays in view beside them. Tablet: the controls sit on the left under the cards. Mobile: swipe, dots, then "See all" full width; opened, two in a row. Tried and dropped: a Spotlight, By role, a slider with the next person showing and centred controls, a compact square grid. Approved by May, 16 Dec. The prototype opens on 4 (as the wireframe); see a bigger team with `#/south-melbourne/about?team=14`.
5. **Visit the showroom** (blue band, May): street, full address, phone (tap to call) and Get directions (white button) | Opening hours with the open/closed status as a white pill, today in Bold | Google map of the store. Mobile: stacked.
6. **Google reviews**: the same block as Home.
7. **What's next?**: two cards (suburb, book).
8. **Follow us**: the same section as Home, last on the page (back on every page: May, 16 Dec). Then the footer.

**Where would you like to start? / What's next?: the wireframe's cards (round 12, May, 17 Dec: back to the wireframe after trying other ideas).** On Home, About us and Areas we service, between the last section and Follow us. Not on Our work (May).
- A card is a small blue label, a bold title and one line on light blue (`--blue-tint`), with a round arrow button at the right; the whole card is clickable. Booking is always last and is the solid blue card, on desktop and mobile, because it is the main action (May, 17 Dec). Its label is a white tag with blue words, the title is Bold and the arrow is a white button, so label, title and line are easy to tell apart.
- **Home (3), "Where would you like to start?":** Meet the team, Find your suburb, Book a visit. **About us (2), "What's next?":** Find your suburb, Book a visit. **Areas (2), "What's next?":** Meet the team, Book a visit.
- Differs from the wireframe: the two-card pages have a title (May: two cards without one feel empty) and use the same cards as Home instead of "Next"; Areas has booking last.
- Meet the team goes straight to the team (`about?to=team`), Find your suburb to the finder (`areas?to=finder`). Book a visit opens the booking page. Mobile: one under the other.
- Tried and turned down: photo cards, a large photo with type rows, icon links, a split panel, a sentence to finish, "At your place or in our showroom", one blue closing band, numbered steps with faces, suburbs and days.

**Rule: sections alternate (May, 17 Dec).** Every page alternates light grey (#F4F5F5, `--soft` in styles.css) and white, so each section is clearly its own. Counted back from the bottom: Follow us is light grey, so it runs straight into the grey behind the footer's rounded top, as on carpetcourt.com.au; the start cards sit on white, Reviews light grey. Home: welcome grey, What we do white, Reviews grey. About us: hero and story white, team grey, visit white, Reviews grey. Areas: finder white, partnerships grey. Our work: white hero, featured project grey, All projects white. Panels inside a light grey section are white, and the other way round.

**Mobile pass (round 13, May, 17 Dec), below 1024px:**
- Everything to tap is at least 44px high (menu, footer links and icons, suburb names in the hero, breadcrumb, days on the booking page). Text is 14px or more, except the small labels and the credits line.
- **Follow us** is about half as tall: photos three in a row, and each account is one row (icon, name, "Follow"). The line about each account shows on desktop only.
- **Find your suburb:** with several regions each is a row with its number of suburbs that opens and closes; the picked suburb's region starts open. A region with more than 12 suburbs shows 12, then "Show all 60 suburbs". Picking a suburb scrolls to its map and card. Desktop shows everything, as before.
- Owner photo is square, project photos are 16:10, and the buttons in the featured project are full width.

**Figma (17 Dec): matches the prototype after round 14.**
- **Design file**, page "Micro Site", section "Microsite - CC Design System (17 Dec, matches the prototype)": Home, About us, Areas we service and Our work (desktop 1680, mobile 360), the open mobile menu, Meet the team with more than four people (both widths) and the ten booking popup screens over the new Home. The 10 Dec screens are kept in "Microsite - earlier version (10 Dec, replaced)".
- **Style Guide**, page "Microsite - New Components": 12 component sets updated in place (Header, Hero, Trust Strip, Start Card, Social Follow Card, Page Hero with one variant per page, Stat, Team Card, Visit Card, Footer, Area Card, Before After Slider) and 11 new ones (Team Member, Category Card, Reviews Summary, Review Card, Slider Control, Suburb Chip, Region, Major Partner, Partner Card, Nominate Form, Project Card), all desktop and mobile, plus 13 text styles.
- **About us photos (17 Dec):** the hero shows the store's front photo, Our story starts with a showroom photo, the team cards show a person icon, on both screens, both "more than four" states and in the Style Guide (Page Hero, Team Card, Team Member). The frame "Micro site photos (used on the screens)" no longer has the sample people.
- **Linked (17 Dec, after May published):** the headers, heroes, cards, sliders, forms and footers on all screens are now the Style Guide components, with each page's own words and photos. Still plain layers: the suburb chips that show a partner number, four regions on desktop (their number of suburbs differs), Our story, the welcome, the photos, filters and section titles. Two small component fixes wait for the next publish: Start Card (description fills the card) and Microsite Region (long names wrap on mobile); the screens already have both.

**How people get here (May, 17 Dec):** the "Full store details" button in the hero of each store's page (`store-pages/#/store/<id>`) opens that store's micro site Home in the same tab. The browser's Back, or the small "Back to store page" pill (prototype only, bottom left), returns to the same store's page. Every one of the 201 stores has both pages, with the same id and data.

**Rule: no "these are samples" notes on the pages (May, 17 Dec).** Placeholders speak for themselves ("Team member", "Product name", "Reviewer name", 20XX); what is sample content is listed in this file and in the code.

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
1. **Page hero** (round 2, May, 16 Dec: unlike Home's split and About's photo + card): a full-width CC blue band, everything centred in white. Breadcrumb, "We come to homes all around <suburb>", "Free in-home measure and quote in 35 suburbs, from Melbourne to St Kilda West", "Get a free measure & quote" (white button) and "Find your suburb" (white outline; jumps to the finder). Underneath, two rows of the store's real suburbs (pin + name pills) moving slowly in opposite directions; hovering or tabbing into a row pauses it. Picking a suburb shows it in the finder. With "reduce motion" on, the rows stand still and wrap so every suburb shows. No rows for a store with no areas.
2. **Find your suburb** (the wireframe layout; May chose it over a full-width map with a search, 16 Dec). Left: every suburb from staging as pills (CC Filter Chip) in white boxes, one per group, then "Not on the list? Ask us anyway" (opens Request a callback). The groups are regions, as the wireframe (not letters: May, 16 Dec). Staging has no regions, so South Melbourne's five are set in app.js by where its suburbs really are (Port Phillip, Melbourne City, Prahran and Windsor, Footscray, Yarraville and surrounds, Williamstown, Newport and surrounds); every other store shows one group, "<Suburb> and surrounds", until the regions are in the store data. The store's own suburb comes first in its group, the rest A–Z. A handshake icon (CC Style Guide, Fill) and a number on a pill show how many local partners are there. No note in the intro (May removed "= local partners", 16 Dec): the tooltip says "1 local partner" and the suburb's card names them. It replaces the wireframe's heart, which was not clear (May chose the handshake, 16 Dec). The picked pill has the CC Filter Chip's blue outline and blue text, not solid blue (May, 16 Dec). Right: one card that stays in view while the groups scroll, the Google map on top (240px), then the picked suburb: name and state, "We visit homes across <suburb> with samples of …" (the ranges the store sells), three ticks, its local partners (two at most, then "and N more below"; left out when there are none) and "Get a quote in <suburb>" (opens the booking popup). The map moves to the picked suburb. It starts on the store's own suburb. The suburb is kept in the address (`?suburb=`), so refresh or a shared link opens the same one. No search, as the wireframe. Mobile: groups, then the card.
3. **Local partnerships**: filters (All, Sport, Schools, Events, Charity), then the **major partner** (as the wireframe, round 5): one wide block, photo left and story right, with a round seal on the join ("MAJOR PARTNER" turning slowly around a handshake; still with "reduce motion" on). May kept this layout over a wide photo with a blue facts bar (round 7, 16 Dec); never black. Light grey panel with dark text, and a Primary Blue seal with white words and handshake (May chose this over a blue panel with a white seal). "Major partner · <suburb>", title, story, three facts and "See <suburb> on the service map ↑" (picks it in the finder). Mobile: photo, then the text, the seal on the join at the right. Story and facts are the wireframe's placeholders (20XX, XX), not made up. It shows under All and its own group (Sport). It is in the store's own suburb and isn't repeated in the cards. Then the sliding cards (May chose these over a photo mosaic, 16 Dec): photo, with the words on a white card that overlaps it. The slider control under the cards (none when everything fits), swipe on mobile. The suburb under each one shows it in the finder. Staging has none, so names and details are the wireframe's examples in the store's real suburbs, with sample photos from Unsplash (free licence; photographers listed in app.js); a note under them says so. Then "Know a local group that needs support?": text left, fields 2 × 2 right with Send nomination as the fourth cell; inline errors and a thank-you; nothing is sent.
4. **What's next?**: two cards (team, book).
5. **Follow us**: the same section as Home, last on the page. Then the footer.

| Scenario | Behaviour |
|---|---|
| Is my suburb covered? | Look under its region (A–Z inside each group). Pick it to see the card. |
| Not on the list | "Not on the list? Ask us anyway" under the groups (Our work) opens the booking page; it says "We often travel further" and has the store's phone number at the top. |
| Phone | Picking a suburb scrolls to its card. Partnerships swipe sideways; filters scroll sideways. |
| Store with no areas on staging (5 stores) | No groups or card, just "Ask us whether we come to you" and the request button. |

## Our work: blocks (top to bottom), #2248
1. **Page hero** (May, 22 Dec: now Home's split hero, as the booking page: text on the light grey left with the soft shape, the photo to the right edge; the photo is one project, its left half faded as Before, a white line and the Before / After labels; breadcrumb, title, intro and the two buttons as before. Mobile: photo first, then the text, as Home). Before that (round 4, May, 16 Dec): the same family as the other pages, white with the soft shape, the title in one colour, and a large After with a smaller Before over its corner.
2. **Category**: no longer a line of its own under the hero (May, 17 Dec: it read as a separate section). It sits in All projects, right above the cards it filters.
3. **Featured project** (light grey section; the detail cards are white): the before/after slider (drag anywhere on the image, or arrow keys on it) and one light grey control: Show before, Side by side, Show after. Show before shows only the before photo and its label; Show after only the after. Labels are light grey with dark text. Beside it: category, title, story, the wireframe's four detail cards (Suburb, Rooms, Product, Completed) and "Get a quote for something similar".
4. **All projects** (round 5, May, 16 Dec: no more mixed sizes or words over photos): same-size cards in three columns, as the wireframe. Photo on top, a small before and after with a round handle on the line; under it, smallest to largest importance made clear: category and suburb (small grey), title (Bold), rooms (grey), then "Compare with slider ↑" (blue). The line follows the pointer over the photo only, so the link underneath never moves it; leaving the photo puts the line back in the middle. Touch: drag sideways on the photo. The link, or a click on the photo, loads the project into the slider above and scrolls up. The one in the slider has a blue outline and "✓ Showing above". Category and project are kept in the address. **17 Dec:** a white section. Title and count ("6 of 9 projects"), then one CC Filter Chip per range the store sells, plus All (picked = blue outline; mobile: swipe sideways). Six projects first, then "Show 3 more projects"; opened, "Show fewer". Filtering goes back to the first six and leaves the featured project above as it is; only picking a project changes it.
5. **Follow us**: the same section as Home, last on the page. Then the footer. No start cards and no quote banner on this page (May, 17 Dec).

**Matt's Our work frame (node 27700:5083, applied 22 Dec on `microsite/2245-matt-feedback`).** Changes:
- **Category bar under the hero** again, "Category" and one CC Filter Chip per range with its number of projects (All 9, Carpet 2 …). It filters All projects and shows that category's first project in the slider (unless the one showing is already in it). This undoes May's 17 Dec move of the chips into All projects, because Matt's frame and his intro ("Pick a category, then drag the slider") have the bar first. Phone: the chips scroll sideways, no label.
- **All projects**: four in a row from 1200px (three on tablet, one on phones), the number of projects on the right of the title, twelve before "Show more".
- **"Ready for your own before and after?"**: a light grey card (rounded 16) on a white section with the line and the Primary "Get a free measure & quote" with its arrow; on phones and tablets the button is full width. It was a Primary Blue band until 23 Dec, when May asked for the Store Locator landing page's look. This brings back a quote band May took off on 17 Dec, because Matt's frame has it.
- **Follow band**: Our work has Matt's short band ("Follow Carpet Court <suburb>", one line, Facebook / Instagram / LinkedIn) instead of the full Follow us with photos. Light grey, so it runs into the footer. Since 23 Dec the three links are white cards (rounded 16, soft shadow, blue icon, open-in-new-tab icon), three across on desktop and stacked on phones and tablets, like the landing page's cross-sell cards; no photos, as there are no real ones for them.
- Hero intro uses Matt's line: "Projects from homes around <suburb>. Pick a category, then drag the slider to compare before and after."
- **Kept, different from his frame:** the light hero with buttons and the before/after pair (his is navy with no buttons; navy isn't a CC colour), the slider without a visible range bar under it (drag the photo, arrow keys, or the three buttons), the cards' before/after with a handle (his are two halves), the CC footer (his is navy).

**Samples:** staging has no project photos or jobs, so projects are the wireframe's examples, only for ranges the store sells, in its real suburbs (no note on the page: May, 17 Dec). Photos are samples (carpetcourt.com.au and the Design file). There are no real "before" photos, so Before is the same photo, faded. Product and Completed keep the wireframe's placeholders ("Product name", "Month 20XX"), not made up.

## Book a measure and quote: its own page (#2245, Matt's feedback 18 Dec; May, 22 Dec)
**Round 2 (May, 22 Dec), replaces the parts of this section about the blue hero, the tabs and the light blue:**
- **Hero:** Home's split hero, light grey with the soft shape on the left (breadcrumb, "FREE, NO OBLIGATION", title, intro, three ticks) and the store's own front photo to the right edge (its hero photo, or a grey placeholder, if there is none). No blue band.
- **Two tabs at the top of the form card (May, 23 Dec; they were taken out on 22 Dec):** **Book a measure** (ruler icon) and **Request a call back** (phone icon). They switch only the card; the hero, store card and page stay put. They look like the store pages' tab bar: Medium 16px, grey; the picked tab is Primary Blue with a 2px blue underline on a thin grey line; no fills. On phones the two tabs share the width (56px tall). Arrow keys move between them. Everything typed or picked is shared, so switching never loses anything (the picked day and time stay for when they come back to Book a measure). Request a call back is the request form (step 3 "When's best to call?", "Request my free measure & quote" → "Thanks, we've got your request"); What happens next follows the tab. The thank-you hides the tabs; "Change my booking" / "Edit my request" opens the tab it came from. Stores without an online diary show no tabs, only the request. Old `?tab=callback` links open Request a call back. The "Rather talk it through first? Call…" line stays at the top of both.
- **Request a call back is a short form (May, 23 Dec)**, only what the team needs to call back; the home's details (address, rooms, property type, when) are asked on the call or at the visit, so a call back doesn't feel as long as a booking. Three steps: (1) What would you like to talk about? the product chips, optional; (2) Your details: first name, last name, mobile (required), email (optional, for a confirmation), suburb and postcode (so the right local team calls); (3) When's best to call? Best day (Any day or the store's next six open days) and Best time (Any time, Morning, Afternoon, Late afternoon), Anything we should know? (optional, "the look you're after, or questions you have"), the offers tick box. At the top: "Can't wait? Call the <store> team now on <phone>". Button: Request a call back →. Thank-you: "Thanks <first>, we'll call you soon. The <store> team will call you on <mobile> on <day> in the <time>" (or "within one business day" for Any day, Any time), then Best time to call, Suburb, To talk about; Back to Home, Edit my request. What happens next: "We call you, at the time you picked, to answer your questions and book a visit if you'd like one." Answers are shared with Book a measure (name, mobile, email, suburb, postcode, chips, notes). A best day that has passed goes back to Any day. Stores without a diary keep the longer request form (the wireframe's Request a visit), because it's their only way to arrange a measure.
- **Fields are the CC Style Guide's** (Forms & Dropdowns): Text Input and Select Field, light grey (Supplementary/Grey Light #F7F8F8) with no border, 48px, Brother 1816 Book 16px, Cool Grey placeholder, the Style Guide's red inner glow for errors; the Select Field's solid caret; the Style Guide Checkbox (16px square, Primary Blue when ticked). A Medium 14px label above each field (the Style Guide has no label component).
- **Layout:** two fields a row. Step 2: street address (full width); suburb and postcode; number of rooms and property type; when (full width). Step 4: first name and last name; mobile and email; anything we should know (full width); the tick box.
- **No light blue anywhere** (May: not used on carpetcourt.com.au): picked chips, days and parts of the day are white with a 2px blue outline; step numbers and What happens next numbers are solid Primary Blue; the store card, What happens next and Qantas are white cards. Across the micro site the light blue tint (#F0F5FB) is now the Style Guide's light grey (Grey Light Active #F4F5F5): the start cards, the icon circles (trust strip, Follow us), the review initials, the project tag.

**Two versions of the page: with an online diary, or a request (May, 23 Dec 2026).** The 17 Dec popup had these screens (pick a day and time, your details, you're booked in; and for stores without a diary, request a visit and thanks). They are now full-page states of this page, in its design (hero, form card, store card, What happens next). Which version a store gets follows the same sample "online diary" flag as Store Details (#1792): most stores have one, about 1 in 7 don't (e.g. Knox), and a store with no opening hours on staging (Belrose) can't have one.

| | Store with an online diary (e.g. South Melbourne) | Store without one (e.g. Knox, Belrose) |
|---|---|---|
| Hero title | Book your free measure and quote | Request your free measure and quote |
| Hero intro | Tell us about your project and pick a time that suits… | Tell us about your project and the <suburb> team will call you to arrange a time that suits… |
| Step 3 | **Pick a day and time**: the next six days with free times (days with none are left out), then the free times for the picked day as buttons, under Morning and Afternoon (sample times from 8am, inside the store's hours, never past closing). "Each visit takes about an hour." A day must be picked first; changing the day clears the time. | **When's best to call?**: one line, "There's no online diary at <store> yet, so the team will call you to arrange a day and time", and a Best time to call field (Any time · Morning, 8am to 12pm · Afternoon, 12pm to 4pm · Late afternoon, 4pm to 6pm), optional. |
| Send button | Book my free measure → | Request my free measure & quote → |
| Thank-you (replaces the form; the page scrolls to it) | **You're booked in, <first>**: the visit as a line with a calendar icon ("Thursday 12 November, 1:00pm"), "Your consultant will visit you in <suburb> with samples. We'll send a confirmation by SMS and email, plus a reminder the day before.", then Where and To quote; Back to Home, Change my booking. | **Thanks <first>, we've got your request**: "The <store> team will call you on <mobile> to arrange a time to visit you in <suburb> with samples, usually within one business day. We'll also send a confirmation by email.", then Best time to call, Where and To quote; Back to Home, Edit my request. |
| What happens next, first step | You're booked in: a confirmation by SMS and email, and a reminder the day before | We call you: usually within one business day, to arrange a day and time |

| Scenario | Behaviour |
|---|---|
| Picks a day, then another day | The time is cleared and the new day's times show; "Pick a time" shows on Book if none is picked. |
| Presses Book with no day or time | "Pick a day" under the days, or "Pick a time" under the times, in the form's order with the other messages; the first one gets the focus. |
| The picked day or time has passed when they come back | Day and time are cleared, with "The day you picked has passed. Pick another day." Everything else stays. |
| Change my booking / Edit my request | The form comes back with everything in it, including the day and time. |
| Saved answers from the earlier version of the page | Start again (the saved answers changed shape). |
| Phone | Days 3 × 2, times two a row (three from 480px), everything at least 44px. |

Earlier (22 Dec) every store had Matt's parts of the day (Morning, Afternoon, Late afternoon) and "We'll confirm the exact time"; those now serve as the Best time to call for stores without a diary.

**Replaces the #2249 booking popup.**

**Colours (May's rule: no dark panels).** Matt's navy isn't in the CC Style Guide (Brand Colours: Primary Blue, Primary Black, Base Grey, Cool Grey, Sale Red, Feature Red, Qantas Red). So the hero is a Primary Blue band (as the Areas hero), the "Your local store" card is Primary Blue with white text, the step numbers are blue circles, and picked chips, days and times use the CC Filter Chip's blue outline on a light blue tint (not solid blue). No new colour.

**Blocks (top to bottom).**
1. **Hero** (Primary Blue band): breadcrumb Home / Book a measure and quote, "FREE, NO OBLIGATION", "Book your free measure and quote" (page title style, 56/64 Bold), intro naming the store's suburb, three ticks: Free in-home measure, Samples brought to your door, Installed by our local team.
2. **Two columns** on light grey. Left: the main card with two tabs, **Book a measure and quote** (ruler icon) and **Request a call back** (phone icon). Right: "Your local store" card (store name, address, opening hours, phone, "View store page", "Not your store? Change store" to the store finder), "What happens next" (We confirm your time · We visit and measure · You get your quote) and "Earn Qantas Points" (only for stores that offer Qantas Points on staging).
3. **Book tab, four numbered steps on one form:**
   1. What would you like quoted? Chips, more than one: Carpet, Hybrid, Timber, Laminate, Vinyl, Blinds, Curtains and shutters, Rugs (only what the store sells).
   2. About your property: street address, suburb (suggests the store's own suburbs as you type), postcode, number of rooms, property type, when do you want it done.
   3. Pick a day and time: the next six days the store is open (from its real hours, without Christmas Day, Boxing Day, New Year's Day and Australia Day), then Morning 8am to 12pm / Afternoon 12pm to 4pm / Late afternoon 4pm to 6pm. "Later days" and "Earlier days" move by six, about a month ahead. **No exact calendar times**: a part of the day, and the store calls or emails to confirm the time.
   4. Your details: first name, last name, mobile, email, anything we should know (optional), offers tick box (off).
   Then the privacy line and "Book my free measure →".

| Scenario | Behaviour |
|---|---|
| Arrives from any quote button | The page opens at the top. From a project or a suburb, that product or suburb is already filled in. |
| Presses Book with something missing or wrong | Nothing is sent. A message under each field (and under the step for chips, day and time), the first one gets the focus and scrolls into view. A message goes as soon as it's right. No errors while typing for the first time. |
| Leaves half way (another page, another app, reload) | Everything typed or picked is kept for that store until the browser tab closes (session storage). Coming back shows it again. |
| A picked day has passed when they come back | The day is cleared (with its message on Book), the rest stays. |
| After "Book my free measure" | The form is replaced by "Thanks, we've got your booking": the day and part of the day, the address, "We'll call or email to confirm the exact time", what happens next, and "Back to Home" and "Change my booking" (brings back the form with everything in it). Leaving the page and coming back later starts a new booking. |
| Phone | Home's phone hero (the store front photo first, then the text), then the form card, then the store card, What happens next and Qantas. Chips wrap, the six days sit 3 × 2, the parts of the day stack, fields are one a row below 480px (two a row from 480px), the Book button is full width. Everything to tap is at least 44px. |
| Store has no opening hours on staging (Belrose) | No days to pick: step 3 says "We'll call you to arrange a day and time" and isn't required. |
| Keyboard / screen reader | Each step is a fieldset with a legend; chips, days and parts of the day are toggle buttons with aria-pressed; errors are linked to their field; the thank-you gets the focus. |
| Nothing is sent | It's a prototype: no booking or request leaves the browser. |

**Different from Matt's frame:** CC Primary Blue instead of navy (above); picked states are blue outlines, not solid blue; the header keeps the micro site's pages and "Get a free measure & quote" (his frame has Store home, Products, Reviews, Contact, which the micro site doesn't have); nothing is picked to start with (his frame shows Carpet, Sat 19 and Morning picked as an example); "View store page" added to the store card (store pages wording); the Qantas card shows only for stores with Qantas Points.

**Earlier: the booking popup (#2249, 17 Dec), replaced 22 Dec.** It was a 1080px popup with the consultant on the left, a month calendar with exact times, then details and "You're booked in". Matt's page drops the consultant panel, the month calendar and the exact times; it adds the number of rooms, property type, when, postcode, first and last name, and the Request a call back tab. It is still on branch `microsite/2249-booking-popup`.

**Needs the store's input:** real availability, partner details and photos, project photos and details.

**Figma (14 Dec, after May's review):** reuse first. The micro site uses what the Style Guide already has, and only adds what's missing:
- Reused: Button, Breadcrumbs Module, Text Input, Article Card NEW (partners, projects), Store Pages Filter Chip (suburbs, filters, categories, slider views), Location Search Bar, Service Item, Opening Hours List + Store Status (Visit card, footer), Booking Modal + Booking Panel (Date Cell, Time Slot), Team Member Card, Review Card, Reviews Summary, Social Tile.
- New for the micro site (nothing like them exists): Microsite Area Card (map + Service Items + button) and Microsite Before After Slider.
- Removed before publishing: the micro site's own chip, form field, fact, slot summary, time slot, calendar day, partner card, featured partner, nomination form, project card, quote band and booking components, and their 3 text styles.
- Home / About components updated the same way: Page Hero uses the Breadcrumbs Module; Visit Card and Footer use the Opening Hours List.

**Figma screens (14 Dec):** the Design file's micro site section now has South Melbourne Areas we service and Our work (desktop 1680, mobile 360), and the booking popup over Home for each step (Pick a time that suits, Your details, You're booked in, Request a callback, Thanks, we'll call you soon; desktop and mobile), all from the published components. Home and About us use the latest components (Breadcrumbs Module, Opening Hours List). The Store Pages Booking Panel's sample text ("Todd's diary") reads "the store's diary" until stores have named consultants.

## Scenarios
| Scenario | Behaviour |
|---|---|
| First visit | Hero says who and where in one look; the quote button is in the header, the hero, the start cards and the footer. |
| Return visit | Same page; header shows which page you're on (blue, underlined on desktop). |
| Phone, one hand | Main buttons are full width; rows of cards swipe sideways; menu and quote reachable from the sticky header. |
| Open the menu, then change your mind | X, tapping outside or Esc closes it. Choosing a page closes it. The page behind doesn't scroll while it's open. |
| Social or Google links | Open in a new tab so the micro site stays open. |
| Interrupted (switch away, come back) | Nothing typed is lost: the booking page keeps its answers for that store until the browser tab closes. |
| Slow load | Images load lazily below the hero; grey placeholders hold their space so nothing jumps. |
| Reduced motion | Smooth scrolling and hover movement are turned off. |
| Mistake and undo | The menu closes with X, Esc or tapping outside, and focus goes back to where you were. Every booking answer can be changed before sending, and "Change my booking" brings it all back after. |

## Prototype notes
- **One micro site per store:** `microsite/#/<store-id>/` (for example `#/south-melbourne/`, `#/abbotsford/about`). No store in the address opens South Melbourne. An unknown id shows "We couldn't find that store" with a link to South Melbourne, and hides the store's nav, quote button and footer. How customers reach a micro site (entry points) comes later.
- All five parts are in the prototype: Home, About us, Areas we service, Our work and the booking page (popup until 22 Dec).

## Real data (4 Dec 2026)
Shared with Store Details: `../store-pages/stores.js`, `details.js` and the store photos in `store-pages/assets/img/`.

| Block | Real | Still sample |
|---|---|---|
| Header, footer | Store name, address, phone, weekly hours (grouped, e.g. "Mon–Fri 9am–5pm"), directions to the real location | |
| Hero | The store's intro text from staging; one of its gallery photos (the 3rd, else the 2nd, else the 1st, else the storefront) | Headline wording |
| About us hero | The store's front photo from staging, at its original size up to 1680px (`assets/img/fronts/`, 121 stores; `fronts.js`). The other 80 only have small originals (under 800px), so theirs is softer on wide screens | |
| Meet the team | | Names and photos: placeholders, no sample people |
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
- **Booking is a form, not the AI chat.** Since 22 Dec it is its own page (Matt's feedback, #2245): what to quote, the property, a day and part of the day, your details, then "Thanks, we've got your booking". The other tab is "Request a call back". Before that it was a popup (#2249). (Store Details uses the AI chat. The micro site does not.)
- **Micro site header and footer are its own** (Microsite Header, Microsite Footer in the CC Style Guide), not the Carpet Court site ones.
- **Reuses store-pages components** where they fit: Reviews Summary, Review Card, Social Tile, section headers, Button.
- **Dark colour is Primary Black** (#382E2C) from the CC Style Guide, for the hero overlay. The wireframe's navy is not in the CC palette.
- **Every store gets a micro site** (May, 4 Dec 2026). South Melbourne is the example because it is one of the stores with the most real photos (8) and full content (intro, team text, services, FAQs, 35 suburbs).

## Open questions
- **How do Store Details and the micro site link?** Does Store Details link to the micro site, and does the micro site link back? (Asking the team.)
