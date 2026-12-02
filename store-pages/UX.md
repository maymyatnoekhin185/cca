# UX: store pages prototype

Who uses it: people looking for their nearest Carpet Court, mostly on a phone, often while doing something else. They come from search or the header's store selector, compare a few stores, then book a free measure or visit a store page.

## Store Locator
| Scenario | Behaviour |
|---|---|
| First visit | The list shows all nearby stores, sorted by Soonest available, with the first one selected. The count reads "N stores within 50 km". |
| Focus the search field (empty) | A list shows "Use my current location" and up to 3 recent searches. |
| Type 3+ characters | Suburb suggestions appear, with the matching part in bold. Arrow keys move the highlight, and Enter or click picks one and searches. Esc or clicking outside closes the list, and the typed text is kept. |
| No suburb matches | The list reads 'No suburbs match "…"'. Check the spelling, or search by postcode. Search still works for postcodes. |
| Search runs | Loading skeletons show for about a second, then results. Filters and sort are kept. |
| Search outside the area | "No stores within 50 km of …" offers "Search another suburb". |
| Filters leave nothing | "No stores match those filters" offers Clear filters and Search another suburb. |
| Stores fail to load | "We couldn't load stores" with Try again. The search and filters are kept. |
| Use my location | The button reads "Locating…" with a notice. If allowed, it reads "My location", with a notice and a Change link. If blocked, a red-bordered notice explains how to allow it or search instead. |
| Desktop filters | Each chip opens a dropdown. Changes are drafts until Apply. Clear empties the group, and clicking outside or Esc cancels. Chips show a count, for example "Services (1)". |
| Mobile filters | One "Filters" chip opens a 600px bottom sheet. The list scrolls, while the title and the Clear all / "Show N stores" buttons stay put. The count updates live. |
| Map view | Desktop: the list sits on the left and the map on the right, filling the screen and sticking. Mobile: the map appears above the cards. Clicking a pin selects the store, and the selected store bar shows View store page and Book now. Close deselects. |
| Drag the map | "Search this area" appears at the top. It shows "Searching..." and then refreshes the results. |
| Mobile list | The selected card is full (photo, earliest time, buttons), and the others are compact. Tapping a compact card expands it. Show more reveals the rest. |
| Book this time / Book now | Opens the AI chat with the store and time. There is no form. |
| Refresh or come back | Search, filters, sort, view and selection are kept for the session. Recent searches persist on the device. |

## Store Details
| Scenario | Behaviour |
|---|---|
| Arrive | Hero with name, address, rating, today's hours, and Book a free consultation / Full store details / Get directions. |
| View full hours | Desktop: a popover under the link that closes on outside click or Esc. Mobile: a bottom sheet. |
| Scroll | The sub-nav sticks and highlights the current section. On desktop, the stuck bar also shows the store name and Book a free consultation. |
| Booking panel | Tue 8 Sept is pre-selected with its times. Pick a time and Continue is enabled, then opens the AI chat with the day and time. The month arrows move between September and October. |
| Request a callback | Opens the AI chat. |
| Videos | Compact "Take a look inside" opens full screen. Feature videos play in place, and full screen opens the modal. Exit full screen returns to the inline video, still playing. Close (X) stops it. |
| FAQ | An accordion: + becomes − and the answer shows. |
| Mobile | The Book tab and booking panel come first. After you scroll past the hero buttons, a sticky bar shows the store, a call button and "Book measure". |

## Entry points: how people reach a store page
Three surfaces, three jobs. "My store" is one saved choice shared by all of them.
| Surface | Job |
|---|---|
| Header store selector | Quick, saved "My store" that follows the person around the site. Change it fast, without leaving the page. |
| Store Locator (`#/`, `#/map`) | Discover and compare stores: map, filters, full list. |
| Store Details (`#/store/<id>`) | Everything about one store. |

| Scenario | Behaviour |
|---|---|
| No store chosen yet | Header reads "Find a store". The dropdown has the suburb/postcode field, "Use my current location" and "Browse all stores on map". |
| Store chosen | Header reads the store name. The dropdown shows its name (links to the store page), today's hours, "View store details", Clear, and the same search, location and browse options below. |
| Type in the header search | From 3 characters (or 2 digits) up to 3 matching stores appear with a Select button. More than 3: "See all N stores" opens the locator with the search filled in. Enter does the same. Typed text is kept if the dropdown closes. |
| Nothing matches | "No stores near …" with "Search in the store locator". |
| Use my current location (header) | Shows "Locating…", then the 3 nearest stores with Select. If blocked: "Location is off. Allow it in your browser, or type a suburb or postcode." |
| Select a store (header) | Dropdown closes, header updates, a toast confirms. The old store moves to "Previous store", which is the one-tap undo. |
| Previous store | Only shown when it differs from the current store. |
| Clear | Removes My store. Header goes back to "Find a store". The store page and locator stay as they are. |
| Locator card / map bar | Tapping the card or "View store page" opens the details. A separate "Make this my store" sets it; it then reads "✓ My store". Browsing, selecting a card or tapping a pin never changes My store. |
| Details page | Shows "✓ My store" with Change store, or "Make this my store". "All stores" goes back to the locator. |
| Locator opened from the header | Search is filled in and results load. Opened from "Use my location": the location search runs. |
| Mobile | A "My store" strip sits under the header bar and opens the same picker as a bottom sheet. |
| Dropdown behaviour | Closes on Esc, outside click, focus leaving, or opening a page. Focus returns to the header button. Changing between mobile and desktop width closes it. |
| Come back later | My store is saved on the device (and would be saved to the account when signed in). |

## Principles
- Never lose input: the typed search survives closing suggestions, errors and refreshes.
- Clear state at a glance: selected chips, cards and pins are blue, and counts are always visible.
- Every dead end has a way out: Clear filters, Search another suburb, Try again, Change.
- Keyboard and screen reader: combobox and listbox roles, focus returns after dialogs close, Esc closes, and focus stays inside modal dialogs.
