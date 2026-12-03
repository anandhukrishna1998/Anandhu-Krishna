# Anandhu Krishna — AI engineer portfolio

A personal site for an AI engineer in Paris: a counted preloader, an oversized
name, a specialisms marquee, a selected-work grid with parallax and a
cursor-following label, an experience timeline, an expanding capabilities list,
a notebook of Medium posts, a "now" panel, and a contact form that sends to an
inbox.

## Run it

```sh
bun install
bun run dev        # http://localhost:5173
bun run build      # dist/client (assets) + dist/portfolio/index.js (Worker)
bun run typecheck
bun test
```

## Make it yours

- `src/data/site.ts` is the whole site: identity, contact details and socials,
  the four projects, the experience timeline and its highlights, education, the
  capability groups, the Medium posts and the "now" panel. The content is his,
  taken from his own portfolio project — change it here and every page follows.
- `src/app/pages/*` are the three pages; `src/app/components/motion.tsx` holds
  the reusable animation pieces (masked line reveals, parallax, magnetic buttons).
- `src/styles.css` holds the tokens: a paper canvas, ink text, one electric
  accent, Bricolage Grotesque for display type. Everything rounded is a squircle
  via `corner-shape`; true circles use `.round`.
- Images in `public/images`: his portrait and the four chosen art-directed
  covers (risograph paperwork, blueprint, plotter study, cut-paper data), plus
  two 4:3 detail images per project. Each project has a 16:9 cover for the card
  and hero, and two details for the case-study page.
- The CV button points at `/Anandhu_Krishna_CV.pdf`, the PDF copied from his
  portfolio project.

## Contact form

The Worker receives the form at `/api/contact` and forwards the message to
`anandhukrishna091@gmail.com` through [Resend](https://resend.com). Copy
`.dev.vars.example` to `.dev.vars` for local development, and set the same names
in Sites → Secrets when deployed:

```sh
RESEND_API_KEY=re_...                          # required to send
CONTACT_TO=anandhukrishna091@gmail.com         # optional, this is the default
CONTACT_FROM=Portfolio <hello@yourdomain>      # optional; verify the domain in Resend
```

Without a key the endpoint answers 503 and the form says it is not connected,
rather than pretending a message was sent.

Motion respects `prefers-reduced-motion`, and the preloader runs once per tab.

## Deploy with Freebuff Sites

`deploy.json` points at the build output. After `bun run build`, deploy with the
`sites_deploy` tool from this directory.
