# Anandhu Krishna — AI engineer portfolio

A personal site for an AI engineer in Paris: a loading page that is the skydive
photograph with his name in white poster type behind the tandem pair and a count
from 1 to 100, a hero of drifting colour fields behind the giant name, a
specialisms marquee, an uncropped selected-work grid with a cursor-following
label, an experience timeline, an expanding capabilities list, a notebook of
Medium posts, a "now" panel, and a contact form that sends to an inbox. It
reads in English or French and opens dark by default; the paper-light and
ink-dark themes switch at runtime from the header. Six transition styles live
at the direct `/transitions` URL, and five exit studies plus three name
placements at `/intro-lab`. The transitions lab is intentionally unlinked from
public navigation; the studies have one quiet link in the hero.

## Run it

```sh
bun install
bun run dev        # http://localhost:5173
bun run build      # dist/client (assets) + dist/portfolio/index.js (Worker)
bun run typecheck
bun test
```

## Make it yours

- `src/data/contact.ts` holds the form validation copy once, consumed by the
  page's native bubbles and by the Worker's HTTP errors.
- `src/data/shared.ts` holds the facts that do not change with the language:
  identity, contact details, socials, project slugs, cover paths, details, tints,
  stacks, links and article URLs. Change an image or an email address once.
- `src/data/en.ts` and `src/data/fr.ts` are the two language bundles: the prose
  for the four projects, the experience timeline and its highlights, education,
  the capability groups, the Medium posts, the "now" panel and the interface
  copy. Both implement the same `Content` type from `src/data/types.ts` and
  spread the shared facts, so a missing translation is a type error and a fact
  cannot drift between languages. Change both prose files and every page follows.
- The language and theme are runtime choices, not separate routes: the FR/EN
  button and the sun/moon button live in the header, and both preferences are
  saved in `localStorage`. A first visit follows the browser language and
  starts dark; a saved theme always wins. The small script in `index.html`
  applies the same rule and the `lang` attribute before first paint, and React
  takes over the localized title and description as soon as it mounts. The
  theme rule itself lives in `src/app/lib/themeDefault.ts`, so the default can
  be tested outside React.
- `src/app/lib/i18n.tsx` and `src/app/lib/theme.tsx` provide the two contexts;
  pages read their copy with `useLocale()`. The clock follows the page language
  (`en-GB` / `fr-FR`).
- `src/app/pages/*` are the six pages (Home, Work, About, Open source,
  Transitions, Intro studies); `src/app/components/motion.tsx` holds the reusable
  animation pieces (masked line reveals and parallax).
- `src/styles.css` holds the tokens: a paper canvas, ink text, one electric
  accent, Bricolage Grotesque for display type, and the shared `page-shell`
  canvas (`--page-max`, fluid `--page-gutter`). Prose uses the `measure`
  utility (`--measure: 65ch`), so widening the page does not widen the lines.
  The shell is capped at 2400px until 2560px, then goes full-bleed: selected
  work becomes four-up, so ultrawide screens use their width instead of showing
  larger and larger side bands. The dark theme overrides the same tokens on
  `:root[data-theme='dark']` — warm charcoal, chalk ink, a lighter electric
  accent. Everything rounded is a
  squircle via `corner-shape`; true circles use `.round`.
- `public/images/anandhu-skydive-hero.webp` is the 1920×1080 skydive plate and
  `public/images/anandhu-skydive-cutout.webp` is the transparent tandem pair
  cut from it with a one-off background-removal pass (`medium` model).
  They belong to the loading page only: the name sits between the plate and the
  pair, so the letters emerge from behind their bodies. The home page itself is
  type and colour, with no photograph.
- Images in `public/images`: his portrait and the four chosen art-directed
  covers (risograph paperwork, blueprint, plotter study, cut-paper data), plus
  two 4:3 detail images per project. `public/images/repos` holds the selected A
  concept cover for each of the six open-source projects; they are generated
  concept artwork, not product screenshots. `AutoImage` shows each project cover
  and detail at its own aspect ratio (`object-contain`), so covers are never
  cropped in the cards, the case-study hero or the next-project strip.
- Home has a compact **Open source.** teaser of three projects. `/open-source`
  shows all six recent public repositories from `github.com/anandhukrishna1998`
  with real repository links, explicit live-demo links, localized summaries and
  one selected concept cover per project. The rejected B files are archived in
  `artwork/repos-alternates/`, outside the public build. Facts (links, stack,
  cover paths, date) live in `src/data/shared.ts`; English and French summaries
  live in the two language bundles. The page is a gallery, not six more case
  studies.
- One CV action lives in the hero and points at `/Anandhu_Krishna_CV.pdf`.
  A quieter link beside it opens the eight intro studies at `/intro-lab`.
  Experience and About no longer repeat it.
