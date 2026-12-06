# Decisions

Read first in every session. Newest at the bottom.

| Date | Decision | Why |
| --- | --- | --- |
| 2026-12-05 | Repository `BONED` (requested `BONE` did not exist and could not be created from the session) | Empty repo created by the owner minutes before the request |
| 2026-12-05 | Intake answered by the brief: home robots e-shop, pre-order only, newsletter, smooth checkout, GSAP, Lenis, sound (Bencho), Annnimate-style effects | Owner's messages of 5 Dec, 19:10 to 19:12 |
| 2026-12-05 | Style: VOLT pin (black `#111`, red `#fb1515`, greyscale photos, big uppercase grotesk), centred navigation that changes colour | Pin 661255157835613307 and the attached references |
| 2026-12-05 | Plain HTML, CSS and JS built by a small Node script; GSAP, Lenis and fonts self-hosted | Fast, no framework, nothing from third-party CDNs except photos |
| 2026-12-05 | Photos hotlinked from Unsplash's CDN in greyscale | Unsplash asks for hotlinking; the build machine cannot download them |
| 2026-12-05 | Bencho sounds are Pro downloads; the site ships synthesised sounds under Bencho's names, ready for the Pro files | Licence: download from the author, do not re-host |
| 2026-12-05 | Forms validate but send nothing; the site says it is a concept | No backend or company behind it; no invented claims |
| 2026-12-05 | No decorative numbering (the big "01" in the reference was left out) | ProUI hard rule |
| 2026-12-05 | New logo: a mark, not a word (robot visor in a cut octagon, one red sensor). BONE as a word only in the zoom section, in Inter Tight | Owner's feedback |
| 2026-12-05 | No shop: no pre-order, prices, checkout or buy bar. A showcase with newsletter and contact only | Owner's feedback |
| 2026-12-05 | One typeface everywhere: Inter Tight (Geist Mono removed) | Owner's feedback |
| 2026-12-05 | Pages swap without reloads (small router with prefetch and a cover transition) | Owner asked for an SPA feel and transitions that never show content before the cover |
| 2026-12-05 | Own dropdown component (listbox, keyboard, flips up, stays on top) | Owner's feedback, IX-29 |
| 2026-12-05 | The 3D detail ring was replaced by an infinite draggable field of parts with focus and a morphing detail sheet | Owner's feedback |
| 2026-12-05 | Loading in parts: only the first screen's photos load at start; each next section's photos load one section ahead; JS sets up the first screen at once and the rest in idle slices | Owner: the start must not lag. Longest start task 326 ms → 71 ms at 4× CPU slowdown; photos in the first 4 s 9 → 4 |
| 2026-12-05 | Photos fade in out of a soft blur only once they have arrived, with a quiet sheen while on their way | Owner asked for smooth image loading (IN rules: never a blank box) |
| 2026-12-05 | One family of reveals: rise and fade, card lift with a small tilt, frame that opens, line that draws, masked heading lines; each plays once and never before the loader or the page cover has gone | Owner asked for better load and scroll animations; EF-20 one kit |
| 2026-12-06 | Only seven photos on the whole site, the owner's picks; every image place maps to one of them (src/data/images.json `use`) | Owner's request |
| 2026-12-06 | Menu: big list sits bottom right, no photo, larger mark and side links | Owner's feedback |
| 2026-12-06 | Hero: rounded frame, large logo mark under the headline; on scroll the hero pins, sinks back and darkens while the next section slides over it | Owner's feedback |
| 2026-12-06 | Bento cards turn red on hover; detail sheets grow out of the card and shrink back, with a fading backdrop and a cross to close | Owner's feedback |
| 2026-12-06 | Clean URLs (/robots, /technology, /): links, canonicals and sitemap drop .html; the router keeps one name per page | Owner's request; GitHub Pages serves robots.html at /robots |
| 2026-12-06 | Bento cards and sheets in the outline of the logo mark, with contact pins, a jointed rail and one real figure each (no counting numbers, hard rule) | Owner asked for a robotic, SD-card-like window style |
| 2026-12-06 | Robots page cards: no zoom on hover; a blurred plate with the lead and three specs | Owner's feedback |
| 2026-12-06 | Home: "The first week" replaced by the three robots two by two, with a red card to all of them; "Let them do it." pie in the opening gap (a stated design target, not a measured claim) | Owner's feedback |
| 2026-12-06 | Robots page: each robot written out (intro, uses, technology, specifications, components, production, interest) under a sticky jump bar; compare kept. No waitlist figure: a concept has none to show | Owner's request; no invented numbers (hard rule) |
| 2026-12-06 | Technology: red glow instead of the ghost word; solid red italic words in the rebus; the system section grows from a window to full screen; panels in three layouts with a bubble, two figures and a link; "Ready to be taken care of?" rises out of a blur; a small picture under "It learns by watching you"; Look closer cards open a red panel over the section | Owner's feedback |
| 2026-12-06 | No text caret outside inputs; headings, buttons and links are not selectable; reading text stays selectable. Newsletter carries a faint memory-card circuit texture | Owner's feedback |
| 2026-12-06 | Company: mission over the darkened photo (characters named and labelled as fiction), figures, how we build, collaborations grid with invented partners linking to BONE pages only, roadmap ends in Full release with a link to the footer newsletter | Owner's request; no fake business info presented as real |
