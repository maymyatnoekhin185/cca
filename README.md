# Carpet Court pages: clickable prototypes

One repo for all the Carpet Court page prototypes (plain HTML, CSS and JS, built from the Figma designs). Each page group has its own folder, and everything on `main` is live.

**Live site (page list):** https://maymyatnoekhin185.github.io/cca/

| Page | Folder | Live link | Status |
|---|---|---|---|
| Store Locator + Store Details | `store-pages/` | https://maymyatnoekhin185.github.io/cca/store-pages/ | Live |
| Microsite (Home, About us, …) | `microsite/` | https://maymyatnoekhin185.github.io/cca/microsite/ | Placeholder (Home, About us, Areas, Our work to come) |
| Studio page | `studio/` | https://maymyatnoekhin185.github.io/cca/studio/ | Placeholder |
| Programmatic page | `programmatic/` | https://maymyatnoekhin185.github.io/cca/programmatic/ | Placeholder |

## How we work (read this first)

### 1. One folder per page
```
cca/
├── index.html      page list (links for the client)
├── shared/         used by every page: brand.css (Brother 1816 + CC colours), fonts/, icons/
├── store-pages/    Store Locator + Store Details (own index.html, app.js, styles.css, assets/img, UX.md)
├── microsite/      Home, About us, …
├── studio/         Studio page
└── programmatic/   Programmatic page
```
- A page only changes files in **its own folder**.
- **`shared/`** is used by every page. Load it with `<link rel="stylesheet" href="../shared/brand.css" />` and icons from `../shared/icons/`.
  - Change it on its own branch (`shared/<change>`), then check every page before merging.
- Each page keeps its images in its own `assets/img/`.
- **Adding a page:** create the folder with an `index.html` and a `UX.md`, then add it to the root `index.html` and the table above.

### 2. `main` = live, one branch per ticket
- **`main` is what the client sees.** GitHub Pages serves it, so only finished, reviewed work goes there.
- **Every ticket gets its own short branch,** named `<page>/<ticket number>-<short name>`:

  | Ticket | Branch |
  |---|---|
  | Store Locator (#1527) | `store-pages/1527-locator` |
  | Store Details (#1528) | `store-pages/1528-details` |
  | Microsite Home | `microsite/<ticket>-home` |
  | Studio page | `studio/<ticket>-<name>` |
  | Programmatic page | `programmatic/<ticket>-<name>` |

- When the ticket is ready, merge its branch into `main`. It goes live in 1–2 minutes. Then delete the branch.
- There is **no shared `dev` branch** any more.
- When a ticket branch is merged, delete it (`git branch -d <branch>` and `git push origin --delete <branch>`).

### 3. One Claude session per ticket, each in its own worktree
May often runs two sessions at once (for example store pages and microsite). If two sessions share one folder, a branch switch in one changes the files under the other. To prevent that, each session gets its own copy of the repo, called a **worktree**, on its own branch.

```
cca-store-pages        → main (home base: never work here directly)
worktree (session A)   → microsite/<ticket>-home
worktree (session B)   → store-pages/1528-details
                                ↓ merge when May says it's ready
                              main → live site
```

**Starting a ticket (Claude app):**
1. Start a new session in `cca-store-pages` with **worktree turned on**.
2. Name the branch after the ticket, for example `microsite/1530-home`.
3. The app creates the worktree folder and cleans it up when the session ends.

**While working:**
- Commit and push often. Branches are shared, so every worktree and GitHub see your commits.
- Only change your page's folder, never `shared/` or another page.

**Finishing a ticket:**
1. Commit and push the branch.
2. When May approves, merge it into `main`. It goes live in 1–2 minutes.
3. Delete the branch.

**Keep `cca-store-pages` on `main` and clean.** If `git status` there shows changes nobody expected, stop and ask May.

**Never** do any of these from a page's ticket branch:
- rename the repo,
- move page folders,
- change `shared/`.

Do them on their own branch and tell May.

## Run it locally
You only need Node. There's nothing to install.

```powershell
node dev-server.mjs
```

Then open http://localhost:5173/ (page list) or http://localhost:5173/store-pages/.

## Deploy
GitHub Pages serves the `main` branch from the repo root. Merge a ticket branch into `main` and the live link updates within a minute or two. If it doesn't, run:

```powershell
gh api -X POST repos/maymyatnoekhin185/cca/pages/builds
```

---

# Store pages (`store-pages/`)

A clickable prototype of the **Store Locator** and **Store Details** pages, built from the Figma designs (CC Style Guide components, "Store Pages" screens). It lets the team and the client click through both pages on a computer or a phone before the real build.

## What's in it
- **Store Locator** (`#/` list, `#/map` map view):
  - The search field shows recent searches and suburb suggestions as you type, with the matching part in bold. Arrow keys and Enter pick a suggestion, and Esc closes the list.
  - Searching shows loading skeletons, then results.
  - Use my location goes through Locating…, then My location, or a notice if location is blocked.
  - Filters on desktop are dropdowns (Services, State, Weekends) with Clear and Apply, plus sort chips. On mobile, one Filters button opens a bottom sheet with "Show N stores".
  - There are empty and error states (No stores match those filters, We couldn't load stores) with ways out.
  - Map view: pins, a selected store bar, drag the map to get "Search this area", and zoom.
- **Store Details** (`#/store/<id>`, e.g. `#/store/south-melbourne`):
  - Hero with View full hours (a popover on desktop, a sheet on mobile).
  - A sticky sub-nav that highlights the section you're on.
  - Team, awards, promotions, services, reviews, why us, service areas, socials, FAQ accordion and visit.
  - A sticky booking panel: pick a day and time, then Continue.
  - Videos play in place, with a full-screen button and an exit-full-screen button.
  - On mobile, a sticky "Free Measure & Quote" bar.
- **Booking and callbacks open the AI chat** (old flow). The chat is a placeholder panel here; booking forms aren't part of the store pages.

## Reviewing
- **Computer and phone:** it's responsive. The desktop layout is from 1024px wide, and the mobile layout is below that.
- **"Prototype" button** (bottom left): jump straight to any state, such as No results, Error, Location blocked, Filters open, Video full screen or Booking with a time picked.
- Each page has its own address, so a copied link opens the same page. A refresh keeps your search, filters and view for the session.

## Files (in `store-pages/`)
| File | What it is |
|---|---|
| `index.html` | Page shell: header, footer, overlay root, prototype panel |
| `app.js` | Router, Store Locator, Store Details, overlays, prototype states |
| `data.js` | Sample stores, suburbs, FAQs and opening hours |
| `styles.css` | Page styles (layout, buttons), desktop and mobile. Fonts and colour tokens come from `../shared/brand.css` |
| `assets/img/` | Images for these pages. Icons and fonts are in `../shared/` |
| `UX.md` | Scenarios and intended behaviour |

## Design source
- Design file `BPvKdah6zVHvlVq2mpH2b0`: sections "Locator - CC Design System", "Locator - Interaction states", "Locator - More interaction states" and "Store Details - Interaction states".
- Components: CC Style Guide `YHQ7wXojE9Xgpv5bgX8gEC`, page "Store Pages - New Components".

Store data, times and ratings are sample content.
