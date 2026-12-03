# UX: micro site prototype

OpenProject: epic #1527. Tickets: #2245 Home (with the micro site header and footer), #2246 About us, #2247 Areas we service, #2248 Our work, #2249 Booking popup.

## What it is
Each store's own small website (Nelson Bay is the example). It shows only that store: the Carpet Court logo, but **no Carpet Court top nav, menu, search, account, cart or site footer**, on desktop and mobile. Its own header has the store's pages and "Get a free quote".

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
4. **Welcome from the team**: owner photo, quote, message, owner name, "Read our story" (About us).
5. **What we do**: four category cards. Not clickable on Home. Mobile: swipe sideways.
6. **Google reviews**: summary card (score, stars, "Read them on Google", opens in a new tab) and review cards. Desktop: arrows + dots. Mobile: swipe. Quotes cut at 4 lines.
7. **Where would you like to start?**: About us, Areas we service, and Book a visit (blue, opens the booking popup). Whole card is clickable.
8. **Follow us**: six latest posts (open the post in a new tab; hover shows the Instagram icon) and three social cards (Follow buttons open the profile in a new tab).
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
- About us, Areas we service and Our work show "This page is on its way" until their tickets are done.
- "Get a free quote" opens a placeholder popup until the booking popup ticket (#2249).
- Photos, reviews, handles and the phone number are sample content.

## Decisions
- **Booking is a form, not the AI chat.** "Get a free quote" opens a popup: pick a day, pick a time, fill in details, then "You're booked in". The alternative path is "Request a visit": a details form, then "Thanks, we've got your request". (Store Details uses the AI chat. The micro site does not.)
- **Micro site header and footer are its own** (Microsite Header, Microsite Footer in the CC Style Guide), not the Carpet Court site ones.
- **Reuses store-pages components** where they fit: Reviews Summary, Review Card, Social Tile, section headers, Button.
- **Dark colour is Primary Black** (#382E2C) from the CC Style Guide, for the hero overlay and the footer. The wireframe's navy is not in the CC palette.
- **Out of scope:** whether every store gets a micro site. The prototype uses Nelson Bay as the example.

## Open questions
- **How do Store Details and the micro site link?** Does Store Details link to the micro site, and does the micro site link back? (Asking the team.)
