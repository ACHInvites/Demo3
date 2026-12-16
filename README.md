# ACH Invites — Royal Cinematic Parallax Template

A reusable, mobile-responsive wedding invitation website built with plain HTML, CSS and JavaScript. No framework, build step, database or paid website builder is required.

## Architecture for many clients

This project uses **one Cloudflare Pages deployment** and one JSON file per client. Each couple receives a URL such as:

- `https://YOUR-SITE.pages.dev/wedding/demo/`
- `https://YOUR-SITE.pages.dev/wedding/aarohi-weds-arjun/`

The first URL path segment is used as the client slug. The website fetches `/clients/<slug>.json`. Add a JSON file for each new client; no new Cloudflare project is needed.

## Add a new client

1. Copy `clients/demo.json` and rename the copy, for example `clients/rahul-weds-priya.json`.
2. Edit names, date, family text, photos, venue, map URL, RSVP URL, music URL and event details.
3. Upload the new JSON file to GitHub and commit/push.
4. Share `https://YOUR-SITE.pages.dev/wedding/rahul-weds-priya/`.

Use lowercase URL slugs with hyphens. Do not use spaces.

## Client configuration

- `date`: ISO date/time with timezone offset, e.g. `2027-02-18T19:00:00+05:30`.
- `dateLabel`, `cityLabel`: display labels for the hero.
- `bridePhoto`, `groomPhoto`: direct HTTPS image URLs.
- `heroImage`, `coupleBackground`, `eventsBackground`, `venueBackground`: direct HTTPS image URLs.
- `musicUrl`: direct HTTPS MP3 URL. Keep blank to disable music. Browsers require a visitor tap before audio can play.
- `mapUrl`: Google Maps destination URL.
- `rsvpUrl`: WhatsApp click-to-chat URL or another RSVP page.
- `events`: array of event objects with `name`, `date`, `time`, `place`, `description`.

## Deploy to Cloudflare Pages

1. Push this folder to a GitHub repository.
2. In Cloudflare dashboard, open **Workers & Pages → Create → Pages → Connect to Git**.
3. Select the GitHub repository.
4. Framework preset: **None**.
5. Build command: leave blank.
6. Build output directory: `/` (repository root).
7. Deploy.
8. Open the generated `pages.dev` URL and test `/wedding/demo/`.

The `_redirects` file routes only `/wedding/*` paths back to `index.html`, while JavaScript loads the matching JSON file from `/clients/`.

## GitHub Pages alternative

GitHub Pages can host static HTML, CSS and JS, but this template's root-relative paths (`/styles.css`, `/clients/...`) and clean client paths are configured for a root-domain Cloudflare Pages deployment. Cloudflare Pages is the recommended host for this version.

## Before selling a client invitation

- Replace all demo names, dates, photos, venue, links and event details.
- Use images and music that you own or have permission to use.
- Prefer optimized WebP/JPEG images. Aim for roughly 200–400 KB per photo where practical.
- Test the invitation on a real Android phone and iPhone.
- Test all map, RSVP and music links.
- Keep a backup of every client JSON file and uploaded asset.
- Set a retention policy in your service terms (for example, how long the URL remains active).

## Notes

This is a static site: it does not collect RSVP submissions by itself. The RSVP button opens the configured link (WhatsApp by default in the demo). To collect responses in a database or admin dashboard, add a form service or backend later.
