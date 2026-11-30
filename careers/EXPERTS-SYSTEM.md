# Deccan Experts — the system (Deccan's formula in Experts colours)

One page. Every value below is a token in `experts-tokens.css`; every piece of feedback should be one token change.
Sources: **M** = 26 Nov review meeting (verbatim transcript), **DL** = deccan.ai live, measured 30 Nov (Playwright,
computed styles), **DF** = Deccan redesign Figma `YIL7rpzifsPBiaSdM05kmm` 755:125, **EF** = Experts handoff Figma
`KoFYxW4VLfDtxYScB1rR9W`, **U** = your direct instruction in chat.

## Tokens

| Token | Value | Source |
|---|---|---|
| `--x-ground` | `#121212` (page, footer, every section edge) | U ("bg color to be 121212"); EF Home v2. DL is `#121314`, DF `#111113` |
| `--x-ink` / `-2` / `-3` / `-4` | `#f6f3f0` / 72% / 60% / 50% white | DL nav + buttons, EF |
| `--x-accent` / `-deep` / `-mint` | `#11998e` / `#0b5e57` / `#5fe0cf` | EF (primary teal kept — M: "primary colour is working well") |
| `--x-stroke-soft` / `--x-stroke` / `--x-stroke-strong` | 6% / 8% / 12% white | M ("stroke decreased"), DL logo cells 5–7% |
| `--x-glass` / `--x-glass-on` | 1% / 3% white fill | M ("1% fill"); open step card = 3% |
| `--x-glass-blur` | `20px` backdrop blur | M ("18 or 24") — provisional, see open item 5 |
| `--x-grain` | fractal noise, 180px tile, 5% over the whole frame | M ("noise added to the whole frame") |
| `--x-wash-*` | a pre-blurred crop of an Experts painting, blur 165–187px, 10–12% | DF 755:471/510/548 (blur 165–187, 15–16%), lowered after U ("very green") |
| Type | Season Mix 56 / 43 / 36 (headings only) · Inter 21 / 18 / 16 / 15 / 14 · label 12 uppercase | EF, DL (Season Mix headings, Inter Display body) |
| Layout | shell 1216 · gutter 112 · section 106 top/bottom · nav 76 | EF, DL nav |
| Nav | no fill, 3px backdrop blur, 16px/44px/16px, links 14/28 regular, button 35px 2px-radius paper | DL (measured) |
| Motion | blur-in reveal (y 10–20, blur 6–12px), `cubic-bezier(.33,1,.68,1)`, illustrations loop only while on screen; no pulsing | site; M ("technical… not a lot of blooming") |

## Rules (from all feedback so far)

1. One ground, `#121212`. No section has a solid fill of its own; only the footer does, and it is the ground.
2. No section ends on a hard edge: glows run past their section, guide lines fade, the closing has no fill.
3. No radial gradients for glows. Glows are blurred, cropped photographs (DF formula), static.
4. At most one wash in view at a time; washes sit on Roles, Why, Voices only.
5. Season Mix for page and section headings only; everything else sans.
6. No rejected images: AI expert portraits (hero-*, dom-*), the rooftop painting, BG-Frame-4.
7. Everything aligns to the 1216 shell: trust panel, roles grid, closing, footer.
8. Illustrations sit on the same ground as the open step card; no black panels, less glow.
9. Use only elements the site already has — no invented dots, chips or decoration; one headline, one line, one action.
10. Text meets WCAG AA: the faintest text tier is 50% ink (5:1 on the ground); blurred, closed content is `aria-hidden`.

## Open decisions (the meeting left these open) — proposed answers

1. **Technical vs organic.** M asks "are we planning to go more technical than organic?" and Laxmi answers
   "a combination of both". **Proposal:** technical structure, human subjects. Grids, hairlines, hard-timed easing and
   still, methodical illustrations (no pulsing or bloom); warmth comes only from real photographs of real experts.
2. **How Experts differs from Deccan.** M settles on: same type families and layout grammar, different identity
   through colour, buttons, imagery and illustration. **Proposal:** keep Season Mix + Inter, the 1216 grid, paper
   buttons and the nav exactly as Deccan; Experts owns teal, the double-chevron CTA, people-led photography and the
   glass step illustrations. Do not change fonts (Adi's question) — M records the earlier decision to share them.
3. **Ground.** DL `#121314`, DF `#111113`, U `#121212`. **Proposal:** keep `#121212` (your call); it is 1 level off DL.
4. **Washes.** DF uses them; DL does not (flat near-black sections). **Proposal:** follow DF at the lower 10–12%.
5. **Glass and noise values.** Puru's original "connect the dots" file was not found (searched the Experts design
   Figma `oWsOGQlRg24CwjAvbEKF6G` — its Site page is a light brand exploration). **Values above are provisional**
   from the meeting; send the link and they become one token change each.
6. **Nav fonts.** DL nav links use Inter Display; its button uses Instrument Sans. **Proposal:** Inter at its display
   optical size for both (already loaded); no new font for one button.
