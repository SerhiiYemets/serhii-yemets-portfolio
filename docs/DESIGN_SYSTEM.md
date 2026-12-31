# Design system

The portfolio reads like a precise technical specification: structure comes from rules, columns and alignment, and the content is the main visual. This document describes the tokens and shared components behind that look.

- Tokens: `app/globals.css`, as CSS custom properties.
- Components: `components/ui/`, with CSS Modules. There is no styling library and no Storybook.
- Theme: dark only. Color tokens are named by role, so a light theme can change the values without renaming them.

## Coverage

| Area | State |
| --- | --- |
| Home page, header, footer | Built from the tokens and shared components |
| All project pages, including `TechnicalCover` | Built from the tokens and shared components, with one style |
| Category pages | Built from the tokens and shared components |
| About, Contact, 404 | Built from the tokens and shared components |

## Principles

1. Use rules, columns and alignment for structure. Use a box only for an object that can be opened or that stands apart.
2. The name in the Hero and the SushiMax card are the boldest elements. Everything around them stays quiet.
3. Blue leads. Green, mint and lavender mark a meaning: code syntax, skill area or experience level.
4. Color is never the only sign. A level has a label and a marker shape, and an area has an icon.
5. Labels and controls do not cover the important part of an image.
6. Use an existing pattern before you make a new one.

## Color

### Surfaces and borders

| Token | Value | Role |
| --- | --- | --- |
| `--color-bg` | `#0b0f19` | Page |
| `--color-bg-subtle` | `#0d111c` | Footer, code card, neutral tag |
| `--color-card` | `#111827` | Card, hover of an outlined control |
| `--color-card-hover` | `#141d2f` | Pressed card |
| `--color-card-raised` | `#16213a` | Start of the gradient of the primary card |
| `--color-selected` | `#1c3158` | Active language, pressed outlined control |
| `--color-border` | `#1f2937` | Quiet rule |
| `--color-border-strong` | `#2a3548` | Card border, table rule |
| `--color-border-hover` | `#334155` | Label on a cover, scrollbar hover, dashed frame of an empty project list |
| `--color-border-control` | `#64748b` | Border of an outlined control |
| `--color-separator` | `#475569` | Separator in a plain list, frame of a certificate preview |
| `--color-grid-line` | `#94a3b8` at 7% | Background grid |

### Text and accent

| Token | Value | Role |
| --- | --- | --- |
| `--color-text` | `#f8fafc` | Main text |
| `--color-text-secondary` | `#94a3b8` | Secondary text |
| `--color-text-tertiary` | `#7c8ba1` | Least important text |
| `--color-accent` | `#3b82f6` | Focus outline, active line |
| `--color-accent-text` | `#60a5fa` | Accent text, icons, hover border |
| `--color-accent-text-strong` | `#bfdbfe` | Text on an accent surface, pressed text link |
| `--color-accent-fill` | `#2563eb` | Fill under white text |
| `--color-accent-fill-hover` | `#1d4ed8` | Hover of the fill |
| `--color-accent-fill-active` | `#1e40af` | Pressed fill |
| `--color-on-accent` | `#ffffff` | Text and icons on the fill |
| `--color-on-selected` | `#dbeafe` | Text on `--color-selected` |
| `--color-accent-soft`, `-tint`, `-border` | `#3b82f6` at 12%, 7%, 35% | Accent label, commercial column and "Outcome" block, accent label border |
| `--color-display-from`, `-to` | `#93c5fd`, `--color-accent` | Gradient of the name |
| `--color-glow`, `--color-glow-page` | `#3b82f6` at 24%, 20% | Glow behind the Hero, behind the header of a project page |

Put white text on `--color-accent-fill`, never on `--color-accent`: the second pair reaches only 3.68:1.

### Meaning

| Tokens | Role |
| --- | --- |
| `--color-level-commercial`, `-training`, `-studied` | Experience level |
| `--color-area-product`, `-data`, `-delivery` | Skill area |
| `--color-syntax-string`, `-key`, `-keyword`, `-muted`, `-gutter` | Code card |
| `--color-window-close`, `-minimize`, `-zoom` | Window dots of the code card |
| `--color-cover-stock`, `-catalog`, `-weather`, `-watchlist` | Accent of a technical cover, one for each motif |
| `--color-success`, `--color-success-soft` | Availability |

Skill names stay neutral.

### Media

