# Rune

A dark, quiet Herdr window for working in one project at a time. A slim bar across the top holds a space chip and the tabs of that space; a second strip under it lists every space and every running agent; Files and Changes stack in a 280px column on the left; the terminal panes of the shown tab fill the rest as rounded cards. It is the shipped Terminals layout, re-skinned in graphite with a blue accent and with the Files and Changes panels added on the left.

![Rune](preview.png)

## What you see

The whole window is `#131619` with 6px of padding and 8px between regions. There is no system title bar; on macOS the traffic lights sit at (16, 18) on top of the layout.

**Top bar, 38px tall** (the whole bar drags the window):
- Left, after 72px of room for the macOS window buttons: the **space chip**, a 30px pill (`#252628`) with a stack icon and the shown space's name in `#e8e9eb` (max 160px, truncated).
- Next to it, the **tab tray**: a 36px rounded-16 strip (`#1d1f22`) holding one tab per tab of the space. Each tab is up to 260px wide (it shrinks when crowded), 13px text, rounded 13. It shows a 26px **program tile** (the program's own color and icon, for example the terminal prompt glyph on a green-tinted tile or the Claude mark on its orange tile), then the tab's name, then its folder in `#8b8f95` (`~` for home, `~/…` below it). The shown tab has a `#34373c` fill with a `#4a4d53` border; the others are borderless and only get a faint `#ffffff07` wash on hover.
- Far right: a command-key icon and a plus icon (17px, dim `#8b8f95`, brighter on hover). On Windows and Linux three round 24px window buttons (minimize, maximize or restore, close) follow them; on macOS there are none.

**Spaces and agents strip, 36px tall**, directly under the top bar, 4px of left padding, 6px gaps, scrolls sideways if it overflows:
- **Space chips**, one per space (all machines, in `spaces()` order): 28px tall pills, 13px text, name truncated at 150px. The shown space has a `#34373c` fill, a `#4a4d53` border and `#e8e9eb` text; the others are borderless, `#8b8f95`, and take a `#ffffff0d` wash on hover. A space whose most urgent agent is `working`, `blocked` or `done` shows a 9px dot in the theme's color of that name after its name; `idle` and no agent show none. After the last chip, a 28px round `+` button.
- A 1px, 18px-high `#25282c` divider, drawn only when at least one agent exists.
- **Agent tiles**, one per agent, in `agents()` order: 28px tall, radius 9, `#252628` fill, 12px text: the program's 15px icon, the program name (`Claude Code`, max 120px) in `#e8e9eb`, the name of the agent's space in `#8b8f95` (max 110px), then the same status dot. The focused agent has a `#4a4d53` border; the others take a `#34373c` fill on hover.

**Body**, a row with an 8px gap:
- **Left column, 280px wide** (never under 200px, 8px gap): **Files** on top (weight 3), **Changes** below (weight 2). Both are drawn bare: no border, rounded corners or panel background, so the `#131619` shows through. Files has a 32px header with "Files" and the space's folder name at the right, then an expandable tree with a single-letter git mark (`A`, `M`) at the right of changed files. Changes has a header with "Changes", a `N files` pill and the total `+added −removed`; below it the changed files (letter, folder in dim, file name in bright, per-file counts), the diff of the selected file, and a commit message box with a Commit button at the bottom.
- **Terminal area**, filling the rest: every pane of the shown tab is a card, `#17191c` fill, 1px `#24272b` border, radius 12, 8px between cards. The focused card's border becomes `#33363b`. A single pane is framed too. Each card has a **38px header**: the program icon, the pane's title in bold 14px (`#e8e9eb` when focused, `#a9adb3` when not), the folder in `#8b8f95` when the title doesn't already show it, then four small icon buttons at the right (split right, split down, zoom or unzoom, close).

Text: terminals use 15px (the layout sets `font_size: 15`); the font family comes from the person's settings.json (the screenshot uses Menlo at zoom 0.9). The accent is blue `#3b82f6`, selection `#264f78`.

## How it behaves

- **Agent status** shows on the tab tiles, the space chips and the agent tiles: a `working`, `blocked` or `done` agent puts an 11px dot, in the theme's `working` / `blocked` / `done` color with a 2px ring in the tray color, at the top-right corner of its tab's tile. `idle` and plain shells show no dot. The pane header has no status mark, and the top bar's space chip carries none.
- A tab's tile and folder follow its focused pane, else its agent pane, else its first pane.
- Click a space chip: `space.select`. Click `+`: `space.new` (named by Herdr, in the focused terminal's folder). Click an agent tile: `agent.focus` with that agent's terminal address, which also switches to its space and tab. The strip publishes its agent order with `setAgentOrder`, so `agent.next`, `agent.prev` and `agent.select {index}` walk the tiles left to right.
- Click a tab: `tab.select`. Right-click a tab: the shipped `menu` popup (200px wide) for that tab. Plus: `tab.new` in this space. Command-key icon: `app.palette`.
- Click the space chip: the shipped `picker` popup, 640px wide, 80% of the window high, 40px below the top edge, to switch spaces.
- Header buttons run `pane.split` (right, down), `pane.zoom` and `pane.close` on that pane. Clicking a header runs `pane.focus`. Button icons are `#5d6168` and turn `#d6d8db` on a `#ffffff0d` square on hover.
- Hover on tabs and buttons only changes colors; nothing moves or animates.
- Keys: `cmd-b` shows or hides the left column (Files and Changes) with `layout.toggle:left`. This is set under `"layout:rune"` in `keys.json` (see Watch out).
- Dragging the boundary between the left column and the terminals resizes it (down to 200px); Files and Changes can also be dragged against each other.

## Built from

One mod is its own, `rune-strip` (in this folder's `mods/rune-strip/`); the rest ship with Herdr. Make the layout by cloning:

```sh
herdr-app do layout.clone '{"name":"terminals","as":"rune"}'
```

then replace `layouts/rune.json` with the file below. (Writing the file by hand also works; `cloned_from` is only a record.)

Node tree:

| id | type | size | content |
|---|---|---|---|
| `root` | column, gap 8 | | |
| `tabs` | block | 38px, `window_drag` | mod `terminals-bar` |
| `strip` | block | 36px | mod `rune-strip` |
| `body` | row, gap 8 | rest | |
| `left` | column, gap 8 | 280px, min 200 | |
| `files` | block | weight 3 | mod `files`, props `{"bare": true}` |
| `changes` | block | weight 2 | mod `changes`, props `{"bare": true}` |
| `main` | block | rest | `{"tab": "active"}` with the pane frame below |

`mods/rune-strip/` has `mod.json` (`{ "place": "none", "title": "Rune spaces and agents strip" }`) and `main.js`, one `View` with no props. Its `render` reads `spaces()`, `agents()` and `theme()`, calls `setAgentOrder(agents().map(a => a.address))` on every render, and builds an `h_flex` of a chip per space, a `+` button, a divider when agents exist, and a tile per agent. Icons come from `a.program` (`svg(icon)` tinted in `program.color` when `tint`, else `image(icon)`). Commands: `space.select`, `space.new`, `agent.focus`. It has no timers and no state of its own.

Shipped mods used: `terminals-bar` (the top bar: space chip, tabs, buttons; opens `menu` and `picker`), `terminals-pane` (the pane header; its button icons come from `mods/pane/*.svg`), `files`, `changes`. `herdr` calls those make: `spaces()`, `panes()`, `theme()`, `home()`, `window()`, `props()`, `openOverlay`, `run`. Commands: `tab.select`, `tab.new`, `app.palette`, `pane.split`, `pane.zoom`, `pane.close`, `pane.focus`, `window.minimize|maximize|close`, `layout.toggle`. No programs run, nothing touches the network, and no files outside the Herdr home are read (`rune-strip` included). There is no art of its own.

`layouts/rune.json`:

```json
{
  "id": "root",
  "cloned_from": {
    "name": "terminals",
    "version": "0.1.20"
  },
  "type": "column",
  "children": [
    {
      "id": "tabs",
      "type": "block",
      "content": {
        "mod": "terminals-bar"
      },
      "size": {
        "px": 38
      },
      "window_drag": true
    },
    {
      "id": "strip",
      "type": "block",
      "content": {
        "mod": "rune-strip"
      },
      "size": {
        "px": 36
      }
    },
    {
      "id": "body",
      "type": "row",
      "gap": 8,
      "children": [
        {
          "id": "left",
          "type": "column",
          "size": {
            "px": 280
          },
          "min": 200,
          "gap": 8,
          "children": [
            {
              "id": "files",
              "type": "block",
              "content": {
                "mod": "files",
                "props": {
                  "bare": true
                }
              },
              "size": {
                "weight": 3
              }
            },
            {
              "id": "changes",
              "type": "block",
              "size": {
                "weight": 2
              },
              "content": {
                "mod": "changes",
                "props": {
                  "bare": true
                }
              }
            }
          ]
        },
        {
          "id": "main",
          "type": "block",
          "content": {
            "tab": "active",
            "pane": {
              "header": {
                "content": {
                  "mod": "terminals-pane"
                },
                "height": 38
              },
              "background": "#17191c",
              "border": {
                "width": 1,
                "color": "#24272b"
              },
              "focus": {
                "width": 1,
                "color": "#33363b"
              },
              "radius": 12,
              "gap": 8,
              "lone": true
            }
          }
        }
      ]
    }
  ],
  "background": "#131619",
  "padding": [
    6,
    6
  ],
  "theme": "graphite",
  "colors": {
    "accent": "#3b82f6",
    "background": "#131619",
    "border": "#25282c",
    "dim": "#8b8f95",
    "foreground": "#e8e9eb",
    "hover": "#ffffff0d",
    "muted": "#a9adb3",
    "raised": "#202225",
    "selection": "#264f78",
    "surface": "#17191c",
    "terminal_foreground": "#e6e7e9"
  },
  "font_size": 15,
  "gap": 8,
  "titlebar": "none",
  "traffic_lights": [
    16,
    18
  ]
}
```

`keys.json` addition (merge it into the existing file, don't replace it):

```json
{ "layout:rune": { "cmd-b": "layout.toggle:left" } }
```

## Watch out

- **Don't set `title`, `preview` or `options`.** The shipped file has none, and the layout works without them; Settings shows a plain frame for it.
- **Only `rune-strip` is copied.** `terminals-bar`, `terminals-pane`, `files` and `changes` are Herdr's own and are rewritten on every start; don't copy them into a share. Clone a mod (`mod.clone`) only to change its code.
- **There is no spaces sidebar and no agents list panel.** Spaces and agents live in the strip only; don't add a `sidebar` block. The strip does not group agents by space, show their helpers or titles, or let you reorder anything.
- **`cmd-b` needs the layout-scoped key.** This layout has no block called `sidebar`, so a global `cmd-b` bound to `layout.toggle:sidebar` does nothing here. Bind `layout.toggle:left` under `"layout:rune"`. `cmd-` keys are macOS; on Linux or Windows pick another key for the same action.
- The top bar's 72px left inset appears only on macOS with `titlebar: "none"` and not in full screen. Keep `traffic_lights` as `[16, 18]` so the window buttons sit inside it.
- The pane header's colors are fixed hex values, not theme names, so changing the theme does not recolor them. Changing the layout's `colors` does recolor Files and Changes.
- `font` and `ui_font` are left unset on purpose, so the person's settings.json decides the fonts. Set them in the layout only if the look must travel.
- Files and Changes only show a repository's branch, marks and diff when the space's folder is a git repo; otherwise Changes shows "Not a git repository".
- `bare: true` removes the panel border, radius and background so the left column's `#131619` shows through; keep it on both panels.

## Done when

1. `herdr-app check ~/.config/herdr-app/mods/rune-strip` passes, and `herdr-app status` shows `"layout": "rune"` and `"errors": []`, and no `layout.error` file exists in the Herdr home after `layout.switch {"name":"rune"}`.
2. The window has no system title bar. The top bar is 38px high; dragging empty space in it moves the window.
3. Directly under the top bar a 36px strip shows one chip per space, the shown one highlighted, and one tile per agent. Clicking another chip switches space; clicking an agent tile focuses that agent. A `working`, `blocked` or `done` agent puts a dot on its tile and on its space's chip.
4. The space chip in the top bar shows the space's name; clicking it opens the space picker below the top bar.
5. Each tab in the tray shows a program tile and its folder; the shown tab has the lighter fill and border. Starting a second tab with the plus icon adds a tab.
6. The left column is 280px wide with Files above Changes at roughly 3:2, both without borders, and dragging the boundary stops at 200px.
7. A modified file in a git space appears in Changes with `M`, its diff shows under it, and a changed or new file in an expanded Files folder carries the same letter mark (`TODO.md` shows `A`).
8. Each pane is a `#17191c` card with radius 12, 8px gaps and a 38px header; the focused one has the `#33363b` border. Splitting right gives two cards, and the header's zoom button fills the area with one.
9. An agent that is `working`, `blocked` or `done` puts a colored dot on its tab's tile; a shell or an `idle` agent puts none.
10. `cmd-b` hides the left column and shows it again.
11. A fresh build from this recipe, in an empty folder, produces the same `layouts/rune.json` and a screenshot (`herdr-app shot preview.png`) that matches the picture above in layout, colors and sizes.
