# Sadman Sakib — Portfolio

A statically exported Next.js portfolio. The homepage uses original project illustrations, a scroll-driven build deck, and a desktop project rail. On narrow screens or with reduced motion, the projects are displayed as a normal list. Visitors can also pause motion from the shortcuts panel.

## Run locally

~~~sh
pnpm install --frozen-lockfile
pnpm dev
~~~

Open the local URL shown by Next.js.

~~~sh
pnpm exec tsc --noEmit
pnpm build
~~~

The production build writes the static site to `out/`. To serve that build locally with Python:

~~~sh
python -m http.server 3178 --bind 127.0.0.1 --directory out
~~~

## Update the site

- `data/portfolio.ts` contains the profile, every project, skills, experience, education, and certificates.
- `app/page.tsx` defines the section order, selected projects, and keypad skill groups.
- `app/portfolio.css` defines the layout, palette, typography, and responsive styling.
- The enquiry form prepares a draft in the visitor’s email client. It does not send mail or store submissions.

The profile image is sourced from Sadman’s public GitHub profile. Pixelify Sans is self-hosted; its SIL Open Font License is included in `public/pixelify-sans-OFL.txt`.
