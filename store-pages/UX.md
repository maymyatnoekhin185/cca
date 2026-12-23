# Store pages: UX spec (Store Locator + Store Details)

OpenProject epic #1527. #1528 is the Store Locator ("Find a store"). #1792 is the Store Details page ("Landing").
This is design only: Figma, desktop and mobile, using the Carpet Court design system (CC Style Guide: Brother 1816, Primary Blue #3e87cb, Primary Black #382e2c).
The wireframes are the layout reference and are not edited: "Locator - LATEST" and "Landing - LATEST".

## Who and where
- **Who.** A shopper who wants their nearest showroom, or wants to book a free measure.
  - Usually on a phone, often one-handed, sometimes mid-search from a product page.
  - Also on desktop, comparing options.
- **Goals:**
  - Find a store near me or near a suburb.
  - See whether it's open now.
  - Book a measure or ask for a callback.
  - Call the store or get directions.
  - Learn about the store: team, reviews, services, FAQs.
- **Usage patterns.** People leave and come back later. They switch away to Maps, the phone dialler or Instagram and return. They type on small keyboards.

---

## A. Store Locator: every clickable thing and what happens

| # | Control | Where | What happens | Screen or component |
|---|---|---|---|---|
| L1 | Search field (focus, empty) | Both | A panel opens: "Use my current location" + recent searches | **Search Suggestions / Recent** (new) |
| L2 | Search field (typing 3+ characters) | Both | Matching suburbs appear, with the matched part in bold. Arrow keys / Enter / click pick one and run the search. | **Search Suggestions / Suggestions** (new) |
| L3 | Search field (no match) | Both | "No suburbs match…". Pressing Search with a postcode still works. | **Search Suggestions / No match** (new) |
| L4 | Clear (X) in the field | Both | Empties the field and returns to the default list. Filters are kept. | Search Bar (existing) |
| L5 | Search button / Enter | Both | Loading skeletons → results sorted by distance. Header reads "X stores near 2315". | **Store Card Skeleton** (new) → existing Search results frame |
| L6 | Use my location | Both | Loading → Success (results sorted by distance, nearest store selected) or Blocked. Doesn't change "my store". | Location Button + Location Notice (done; mock-ups exist) |
| L7 | Map view / Close map | Both | Toggles the map. Desktop splits list and map; mobile shows the map above the list. Filters and search are kept. | Existing Map view frames |
| L8 | Filter chips: Services, State, Weekends | Desktop | Dropdown with checkboxes + Clear / Apply. Results change only on Apply. The chip then shows a summary, e.g. "Timber +1". | Filter Dropdown (done; mock-ups exist) |
| L9 | "Filters (4)" chip | Mobile | Bottom sheet with Sort + all filters. "Show X stores" applies. | Filter Sheet (done; mock-up exists) |
| L10 | Sort chips: Top rated, Nearest | Both | Single-select; the list re-sorts immediately. No new screen. **18 Dec (#1528):** "Soonest available" removed, because cards no longer show a time. A saved "Soonest" sort falls back to Top rated. | Filter Chip Option (existing) |
| L11 | Store card (anywhere outside the buttons) | Both | Selects the card (blue border) and highlights its map pin. On mobile, a compact card expands. | Store Card Selected (existing) |
| L12 | **Book a consultation** (was "Book this time") | Both | **18 Dec (#1528):** renamed, same on every open store, with or without a calendar. Opens the AI chat: "Book a consultation at <store>". **Updated 2026-11-26 (user):** no popup form. It opens the AI chat booking flow, as in the old flow, which isn't designed in the store pages. The Booking Modal screens were removed from the Design file; the Booking Modal component is still in the Style Guide. | AI chat (existing) |
| L13 | View store page / Store page | Both | Opens Store Details (#1792). Back returns to the same results, filters and scroll position. | – |
| L14 | Rating "4.8 (84)" | Both | Not a link (avoids a third tap target on the card). | – |
| L15 | Service tags | Both | Not clickable. | – |
| L16 | Show more | Both | The button shows loading and 4 more cards are added below. The button hides when all stores are shown. | Button (existing) + skeleton |
| L17 | Map pin | Both | Selects the store, scrolls its card into view, and shows the Map Popup. | Map Pin / Map Popup (existing) |
| L18 | Map bar **Contact** (was "Book now" / "Call store") | Both | **18 Dec (#1528, #2290):** opens the store page at Visit us, the same as Contact this store. Not shown for Coming soon or Temporarily closed stores. | Selected Store Bar |
| L19 | Map drag / zoom | Both | A "Search this area" button appears; clicking it updates the list and pins for the visible map. | **Search Area Button** (new) |
| L20 | Zoom + / − | Both | Map zoom. | Map provider UI |
| L21 | No results (search or filters) | Both | A message with "Clear filters" (keeps the search) and "Search another suburb". | **Results Message / No results** (new) |
| L22 | Results failed to load | Both | A message with "Try again". Search and filters are kept. | **Results Message / Error** (new) |

Global header and footer items (promo bar close, logo, mega menu, store selector, account, wishlist, cart, Room Visualiser, cross-sell cards, newsletter, footer links) are existing site components and out of scope.

### Desktop filter dropdowns
- Clicking Services, State or Weekends opens a Filter Dropdown under that chip.
- The dropdown has a checkbox list, Clear (text button) and Apply (primary).
- Results only change on Apply.
- The chip then shows a count, e.g. "Services (2)", in its Selected state.
- Clicking outside or pressing Esc closes the dropdown without applying.

### Mobile filters
- Mobile shows one "Filters" chip.
- Tapping it opens the Filter Sheet (bottom sheet):
  - Sort by (radio)
  - Services, State and Weekends (checkboxes)
  - A sticky footer with Clear all and "Show X stores". The count updates live.
- Close (X) or swiping down discards changes.

### Use my location
1. **Click.** The Location Button goes to Loading. A Location Notice, "Finding your location…", shows under the search row.
2. **Success:**
   - The search field shows the current location.
   - The Location Button changes to Located.
   - The notice reads "Showing stores near your current location · Change".
   - The Results Header reads "X stores near you".
   - The list is re-sorted by distance, with the nearest card selected.
3. **Blocked or failed.** An error notice explains how to allow location or type a suburb instead. The search field keeps focus and nothing the user typed is lost.

On mobile the location button is icon-only.

### Placeholder filter lists (to be confirmed)
- **Services:** In-home measure, Installation, Blinds & curtains, Trade, Commercial.
- **State:** NSW, VIC, QLD, SA, WA, TAS, ACT, NT.
- **Weekends:** Open Saturday, Open Sunday.

---

## B. Store Details: every clickable thing and what happens

| # | Control | Where | What happens | Screen or component |
|---|---|---|---|---|
| D1 | Breadcrumbs (Home / Store locator) | Both | Navigates. "Store locator" returns to the last results if there were any. | Breadcrumbs (existing) |
| D2 | Hero "Book a free consultation" | Both | Desktop: focuses the Booking Panel in the right column (scroll + short highlight). Mobile: scrolls to the Book online section. | – |
| D3 | Hero "Full store details" | Both | Opens that store's micro site (`../microsite/#/<store-id>/`) in the same tab, so Back returns to the store page. The micro site's "Back to store page" pill does the same. (May, 17 Dec; it used to scroll to the Visit section.) | – |
| D4 | Hero "Get directions" | Both | Google Maps directions in a new tab (mobile: the Maps app). | External |
| D5 | Rating "4.8 (84)" | Both | Scrolls to Reviews. | – |
| D6 | "View full hours" | Both | Desktop: hours popover under the link. Mobile: bottom sheet. Close with X, Esc or a click outside. | **Opening Hours List / Popover** (new) |
| D7 | Sub-nav tabs (Team … Visit; mobile starts with "Book") | Both | Smooth scroll to the section. The active tab follows the scroll. The nav sticks to the top after scrolling past it. Desktop sticky adds the store name and a "Book a free consultation" button. | **Section Tab + Store Sub Nav (Top/Sticky)** (new) |
| D8 | Team cards | Both | Not clickable. | **Team Member Card** (new) |
| D9 | "Take a look inside" video | Both | Opens the Video Modal: desktop overlay, mobile full screen. Autoplay is muted with captions on. Closing returns to the same place. | **Video Card + Video Modal** (new) |
| D10 | Award cards | Both | Not clickable. | **Award Card** (new) |
| D11 | Promo cards | Both | Open the promotion page. Hover zooms the image and underlines the title. | **Promo Card** (new) |
| D12 | Service items | Both | Not clickable. | **Service Item** (new) |
| D13 | "Read them on Google" | Both | Google reviews in a new tab. | **Reviews Summary** (new) |
| D14 | Review cards | Both | Not clickable. Quotes are cut at 4 lines. | **Review Card** (new) |
| D15 | "Why us" video | Both | Video Modal. | Video Card (Feature) |
| D16 | Service area chips | Both | Not clickable (they're information). | Tag (existing) |
| D17 | "View on Instagram" | Both | Opens the store's Instagram in a new tab. | Button (existing) |
| D18 | Instagram tiles | Both | Each opens its post in a new tab. Hover shows an overlay with the Instagram icon. | **Social Tile** (new) |
| D19 | FAQ question | Both | Expands or collapses the answer (plus/minus). More than one can be open. | **FAQ Item** (new) |
| D20 | FAQ video | Both | Video Modal. | Video Card (Feature) |
| D21 | Visit "Get directions" | Both | Same as D4. | External |
| D22 | Visit phone number | Both | Mobile: calls (tel:). Desktop: shows the number; clicking also uses tel:. | Phone Number Button (existing) |
| D23 | Booking: previous/next month | Both | Changes month. "Previous" is disabled on the current month. | **Booking Panel** (new) |
| D24 | Booking: a day | Both | Available days only → shows that day's times ("Thu 10 Sept · 4 times left"). | **Date Cell** (new) |
| D25 | Booking: a time | Both | Selects that time (only one at a time) and enables Continue. | **Time Slot** (new) |
| D26 | Booking: Continue | Both | Goes to "Your details" (2 fields: name, mobile) with a summary and a "Change" link. | Booking Panel / Your details |
| D27 | Booking: Confirm booking | Both | Button loads → Confirmed (Add to calendar, Get directions). If the time was just taken, or a field is wrong → error step; typed details are kept. | Booking Panel / Your details - error, Confirmed |
| D28 | Booking: Request a callback | Both | Callback form (name, mobile, best time) → Callback sent. "Back to booking" returns. | Booking Panel / Callback, Callback sent |
| D29 | Map card | Both | Map drag/zoom. "Get directions" is the same as D4. | **Store Map Card** (new) |
| D30 | Mobile sticky bar: phone | Mobile | Calls the store. | **Sticky CTA Bar** (new) |
| D31 | Mobile sticky bar: "Book measure" | Mobile | Scrolls to the Book online section. The bar appears after the hero buttons scroll away. It hides while the Book online section is on screen (it would repeat it), near the footer, and while the keyboard is open. | Sticky CTA Bar |

**Desktop exception:** there's no sticky bottom bar on desktop. Instead the Booking Panel column stays sticky on the right, so booking is always visible.

---

## C. Screens still needed

**Built 2026-11-24** as Design-file mock-ups in two new sections, cloned from the existing frames (originals untouched). Each screen comes in desktop and mobile.

**Store Locator**: section "Locator - More interaction states (mock-ups)" (7892:10192), cloned from "Locator - CC Design System". 8 desktop + 8 mobile:
- Search focused: Recent searches.
- Typing: Suggestions.
- Searching: Loading skeletons.
- No results.
- Error loading stores.
- ~~Book this time: Your details / Confirmed~~: removed 2026-11-26. "Book this time" opens the AI chat instead.
- Map moved: Search this area. The map popup closes when the map is dragged.

**Store Details**: section "Store Details - Interaction states (mock-ups)" (7895:15274), cloned from the "Landing - LATEST" wireframes. 11 desktop + 11 mobile:
- Scrolled, desktop: the sticky sub-nav and the pinned booking column, shown as a 1680×1000 viewport.
- Scrolled, mobile: the sticky sub-nav and the Sticky CTA Bar, shown as a 360×812 viewport.
- View full hours: a popover on desktop, a bottom sheet on mobile.
- Video playing: a modal on desktop, full screen on mobile.
- Booking, all 7 steps: Pick a date, Pick a time, Your details, Your details - error, Confirmed, Callback, Callback sent.
  - Desktop: in the right column.
  - Mobile: the viewport is scrolled to the Book section, the "Book" tab is active and the CTA bar is hidden.
- FAQ: first item expanded.

Mobile modals and sheets sit at the bottom of the first 800px viewport, over a 40% black scrim. This is the same pattern as the earlier Filters sheet mock-up.

## D. New components (CC Style Guide → page "💠 Store Pages - New Components")

| Section | Components |
|---|---|
| Section 1 (published) | Rating, Filter Chip, Store Card, Results Header, Map Pin, Map Popup |
| Store Locator - Interaction components (published) | Filter Option, Filter Dropdown, Filter Sheet, Location Button, Location Notice |
| Booking - shared (published) | Date Cell, Time Slot, Booking Panel (7 steps) |
| Store Details - Content components (published; Video Modal has one small unpublished change, see below) | Store Section Header, Team Member Card, Video Card, Video Modal, Award Card, Promo Card, Service Item, Review Card, Reviews Summary, FAQ Item, Opening Hours List, Section Tab, Store Sub Nav, Sticky CTA Bar (mobile only), Store Map Card, Social Tile |
| Store Locator - Search, loading, empty + booking modal (published) | Search Suggestions, Store Card Skeleton, Results Message, Search Area Button, Booking Modal |

**Tint fix (2026-11-24):** in the Design file, a library colour variable with paint opacity renders at full strength. Example: a Primary Blue fill at 12% shows as solid blue, so the day numbers can't be seen. Rule: build tints and overlays as a separate layer that uses layer opacity, never paint opacity. Date Cell (Available) and Video Modal (overlay and close button) are fixed in the Style Guide. The fix was republished, and all 21 mock-up instances were swapped to the new versions on 2026-11-24.

**Video Modal top bar:** now stretches with the modal width. It is published, and the mock-ups use the latest version.

All new components have Desktop and Mobile variants. The exceptions are the Filter Dropdown (desktop) / Filter Sheet (mobile) pair, and the Sticky CTA Bar (mobile only).

**Typography (2026-11-24): Brother 1816 only.**
- My 484 component text layers are now linked to the CC text styles (Header/H1–H6, Paragraph...). The exceptions:
  - 28 calendar weekday labels: Brother Regular at 10px. Paragraph XSmall is 12px, which would break the calendar grid.
  - "Taylor" in search suggestions: Brother Bold, to highlight the typed text.
  - 2 review quotes: Paragraph Small Ita, which is Brother "Regular talic".
- **Design-file screens (2026-11-25):** every text layer in the 4 Locator / Store Details sections (6,887) is now Brother 1816. Text inside instances is linked to the CC styles as overrides. Exceptions:
  - 35 weekday labels: Brother at 10px.
  - The Video Modal instances were swapped to the republished version, so the close button now sits top-right.
- The wireframe texts in the Store Details mock-ups that used fonts that aren't installed (Liberation Sans, WenQuanYi, Abhaya Libre) were recreated in Brother at the same size.
- The "Locator - LATEST" and "Landing - LATEST" wireframes are left untouched.

**Open font issues in the CC Style Guide** (shared library, needs a decision):
- Fixed 2026-11-25: Book, Book Italic and "Regular talic" are now visible to Figma after the fonts were re-uploaded. "Regular talic" is the italic font file's real name.
- Still open:
  - weight/Bold is "Boldld" (a typo) in the Tablet and Mobile modes.
  - weight/SemiBold points to a SemiBold font that isn't installed.

**Labels (2026-11-25):** the placeholder text is replaced with real labels, in the Style Guide components and in the Design-file screens.

- **Buttons:**
  - Store card: Book this time, View store page.
  - Map popup: Book now.
  - Page: Search, Use my location, Map view / List view.
  - Filters: Clear, Apply, Clear all, Show 4 stores.
  - Booking: Continue, Request a callback, Confirm booking, Add to calendar, Get directions, Request callback, Back to booking.
  - Empty and error states: Clear filters, Search another suburb, Try again.
  - Store Details: Book a free consultation, Book measure, Read them on Google.
- **Inputs:** Full name shows "Your full name" and Mobile shows "04XX XXX XXX". The error state shows typed values ("Sam Taylor", "0412 345") in Text Black.
- **Search:** the placeholder reads "Enter suburb or postcode" and the search-results state reads "2315".
- **Store tags:** Free measure, Carpet, Timber, Blinds (placeholder services).
## Round 3 (2026-11-25) — feedback fixes

**New Style Guide components** (section "Store Locator - Search bar, map pins + selected store (v2)"):
- **Location Search Bar** (Desktop/Mobile × Default/Focused/Filled):
  - A pill with a search icon and the placeholder "Enter your suburb or postcode".
  - Clear (X) shows once there is text.
  - Replaces the site-wide Search Bar on store pages.
- **Store Map Pin** (Desktop/Mobile × Default/Selected):
  - A brand-blue pin badge. Selected adds a halo and the store label.
  - Mobile sizes (changed 2026-11-25 at the user's request):
    - Default: 24px (icon 14).
    - Selected: 76×76 (halo 50, badge 38, icon 20).
  - Desktop sizes: Default 36, Selected 97×98.
- **Selected Store Bar** (Desktop/Mobile):
  - Floats at the bottom of the map with the store, distance and address, plus View store page / Book now.
  - Uses brand colours and CC buttons. On mobile the buttons are full width and 44px tall.
  - 2026-11-26 mobile compact version, so it can float on the 287px mobile map like desktop:
    - 312×116, padding 12, gap 10.
    - Pin badge 32, close icon 20.
    - Address on one line, cut off with "…".
    - Both buttons kept at 44px tall and split the width.
    - It sits 8px from the map's bottom and sides. The map leaves the selected pin visible above the card.
    - Applied 2026-11-26 in "Map view" and "Map moved: Search this area": absolute inside the map canvas, constraints stretch/bottom.
  - Store Card fix (2026-11-26): the meta row (address · rating · open hours) and the service tags now wrap instead of clipping.
    - Each "·" is grouped with the item after it, so on a narrow card (e.g. 830px desktop map view) "· Open till 5pm" moves to the next line whole.
    - Wide cards look unchanged.
  - Same day, after the user's own Style Guide edits were published, 557 design-screen instances were updated to latest, LATEST wireframes excluded:
    - Store Card 196, Service Item 75, FAQ Item 60, Award Card 45, Location Search Bar 32, Results Header 30, Review Card 30, Store Sub Nav 23, Filter Chip 19, Store Map Card 15 and others.

**Component fixes:**
- Hidden 100px "Spacer" frames inflated these components, and are fixed:
  - Filter Dropdown footer (Clear/Apply)
  - Filter Sheet header
  - Results Header
  - Store Sub Nav (sticky)
- Filter footer padding is now 8px all round.
- The Reviews Summary "Read them on Google" icon is now an external-link icon.

**Screens:**
- **Search row:**
  - Search / Use my location / Map view now sit 12px apart. The row used space-between, which pushed the buttons together.
  - Icons now match their labels: Use my location = NavigationArrow, Map view = MapTrifold, List view = ListBullets, external links = ArrowSquareOut.
- **Hours popover:** re-anchored directly under "View full hours". It had drifted after the font change.
- **Store Details:** all 11 desktop screens and the mobile screens are rebuilt in place from components:
  - Store Sub Nav, Section Header, Team Member Card, Video Card, Award, Promo, Service Item, Reviews Summary / Review Card, Tags, Social Tile, FAQ Item, Opening Hours List, Booking Panel, Store Map Card and CC Buttons.
- **Photos:** free-licence Unsplash photos are placed in every image placeholder. They're kept in the "Photo library (Unsplash, free licence)" frame on the Design page.

**Applied after the publish (2026-11-25):**
- All 32 Locator search fields are now Location Search Bar:
  - Default on landing, location and booking screens.
  - Focused on "Search focused" and "Typing".
  - Filled with "2315" on results, loading, no results, error and map-moved screens.
- 16 map pins are now Store Map Pin (4 map views: 1 Selected "Nelson Bay" plus 3 Default each). Pins are centred on where the old pin heads were.
- The Map Popup is replaced by Selected Store Bar:
  - Desktop: floats 16px above the bottom of the map, centred.
  - Mobile: a full-width card directly under the map, so the map stays visible.
- 1,000+ Store Pages instances were updated to their latest published versions, with overrides and photos kept. These include Results Header, Filter Dropdown/Sheet/Chip, Store Card, Store Sub Nav, Reviews Summary and the Store Details cards. The filter dropdown footer is now tight (8px padding).

## Round 4 (2026-11-25): wireframe look and times on arrival
The user prefers the wireframe's softer look to the hi-fi one, and wants time choice visible on the booking panel.
- **Booking Panel, "Pick a date" step** (the resting state on the page):
  - The earliest available day (Tue 8 Sept) is pre-selected, and its time slots show straight away. The customer picks a time with one click instead of two.
  - Continue stays disabled until a time is chosen. The note reads "Pick a time to continue. Two fields after that, no account needed."
  - "Pick a time" stays the time-chosen state: 10:30am ✓, Continue enabled.
- **Section cards:**
  - The border is now Grey 1 (#f5f5f5), not Grey 2, with radius 16. This applies to the 150 section frames in the Design file plus the Booking Panel, Store Map Card and Opening Hours List.
  - Inner items (service, review, award and FAQ cards, time slots) keep a light Grey 2 border.
- **Calendar:** a white card with a soft shadow (0/1/6, 10%) instead of a grey border. Available days use the Soft Grey Back fill with blue numbers, like the wireframe.
- **Time slots:** radius 8, Grey 2 border.
- **Section labels:** "BOOK ONLINE", "MEET THE TEAM" and so on are now Header/H5 in capitals (uppercase characters, so the CC style stays linked). Desktop section titles are Header/H2 (24). This applies to Store Section Header, Booking Panel, Reviews Summary and Store Map Card.
- **Kept from CC:** the "Request a callback" button stays the CC Secondary button. The wireframe's light-blue tinted button isn't in the CC Button set.
- **Applied after the publish (2026-11-25):** the Design-file instances are updated to latest:
  - 135 Store Section Header, 20 Booking Panel, 4 Booking Modal, 15 Reviews Summary, 15 Store Map Card, 17 Opening Hours List;
  - 8 Store Map Pin, 6 Location Button, 6 Location Notice, 2 Sticky CTA Bar.
  - All overlines are already capitals.
  - 56 calendar days in the Design file had old blank-fill overrides and now match the component (day 8 solid blue, available days soft grey).
  - Checked on screen: desktop scrolled mock and mobile Store Details.
  - At the user's request, the shared CC Breadcrumbs Module (14), Trophy (30) and CheckCircle (90) instances were also updated to latest. 31 of them sit in the "Landing - LATEST" wireframe section.

## Use my location: feedback in the field and button (2026-11-26)
- **No boxes.** The notice boxes were removed, and the popover and toast options were dropped.

| State | Search field | Location button | Extra |
|---|---|---|---|
| Locating | "Finding your location…" | "Locating…" with a spinner | — |
| Located | Location Search Bar State=Located: "Current location" in blue with the location arrow; ✕ clears it, and typing replaces it | "My location" | Count reads "N stores near you" |
| Blocked | — | Location Button State=Off: grey "Location off"; tapping it tries again | Location Notice: one line with the Info icon, in Native Alerts/Error (#de4343). Sits right under the search; clears on typing or searching |

- **Applied to:** the live link, the Style Guide (the notice's Locating and Success variants were removed), and the six "Use my location" screens in the Design file.

## Find us map like carpetcourt.com.au (2026-11-26)
- **Live link:** a real Google map (free embed, no API key).
  - Map / Satellite buttons sit top-left and a full-screen button top-right.
  - A "Review us on Google" badge sits bottom-right and links to the store's Google reviews.
  - Our Store Map Pin (Selected, with the store name) sits on the store until the visitor clicks the map. The embed can't show a custom pin, so Google's own pin takes over once the map is live.
- **Style Guide Store Map Card:** the map is 300 tall on desktop and 260 on mobile, with radius 12 and a soft shadow. It has the same controls and badge, and the "Google" wordmark is in Brother 1816 in Google's colours.
- **Design file:** 10 visible cards updated, with map images kept. The hidden booking screens were left alone.

## Store Locator map view: Google map + Close map (2026-11-26)
- **Base map.** A real Google map (free embed), not clickable itself, sits under our own clickable Store Map Pins.
  - The pins are on each store's real town (Web Mercator from the map centre and zoom).
  - Desktop: zoom 10 (9 when the column is under 700 px), centred -32.86, 151.84.
  - Mobile: zoom 8, centred further south (-33.12) so every pin sits above the selected-store bar.
- **Controls.** These match the Find us map: Map / Satellite top-left, full screen top-right, and on desktop zoom +/− under full screen. Mobile has no zoom buttons (pinch).
- **Toggle.** In map view the button reads "Close map ✕" (it was "List view"). It returns to the list.
- **Applied to:** the live link and the Design file. Both map-view screens and both "Map moved" mocks have the Google map image, 7 pins on real towns, the controls and "Close map".
  - The mobile "Map moved" mock is zoomed out one step so "Search this area" doesn't cover any pins.
  - The Style Guide was not changed, at the user's request.

## Client feedback round (Figma comments 27 Nov, done 2026-12-01)
| Comment | Behaviour now |
|---|---|
| "Soonest available" can't be the default sort (not every store takes appointments) | The default sort is **Top rated**, and the pills read Top rated · Nearest · Soonest available. With Soonest available, stores that take bookings come first by first free time, then the rest by distance. |
| Next free measure only where the store has a calendar | **Calendar** stores show "Next free measure" + "Book this time". **No calendar**: "Free measure · Call the store to book" with "Call store" (tel:) and "View store page". The map bar shows "Call store" instead of "Book now". |
| Coming soon + Temporarily closed statuses | **Coming soon** (Primary Blue, "Coming soon · opening Feb 2027"): no rating ("New store") and no booking. **Temporarily closed** (grey Text 60, "Temporarily closed · reopens 12 Jan"): no booking. Both show only "View store page". |
| Desktop map view: text cards, not photo cards | The map view list uses the **Store Row Card**: thumbnail, name, km, address, rating · status, service tags, and booking on the right. The photo grid card stays for the list view. |
| Mobile map is tricky and annoying | **No map on mobile.** The "Map view" button is gone and `#/map` on a phone opens the list. Directions live on the store page ("Find us" + Get directions). |

- Sample data: Raymond Terrace has no calendar, Kotara is temporarily closed and Belmont is coming soon.
- Style Guide:
  - New **Store Status** component: Open / Closed / Coming soon / Temporarily closed, each in Default and Small.
  - **Store Card** has a new Booking property: Calendar / Call / None.
  - New **Store Row Card** component: State × Booking.
  - **Results Header**: Top rated is first and selected.
- Design file (updated 2026-12-01, the user asked not to hide screens):
  - The two mobile map screens are visible again with their map canvas and "Close map" button hidden. The mobile "Map view" buttons are hidden.
  - Top rated is selected in every sort chip and in the filter sheet.
  - The cards follow after the Style Guide is published.
- Mobile map replacement is still open. Ideas proposed: "Directions" on each card, "Show on map" opening a full-screen map on request, a static mini map on the selected card, or a full-screen map mode with a card carousel.
- **Decided 2026-12-02 (May):**
  - **Desktop:** the text **Store Row Card** on every screen, in the list and the map view. The photo grid and the card options were removed from the live link. In the Design file, 82 desktop cards on 15 screens were replaced with Store Row Card instances, and the card lists now stack vertically.
  - **Mobile cards:** they stay as they were.
  - **Mobile map:** option A. Every mobile card has a link that opens Google Maps directions in the Maps app: "Get directions" on the featured card, "Directions" on compact cards. There is still no in-page map.
  - **Style Guide:**
    - Store Card mobile variants have the Directions links.
    - Store Card Skeleton has a new "Device=Desktop Row" variant.
    - The orphan "Open status" text property was removed from Store Card.
    - Both components were published on 2026-12-02 and applied to the Design file:
      - All 91 mobile Store Cards are on the new version with Directions links. Raymond Terrace is Call, Kotara is Temporarily closed, Belmont is Coming soon with no rating, and Charlestown is Closed.
      - The "My store action" link inside the cards is hidden for now; it isn't on the live link yet.
      - The four desktop loading skeletons use the "Desktop Row" variant.
- (Earlier, now removed) Card options A–E were on the live link as a prototype switcher ("Card options" above the results, or `?card=a|b|c|d|e|row`) so May can pick one. The client doesn't see a choice.

## Store card option C and bigger text (2026-11-26)
- **Decision:** the user chose card option C (photo grid) after comparing options live. Options A, B, D and E were removed.
- **Desktop Store Card (458 wide):**
  - Photo 16:10 on top, then the name and distance, the address (14px), and the open status. Status is green with a dot, or red for "Closed…" set as an instance override. A compact single-star rating follows.
  - The footer has "Next free measure" with the time (H4), then View store page and Book this time side by side.
  - Service tags are hidden by default.
- **Store lists:** "Store Results Cards" are now wrap grids, 3 columns at 1408 and 2 in map view at 830.
- **Store Card Skeleton (desktop):** the same card shape.
- **Mobile Store Card:** unchanged.
- **Bigger text:** Location Notice, FAQ Item and Opening Hours List text went from 12px to 14px (Header/H5 for medium, Paragraph Small Reg 14 for regular). The same applies on the live link.
- **Applied to:** the Style Guide, the Design file (173 cards with photos kept, 8 Closed stores in red, 40 stale text overrides reset) and the live link.

## Booking and callback screens hidden (2026-11-26, user)
- The user hid every screen for the booking steps and the request-a-callback flow (Your details, Confirmed, Callback, Callback sent and similar). Booking now opens the AI chat, so those flows aren't needed for now.
- They're hidden, not deleted, so they can come back. Leave them hidden and don't update or check them unless the user asks.

## Store Map Card pin (2026-11-26)
- The "Find us" map now uses the same **Store Map Pin** as the Store Locator, replacing the old "C" pin.
  - It's the Selected state (halo plus store label), labelled "South Melbourne".
  - Desktop uses the desktop pin (97px), mobile the mobile pin (76px).
  - The pin is centred in the map.
  - Applied after publish: 15 Store Map Card instances, with map images kept. The same update also brought in the user's Store Section Header (132, +4px), Search Suggestions (4, +6px) and Sticky CTA Bar (2) edits.

## Booking Panel grouping like the wireframe (2026-11-26)
- **The user's rule:** follow CC for fonts, colours and style, but follow the wireframe for how sections are grouped and laid out.
- **Change:** in the Pick a date and Pick a time steps (desktop and mobile), the calendar, the times (label and slots), Continue and the small note now sit together in one inner **Booking card**.
  - The card is white with a soft shadow, radius 12, padding 16 on desktop and 12 on mobile.
  - "Rather we called you?" and Request a callback stay outside the card, below the divider, as in the wireframe.
  - The calendar inside the card no longer has its own shadow or padding.
- The other steps (Your details, Confirmed, Callback) weren't in the wireframe screenshots and are unchanged.
- **Applied 2026-11-26 after publish:** Booking Panel (20), Video Card (45), Video Modal (2), plus the user's own Search Suggestions (4) and Results Message (4) edits.
  - All booking panels show the inner card, and their selected days and times survived the update.
  - The full-screen and exit buttons were checked on desktop and mobile.

## Video full-screen controls (2026-11-26)
- **Inline video ("Why us", Video Card Size=Feature, desktop and mobile):**
  - The video plays in place.
  - A **Full screen button** sits at the bottom right of the thumbnail, inset 12. It's a 40px dark circle like the play button, with a white CC CornersOut (Bold) icon.
  - It opens the Video Modal.
- **Video Modal (full screen, desktop and mobile):**
  - An **Exit full screen button** at the bottom right of the player uses the CC CornersIn icon (desktop 44px inset 16, mobile 40px inset 12). It returns to the small inline player and keeps playing.
  - The top-right X still closes the video.
- **Video Card Size=Compact** ("Take a look inside" on Meet the team) is unchanged: tapping it opens the modal directly.

## Filter Sheet at real phone height (2026-11-26)
- **Problem:** the client may ask how the filter sheet behaves on a real phone. The mock sat on a 3,168px-tall page, but a phone shows about 812px: 642px of page between Safari's top bar (94) and bottom bar (76).
- **Component change (Filter Sheet):**
  - A fixed 600px bottom sheet.
  - The handle and "Filters" title stay at the top, and the "Clear all" / "Show N stores" footer stays at the bottom with a soft upward shadow.
  - Only the filter list scrolls: clip plus vertical overflow, so it scrolls in the prototype.
  - A thin Grey 3 scroll indicator (3×220) on the right shows there's more. The next group title ("State") peeks above the footer as a second cue.
- **New screen:** "Mock - Mobile - Filters sheet open (real phone height 812)", beside the original Filters screen. The original long screen is kept.
  - The Browser Footer is pinned at the bottom (y 736).
  - The scrim covers only the page area (94 → 736).
  - The sheet sits from 136 to 736, leaving a strip of dimmed page visible above it.

## Mobile browser header (2026-11-26)
- On all 26 mobile screens built with the design system, the grey wireframe "Mobile Header" placeholder is replaced by the CC Style Guide **Mobile Browser (State=Header)** component.
  - It shows a real status bar (12:00, wifi, battery) and the Safari address bar reading "carpetcourt.com.au".
  - The LATEST wireframe sections are untouched.
- **Address text:** the component's text used "SF Pro Text", which isn't installed, so the address is set in Brother 1816 Regular 17.
- **Height:** the new header is 23px taller than the placeholder (94 vs 71). Overlays tied to page content moved down 23px: the Filter Sheet, and Search Suggestions under the search bar.
- **Scrims:** they now start below the browser header and stop above the Browser Footer. Browser chrome isn't dimmed by a page overlay.

## Design rules
- Use CC Style Guide variables and text styles only: no PIMS styles, no Plus Jakarta Sans.
- Reuse existing components: Button, Search Bar, Text Input, Checkbox, Tag, Operating Hours, Phone Number Button, Breadcrumbs, Navigation Bar, Footer.
- Design every state, not just the default: default, hover/focus, selected, loading, empty, error.
- Touch targets are at least 44px on mobile.
- Never lose typed input: search text, filters and booking details survive errors and going back.

## Open questions (for the designer)
1. What do "ON" / "OFF" mean in the Landing frame names? Which of the two mobile frames is the target?
2. The mobile Landing sub-nav has "Services" twice. I assumed the order: Book, Team, Promotions, Services, Why us, Reviews, Areas, Socials, FAQs, Visit.
3. ~~Does "Book this time" on the Locator open a modal?~~ Answered 2026-11-26: no. It opens the AI chat (old flow).
4. Is there a "Make this my store" action on Store Details? It's not in the wireframe, but the header has a store selector.
5. Wireframe copy issues:
   - "What we're recognised ror" (typo).
   - "What's on at Nelson Bay" appears on the South Melbourne page.
   - "Two fields after this" — I assumed name + mobile.
6. Does the real map use a specific provider? This affects the pin, popup and "Search this area" styling.
7. Final filter lists: Services, State, Weekends.

## Verification
| Area | Components built | Screens built | Checked |
|---|---|---|---|
| Locator filters + location | yes | yes (10 mock-ups) | screenshots |
| Locator search/loading/empty/booking | yes | after library publish | component screenshots |
| Store Details content + booking | yes | after library publish | component screenshots |

## Entry points: how people reach a store page
Decided 3 Dec 2026: the prototype starts on a home page like staging.carpetcourt.com.au. The header's "Find your local store" opens the Find a store page directly. The staging dropdown is not used.

| Page | Address | Job |
|---|---|---|
| Home | `#/` | Quick copy of the staging home page, so the client can see where the entry point sits. |
| Find a store | `#/stores`, `#/stores/map` (desktop only) | Discover and compare stores: search, filters, list and map. |
| Store page | `#/store/<id>` | Everything about one store. |

| Scenario | Behaviour |
|---|---|
| First visit (no store saved) | Desktop: the header (next to Room Visualiser) reads "Find your local store". Mobile: nothing under the header. "Find your local store" is a card in the burger menu (3 Dec 2026, same as carpetcourt.com.au). |
| Mobile menu (burger) | The burger turns into ✕ and the menu opens from the left under the header. It holds: Book a free consultation, product search, the store card, Room Visualiser, then Carpet ▾ / Flooring ▾ / Curtains & Blinds / Rugs ▾ / Promotions / Commercial Flooring / Blog, then Call 1300 CARPET. The page behind doesn't scroll. Closes on ✕, Esc (focus back on the burger), a tap outside (that tap does nothing else), opening a page, or widening to desktop. Product search isn't in the prototype; submitting it shows a toast. |
| Click "Find your local store" | Opens the Find a store page. On that page the header link turns blue. |
| Other ways in | Home page "200 stores" text has a "Find your local store" link. Footer "Store Locator". Store page breadcrumb "Find a store" and "All stores". |
| Set as my store (cards) | One pill control. Desktop: next to the store name on every card. Mobile: on the photo of the open card. Map bar and store page: same pill. Off: outline pill "Set as my store". On: soft blue pill "My store ✕" (not solid blue, so it never competes with Book this time). Browsing, selecting a card or tapping a pin never sets it. |
| Remove a saved store | The ✕ in the "My store" pill, or "Remove my store" in the header menu. The header goes back to "Find your local store", and a toast says "<store> is no longer your store" with Undo (6 seconds). |
| Store saved (header) | One control: the store name with a chevron. It opens a small menu: View store page, Find another store, Remove my store. Closes on Esc (focus back on the name), outside click or opening a page. Mobile: the burger menu's store card shows the store name only (no "My store" label; screen readers hear "My store: <name>"). Tapping it opens the same 3 options inline. After Remove, the menu stays open, the card reads "Find your local store" again and a toast offers Undo. |
| Desktop store cards | Hover: blue border. Click anywhere on the card (list view): opens the store page; the pill and buttons keep their own action. Map view: click selects the store on the map (blue border stays). |
| Saving a store is optional | Nobody has to pick one. Without a saved store the header always reads "Find your local store". |
| Logo | Back to the home page. |
| Old links | `#/map` opens `#/stores/map`. |
| Come back later | My store is saved on the device (and would be saved to the account when signed in). |

Live since 3 Dec 2026 (merged to main).

Figma (Style Guide section "Store Selector - header picker + My store", 3 Dec 2026):
- **My Store Pill** (was My Store Action, same component, so instances update): State = Set / Set hover / My store. The My store state is the soft blue pill (#d8edff fill, #1f5f99 text; no brand variable for this tint yet) with an ✕.
- **Store Row Card** and **Store Card (desktop)**: the pill sits in the name row. **Store Card (mobile, Selected)**: the pill sits top-left on the photo. The old row under the buttons is gone. **Selected Store Bar** shows the pill under the address.
- **My Store Strip** (mobile): None reads "Find your local store". New State = Open (caret up).
- New **My Store Menu** (Desktop 260 / Mobile 359): View store page, Find another store, Remove my store.
- New **Toast** (Desktop/Mobile × Message/Undo).
- **My Store Badge** and **Store Picker** were deleted on 3 Dec 2026 with May's OK. The section is now "Store Selector - My store (entry points)".

Design file (published and applied 3 Dec 2026):
- 273 Store Card, Store Row Card, Selected Store Bar, pill and strip instances were swapped to the latest version. The LATEST wireframe sections were not touched.
- In "Entry points - mock-ups":
  - Row 1 (desktop): No store saved, Store saved, Header menu open, Store removed (toast with Undo), then the Store page not / is My store.
  - Row 2 (mobile): the same flow and order.
  - The store pages use the pill and "Home / Find a store". "Change store" and the old button are hidden.
  - The old header-picker screens were deleted on 3 Dec 2026 with May's OK.
- Mobile menu (3 Dec 2026):
  - The strip under the mobile header is removed from every mobile screen.
  - Row 2 now shows the burger menu open, in 4 states: no store saved, store saved (name only), My store options, and store removed (toast with Undo).
  - The menu follows the Style Guide's Sticky Nav (Mobile, Open) layout. It's drawn as frames, because Sticky Nav and its parts (Button, Search Bar, Store Selector, Mobile Menu Dropdown Trigger) don't appear in the library even after publishing.
  - If Sticky Nav is published later, swap the frames for it.
- The mobile search area has even spacing (8 / 12) and 44px controls on all 18 mobile locator screens.

## Store Locator landing page (#2391, Matt's feedback 17–18 Dec 2026)
Matt: the entry point is underdone. "Find your local store" becomes a click-through to a landing page (his mock: Figma `RVmDN652myUir0RtXjAIEL`, node `27825:614`), and the landing page leads into Find a store (#1528). The mock is the starting point; the page uses the store pages' CC Style Guide look (Brother 1816, Primary Blue, white and light grey, no navy).

| Page | Address | Job |
|---|---|---|
| Store Locator (landing) | `#/store-locator` | The front door: say why a local store is worth a visit, and get people into Find a store with a suburb, a postcode, their location or a state. |
| Find a store, by state | `#/stores?state=NSW` | Every store in that state (no 50 km limit), the State filter set to that state. |
| Find a store, searched | `#/stores?q=Bondi` (already there) | As before. |
| Find a store, my location | `#/stores?loc=1` (already there) | As before. |

What the page has (top to bottom): overline "Store locator", H1 "Find your local store", a short intro; the search ("Where are you shopping from?", suburb or postcode field, Find stores, Use my location and the privacy line); "Or browse stores by state" chips (NSW, VIC, QLD, WA, SA, TAS, ACT, NT); the map panel; "Why visit your local store?" with three cards (See it in person, Free measure and quote, Local expert advice); the "Can't get to a store?" band (Book a free consultation opens the AI chat as everywhere else; Use the Room Visualiser).

| Scenario | Behaviour |
|---|---|
| Ways in | Header "Find your local store" (desktop), the burger menu's "Find your local store" card (phones), the home page link, footer "Use the Store Locator" and "Store Locator". With a store saved, the header name still opens its menu; "Find another store" in that menu goes straight to Find a store (the person has been through the front door already). On the landing page and in Find a store the header link is blue. |
| First visit | Nothing is pre-filled, no state is picked. The map shows Australia with every store as a small white Store Map Pin, and the card says "Your nearest stores will show here". No location prompt until the person asks for it. |
| Types a suburb or postcode | Suggestions open under the field from 3 letters or 2 digits (same list and look as Find a store; arrows, Enter and Esc work). Picking one opens Find a store with that search. On focus with an empty field: recent searches, if any. |
| Find stores with a known suburb or postcode | Opens Find a store with that search (`?q=`). The field keeps the text for when they come back. |
| Find stores with an empty field | Stays on the page. Red line under the field: "Enter a suburb or postcode to find stores near you." Focus goes to the field. The line goes as soon as they type. |
| Unknown suburb or postcode | Stays on the page, keeps the text. "We couldn't find "Bondy". Check the spelling, or try a postcode." If some suburbs come close, they show as "Did you mean" chips that open Find a store. Never an empty results page. |
| Known suburb, no store within 50 km | Opens Find a store, which already says so and names the nearest store. |
| Use my location | The Location Button reads "Locating…" with a spinner and the field reads "Finding your location…". Allowed: opens Find a store with "My location" (`?loc=1`). |
| Location slow | After 4 seconds a quiet line: "Still looking. You can type your suburb or postcode instead." After 10 seconds it gives up: "We couldn't find your location. Type your suburb or postcode instead." Focus is not moved. |
| Location blocked | "Location is off. Allow it in your browser, or type your suburb or postcode." The Location Button reads "Location off" (screen readers: "Location off. Try again"). Focus is not moved. |
| Starts typing while locating | The typing wins: a late location answer is ignored, so the page never jumps away while they type. |
| Picks a state chip | Opens Find a store with every store in that state (Top rated first, as the default sort). The count reads "76 stores in NSW · distance from Sydney" because km are measured from the state's capital. The State filter shows the state, so they can change or clear it. A new search or "Use my location" there drops that state filter. |
| Back from Find a store | Browser Back returns to the landing page with the typed text still in the field and the last state chip outlined in blue (picked state). Refreshing either page keeps its state. |
| Map panel after a search | Once they've searched this session (or have a saved store), the map centres there: the nearest store is the Selected Store Map Pin (Carpet Court blue pin with its name), the next two are white pins. The card lists the 3 with distance, today's hours and "View store page", plus "See all stores near Bondi". |
| Room Visualiser | Not part of this prototype: a toast says so (no page jump). |
| Phones (under 1024px) | One column: intro, search card, state chips (4 + 4), map panel (300px tall), the three cards stacked, then the band with full-width buttons. Under 768px: field and Find stores full width, then Use my location and the privacy line. No sideways scrolling at 320px. |
| Tablet 768 | Same one-column order; the cards sit icon-left in one column, so text lines stay readable. |
| Keyboard and screen reader | The field is a combobox with a listbox; errors are tied to the field (`aria-describedby`) and read out (`role="alert"`); the state chips are links with "Stores in New South Wales" names; the map is decorative, the store list in its card is real links. |

Prototype menu: "Store Locator landing" jumps to the page, empty search, unknown suburb, location slow and location blocked.

**CC Style Guide pass (May, 22 Dec 2026).** May: the buttons, colours and icons must follow the Style Guide (Figma `YHQ7wXojE9Xgpv5bgX8gEC`). Matt's mock is the layout; every piece is now a Style Guide component:
- **Buttons:** Button component. Primary hover is Blue Hover #66A0D6 (not darker), Secondary is Cool Grey with a 2px edge on hover and Grey Light when pressed, 44px / 16px on desktop and 38px / 14px on phones. No blue-outline buttons (that style isn't in the Style Guide). "Book a free consultation" is Primary with Arrow Right; "Use the Room Visualiser" is Secondary with Visualiser 1. "View store page" and "See all stores near …" in the map card are Text Buttons (black, underline on hover).
- **Search:** Location Search Bar (48px desktop, 44px phones, 2px blue when focused) in a white search card, as the wireframe (Grey 2 edge on the field, because Grey 1 doesn't show on white). "Use my location" is the Location Button (Default / Loading / Off), under the field with the privacy line as the wireframe, labelled on phones too; same words as Find a store (Matt's mock said "Use my current location"). Errors and location hints are the Location Notice (Info icon + one red line).
- **States:** Filter Chip, Type = Option (14px Regular; 12px on phones; picked = 2px blue edge, blue text).
- **Headings:** Store Section Header (blue Bold overline, sentence-case title 32/40, 26/34 on phones) and the Store Hero title size for the H1. Matt's mock used capitals; the Style Guide doesn't. **Decided (May, 22 Dec 2026): keep sentence case.**
- **Cards:** "Why visit" cards are Award Cards (white, 12px corners, Grey 1 edge, 52px icon circle in Primary Blue at 8%, icon left on phones). Icons are the CC icon set: In Store, Consultation (set square = measure), Comments, in Primary Blue.
- **Map:** Store Map Pin (white Default pins, Carpet Court blue Selected pin with label). The dots and numbered pins are gone. Since 23 Dec (May) the map looks and works like the Find a store map: Map / Satellite at the top left, full screen at the top right, + and − under it (hidden on phones and tablets, as in the finder). Google's own "Open in Maps", satellite thumbnail and bottom bar sit outside the view. + and − step from the fitted zoom around the same centre, and a new search or location starts at the fitted zoom again. Map or Satellite stays as picked. Full screen shows the map with the card over it.
- **Colours:** only Style Guide colours and the store pages' Primary Blue at 8% (#F0F5FB); the #D8EDFF tint is gone.
- **Sections (May, 22 Dec, from the #2391 wireframe):** the hero is its own full-width section on Grey 1 (#F5F5F5) with the search in a white card (12px corners, Shadow Medium); "Why visit your local store?" is a white section (cards with a Grey 2 edge so they show on white); "Can't get to a store?" is a Grey 1 card (16px corners) on the white section (May, 22 Dec: card style instead of a full-width band). No overline above "Why visit" (the wireframe has none).
- Still not Style Guide: the shared `.btn` hover in styles.css (darker blue) and the finder's chips (Medium weight) are used by the other store pages; the landing page overrides them inside `.lp` only.

**Not done yet:** Figma (comes later, only when May asks). The Sticky Nav from #1792 (on its own branch) also has a "Find your local store" link; the landing branch points every header "Find your local store" link at the landing page, so it picks that one up after the merge.


## Principles
- Never lose input: the typed search survives closing suggestions, errors and refreshes.
- Clear state at a glance: selected chips, cards and pins are blue, and counts are always visible.
- Every dead end has a way out: Clear filters, Search another suburb, Try again, Change.
- Keyboard and screen reader: combobox and listbox roles, focus returns after dialogs close, Esc closes, and focus stays inside modal dialogs.

## Store page and map polish (3 Dec 2026, May's review)
| Item | Change |
|---|---|
| "All stores" link in the hero | Removed (desktop and mobile). Breadcrumb "Find a store" and the header still lead back. |
| "Set as my store" pill | Now sits in a chip row with "Locally owned since 2001" (both 28px pills), so it doesn't stand alone under the address. |
| Hours link | "View full hours" on desktop, "Full hours" on mobile. |
| Calendar arrows | Previous month points left, next month points right (the previous arrow pointed right in October). Grey when disabled. |
| Hero image (desktop) | 494×349 → 560×396. |
| Award and service cards | Title 12 → 16px, subtitle 12 → 14px, padding 14/16. |
| Video modal | Close and exit-full-screen buttons are 36px circles. The icons are 13px glyphs, which reads like a 20px icon (the SVGs have no padding). The tap area stays 44px. |
| Locator map pins | Other stores are grey (grey pin, grey border; blue border on hover). The selected store stays the big blue pin, so it's clear which one you're looking at. |

Figma (3 Dec 2026): Style Guide updated and published (Store Map Pin default = grey, Award Card / Service Item 16/14 text, Video Modal 36px buttons). In the Design file, 182 instances were updated, the 4 entry store pages have the badge + pill chip row with no "All stores", and the visible desktop store heroes use a 560x396 image.

## Real store data (ticket 1528, 4 Dec 2026)
- **Source:** all 201 stores come from staging.carpetcourt.com.au/stores, which matches production. Name, street, suburb, state, postcode, phone, weekly hours, map location and store photo are real.
- **Photos:** 190 stores have their staging photo, resized to 560px JPEG in `assets/img/stores/` (6.6 MB). The 11 stores without a photo on staging show a grey box with a store icon.
- **Sample only (staging has none of these):** star ratings and review counts, services, "Next free measure" times and which stores take online bookings. They're generated the same way every time from the store id. About 15% of stores show "Call the store to book".
- **Distances:** distances are real, measured from the searched suburb or postcode.
  - Before any search, the prototype assumes the visitor is in Melbourne CBD.
  - "Use my location" assumes the same spot.
  - The list shows stores within 50 km.
- **Search:** every store suburb and postcode can be searched, plus the capital cities, Parramatta, Alice Springs and Broome.
  - With no store within 50 km, the message names the nearest store and its distance.
  - With an unknown place, it asks to check the spelling.
- **Map:** it centres and zooms to fit the stores in the list.
- **Open / closed:** worked out from today's real hours, for example "Open till 5pm" or "Closed · opens 9am tomorrow".
- **Coming soon / Temporarily closed:** removed from the data, because no real store has those statuses. The styles are still in the CSS and the Style Guide.
- **To refresh the data:**
  1. `curl -A "Mozilla/5.0" https://staging.carpetcourt.com.au/stores > stores.html`
  2. `node tools/extract-stores.mjs stores.html stores.json`
  3. Download each `img` URL. Staging serves WebP files under .jpg names, so convert them with Windows imaging (WPF BitmapDecoder); System.Drawing can't read WebP. Save as `assets/img/stores/<id>.jpg`, 560px wide, quality 78.
  4. `node tools/build-stores-js.mjs stores.json assets/img/stores stores.js`
- The Store Details page (ticket 1792) still uses its sample content. It only takes the name and address from the real store.

## Real store-page content (ticket 1792, 4 Dec 2026)
Each store page (`#/store/<id>`) now shows that store's real content from its staging page (staging.carpetcourt.com.au/stores/<state>/<store>), stored in `details.js`.

| Section | Now | Still sample |
|---|---|---|
| Header | Real intro text, address, today's real hours and a real gallery photo. The 4 stores with no intro get the standard Carpet Court sentence. | "Locally owned since 2001", star rating |
| Opening hours (popover + Visit) | Real week with today highlighted, and "Open today · closes …" or "Closed today · opens …". | Note about public holidays |
| Team | The store's own "Meet our team" paragraph, and a real store photo as the video thumbnail. | Team names and photos |
| Services | The store's real list, e.g. Carpet, Timber, Hybrid, Laminate, Vinyl, Curtains & Blinds, Rugs, Wall Panels, Qantas Points. Names only, as on staging. | |
| Service areas | Real suburbs. The first 24 are shown, then "+ N more". The section and its tab are hidden for the 5 stores with none. | Area map image |
| Photo grid (Socials) | Up to 8 real gallery photos. Stores with fewer than 4 photos keep the sample tiles. | |
| FAQs | The store's real questions and answers (bullet lists kept). The 24 stores without FAQs keep the 4 sample ones. | |
| Visit + Find us map | Real storefront photo, address, phone and hours. The map uses the store's real coordinates. | |
| Awards, Promotions, Reviews, Why us, videos | Not changed. Promotions on staging are network banners loaded separately. | All |

- **Gallery photos:** 487 photos (up to 8 per store), resized to 720px in `assets/img/gallery/` (24.7 MB).
- **Store cards:** the 11 stores with no list photo now use their first gallery photo, so every store card has a photo.
- **To refresh:**
  1. Download each store page (the `url` in stores.json, with staging's host).
  2. `node tools/extract-store-pages.mjs <folder> details.json`
  3. Download each `gallery` image and resize it to 720px with Windows imaging.
  4. Rebuild `details.js`: about text, services, photos count, FAQs, and areas (first 60).

### Real photos only (May, 4 Dec 2026)
Rule: no generated or stock images on store pages. Only each store's own staging photos, or a neutral placeholder.

| Place | Now |
|---|---|
| Team | 4 placeholder profiles (grey circle, person icon), "Team member" + role. No photos or made-up names. |
| Videos (Take a look inside, Why us, FAQ, full-screen) | Thumbnails use the store's photos (2nd, 3rd and 4th, cycling if the store has fewer). Dark placeholder if it has none. |
| Promotions | The 3 cards use the store's photos (5th to 7th, cycling). Placeholder if it has none. |
| Photo grid (Socials) | The store's own photos, then grey placeholders for the empty spots. Nothing is repeated or invented. |
| Service areas map | A real Google map of the store's area (zoom 11), replacing the stock beach photo. |
| Hero / Visit fallback | Placeholder (every store currently has at least one photo). |
| Wording | Removed the made-up staff names (Todd, Maayan, Kianne, Shaun) from reviews, booking, callback and chat. |

The grey hero background shapes (d-hero-sections.png) are a design background, not a photo, so they stay.

### Figma synced with the real data (4 Dec 2026)
- **Locator screens (all 4 locator sections):**
  - Cards show the real Melbourne list with real photos, ratings, services and earliest times: Eltham, Craigieburn, Moorabbin, South Melbourne, Abbotsford, then Brighton and Preston on mobile.
  - Two example cards show the extra states (May chose neutral names): "Example Carpet Court" (Temporarily closed) and "New Example Carpet Court" (Coming soon), with grey photo boxes.
  - Search screens use 3000 (Melbourne) and "23 stores within 50 km".
  - The desktop map is a real Google map of Melbourne with pins at the real stores. The example cards have no pins.
- **Store Details screens (South Melbourne):**
  - Real team intro, 9 real services, 11 real areas + "+ 24 more", 2 real FAQs, real hours and phone (03) 9699 1066.
  - All photos are South Melbourne's own staging photos.
  - The team are placeholder profiles, and the area map is a real Google map.
  - The made-up staff names are gone.

## Mobile "See on map" (8 Dec 2026, Vic's Figma comment)
- **Why:** Vic: removing the map entirely isn't the answer; at minimum offer a "see it on a map" view that can link to Google Maps (seeing where a store is, which is different to getting directions).
- **What changed:** mobile store cards (open and compact) now say **"See on map"** with a pin icon, instead of "Get directions" / "Directions".
- **Two options to compare.** Switch between them in the Prototype menu, under Mobile "See on map".

| Option | What happens |
|---|---|
| **1. Map inside the site (default)** | A full-screen map opens over the page, with the store's pin (Google embed, zoom 15).<br>Top bar: ✕ and the store name.<br>Bottom card: name, km, address and open status, plus **Get directions** (Google Maps directions) and **View store page**.<br>It closes with ✕ or Esc, and focus goes back to the link. The page behind doesn't scroll, and the visitor stays on CCA. |
| **2. Open Google Maps** | The link opens Google Maps at the store (the Maps app on a phone) in a new tab. Directions are one tap away there. |

- Desktop is unchanged: it keeps the full map view.

Figma (8 Dec 2026): the Style Guide Store Card (mobile) link now reads "See on map" with a pin icon. It needs publishing, then the Design-file cards get updated. New Design-file section "Mobile - See on map (Option 1 / Option 2)" holds 3 screens: the list with the new link; Option 1, a full-screen map inside the site with the store card and Get directions / View store page; and Option 2, the Google Maps page it opens.

### Option 1 updated (8 Dec 2026): same map as desktop
- "See on map" opens a **full-screen map of all the stores in the list**. It uses the same design as the desktop map view: grey pins for other stores, a big blue pin with a label for the chosen store, Map / Satellite and full screen.
- The tapped store is selected. Its bar at the bottom shows name, km, address, Set as my store, View store page, and Book now (or Call store). The ✕ on the bar deselects.
- **Tap another pin:** the selected store and its bar change, the same as on desktop. Drag to move the map.
- **Close (✕ top left, or Esc):** you're back on the list, and the store chosen on the map is now the open card, scrolled into view and focused. If it was below "Show more", the full list opens.
- The top bar reads "Map" plus the count, e.g. "23 stores within 50 km".

### Directions from the selected store bar (9 Dec 2026)
- The selected store bar (desktop map view and mobile Option 1, same component) now makes the **address itself the link**: "18.7 km · 2/23 Susan Street, Eltham ↗", in blue and underlined, with an open-in-new icon.
- Tapping it opens Google Maps in a new tab with the route to that store already set (`maps/dir/?api=1&destination=<store name, street, suburb>`).
- **Set as my store is removed from the bar.** The store card already has it, so the bar stays simple: name, km and address, then View store page and Book now.
- The address wraps instead of being cut off when the bar is narrow.
- **Desktop bar stays side by side** (pin badge, name and address, View store page and Book now, ✕), as before; only Set as my store is gone and the address is the link. The user asked to keep this layout (9 Dec 2026) after trying a stacked 440px bar. Fallback: when the map panel is under 560px wide (around a 1024px laptop) the bar stacks, because side by side leaves the name and address about 40px wide there. At 1440px the name and address may wrap to two lines each.
- It follows the selection: tap another pin and the link points at that store.
- Tried and dropped: a separate "Directions" line (too busy), Directions next to Set as my store, and an icon-only button next to ✕.

### Decision (9 Dec 2026): Option 1
- Going with **Option 1, the in-site map**. It keeps Book now and View store page one tap away, lets people compare nearby stores on one map, matches desktop, and still gives directions through the address link.
- Option 2 (open Google Maps) and the Prototype menu toggle are removed. "See on map" always opens the in-site map.

## Store Details, micro site look (ticket 1792, May, 16 Dec 2026)
**Rule:** the wireframe decides the section order, the wording and the two columns (booking stays sticky on the right). The micro site decides how it looks, so a store's page and its micro site feel like one design.

| Part | Before | Now |
|---|---|---|
| Hero | Text sat low on the left, 560px photo | Split like the micro site: text in the middle of the left half, the store's photo fills the right half to the edge (600px high). Name 56/64 Bold with the place in Primary Blue. Phone: photo first, then the text. |
| Store intro | Always full length (1 to 14 lines) | 18/28. More than 4 lines fold behind "Read more", so the buttons stay on screen. |
| Section headers | Grey label and 24px title, close together | Blue label (14 Bold, 1.5px tracking), 32/40 title, 32px before the content. |
| Meet the team | One wide paragraph, round photos, 14/12px names | Title left, the store's words right: first sentence leads (20/30 Medium), the rest is body (16/26). Portrait cards 4:5, name 18, role 16. Video row is bigger, on light blue. |
| Awards | 12–14px text | Icon in a light blue circle, title 18, text 16. |
| Promotions | Three photo cards with small text | The offer is the biggest thing on the card. One lead offer in blue ("30% off" at 64px), two beside it on light blue, each with "View offer" or "View plans". Same words as the wireframe. Phone: stacked, not swiped, so none is missed. |
| Reviews, Services | | Layout unchanged. Only the header and small text sizes follow the new scale. |
| Why us | Text and video at different heights | First sentence leads, then body. Text and video share one height; the caption sits on the video. |
| FAQs | 14px | Question 18/26, answer 16/26. First one open on arrival, as the wireframe. Bullet lists show one per line. |
| Visit us | Photo and text at different heights | One block: photo left, blue panel right (address, status, hours, buttons), so the heights always match. Days with the same hours share a row, as the wireframe. Today in Bold. |
| Booking panel | Month close to the weekdays, 10–12px text | Blue label, 24px above and below the weekdays, dates 14 in 36px circles (40 on phones), times 44px high. |
| Active tab | "Why us" lit up "Reviews" | Follows the order on the page. |

**Checked:** all 201 stores at 1440px (no overflow, text clears the breadcrumb, Visit heights match), every fifth store at 375px, plus 1024px and 1920px.

**Photo quality:** staging photos are 560 to 720px wide, so the hero photo is slightly soft on large screens. The real site needs photos at least 1400px wide.

**Figma (17 Dec 2026):** done. Style Guide components published; the 12 visible Store Details screens, the 4 store pages in Entry points and the Find a store cards (new pill) in the Design file use them. Not touched: LATEST wireframes, hidden screens, Micro Site screens. There's no screen yet for a team of more than 4 (the components exist). Text uses the Microsite styles plus 7 new "Store Pages/…" styles (Section Title, Lead, Offer, Offer Title). A few line heights in the prototype moved by 1 to 2px to match those styles. New components: Store Hero, Lead Text, Team Slide Nav, Store Visit Card. Team Member Card has Photo = Portrait / Compact for this page; Round stays for the micro site.

### Round 2 (May, 16 Dec 2026)
- **Second navigation (smart, May, 17 Dec):** a white bar under the hero (May's reference: Choices Flooring's blue bar). It sits 24px below the hero and doesn't overlap it. Not blue, because blue is kept for the main buttons. Tabs follow the page order (Reviews before Why us). Phone: the same bar, swipes sideways, starts with Book.

| What the visitor does | What the bar does |
|---|---|
| Scrolls without using the bar | Stays under the hero, as any other block. |
| Clicks a tab | The page moves to that section and the bar comes along, 12px from the top (8px on phones). The next section is one click away, with no scrolling back up. |
| Keeps scrolling after that | The bar stays at the top. The tab of the section on screen is Primary Black. |
| Scrolls back up to the hero | The bar is back under the hero and no tab is black. |
| Opens another store or page | Starts again under the hero. |
- **Team size:** up to 4 people sit in a row (2 × 2 on phones). More than 4: the row slides and shows part of the next person, with ‹ dots › under it. "See all 14 people" opens everyone in a compact grid, "Show fewer" closes it. Same rules as the micro site. Try 4, 7 and 14 in the Prototype menu.
- **Promotions:** Carpet Court's own category photos (from the staging home page) instead of the store's photos, because 130 of the 201 stores have only one photo and all three cards would look the same. Lead offer: large photo with a white card over it. The other two: large photo, then label, title and link. Replaces the dark photo cards and the blue block.
- **FAQ video:** kept because it's in the wireframe. The questions use the full width and the video is a row under them, labelled only "1-minute video" (May, 17 Dec: the client hasn't said what the video is about, so we don't describe it). **To ask the client:** what is the video?
- **Visit us:** very light blue panel (as "Take a look inside") instead of solid blue. Get directions is Primary, Call is Secondary.
- **Set as my store (updated 17 Dec, round 3):** a Tertiary button beside the store address (May's pick). Tertiary = the Style Guide's Button, Style "Text Button", Icon Left: black text, underline on hover, 16px (14px on phones), solid black map pin as in the My Store Pill. It wraps under the address when there's no room (always on phones). Once saved it reads "My store  Remove", with Undo in the toast. Tried and dropped: beside "Locally owned since 2001" (read as a label), under the main buttons with "Is this your local store?" (unclear wording, four buttons in one place), and a pill on the hero photo (nothing to do with the photo). The Find a store cards keep the pill. Checked on all 201 stores at 1440, 1024 and 375px.
- **Phone and tablet hero, simpler (May, 17 Dec):** "Set as my store" had its own line under the address and there was too much to read. Now: **Set as my store** sits opposite the breadcrumb, so it adds no line (saved: "My store ✕"); "Locally owned since 2001" is a plain blue label, not a pill; the intro shows 2 lines, then Read more; one star with the rating, and "Today 9:00 am – 5:00 pm ⌄" on the same line, where the whole text opens the hours; the three buttons are full width, one under the other, as before (May tried the last two side by side and preferred this). Same content as the wireframe. Desktop is unchanged. Checked on all 201 stores at 320, 360, 375, 768 and 1440px. **Figma:** done 17 Dec (Style Guide Store Hero, mobile variants, and the 5 mobile screens that show the hero).
- **Checked:** all 201 stores at 1440px and 375px, plus 1024px and 320px. Team of 4, 7 and 14. Set, Remove and Undo for My store.

## Store card actions (ticket 1528, Matt's feedback 17 Dec, Michael's comment 18 Dec 2026)
Not every store has an online calendar, so a card can't promise an earliest measure time. Every open store now gets the same three actions:
- **Book a consultation** (Primary, full width). Opens the AI chat, as "Book this time" did.
- **View store page** and **Contact this store** (Secondary, side by side under it). Contact this store opens the store page at **Visit us** (address, hours, Get directions, Call), landing straight there with no long scroll. When the store page gets the "Get in touch" section Matt asked for (stores without a calendar, #1792), this button should land there instead.
- **Removed:** "Earliest measure" and its date and time, "Free measure · Call the store to book", the "Call store" button on cards, and the "Soonest available" sort.
- **Map bar:** "Book now" / "Call store" becomes **Contact** (same target as Contact this store).
- **Coming soon / Temporarily closed:** unchanged, only View store page.
- **Phones:** the open card shows all three (the two secondaries side by side from about 340px wide, one under the other below that). Closed cards show only "See on map", as before; tapping the card opens it.
- **Wording:** sentence case, like the rest of the site ("Book a consultation", "Contact this store").
- **Checked:** 1440 (list and map view), 1024, 768, 375 and 320px. No text overflow, no sideways scroll, no console errors. Contact lands on Visit us. The chat opens with the store name. An old saved "Soonest" sort falls back to Top rated.
- **Desktop layout, option B (May, 21 Dec 2026):** the first version had a full-width Book a consultation and two outline buttons under it, and the blue button looked long and big. Now: **Book a consultation** is a Primary button only as wide as its text, with **View store page** (store icon) and **Contact this store** (phone icon) under it as Tertiary links (black text, underline on hover, 14px, 20px icons), all right-aligned. Matt's three actions are all still there, but only one competes for attention. In the narrow map view (under 1440px) they sit under the store details, aligned left, on one line when there's room. Also tried: A (three buttons in one row) and C (two rows of equal buttons).
- **Stacked (May, 21 Dec 2026):** the two links sit one under the other under Book a consultation, left edges lined up. The card stays the same height (146px at 1440), and in Figma the 830px row card fits "Set as my store" beside the name again.
- **Final desktop layout (May, 21 Dec 2026): three pill buttons, one under the other**, all 200px wide, 40px tall, 14px text: Book a consultation (Primary), View store page and Contact this store (Secondary). This replaces the text-link version above (May: "pill buttons like before but vertically"). Cards are 170px tall at 1440 (146 before). In the narrow map view the stack sits under the store details, aligned left.
- **Then (May, 21 Dec 2026): Contact this store is a Text Button** (Tertiary, phone icon, 14px), centred under the two pill buttons (Book a consultation, View store page). Cards are 154px tall at 1440. Same in the narrow map view, under the store details.
- **Phones (May, 22 Dec 2026):** the open card shows three full-width pills, one under the other: Book a consultation (blue), View store page and Contact this store (outline, no icon), all 40px, then See on map centred under them. Closed cards still show only See on map. Desktop keeps Contact this store as a text button, with the phone icon now 16px (was 20).
- **Figma:** desktop cards updated to option B in the Style Guide, waiting for the publish.

## Selected map pin: Carpet Court blue with a C (ticket 2290, Matt's feedback 17 Dec 2026)
- **Selected store pin** on the Find a store map (desktop map view and the phone full-screen map) is now a Carpet Court blue teardrop pin with a white **C** (`shared/icons/pin-cc.svg`), as in Matt's example. Its tip sits on the store, and the store name label hangs under it. Desktop 40×52, phones 32×42. The other stores keep the small grey pins.
- The **Find us** map on the store page uses the same pin, so the two maps match.
- **Map popup:** "Book now" is "Contact" (done with #1528).
- **Checked:** desktop map view at 1024, the store page Find us map, the phone full-screen map at 375. The tip lines up with the store's position. No console errors.
- **Other stores' pins (May, 22 Dec 2026, option B):** the grey round badges looked too dark next to the blue pin. Now they're small white pins in the same shape (desktop 20×26, phones 16×21), with a thin light grey edge and a pale blue-grey dot. Their tips sit on the stores, they grow a little on hover, and they keep a bigger invisible click area (about 34px). Tried: A (small white dots), C (pale blue pins).
- **Store name label:** the dark-looking edge came from an inner shadow plus a mid-grey border (from the first wireframe). It now has a very light edge and a soft outer shadow.

## Store Details: Matt's feedback (ticket 1792, Figma comments 17 Dec, summarised 22 Dec 2026)
Built on branch `store-pages/1792-matt-feedback` (from the #1528 and #2290 work, so the new buttons and pins are included).

| # | Feedback | What the page does now |
|---|---|---|
| 1 | The tab bar shouldn't stick to the top | The bar stays under the hero. Clicking a tab scrolls to that section; the bar scrolls away with the page. The right column (booking or contact panel) still stays in view on desktop. |
| 2 | Version for stores without a calendar | Stores with no online diary (30 of 201, e.g. Knox) show **Get in touch with the store** instead of "Pick a time that suits": ways to connect (Call, Request a callback, Visit the showroom) and a **Book a free measure & quote** form. On phones the tab reads "Contact" and the sticky bar button reads "Get in touch". |
| 3 | Meet the team: one photo and text | One team photo (placeholder until the store sends one) beside the team text. The individual member cards, the slider and "See all" are gone. |
| 4 | Text module: heading and text | A plain section with a heading and paragraph, under Meet the team. The store fills it in; the prototype shows sample copy about the showroom. |
| 5 | 360 view module that pops out | A "Take a look inside" card with a 360° badge. It opens a full-screen viewer: drag (or swipe, or use the arrow keys or the ‹ › buttons) to look around; it loops. The prototype builds it from the store's own photos and says so; the store's real 360° tour goes in its place. Google's free Street View embed was tried but opened a nearby café's photo, so it isn't used. |
| 6 | Store gallery module | A Gallery section (and tab) with the store's photos: the first one large, up to 4 more beside it, "View all N photos" when there are more. Any photo opens a lightbox with ‹ ›, arrow keys, "3 of 8" and Esc to close. Stores with no photos don't show the section or the tab. |

**BMQ form (no-calendar stores):**
- Fields: full name, phone, email, suburb or postcode (all required); what you're interested in (Carpet, Timber, Hybrid, Laminate, Vinyl, Blinds & curtains, Rugs; optional, more than one); message (optional).
- Checked when sending, not while typing. Each problem shows under its field in plain words, and the first one gets focus. What you typed is kept if the panel redraws (e.g. rotating a tablet).
- Sent: the form is replaced by "Thanks, <first name>. <Store> will call you on <phone> to arrange a time, usually within one business day." with "Send another request". Prototype: nothing is actually sent.
- **Hero button:** "Book a free consultation" now reads "Book a consultation", like the store cards (#1528).
- **Prototype menu:** "Store without a calendar (Knox)", "360° view open", "Gallery open". The Team 4/7/14 options are gone with the team cards.

## Sticky header, sticky tab bar, merged Showroom card (May, 22 Dec 2026)
May's review of the #1792 build. These changes apply to every page in the prototype.
- **Main header always reachable.**
  - **Desktop:** the full header (promo, utility row, store links, main menu) scrolls away as before. Once it's gone, the CC **Sticky Nav** (Style Guide 38260:5158, "Closed") slides in at the top: menu button, logo, Book a free consultation, Call 1300 CARPET, search, account, collection, cart. The menu button opens it ("Open"): store link, Room Visualiser and the main menu. It closes with the ✕, Esc, or a click outside. Scrolling back to the top hides it again.
  - **Phones:** the compact header (menu, logo, icons) stays at the top. Only the blue promo strip scrolls away.
- **Store page tab bar: back to the earlier style, and it sticks again** (May overrides Matt's point 1).
  - It's a full-width bar with tabs; the section you're in is blue with a blue underline. It sticks under the header (under the Sticky Nav on desktop).
  - Once it's stuck, desktop also shows the store name on the left and "Book a consultation" on the right, as in the older design.
  - As you scroll, the tab for the section on screen lights up. Clicking a tab scrolls so the section title sits just under the bar.
- The right column (booking or contact panel and the map) sticks under the tab bar.
- **One "Our showroom" card:** title, text, the 360° card and the gallery are now one section (tab "Showroom"), not three cards.
- **Stores without a calendar:** "Get in touch with the store" (ways to connect) and "Book a free measure & quote" (the form) are two separate cards.
- **More space:**
  - Section label → title → text: 12px (was 8).
  - Text → components: 40px.
  - Form fields: 24px apart, 8px between label and box.
  - Ways to connect: 12px apart, 16px inside.
- **Gallery needs 3+ photos (May, 22 Dec 2026):**
  - On staging, 130 of 201 stores have 1 photo, 18 have 2 and 53 have 3 or more. With 1–2 photos the gallery only repeated the hero photo, so it now shows only for stores with 3+ photos. The others still have the hero photo and the 360° card.
  - "Gallery" and "View all N photos" (when there are more than 5) share one line above the photos.
  - **To ask the client:** collect 6–12 photos per store before launch.
- **360° badge:** a proper 360° orbit icon (`shared/icons/view-360.svg`). The old icon was stretched by the photo's own CSS rule, which is now scoped to the photo only.
