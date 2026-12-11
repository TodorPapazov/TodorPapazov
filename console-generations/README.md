# The Generation Hall

A visual index of 44 consoles, from the Magnavox Odyssey to PlayStation 5, Xbox Series X|S, and Nintendo Switch 2. Open any system and the page becomes its dossier.

Each dossier shows:

- Launch MSRP in the United States
- The highest and lowest official US prices, when a second price existed
- How many games were created for it
- The typical price of a new game
- How many games were sold, in units
- The biggest sellers on that console

## Open it

Published page: [todorpapazov.github.io/console-generations](https://todorpapazov.github.io/console-generations/). It is linked from the portfolio at [todorpapazov.github.io/#work](https://todorpapazov.github.io/#work).

From this folder:

```powershell
node scripts/preview.mjs
```

Then open `http://127.0.0.1:4173/`.

The Pages copy is `docs/console-generations/`. After a change to this folder, copy `index.html`, `css/`, and `js/` there before publishing.

The page is static. `js/data.js` is generated from the research files:

```powershell
node scripts/build-data.mjs
node scripts/check-data.mjs
```

## How to read the numbers

Prices are official United States list prices for the console, not what a used one costs today. If a company only ever listed one price, the highest and lowest tiles say so.

“Average price per game” is the usual shelf price of a new game in that console’s main years, or a documented range. Publishers do not report a mean of every release.

“Games sold” is copies, not dollars. Pack-ins are included when the publisher counted them. Where a company never published a lifetime total, the tile says so instead of guessing.

Figures were compiled on 11 December 2026. Nintendo totals are the company’s consolidated numbers as of 30 September 2026 unless a note says otherwise. Microsoft does not publish lifetime game shipments for Xbox, so those tiles stay empty on purpose.
