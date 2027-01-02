# Blue Pen Ledger

The look of MyBudjet: a green accounting book, written in blue pen.
Every value below is a CSS custom property at the top of `index.html` (`:root`). Change it there, not in the rules.

## Surfaces and text
| Token | Value | Use |
|---|---|---|
| `--bg-page` | `#E3ECE4` | Ledger green: page, header, tabs |
| `--bg-card` / `--bg-card-subtle` | `#F6FAF6` / `#EAF1EB` | Sheets and tables / table heads, hover, totals |
| `--field` | `#FDFEFD` | Inputs |
| `--text-main` | `#14241D` | Ink |
| `--text-muted` / `--text-subtle` | `#4A5C53` / `#566A5F` | Labels / small notes |
| `--border` / `--border-strong` / `--border-field` | `#C6D3C9` / `#9DB0A3` / `#6F8278` | Rules / heads / input edges |

## The accent
`--primary` `#1B3FC4` is the pen. Use it only for the open tab, the main button, selected items, links and keyboard focus. Never use it for an amount or a plain card.

## Meaning colours
| Token | Use |
|---|---|
| `--pos` `#0B6B45` | Money in |
| `--neg` `#B3261E` | Money out, delete, errors |
| `--cash` `#0A5B75` | Cash back |
| `--warn-text` on `--warn-soft` | Needs a look |
| `--edited` `#FFF2CC` | A cell changed after it was saved |

- The first screen (average beside this period) has no meaning colours.
- Bank cards keep each bank's colours. Category totals keep the sheet's colours.
- Text must reach 4.5:1 contrast on both `--bg-page` and `--bg-card`.

## Type
- `--font-title`, **Reem Kufi**: page title, tab titles, panel titles. Its word space is narrow, so add `word-spacing:.2em`.
- `--font-body`, **IBM Plex Sans Arabic**: everything else, with `tabular-nums` so figures line up.
- Sizes: `--fs-s` 12.5, `--fs-m` 14, `--fs-l` 16, `--fs-xl` 21. The page title alone is 18.
- Both fonts are in `/fonts` (SIL Open Font License), so nothing is loaded from Google.

## Space and shape
- Spacing steps: `--sp-1` 4, `--sp-2` 8, `--sp-3` 12, `--sp-4` 16, `--sp-5` 24, `--sp-6` 32.
- Corners: 3 px for controls, 4 px for sheets. Only the user button is round.
- No shadows, except on the open menu. Rules separate things.
- A total row has a double rule above it, as in a paper ledger.
- The faint page lines never run behind figures.

## Motion
One movement: the ink line under the open tab, 0.22 s. It is off when the device asks for reduced motion.

## States
| State | Now |
|---|---|
| Keyboard focus | 2 px pen-blue outline |
| Open tab | Pen blue, ink line, `aria-current="page"` |
| Disabled | 55% opacity, no hover |
| Error / warning | `--neg` on `--neg-soft` / `--warn-text` on `--warn-soft` |
| Loading / empty | Plain text. To be designed in step 3 |
| Phone (720 px and less) | See below |

## Phone
- **Records** are two-line rows: what and amount, then when, account and category. The amount is never cut. Edit and Delete appear only in an opened row, so Delete is never beside a scrolling thumb.
- **New Entry** uses a 4-step grid: most fields take half, hour and minute a quarter, the amount a full line. A field with suggestion buttons takes a full line.
- **This period** folds to one line, and the choice is remembered on that device.
- Controls are at least 44 px high, suggestion buttons 36 px.

## Icons
Drawn in the page as 24 px line SVG, class `ic`, `currentColor`, `aria-hidden`. Always beside a word or on a labelled button.
