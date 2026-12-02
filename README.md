# Fractional display scale: view vs. container border

Minimal repro for SUPPORT-2872. No Workspace, no platform: one window, a div with a 1px red border, and a View placed over the div's placeholder with `view.showAt(bounds)`.

## Run (Windows)

1. Set Windows display scale to a fractional value (125%, 150%, 151%, 175%) and sign out/in.
2. `launch-windows.bat` (needs node and the OpenFin RVM at `%LOCALAPPDATA%\OpenFin`). It serves this folder on `http://localhost:8081` and launches `app.fin.json` (runtime 45.150.102.16; change `runtime.version` to test another runtime).
3. Resize the window by dragging. The header prints `devicePixelRatio`, the placeholder rect, the bounds sent and the bounds the runtime reports.

The drop-down chooses what is sent to `showAt`:

| Mode | Sends | Result at fractional scales |
| --- | --- | --- |
| `floor` | `Math.floor` of the rect (what the layout did before) | View covers the top/left border |
| `inset` | rounds inwards in device pixels, with a spare pixel on the right/bottom | Borders visible, gap between view and border is 0-3 device px and differs per side and per window size |
| `raw` | the fractional numbers as they are | Runtime reports the floored numbers (`8.66` -> `8`), so same as `floor` |

## Reading the header

One row per edge: what the page's placeholder wants (fractional DIP), what was sent, what the runtime has, and the gap in device pixels (`placeholder edge - view edge`, times `devicePixelRatio`).

- Red row, `covers border`: the view sticks out past the placeholder (negative gap) and hides the border.
- `UNEVEN`: no edge is covered, but the gaps differ by more than 1 device pixel between edges.
- `EVEN`: all gaps are within 1 device pixel of each other.

The gaps are computed from DIP bounds. The runtime's own DIP to device-pixel rounding happens after this and can add up to about 1 more pixel per edge, which only shows on screen.

## What to look at

- At 100%/200% the view fits the border exactly.
- At fractional scales the border is snapped to whole device pixels (0.571 DIP at 175%, 0.662 DIP at 151%), so the placeholder rect has fractions, and bounds are whole DIPs, so no whole-DIP bounds line up with the painted border on all four sides.
