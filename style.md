# Slime — Style & Design Decisions

Living record of the visual/interaction decisions for the Slime landing page
(`index.html`, `css/style.css`, `js/app.js`).

## Design tokens

| Token | Value | Usage |
|---|---|---|
| Primary dark (navy) | `#10243A` | Hero background, feature cards |
| Page background | `#fff` | `.cards-section` |
| Text on dark | `#fff` | Hero / feature card copy |
| Text on light | default | Body sections |
| Card radius | `10px` | Feature cards |
| Hero radius | `20px` | `.hero` |
| Base font | `"Manrope", system-ui, sans-serif` | Whole page |
| Section side gutter | `1%` | Hero and horizontal card rows |

## Hero & cards below the hero

- Hero uses `width: 98%; margin-left: 1%` with `20px` uniform radius.
- The three `.hero-alt` cards share the stack below the hero.
- The **second** card ("Save Smarter, Spend Better") carries the extra
  `.hero-alt-flat` class so its corners can be tuned independently from the
  first and third cards.

### Scroll reveal + width growth

Cards below the hero reveal and expand as they enter the viewport
(`IntersectionObserver` adds `.in`, `js/app.js`):

- Rest state: `opacity: 0`, `width: 90%`, `margin-left: 5%`,
  `margin-top: 40px`, `translateY(40px)`.
- `.in` state: `opacity: 1`, `width: 100%`, `margin-left: 0`,
  `margin-top: 0`, `transform: none`.
- Transition: `0.6s ease` on opacity, transform, width, and both margins.

Result: the card spreads sideways to fill the width and upward to absorb the
gap above it, giving a "fills the space" feel rather than a static block.
Note: `border-radius` on `.hero-alt` / `.hero-alt-flat` is currently `0`
(flat cards), intentionally decoupled from the horizontal growth.

## Feature cards (three horizontal cards)

- Container `.feature-cards`: `display: flex; gap: 24px; padding: 60px 1%`.
- Each `.feature-card`: `flex: 1` with `width: 100%` and fixed
  `height: 500px` (equal-width columns, equal height). Border-box sizing.
- `border-radius: 10px`, navy `#10243A` background, white text, `40px 32px`
  padding.

### Book-open hover effect

On hover, a diagonal "page" layer unfolds from the bottom-right corner, like
opening a book from its bottom-right corner:

- `.feature-card` is `position: relative; overflow: hidden` so the reveal is
  clipped to the card.
- `.feature-card::after` is a large panel (`140% x 140%`) with a
  `linear-gradient(135deg, #1B3A5C → #0C1B2C)`, a `border-top-left-radius:
  100%` curved page edge, and a soft shadow along that edge.
- Parked off-corner via `translate(100%, 100%)` with
  `transform-origin: bottom right`.
- On `:hover` it animates to `translate(0, 0)` over `0.5s ease`.
- `pointer-events: none` keeps card content interactive.

## Principles

- Keep card styling driven by shared classes so each card can be tuned with a
  single modifier (e.g. `.hero-alt-flat`).
- Prefer CSS-only interactions (pseudo-elements + transitions) over JS unless
  scroll position is required.
- Use the navy/white two-tone palette for contrast between hero/cards and
  content sections.
