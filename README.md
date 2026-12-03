# Anandhu Krishna — portfolio

A personal site for a design engineer: a counted preloader, an oversized name, a
disciplines marquee, a selected-work grid with parallax and a cursor-following
label, an about teaser, an expanding services list, a notebook of writing,
rotating notes, and a contact form that sends to an inbox.

## Run it

```sh
bun install
bun run dev        # http://localhost:5173
bun run build      # dist/client (assets) + dist/portfolio/index.js (Worker)
bun run typecheck
bun test
```

## Make it yours

- `src/data/site.ts` is the whole site: name, location, the hero line, selected
  work, services, notes, the notebook, trajectory and socials. The identity, the
  hero copy, the work one-liners, the notebook entries and the investing
  paragraph come from anandhukrishna.com. The service blurbs and the access note
  were written for this build, so read them once before publishing.
- The selected work is thin on purpose. Most of it is under agreement, so each
  entry carries its public one-liner and the site offers access by request
  rather than inventing a case study. Images live in `public/images`; each
  project has one cover and the case-study page crops it for detail shots.
- His live site leaves X and LinkedIn as empty `#` links, so only GitHub and the
  email address are linked here. Add the rest in `site.socials` when you have
  them.
- The notebook links to the live notes on anandhukrishna.com until those are
  rebuilt inside this site.
- `src/app/pages/*` are the three pages; `src/app/components/motion.tsx` holds
  the reusable animation pieces (masked line reveals, parallax, magnetic buttons).
- `src/styles.css` holds the tokens: a paper canvas, ink text, one electric
  accent, Bricolage Grotesque for display type. Everything rounded is a squircle
  via `corner-shape`; true circles use `.round`.

## Contact form

The Worker receives the form at `/api/contact` and forwards the message to
`ak@anandhukrishna.com` through [Resend](https://resend.com). Copy
`.dev.vars.example` to `.dev.vars` for local development, and set the same names
in Sites → Secrets when deployed:

```sh
RESEND_API_KEY=re_...                      # required to send
CONTACT_TO=ak@anandhukrishna.com           # optional, this is the default
CONTACT_FROM=Portfolio <hello@yourdomain>  # optional; verify the domain in Resend
```

Without a key the endpoint answers 503 and the form says it is not connected,
rather than pretending a message was sent.

Motion respects `prefers-reduced-motion`, and the preloader runs once per tab.

## Deploy with Freebuff Sites

`deploy.json` points at the build output. After `bun run build`, deploy with the
`sites_deploy` tool from this directory.
