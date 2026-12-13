# AXIA Design Specifications

Use this handoff to bring the visual language of the AXIA site into an existing design system website. The archive includes the original stylesheets, React markup, and card shader for reference. The scoped `axia-foundations.css` file is a portable adaptation of the site’s main foundations and controls.

## Color

| Role | Value | Use |
| --- | --- | --- |
| Cream | `#faf6ef` | Text on dark surfaces and primary button fill |
| Warm white | `#fdfbf8` | Footer and local picks surfaces |
| White | `#ffffff` | Main light surface |
| Ink | `#241e20` | Text on light and dark button fill |
| Muted on dark | `#cbc9c5` | Secondary copy on dark |
| Muted on light | `#494545` | Secondary navigation on light |
| Soft gray | `#f2f2f2` | Currency section surface |
| Forest | `#0c1712` | Support panel |
| Form background | `#0e1612` | Application dialog with a `#1b2a23` radial tint |
| Pale sage | `#bcd6bd` | Form focus and progress fill |
| Primary hover | `#e8e4de` | Cream button hover |
| Dark button hover | `#403b3b` | Ink button hover |
| Outgoing chat | `#2d3c34` | Sent bubble |
| Incoming chat | `#e4e9ec` | Received bubble |
| Rewards accent | `#887fff` | Rewards icon |
| Download badge | `#f1efec` | Store badges and social hover |

Use the light and dark surface settings in the portable CSS to check contrast. The home hero uses `linear-gradient(112deg, #232322, #101518 90%)`.

## Typography

Install `@fontsource/marcellus` and `@fontsource-variable/dm-sans` in the design system project to load the same fonts. Import `@fontsource/marcellus/latin-400.css` and `@fontsource-variable/dm-sans/index.css` once at the entry point or in the Storybook preview.

| Role | Family | Size and line height | Letter spacing |
| --- | --- | --- | --- |
| Home hero | Marcellus 400 | `clamp(36px, 5vw, 64px)` / 1 | `-.07em` |
| Home hero at 740px and below | Marcellus 400 | `clamp(36px, 8.7vw, 48px)` / 1.06 | `-.07em` |
| Section heading | Marcellus 400 | Typically `clamp(36px, 5vw, 64px)` / 1.04 | Example-specific |
| Application question | Marcellus 400 | `clamp(34px, 5vw, 54px)` / 1.08 | `-.055em` |
| Hero description | DM Sans Variable | 18px / 26px, 16px / 24px on mobile | `-.022em` |
| Header navigation | DM Sans Variable 550 | 14px, fluid 12–14px on mobile | Inherited |
| Footer text | DM Sans Variable | 14px / 20px | `-.03em` |
| AXIA byline | DM Sans Variable 500 | 11px / 1.2 | `.015em` |

## Layout and controls

- Page gutter is `clamp(1rem, 3vw, 2.5rem)`. Shared section spacing is `clamp(24px, 4vw, 56px)`. Header navigation moves below the logo and CTA at 820px. Footer links switch from six columns to three at 1100px and two at 760px.
- **Primary button.** Cream fill, ink text, weight 550, 99px radius, minimum 180 × 56px. The compact header variant is a minimum of 105 × 32px on desktop and 105 × 44px on mobile. Light header surfaces use an ink fill with white text.
- **Text field.** A transparent control with a 1px underline in white at 32% opacity. The underline turns pale sage when the field receives focus. Application inputs use `clamp(22px, 4vw, 32px)` type, 12px vertical padding, and `#94a099` placeholder text. Give each field a visible label and associate hint or error text with the input when present.
- **Choice card.** A full-width outline button with a 14px radius, 15px × 18px padding, and 18px text. Hover and selected states use a faint white fill and sage border. Finish swatches are 56px wide with a 1.586:1 ratio and 4px radius.
- **Progress.** A 3px track with a translucent white background and pale sage fill. Use the native progress element with an accessible label.
- **Other surfaces.** Local picks use 8px corners. Support bubbles use 24px corners. The support panel uses `clamp(28px, 3vw, 48px)` with a 26px radius at 520px and below.
- **Focus and motion.** The site’s base focus indicator is 2px with a 4px offset. Application steps enter over 300ms with a 14px vertical shift. The card fan enters over 750ms with 80ms increments between variants. Preserve the reduced-motion rules when adopting these animations.

## Payment cards

The card face is 85.6:53.98 with a 3.2-unit corner radius in shader coordinates. The AXIA lettering, silver chip, and Visa lettering are defined in the React renderer and shader. The CSS sets the proportions, chip placement, and composition. The finish colors below are shader inputs.

| Finish | Base | Stripe contrast | Highlight strength |
| --- | --- | --- | --- |
| Black steel | `#101010` | .65 | .12 |
| Sage | `#729581` | .32 | .24 |
| Silver | `#b6b6b9` | .2 | .38 |

The renderer uses Three.js and Motion. For a static component preview, use an approved card image or static recreation. Give each finish its own accessible name. Preserve the AXIA wordmark geometry from `src/App.tsx` if reusing the logo.

## Using the CSS

Import `axia-foundations.css` and wrap component examples in an `.axia-design` element. Apply `data-axia-surface="dark"` to that wrapper or an inner section to preview dark surfaces. The extracted classes include `.axia-display`, `.axia-body`, `.axia-button`, `.axia-field`, `.axia-choice`, and `.axia-progress`.

The archived `src/*.css` files preserve the full site styles and their original selector names. They include selectors such as `:root`, `body`, and `.premium`. Use them as source references or load them in an isolated preview. The matching TSX files show the markup and state attributes those rules expect. Image assets and dependency installs are outside this CSS handoff.
