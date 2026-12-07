# Sukhayu Clinic

Change the clinic name in one place: `src/data/site.ts` (`site.name` / `site.suffix`).
 - Next.js + Tailwind CSS v4

    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

Routes: / , /about , /services , /pricing , /faq , /departments , /departments/[slug] , /doctors , /doctors/[slug] ,
/timetable , /gallery , /blog , /blog/[slug] , /contact , /appointment (?dept=&doctor=) , 404.

- All content (clinic info, doctors, departments, posts, prices, FAQ) lives in `src/data/site.ts`.
- Images are gradient placeholders (`src/components/Photo.tsx`); swap for `next/image` with real photos.
- Forms (`src/components/Forms.tsx`) are front-end only: add a POST to an API route / email service where marked TODO.
- Colours are theme tokens in `src/app/globals.css`.

## Images
Images are original vector illustrations (`src/components/Scene.tsx`) so the site works offline. To use real photos,
put files in `public/images/` and pass `src="/images/x.jpg"` to `<Scene />` (it renders a cover-fit image instead).

## Animation system (`globals.css`)
Scroll reveals (`Reveal`), 3D tilt cards (`Tilt`), ECG line-draw, hex pulse rings, parallax hexes, marquee,
route transitions (`app/template.tsx`), scroll progress bar, floating call button. All respect `prefers-reduced-motion`.

## Brand
Name, tagline, phone, email and site URL live in `src/data/site.ts`. Logo: `src/components/Logo.tsx` and `src/app/icon.svg`.
Colours/fonts: `@theme` block in `src/app/globals.css` (Fraunces headings, DM Sans body, self-hosted via npm).
Set `NEXT_PUBLIC_SITE_URL` for the sitemap/robots/SEO base URL.