| Token | Role |
| --- | --- |
| `--color-media-bg`, `--color-media-border` | Background of the player, inner border of the SushiMax cover |
| `--color-cover-grid` | Grid of a technical cover |
| `--color-overlay-label` | Surface under text on an image |
| `--color-overlay-dialog` | Page behind the video dialog |
| `--scrim-cover`, `--scrim-video`, `--scrim-video-hover` | Shade over a cover and over the video preview |

## Typography

Inter is the text typeface (`--font-sans`). The code card uses the system monospace stack (`--font-mono`).

| Token | Value | Use |
| --- | --- | --- |
| `--text-display` | `clamp(40px, 13vw, 56px)`; from 541px `clamp(56px, 5.8vw, 80px)` | Name in the Hero, title of a project page, code of the 404 page |
| `--text-headline` | `clamp(36px, 4vw, 52px)` | Title of the SushiMax card on the home page, `h1` of a category page, About, Contact and 404 |
| `--text-heading` | `clamp(30px, 5vw, 46px)` | Section heading |
| `--text-title` | 22px | Card title, largest size of the email address on Contact, role in the Hero, gallery title, block title of a project page up to 1024px, skill area up to 860px |
| `--text-lead` | `clamp(17px, 1.4vw, 19px)` | Lead paragraph |
| `--text-subtitle` | 18px | Section description, logo, mobile menu, skill area, name in the video caption, block title and overview of a project page |
| `--text-body` | 16px | Body text, buttons, links |
| `--text-small` | 14px | Secondary labels, eyebrow |
| `--text-caption` | 13px | Short labels only |

Line height is 1 to 1.1 for display text, 1.25 to 1.5 for titles and 1.6 to 1.7 for running text.

## Spacing and layout

| Token | Value |
| --- | --- |
| `--space-1` to `--space-10` | 4, 8, 12, 16, 20, 24, 32, 48, 64, 88px |
| `--space-section` | `clamp(64px, 6vw, 88px)`, above and below a section |
| `--space-page-end` | 80px, before the footer |
| `--container`, `--container-padding` | 1200px, 24px |
| `--header-height` | 72px |
| `--control-height`, `--control-height-compact` | 48px, 44px |

- A 1px line separates sections.
- The space before the footer comes only from the footer. The last block of a page adds no bottom padding.

## Radius, shadow and effects

| Token | Value | Use |
| --- | --- | --- |
| `--radius-xs` | 4px | Focus outline of plain elements, option inside a control |
| `--radius-sm` | 8px | Controls, tags, small images |
| `--radius-md` | 12px | Cards and media |
| `--radius-lg` | 16px | Player of the video dialog above 540px |
| `--radius-full` | 999px | Round elements |
| `--shadow-lg` | | Code card, SushiMax card on the home page, cover of a project page, video |
| `--shadow-control` | | Highlight on the top edge of a primary fill |
| `--blur-overlay` | 6px | Label on a cover, video dialog |

Other cards have a border and no shadow.

## Motion

| Token | Value | Use |
| --- | --- | --- |
| `--transition` | `--duration-state` (0.25s) with `--ease` | Every state change |
| `--duration-enter` | 0.6s | Entry of the Hero |
| `--stagger` | 0.08s | Delay between parts of an entry |
| `--nudge` | 3px | Movement of an arrow on hover |

- `Reveal` animates sections when they enter the screen. Its content is visible in the HTML from the server.
- With reduced motion, nothing moves. The global rule in `app/globals.css` cuts every duration, but a transform on hover still changes the position. Put it inside `@media (prefers-reduced-motion: no-preference)`.

## States

| Element | Hover | Pressed |
| --- | --- | --- |
| Primary button | `--color-accent-fill-hover` | `--color-accent-fill-active` |
| Outlined button, link or icon button | Border `--color-accent-text`, background `--color-card` | The same border, background `--color-selected` |
| Card that is a link | Border `--color-accent-text`; its action text reacts too | The action text reacts; a standard card also gets `--color-card-hover` |
| Text link, language option | Brighter or accent text | `--color-accent-text-strong` |
| Video preview | Border `--color-accent-text`, lighter shade, darker play button | The same border, play button `--color-accent-fill-active` |

Focus is a 2px outline in `--color-accent` with an offset of 3px, from `:focus-visible` in `app/globals.css`. The element keeps its own radius. Two exceptions: the skip link has an outline in `--color-text`, because its fill is blue, and `main` has the outline inside its edge, because it fills the screen.

The skip link is shown only on keyboard focus, so it has no hover or pressed state. The play button also takes its hover fill when the preview is focused.

