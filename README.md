<div align="center">

<img src="assets/og.png" alt="BONE: robots that live quietly at home. Reserve free." width="100%">

# BONE

**Home robots you can reserve today and pay for only when they ship.**

A pre-order store for three home robots: big Swiss type, black and signal red, greyscale photography, GSAP motion and Lenis scrolling. Plain HTML, CSS and JavaScript, no framework.

[**Open the live site**](https://denysovski.github.io/BONED/) &nbsp;·&nbsp; [Robots](https://denysovski.github.io/BONED/robots.html) &nbsp;·&nbsp; [BONE One](https://denysovski.github.io/BONED/robot-one.html) &nbsp;·&nbsp; [Pre-order](https://denysovski.github.io/BONED/preorder.html)

![GSAP](https://img.shields.io/badge/GSAP%20%2B%20ScrollTrigger%20%2B%20Flip-000000?style=flat-square&labelColor=000000&logo=greensock&logoColor=white)
![Lenis](https://img.shields.io/badge/Lenis-smooth%20scroll-000000?style=flat-square&labelColor=000000)
![No framework](https://img.shields.io/badge/framework-none-000000?style=flat-square&labelColor=000000)
![ProUI](https://img.shields.io/badge/built%20with-ProUI-fb1515?style=flat-square&labelColor=000000)

</div>

---

## At a glance

| | |
|---|---|
| **The store** | Three robots: **BONE One** (humanoid, €18,900), **BONE Arm** (counter-top arm, €4,900) and **BONE Mini** (companion, €1,290). Reserving is free: no card, no deposit. |
| **Pages** | Home, Robots with filter and comparison, three product pages, Technology, Company with roadmap, Support, Pre-order, Privacy, Terms, Photo credits and 404. |
| **Pre-order** | Three steps with a live summary, finish picker, inline errors, a draft that survives a reload, no double submit and a reservation code. The nav chip counts your reservations. |
| **Navigation** | A centred pill with the wordmark in the middle. It docks smaller on scroll, hides on the way down and turns light or dark with the section under it. *Menu* opens a full-screen red system screen. |
| **Motion** | Lines rise, words ink in, the page zooms through the O of the wordmark, BONE One turns in 3D with callouts, a day scrolls sideways, a sticky picture wipes between steps, bento cards grow into sheets, a drag viewer, a 3D ring of details and column page transitions. |
| **Sound** | Off by default. A switch in the footer turns on short interface sounds named after Bencho's set. |
| **Quality** | Reduced motion respected everywhere, keyboard and focus throughout, AA contrast, CSP on every page, no cookies, no tracking, ProUI design and security scans in CI. |

---

## Home

| | |
|---|---|
| **Hero.** A dark frame on a photo, three lines of type and the robot turning gently toward the pointer. | **Zoom through the O.** The outlined wordmark grows until you pass through its O into the next photo. |
| **The robots.** A ruled index; on desktop a photo follows the pointer. | **Turn.** BONE One rotates through 180° in depth while its specs arrive around it. |
| **A day with BONE One.** Five moments of a Tuesday, scrolled sideways. | **Built to be trusted.** Bento cards that grow into detail sheets. |
| **How pre-orders work.** A sticky picture wipes as each step comes into focus. | **Newsletter and footer.** Red sign-up, live Prague clock, status, sound switch and the giant wordmark. |

## Store

| | |
|---|---|
| **Robots.** Filter by kind with a Flip animation, then compare side by side. | **Product page.** Line drawing with dimensions, key numbers, drag viewer, finishes and specifications, with a reserve bar that stays in reach. |
| **Pre-order.** Robot, details, review; the summary follows you and *Due today* stays €0. | **Menu.** The red system screen with large links and quick links. |

---

## Built with ProUI

The site follows the [ProUI](https://github.com/denysovski/ProUI) workflow: brief and decisions in [`proui/DECISIONS.md`](proui/DECISIONS.md), product in [`PRODUCT.md`](PRODUCT.md), design system in [`DESIGN.md`](DESIGN.md), security notes in [`proui/SECURITY.md`](proui/SECURITY.md). Style: **MODERN SWISS** on a dark field. Effects are rebuilt from ProUI's studio set (zoom through text, hover index, horizontal case, timeline steps, morphing dialog, orbit ring, rebus headline, page transitions).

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

GitHub Pages serves the built pages from `main` (Settings → Pages → Deploy from a branch, root).

## Credits

Photos from [Unsplash](https://unsplash.com) by [mrsunburnt](https://unsplash.com/@mrsunburnt), [wesleyshen](https://unsplash.com/@wesleyshen), [asecasvik](https://unsplash.com/@asecasvik), [geraltyichen](https://unsplash.com/@geraltyichen), [tommaomaoer](https://unsplash.com/@tommaomaoer), [gabrielemalaspina](https://unsplash.com/@gabrielemalaspina), [dilip_28](https://unsplash.com/@dilip_28), [possessedphotography](https://unsplash.com/@possessedphotography), [enchantedtools](https://unsplash.com/@enchantedtools) and [cashmacanaya](https://unsplash.com/@cashmacanaya), shown in greyscale. Full list on the [credits page](https://denysovski.github.io/BONED/credits.html). Type: Inter Tight and Geist Mono (OFL). Motion: [GSAP](https://gsap.com) and [Lenis](https://lenis.darkroom.engineering). Interface sound names follow [Bencho](https://bencho.dev).

BONE is a design concept. Specs and prices are design targets; forms check what you type but send nothing.
