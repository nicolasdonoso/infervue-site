# Infervue design system

Audience: solar plant owners, O&M managers, grant reviewers and investors.
Feeling: precise, field-tested, calm. It should look like an engineering tool, not a consumer app.
Direction chosen without reference sites (UXKIN not connected). It is based on the product itself: sand and dust tones for the problem, a deep teal for the fix, amber only for soiling data.

## Name

**Infervue** = *inference* (how an AI model reaches its answers) + *view* (computer vision): the drone **sees** each panel row and the AI **infers** how dirty it is and whether cleaning pays. The site says this once, in a short line near the hero or in the "How it works" intro, for example: "Infervue = inference + view: we see every panel, then infer when cleaning pays." The steps Inspect (view) and Score/Decide (inference) mirror the two halves.

## Color

| Token | Light | Role |
| --- | --- | --- |
| `--bg` | #FAF8F4 | Page background (warm off-white, a nod to sand) |
| `--surface` | #FFFFFF | Cards, header on scroll |
| `--sand` | #EFE9DF | Section bands, quiet fills |
| `--border` | #E2DCD1 | Dividers, card and input borders |
| `--ink` | #16191D | Headings and body text (15.9:1 on bg) |
| `--muted` | #545B63 | Secondary text (6.7:1 on bg) |
| `--primary` | #0E5A52 | Buttons, links, focus ring (7.4:1 on white) |
| `--primary-hover` | #0A463F | Button and link hover |
| `--on-primary` | #FFFFFF | Text on primary |
| `--data-clean` | #2F7D6E | Soiling scale: clean (illustrations and charts only) |
| `--data-mid` | #D6AE5A | Soiling scale: moderate |
| `--data-dirty` | #B0602A | Soiling scale: dirty; never used for text |

One primary color; amber/orange appears only in soiling data. No gradients. Light mode only for launch.

## Typography

- Sans: **IBM Plex Sans** (400, 500, 600). Mono: **IBM Plex Mono** (400, 500) for labels, step numbers and data.
- Scale (size / line height): 56/60 display, 40/46 h2, 24/32 h3, 20/30 lead, 17/28 body, 15/24 small, 13/18 mono label.
- On phones: display 38/44, h2 30/36.
- Body lines max 66ch.

## Spacing and layout

- 4px base: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- Content width 1160px, side gutter 24px (16px on phones).
- Section padding 96px top and bottom (64px on phones).
- Sections are left-aligned; only the final call to action is centered.

## Shape and depth

- Radius: 4px (inputs, tags), 8px (buttons, cards), 12px (large panels).
- One shadow, for the hero visual only: `0 1px 2px rgba(22,25,29,.06), 0 8px 24px rgba(22,25,29,.06)`.
- Otherwise depth comes from borders and the sand band.

## Components

- **Button, primary:** primary fill, white text, 8px radius, 12px × 20px, 600 weight. Hover: primary-hover. Focus: 3px outline in primary at 2px offset.
- **Button, secondary:** transparent, 1px ink border, ink text. Hover: sand fill.
- **Link:** primary, underline 1px with 3px offset; hover primary-hover.
- **Card:** surface, 1px border, 8px radius, 24px padding, no shadow.
- **Mono label:** 13px Plex Mono, uppercase, 0.06em tracking, muted.
- **Nav:** wordmark left, links right, one primary button. Collapses to the wordmark and the button on phones.
- **Footer:** sand band, sources list, contact.

## Imagery and icons

- No stock photos. The hero shows an inline SVG "soiling map" of panel rows colored on the data scale, clearly labeled as an illustration.
- Real drone and field photos replace illustrations once pilots run.
- Icons: simple 1.5px line icons drawn inline; no emoji.