The action inside the SushiMax card is not a separate link. It takes the primary fill when the card is hovered.

## Components

`Button`, `Card` and `Container` take the element or component to render in `as`, so links keep their own behaviour. The look comes from a named variant, not from boolean props.

### Button

| Prop | Values |
| --- | --- |
| `as` | `"a"`, `"button"`, `"span"`, `Link`, `TrackedLink` |
| `variant` | `primary`, `outlined` |
| `size` | `default` (48px), `compact` (44px), `icon` (44×44px) |

```tsx
<Button as={Link} variant="outlined" href="/contact">
    {t("contactMe")}
</Button>
```

- An outlined button is transparent. Set `--button-surface` on a parent when it needs a background, for example over the Hero grid.
- An icon button needs an `aria-label`. Pass `type="button"` when `as` is `"button"`.

### Card

| Variant | Use |
| --- | --- |
| `standard` | A link to a project or a contact channel |
| `primary` | SushiMax on the home page |
| `static` | A card that is not a link, for example an achievement, the details of a project, the facts on About or the email on Contact |

`Card` gives the surface and the states. The content defines its own layout.

### Tag and TagList

- `Tag` is a boxed label: `neutral` for a technology, `muted` for the number of hidden ones, `accent` for the category of the SushiMax card and of a project page, `overlay` for a label on a cover.
- `TagList` is a plain list with a thin vertical separator. It hides the separator at the start of each line, so none hangs at the end of a line. Its children are `li` elements.

### Container

One width for all sections. Change the side padding with `--container-padding`.

### SectionHeader

Optional eyebrow, `h2` and an optional description, inside `Reveal`. `layout="stacked"` (default) is placed above the content, `layout="column"` beside it. Children follow the text, for example a button. With `headingLevel="h1"` it is the header of a page, and the title is larger.

### RuledText

Paragraphs separated by rules, with an accent line at the top and the first paragraph in the main text color, inside `Reveal`. Its children are `p` elements. Used in the About section of the home page and on the About page.

### Project page

`ProjectPage.module.css` is the style of all 11 projects: grid and glow behind the header, title in display size, cover, ruled blocks with the title on the left, one panel with the details. "Outcome" is the emphasized block; its markers use `--color-area-delivery`. A GitHub button is outlined, also when it is the only button. The panel is a static `Card`.

A cover is a technical cover or an image of 16:9. The only rule for a single project is the crop of the SushiMax image, see "SushiMax cover". The gallery is ready, but no project has a second image yet.

### Category page

`SectionHeader`, then the cards in the same grid as on the home page: three columns, and one column up to 900px.

### About, Contact and 404

- About: `SectionHeader`, `RuledText` beside a static card with the facts, `SkillMatrix`, then a closing section with a primary button. One column up to 900px.
- Contact: `SectionHeader` beside the contacts, one column up to 900px. The email is a static card with a primary button, each other channel is a standard card. The phone number, the email address and the links are never cut.
- 404: the code in display size, then `SectionHeader` with a primary button. The grid and the glow are not used on these three pages.

### Unique components

`SkillMatrix`, `VideoLightbox`, `TechnicalCover`, `Header`, `Footer`, `LanguageSwitcher` and the code card in `Hero` stay separate and use the tokens.

## Breakpoints

Custom properties do not work in media query conditions, so these values are written directly.

| Width | Change |
| --- | --- |
| up to 1024px | Mobile menu; compact list instead of the code card; block titles of a project page above the text |
| up to 900px | One column for cards, About, Contact, video and a project page |
| up to 540px | Square SushiMax cover, stacked full-width buttons, facts in one column |

The button in the About section of the home page keeps its own width up to 540px. It is part of the approved look.

Use only these three in new code. Exceptions that keep the approved look: 860px (skills table, achievements), 720px (footer), 560px (achievement padding), 380px (header padding) and 359px (language switcher in the menu).

The 1024px value is repeated in `Header`, `Navigation`, `LanguageSwitcher`, `Hero`, `SkillMatrix`, the About page and the project page. The first four must change together.

## Accessibility

The target is WCAG 2.2 AA.

