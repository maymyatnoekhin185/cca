# UX: micro site prototype

Status: starting point. Fill in the sections below before building, then keep it up to date as the prototype changes.

## Who uses it
_Who they are, what they want, and where they arrive from (search, email, QR code, an ad)._

## Devices
_Mostly phone, mostly desktop, or both._

## Pages
| Page | Purpose | Main action |
|---|---|---|
| _Home_ | _..._ | _..._ |

## Scenarios
| Scenario | Behaviour |
|---|---|
| First visit | _..._ |
| Return visit | _..._ |
| Interrupted (switch away, come back) | Nothing typed is lost. |
| Slow or failed load | _..._ |
| Mistake and undo | _..._ |

## Decisions
- **Booking is a form, not the AI chat.** "Get a free quote" opens a popup: pick a day, pick a time, fill in details, then "You're booked in". The alternative path is "Request a visit": a details form, then "Thanks, we've got your request". (Store Details uses the AI chat. The micro site does not.)
- **Out of scope:** whether every store gets a micro site. The prototype uses Nelson Bay as the example.

## Open questions
- **How do Store Details and the micro site link?** Does Store Details link to the micro site, and does the micro site link back? (Asking the team.)
- Does it reuse the store-pages header, fonts and components?
