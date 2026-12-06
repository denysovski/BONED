<div align="center">

# BONE

**Robots that live quietly at home.**

A showcase website for three home robots. Big Swiss type, black and signal red, greyscale renders,
scroll-driven motion and page changes without a single reload. Plain HTML, CSS and JavaScript, no framework.

[**Open the live site →**](https://denysovski.github.io/BONED/)

[Robots](https://denysovski.github.io/BONED/robots) &nbsp;·&nbsp; [BONE One](https://denysovski.github.io/BONED/robot-one) &nbsp;·&nbsp; [BONE Arm](https://denysovski.github.io/BONED/robot-arm) &nbsp;·&nbsp; [BONE Mini](https://denysovski.github.io/BONED/robot-mini) &nbsp;·&nbsp; [Technology](https://denysovski.github.io/BONED/technology) &nbsp;·&nbsp; [Company](https://denysovski.github.io/BONED/company)

![GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger%20·%20Flip%20·%20SplitText-000000?style=flat-square&labelColor=000000&logo=greensock&logoColor=white)
![Lenis](https://img.shields.io/badge/Lenis-smooth%20scroll-000000?style=flat-square&labelColor=000000)
![No framework](https://img.shields.io/badge/framework-none-000000?style=flat-square&labelColor=000000)
![Accessibility](https://img.shields.io/badge/axe-0%20issues-000000?style=flat-square&labelColor=000000)
![ProUI](https://img.shields.io/badge/built%20with-ProUI-e00b0b?style=flat-square&labelColor=000000)

</div>

<br>

![The home page: a chrome-black humanoid face on, the headline Robots that live quietly at home, and the BONE mark](docs/screens/01-home.jpg)

---

## The idea

BONE is a design concept for a small family of home robots, each made for one kind of job:

- **BONE One**, a full-size humanoid that tidies, carries and fetches.
- **BONE Arm**, a counter-top arm for the kitchen and the workshop.
- **BONE Mini**, a small companion that watches the house while you are out.

Nothing is sold. The site is about how the robots look, move and behave, and about one promise that runs
through every page: **what the robots see never leaves your home.**

<br>

![Three robots: one card for each model with its photo filling the card, three figures and a See more button, and a red card that leads to all robots](docs/screens/02-robots-home.jpg)

---

## What is on the site

### Home
- A hero that sinks back into the dark while the next section slides over it.
- A pixel hover on the hero: wherever the pointer passes, the frame breaks into large blocks carrying a faint 0 or 1 and smears like liquid, then settles. Desktop only.
- A zoom through the **O** of the wordmark into a photo, with three big figures rising in underneath.
- A ruled index of the robots where a tilted, rounded photo follows the pointer.
- A card that turns in 3D, with figures printed on both faces.
- Bento cards that open into red detail sheets with faint circuit traces in their margins.

### Robots
- Every robot written out in full: a quote, the photo with a caption, specifications, components, technology and where the prototype stands.
- A jump bar that starts in the middle, slides to the left and docks inside the corner of each photo, its radius matching the photo's.

### Product pages
- The whole robot in the opening photo, never cut, with three glance cards on the right.
- Size and power as big figures: height, width, depth, weight, energy and charging.
- Four views to switch between, and three finishes that differ for every robot.

### Technology
- Circuit traces, straight or at 45°, that connect the headline and both photos to a rebus line below and draw themselves as you scroll.
- A sideways run through perception, hands, privacy and planning.
- **Look closer**, an endless field of cards you drag in any direction. Each card opens into a red panel.

### Company
- A mission statement over a blurred portrait, how the robots are built, invented partners in a cyber grid and a roadmap that ends at the full release.

<br>

![The Robots page: BONE One standing on black, with the jump bar docked in the top left corner of the photo](docs/screens/03-robots.jpg)

---

## How it behaves

**Like an app.** Links are prefetched on hover. A column cover rises, the next page is swapped in under it and the cover falls away. Back and forward work, and the URLs stay clean (`/robots`, `/technology`).

**Never stuck.** Scrolling pauses while a page is swapped in, so wheel momentum cannot carry the new page down. Anything still hidden afterwards is shown, and if a swap ever fails, the page loads the ordinary way.

**Loads in parts.** Only the first screen loads at the start. The next section's images load one section ahead, the rest trickle in behind, and each one fades in once it has really arrived.

**Calm motion.** Lines rise out of masks, words fill with ink, picture frames open and cards lift. Everything plays once, and nothing moves for people who ask for reduced motion.

**Quiet by default.** Sound is off until you switch it on in the footer. There are no cookies and no tracking.

<br>

![The Technology page: the headline Machines that learn the home, two captioned photos and faint circuit traces leading down to the rebus Robots that tidy, fetch and keep watch while you rest](docs/screens/04-technology.jpg)

---

## Design

- **Type:** Inter Tight, set large and tight, in uppercase for headings.
- **Colour:** near-black and paper white, with one signal red (`#e00b0b`) for actions and states.
- **Images:** greyscale concept renders, self-hosted as WebP at several widths, each cropped so the robot always fits.
- **Shapes:** pill buttons that darken on hover, rounded photos, and chip-like cards with cut corners and contact pins.
- **Logo:** a mark rather than a word, a head-on visor in a cut octagon with one red sensor.

The decisions behind it are in [`proui/DECISIONS.md`](proui/DECISIONS.md), the design system is in [`DESIGN.md`](DESIGN.md) and the product brief is in [`PRODUCT.md`](PRODUCT.md).

<br>

![The BONE One product page: the full figure on black, the name set large and three glance cards with 34 joints, 90 minutes to 80 % and 0 uploads](docs/screens/05-bone-one.jpg)

---

## Quality

- Keyboard and visible focus throughout, AA contrast (axe: 0 issues).
- No layout shift when the menu opens, and every image has its size and alt text.
- A content security policy on every page, with scripts, styles, fonts and images only from the site itself.
- ProUI design and security scans and a build check run in CI on every push.

---

## Run it

```bash
npm install
npm run dev     # builds the pages and serves them on http://localhost:8820
npm run check   # fails if the built pages are out of date with the source
```

### Where things live

- **`src/assets`:** CSS, JavaScript, images, icons and the social image.
- **`src/data`:** the robots and the images, as JSON.
- **`scripts`:** the build, the page templates and the shared layout.
- **Root `*.html` and `assets`:** the built site, served by GitHub Pages from `main`.
- **`docs/screens`:** the screenshots in this README.

---

## Credits

Robot images: BONE concept renders. Type: Inter Tight (OFL). Motion: [GSAP](https://gsap.com) and [Lenis](https://lenis.darkroom.engineering). Interface sound names follow [Bencho](https://bencho.dev). Built with [ProUI](https://github.com/denysovski/ProUI).

BONE is a design concept by [denysovski](https://github.com/denysovski). The specifications are design targets, and the forms check what you type but send nothing.