- Text has a contrast of at least 4.5:1, large text at least 3:1, in every state.
- The border of an outlined control has at least 3:1: 4.0:1 on the page, 3.7:1 on a card and 3.4:1 on the start of the SushiMax gradient.
- The active language has a border in `--color-accent`, because its fill alone is too close to the background. The active page has a line of 2px in `--color-accent` (5.2:1 on the page): under the text in the desktop menu, to the left of the text in the mobile menu.
- These borders do not need 3:1:
  - Card: its heading, text and action identify it.
  - Frame of the language switcher: each option is identified by its text.
  - Certificate preview: the link text "View certificate" identifies the link.
  - Video preview: the play button identifies it, 5.2:1 between icon and fill.
  - Rules and separators: decoration.
- Text over an image needs a surface. The caption of the video uses `--color-overlay-label`.
- Controls are at least 44×44px up to 1024px. The smallest desktop target is the language option, 38×29px.

## Exceptions

For the areas that use the system, direct values are allowed only here. Add a row with a reason before you add another one.

| Value | Where | Reason |
| --- | --- | --- |
| 1 to 3px | Borders, rules, dots, inner gaps of `LanguageSwitcher` | Hairlines are smaller than the spacing scale |
| 6px gap | Logo in `Header` and `Footer` | Optical space between two words |
| 15px text | Desktop menu | 16px leaves almost no free space at 1025px in Ukrainian |
| `clamp(11.5px, calc(0.9vw + 2.2px), 14px)` | Code card | The longest line must fit |
| `clamp(32px, 4vw, 44px)` | Figures of the achievements | Numbers that stand between title and heading size |
| 10px, 11px, `em` offsets | Level markers, window dots, separators, scrollbar | Geometry of a drawn shape |
| 17, 18, 20, 22, 30px | Icons in TSX, icon alignment in `SkillMatrix` | The icon size is a prop of the icon; it follows the text beside it |
| `3vw`, `4vw`, `9vw` | Middle value of a `clamp()` in `VideoLightbox` | Fluid step between two sizes |
| `16 / 9`, `16 / 10`, `21%` | Video, cover of a project page, standard cover, square SushiMax crop | Ratio and position of an image |
| 760×680px glow and its offset, 30% and 96% mask stops | `Hero` | Geometry of a decoration |
| `100deg`, `85%` | Gradient of the name in `Hero` | Direction and end of the approved gradient |
| `1ch`, `2ch` | Line numbers of the code card | The column follows the width of a digit |
| 560×420px glow and its offset, 64px grid, 720px height, 30% and 96% mask stops | Project page | Geometry of a decoration |
| 780px, 184px, 320px | Project page | Line length of the header, column of the block titles, width of the panel |
| 10×1px, `0.8em` | Project page | Marker of a list item |
| `clamp(min(36px, 10.5vw), 4vw, 52px)` | `--text-headline` on About | Below 343px the longest Ukrainian word of the title does not fit at 36px |
| `clamp()` with `7vw - 8.4px` | Email address on Contact | The address stays on one line at 320px |
| 320px | Facts on About | Width of the panel, as on a project page |
| 15, 16px icons | Project page | Icon size follows the text beside it |
| 5, 6, 7, 10, 14, 18, 32, 40, 56 and 96px, `cqi`, percentages and `clamp()` | `TechnicalCover` | The drawing and its text scale with the cover; the values keep the approved look |
| 12.5px | Endpoint in `TechnicalCover` | The longest endpoint must fit on a card |
| 320px, 560px container widths | `TechnicalCover` | The cover follows its own width, not the screen |
| 84px, 38px, 240px, 320px | Play button, language option, certificate preview | Size of one element |
| 380px, 520px, 640px, 1040px, 130px | Text blocks, video dialog | Line length and fit to the screen |
| 112px, 184px, 232px, `fr` columns | `Hero` list, `SkillMatrix`, SushiMax card | Column proportions |
| `1225 / 590`, `6 / 590`, `1225 / 595` | SushiMax cover | See below |
| 0.6s, 20px, 0.05 to 0.1s and the easing curve in TypeScript | `Reveal` and its callers | JavaScript values; keep them equal to the motion tokens |
| `#0b0f19` in `app/[locale]/layout.tsx` | Theme color | A meta tag cannot read a custom property |

### SushiMax cover

The source image is 1225×597px. It has a white line of 2px at the top, and its site header starts at 10px. On both cards, on the home page and on Commercial Projects, the image layer is 6px (in source pixels) higher than its frame, so 6 to 7px are cropped at every width: the line is hidden and the header is complete. On its project page the frame is `1225 / 595` and the image is aligned to the bottom, which crops the 2px of the line. The category label is always in the text of the card, never on this cover. If the image is replaced, check these numbers again.
