# Sadman Sakib — Portfolio

A statically exported Next.js portfolio. The homepage opens with an interactive half-adder, followed by selected case studies, a complete project archive, and background and contact sections.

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
- `app/page.tsx` defines the selected case studies and section order.
- `app/studio.css` defines the layout, palette, typography, and responsive styling.
- `components/CircuitLab.tsx` defines the two-input circuit and its truth table behavior.
- The enquiry form prepares a draft in the visitor’s email client. It does not send mail or store submissions.

The profile image is sourced from Sadman’s public GitHub profile. The Static Site Builder editor screenshot and the OMRElite architecture diagram come from their project repositories.
