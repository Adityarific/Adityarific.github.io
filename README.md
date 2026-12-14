# Aditya Gupta — Portfolio (Next.js + Tailwind)

The single-file HTML portfolio, refactored into a Next.js 14 (App Router) project with TypeScript,
React components and Tailwind CSS.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export into ./out
```

## Deploy to GitHub Pages

`next.config.mjs` uses `output: 'export'`, so `npm run build` produces a plain static site in `out/`.

* User site (`Adityarific.github.io`): `npm run build`, then publish the contents of `out/`.
* Project site (`github.com/Adityarific/portfolio`): `NEXT_PUBLIC_BASE_PATH=/portfolio npm run build`.

Vercel / Netlify work too: delete `output: 'export'` if you want server features later.

## Structure

```
src/
  app/                     one route per page (each page just renders a section component)
    layout.tsx             fonts, providers, shared chrome (navbar, sidebar, loader, dust cursor)
    page.tsx               /          -> <Hero />
    about/page.tsx         /about     -> <About />
    studio/page.tsx        /studio    -> <Studio />
    projects/page.tsx      /projects  -> <Projects />
    contact/page.tsx       /contact   -> <Contact />
    globals.css            Tailwind layers, theme tokens, the few things Tailwind can't express
  components/
    chrome/                Navbar, Brand ("Adi/ Page/" slash reveal), Sidebar, MusicButton, Loader,
                           SlashScreen, TransitionProvider (torn-paper wipe + loading screen),
                           TransitionLink, DustCursor, BodyTheme, AppProvider
    home/                  Hero, WaveTitle, NavCard, IntroCard, SkillsDock
    about/                 About (scene + focus logic), PostCard, TeleCard, RadioCard, TrackList,
                           InfoPanel, useRadio
    studio/                Studio (scroll blend), IdCard (rope physics), WallOfFame, BadgeWindow
    projects/              Projects (folder + card wheel), GlazeBackground, TechMarquee, ProjectModal
    contact/               Contact (dot field, scroll-to-load)
    ui/                    FloatCard, ScrollStrip, Thumbs (project thumbnails)
  hooks/                   usePointer, useRaf, useFloat, useWheelInput
  lib/                     data.ts (all your content), audio.ts (WebAudio engine), icons.ts, asset.ts
public/images/             man, About photo, ID photo / QR / logo
```

## Where to edit things

| What | Where |
| --- | --- |
| Projects, bullets, GitHub links, years | `src/lib/data.ts` → `PROJECTS` |
| Dock skills / marquee technologies | `src/lib/data.ts` → `DOCK_SKILLS`, `TECH_MARQUEE` |
| Education, achievements, certificates, bio text | `src/lib/data.ts` |
| Social + email links | `src/lib/data.ts` → `SOCIALS`, `EMAIL` |
| Project thumbnails (swap for screenshots) | `src/components/ui/Thumbs.tsx` |
| Google badge images | `src/components/studio/BadgeWindow.tsx` (the `Slots` placeholders) |
| Music tracks | `src/lib/audio.ts` (generated); replace with real files if you like |
| Colours / fonts / animations | `tailwind.config.ts`, `src/app/globals.css` |

## Notes

* Pages are real routes now (the HTML version used `#hash` views). Navigation goes through
  `TransitionLink`, which plays the torn-paper wipe before `router.push`.
* Per-frame animation (cursor tilt, rope physics, card wheel, dot field) writes to element styles through
  refs inside `useRaf`, not React state, so it stays at 60 fps. React state is only used for open/closed UI.
* The telemetry "activity" grid, the generated music and the project thumbnails are placeholders.
* Fonts (Inter, Anton, Caveat) load from Google Fonts in `layout.tsx`.
