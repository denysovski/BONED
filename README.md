<div align="center">

<img src="assets/og.png" alt="BONE: robots that live quietly at home. Reserve free." width="100%">

# BONE

**Robots that live quietly at home.**

A showcase for three home robots: big Swiss type, black and signal red, greyscale photography, GSAP motion, Lenis scrolling and page changes without reloads. Plain HTML, CSS and JavaScript, no framework.

[**Open the live site**](https://denysovski.github.io/BONED/) &nbsp;·&nbsp; [Robots](https://denysovski.github.io/BONED/robots.html) &nbsp;·&nbsp; [BONE One](https://denysovski.github.io/BONED/robot-one.html) &nbsp;·&nbsp; [Technology](https://denysovski.github.io/BONED/technology.html) &nbsp;·&nbsp; [Support](https://denysovski.github.io/BONED/support.html)

![GSAP](https://img.shields.io/badge/GSAP%20%2B%20ScrollTrigger%20%2B%20Flip-000000?style=flat-square&labelColor=000000&logo=greensock&logoColor=white)
![Lenis](https://img.shields.io/badge/Lenis-smooth%20scroll-000000?style=flat-square&labelColor=000000)
![No framework](https://img.shields.io/badge/framework-none-000000?style=flat-square&labelColor=000000)
![Accessibility](https://img.shields.io/badge/axe-0%20issues-000000?style=flat-square&labelColor=000000)
![ProUI](https://img.shields.io/badge/built%20with-ProUI-e00b0b?style=flat-square&labelColor=000000)

<br>

![Home](docs/screens/01-hero.jpg)

</div>

---

## At a glance

| | |
|---|---|
| **The robots** | **BONE One** (humanoid), **BONE Arm** (counter-top arm) and **BONE Mini** (companion). A showcase: nothing is sold. |
| **Pages** | Home, Robots with filter and comparison, three product pages, Technology, Company with roadmap, Support, Privacy, Photo credits and 404. |
| **Like an app** | Pages swap without reloading: links are prefetched on hover, a column cover rises, the next page is swapped in under it and the cover falls away. Back and forward work. |
| **Loads in parts** | Only the first screen's photos load at start. The next section's photos load one section ahead, the rest trickle in behind two at a time, and each photo fades in out of a soft blur once it has really arrived. The page sets up the first screen at once and everything else in idle slices. |
| **Forms** | Newsletter and contact with inline errors, and an own dropdown (keyboard, flips up near the bottom, stays on top). |
| **Logo** | A mark, not a word: a head-on robot visor in a cut octagon with one red sensor. It sits in the navigation, the menu, the footer, the loader and the app icon. |
| **Navigation** | A centred pill with the logo mark in the middle. It docks on scroll, hides on the way down and turns light or dark with the section under it. *Menu* opens a full-screen red system screen. |
| **Motion** | Lines rise, words ink in, a zoom through the O of the wordmark, a 3D turn with callouts, a sideways day, a sticky picture that wipes, cards that grow into sheets, a drag viewer, an infinite draggable field of parts, a rebus headline and column page transitions. On scroll: rows rise, cards lift with a slight tilt, picture frames open, the index draws its lines and headings rise line by line out of a mask, each once. |
| **Sound** | Off by default. A switch in the footer turns on short interface sounds named after Bencho's set. |
| **Quality** | No layout shift when the menu opens, reduced motion respected, keyboard and focus throughout, AA contrast (axe: 0 issues), CSP on every page, no cookies, no tracking, ProUI design and security scans in CI. |

---

## Home

| | |
|---|---|
| ![Loader](docs/screens/00-loader.jpg) **Loader.** Once per visit, as long as the first screen really needs (1.1 to 3.2 s): hairlines cross, the mark rises, a red scan passes over the visor, then the screen parts in two and the hero opens behind it. | ![Zoom](docs/screens/02-zoom.jpg) **BONE.** The only place the name is set large, in Inter Tight. |
| ![Zoom](docs/screens/03-zoom-photo.jpg) **Zoom through the O.** The word grows until you pass through its O into the photo behind it. | ![Robots](docs/screens/04-index.jpg) **The robots.** A ruled index; on desktop a photo follows the pointer. |
| ![Turn](docs/screens/05-turn.jpg) **Turn.** BONE One rotates in depth while its specs arrive around it. | ![Day](docs/screens/06-day.jpg) **A day with BONE One.** Five moments of a Tuesday, scrolled sideways with parallax inside each photo. |
| ![Bento](docs/screens/07-bento.jpg) **Built to be trusted.** Bento cards that grow into detail sheets. | ![Steps](docs/screens/08-steps.jpg) **The first week.** A sticky picture wipes as each step comes into focus. |

![Newsletter](docs/screens/09-newsletter.jpg)
**Follow the prototypes.** The red newsletter block.

![Footer](docs/screens/10-footer.jpg)
**Footer.** Newsletter, four link columns, live status, a Prague clock, the sound switch, and the logo mark with the closing line.

---

## Robots

| | |
|---|---|
| ![Robots](docs/screens/11-robots.jpg) **Robots.** Filter by kind with a Flip animation; every card tilts in 3D under the pointer. | ![Product](docs/screens/13-product.jpg) **Product page.** Full-bleed hero with parallax, then a line drawing, a drag viewer, finishes and specifications. |
| ![Drawing](docs/screens/14-drawing.jpg) **Line drawing.** Dimensions in the manner of a technical sheet. | ![Viewer](docs/screens/15-viewer.jpg) **Look around.** Drag, use the arrow keys or the tabs to turn between views. |

---

## Technology, company and menu

| | |
|---|---|
| ![Technology](docs/screens/18-technology.jpg) **Rebus headline.** Words, small photos, an icon and outlined words in one line. | ![Look closer](docs/screens/21-field.jpg) **Look closer.** An infinite field of parts you drag in any direction; tiles near the centre come into focus and open into a sheet. |
| ![Contact](docs/screens/22-contact.jpg) **Ask a question.** The contact form with its own dropdown. | ![Roadmap](docs/screens/19-roadmap.jpg) **Roadmap.** A red line fills as you read the planned dates. |

![Menu](docs/screens/20-menu.jpg)
**Menu.** The red system screen with the mark, large links, quick links and the bar with *Close* on top.

## Phones

![Phones](docs/screens/24-mobile.jpg)

---

## Built with ProUI

The site follows the [ProUI](https://github.com/denysovski/ProUI) workflow: decisions in [`proui/DECISIONS.md`](proui/DECISIONS.md), product in [`PRODUCT.md`](PRODUCT.md), design system in [`DESIGN.md`](DESIGN.md), security notes in [`proui/SECURITY.md`](proui/SECURITY.md). Style: **MODERN SWISS** on a dark field.

## Run it

```bash
npm install
npm run dev        # builds the pages and serves them on http://localhost:8820
npm run check      # fails if the built pages are not up to date with the source
```

| Folder | What it holds |
| --- | --- |
| [`src/assets`](src/assets) | CSS, JavaScript, icons and the social image |
| [`src/data`](src/data) | Robots and photos as JSON |
| [`scripts`](scripts) | The build, page bodies and the image renderer |
| Root `*.html`, [`assets`](assets) | The built site, served by GitHub Pages from `main` |
| [`docs/screens`](docs/screens) | The screenshots in this README |

## Credits

Photos from [Unsplash](https://unsplash.com) by [mrsunburnt](https://unsplash.com/@mrsunburnt), [wesleyshen](https://unsplash.com/@wesleyshen), [asecasvik](https://unsplash.com/@asecasvik), [geraltyichen](https://unsplash.com/@geraltyichen), [tommaomaoer](https://unsplash.com/@tommaomaoer), [gabrielemalaspina](https://unsplash.com/@gabrielemalaspina), [dilip_28](https://unsplash.com/@dilip_28), [possessedphotography](https://unsplash.com/@possessedphotography), [enchantedtools](https://unsplash.com/@enchantedtools) and [cashmacanaya](https://unsplash.com/@cashmacanaya), shown in greyscale. Type: Inter Tight (OFL). Motion: [GSAP](https://gsap.com) and [Lenis](https://lenis.darkroom.engineering). Interface sound names follow [Bencho](https://bencho.dev).

BONE is a design concept. Specs are design targets; forms check what you type but send nothing.
