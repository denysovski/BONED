# Design

Direction: **MODERN SWISS on a dark field**, after the VOLT agri-drone pin and the owner's robotics references.

| Part | Decision |
| --- | --- |
| Colour | night `#0a0a0a`, carbon `#111111`, paper `#ecece9`, ink `#f3f3f1`, signal red `#fb1515` (surfaces, large text) and `#e00b0b` (buttons with small white text, AA) |
| Photos | Unsplash, greyscale on the CDN (`sat=-100`); red is the only colour on the page |
| Type | Inter Tight only (display 500 uppercase, tracking -0.035 em, line height .92; small text 500 sentence case) |
| Logo | A mark, not a word: a head-on robot visor in an asymmetric cut octagon with one red sensor. The word BONE appears only in the zoom section, set in Inter Tight |
| Layout | 12 columns, label column with hairlines, crop marks on tiles, square red call-to-action tiles |
| Navigation | Centred pill with the logo mark in the middle; docks smaller on scroll, hides on the way down, turns light or dark with the section under it; full-screen red menu |
| Motion | GSAP + ScrollTrigger + Flip, Lenis. Lines rise, words ink in, zoom through the O, a 3D turn with callouts, a sideways day, a sticky picture that wipes, a drag viewer, an infinite field of parts, a bento card that grows into a sheet, page swaps under a column cover without reloads. Loader waits for the real first-screen photos, then the hero opens; sections reveal once as they scroll in (rise, card lift, opening frame, drawn line, masked heading lines); photos fade in out of a blur once loaded and load one section ahead. Everything still with reduced motion |
| Sound | Off by default; switch in the footer; names match Bencho's set |
