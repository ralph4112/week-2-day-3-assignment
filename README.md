# Week 2, Day 3 — DOM Manipulation

Browser-based JavaScript assignment covering DOM selection, element creation, event listeners, and dynamic styling. Three interactive apps: a character counter, shopping list, and calculator.

## Setup

No build tools or dependencies required — open the HTML files directly in a browser, or use a local server:

```bash
# Option A — open directly
start counter.html        # Windows
open counter.html         # macOS

# Option B — local server (optional)
npx serve .
```

### Repository structure

```
week-2-day-3-assignment/
├── README.md
├── counter.html         → Task 1: Character Counter
├── counter.css
├── counter.js
├── shopping-list.html   → Task 2: Dynamic Shopping List
├── shopping-list.css
├── shopping-list.js
├── calculator.html      → Task 3: Calculator (+ keyboard bonus)
├── calculator.css
└── calculator.js
```

## Tasks

### Task 1: Character Counter (`counter.html`)

- Textarea with a 280-character limit
- Real-time `"0/280 characters"` display via `input` event
- Counter and border turn **orange** at 261–280 characters
- Counter and border turn **red** when over 280
- Post button disabled when over the limit

### Task 2: Dynamic Shopping List (`shopping-list.html`)

- Add items with name and quantity (default 1)
- Each item has **Bought** (strikethrough + grey) and **Delete** buttons
- Remaining count updates automatically (unbought items only)
- Red error message when adding with an empty name
- All list items built with `document.createElement()`

### Task 3: Calculator (`calculator.html`)

- Full button grid generated in JavaScript
- Supports digits, decimal point, `+`, `-`, `×`, `÷`, `=`, and `C`
- Chained operations evaluate left-to-right (e.g. `5 + 3 × 2 = 16`)
- **Bonus:** keyboard support — digits, operators, Enter/=, Escape/C, `.`, Backspace

## How to test

1. Open `counter.html` — type text and watch the count change colour near and past 280.
2. Open `shopping-list.html` — add items, mark some as bought, delete others.
3. Open `calculator.html` — click buttons or use the keyboard to perform calculations.
