# Esther & Joseph | #EJ27 wedding invitation

Saturday, 17th April 2027 · Caritas Event Centre, Ikorudu, Lagos

## Files
| File | What it is |
|---|---|
| `index.html` | Page structure and link-preview tags |
| `styles.css` | Colours (variables at the top) and layout |
| `script.js` | **CONFIG at the top holds ALL text and settings.** Edit only that part |
| `google-apps-script.gs` | RSVP sheet + QR check-in (paste into Google Apps Script) |
| `assets/` | Monogram, flower cut-outs, music, icons, link-preview image |

## Still to fill in (in `CONFIG`, they stay hidden until filled)
- `father`, `story`, `toast`, `gifts`, `vendors`, `party`
- `date.durationHours` (6 is a placeholder, used for the calendar entry)
- FAQ answers for parking and accommodation (generic for now)
- `siteUrl` and the 4 absolute URLs in `index.html` if the address is not https://gocportfolio.github.io/ej2027/

## RSVP + QR pass
1. Create a Google Sheet, **Extensions → Apps Script**, paste all of `google-apps-script.gs`.
2. Change `STAFF_PIN`.
3. **Deploy → Manage deployments → pencil → New version → Deploy** (access: Anyone). The URL stays the same, so `rsvp.endpoint` is already set.
4. Test an RSVP: a row appears in **RSVPs** with a pass code.

## Guest links
`?guest=Name` greets a guest and pre-fills the RSVP. `?nointro` skips the envelope.

## Hosting
GitHub Pages: Settings → Pages → Deploy from branch → `main` / root.