- One contact action: the footer form. The header “Contact” link is always visible
  and scrolls to it; there is no second mailto button, phone action, availability
  paragraph or duplicate email social link. The availability note renders once, in
  the Now panel.

## Theme transitions

`/transitions` is an unlinked lab for the passage between paper and ink: a diagonal
push (the default), a circular reveal, a direction-aware vertical wipe, a
curtain, a blur dissolve and a 3D flip. Each card plays the effect in
miniature in both directions; "Use this transition" makes it the header's
sun/moon transition and saves it in `localStorage` (`theme-transition`). A
first visit starts on the diagonal push; an earlier saved choice is kept. The
lab is intentionally unlinked from public navigation.

The six effects are same-document [View Transitions API](https://developer.mozilla.org/docs/Web/API/View_Transitions_API)
effects: dark and light can enter from different sides, with no extra library.
Browsers without the API switch instantly, and `prefers-reduced-motion: reduce`
skips the animation while keeping the cards usable. The design tokens stay in
`src/styles.css`; the transition and laboratory rules live in
`src/styles/transitions.css`, driven by `src/app/lib/theme.tsx` and
`src/app/lib/themeTransition.ts`.

The clip-path and transform recipes are adapted from
[CSS-Tricks' 7 View Transitions Recipes to Try](https://css-tricks.com/7-view-transitions-recipes-to-try),
[AnimBits' theme-toggle slide transitions](https://www.animbits.dev/docs/transitions/theme-toggle-slide-bottom)
and [uiCookies' CSS View Transitions examples](https://uicookies.com/css-view-transitions).

## The loading page

The loading page is the skydive photograph, the name in white poster type fitted
to 60% of the screen behind the tandem pair, and a count from 1 to 100. The
pair is what covers the middle of the letters: they are cut out of the plate, so
the name emerges from behind their bodies instead of being pasted over the photo.
It runs on every page load (an in-app navigation does not replay it); the page
beneath is rendered already, so the photograph is what leaves — never a black
sheet — and the home hero's name starts its entrance when the exit begins
(`portfolio:reveal`, with a timer fallback).

Five exits are studied at the direct `/intro-lab` URL: **Bloom** (the photograph
breathes out as it dissolves), **Curtain** (two halves of the photograph and of
the name part vertically), **Split** (the same, horizontally through the
letters), **Lift** (the whole plate is lifted like a print) and **Type** (the
name's two lines leave first, the photograph follows). Three name placements
are the second set of studies: **Held** (the name centred behind the pair at
60% of the plate), **Horizon** (the name low, on the valley line like a poster
on the landscape) and **Emerge** (the name starts hidden behind the pair and
opens out around them while the count runs). Every card plays the same scene at
card scale with the same count, the same stylesheet keyframes and the home
hero's real colour field beneath it (the exit studies landscape, the name
studies phone-sized, where the vertical placement is the choice), and each
previews its own option with the choice made on the other axis. "Use this
intro" and "Use this name" apply the choices to the site's loading page and save
them in `localStorage` (`intro`, `intro-name`); "See it full size" reloads the
home page so they can be watched at full scale. With no saved choice the exit starts on Type and the name on
Held. With `prefers-reduced-motion: reduce` the intro is skipped and the page
opens instantly.

The loader is `src/app/components/Preloader.tsx` and
`src/app/components/IntroScene.tsx` (plate, cutout pair, fitted name, count,
chrome); the exit traces, the three name placements and the study stage live in
`src/styles/intro.css`. The type is measured against the screen, not guessed:
`FitName` probes both words at 100px and sets them in one size from the wider
word, so the wider line paints at 60% of the plate's width and both lines stay
one setting. On a portrait box the cover crop would fill the width with the
pair, so the photograph becomes a sharp band across the middle of a blurred
plate and the pair is cut out at the band's scale: the name stays readable
behind them there too. The study cards take the treatment of their own box, so
the exit studies stay landscape and the name studies use phone proportions.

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
rather than pretending a message was sent. Validation errors and the email
subject follow the page language: the form sends `lang: 'fr' | 'en'`, and
requests without it fall back to `Accept-Language`. The browser's own required
and email checks use localized `setCustomValidity` messages, so a French page
never falls back to an English native bubble.

Motion respects `prefers-reduced-motion`. The intro runs on every page load,
and the home hero waits for its hand-off.
The dev script binds `127.0.0.1`; pass `--host 0.0.0.0` only if you need it
reachable from another device.

## Deploy with Freebuff Sites

`deploy.json` points at the build output. After `bun run build`, deploy with the
`sites_deploy` tool from this directory.
