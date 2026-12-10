# Value Maxxing

Type a product category and get a **buying strategy**: what's worth buying, what to pay, and when to buy it, instead of a single "best product" pick.

**[Open the live demo →](https://jkw2lo.github.io/value-maxxing/)** It has fifteen sample reports, including office chairs, espresso machines, golf balls, diamond tennis bracelets, robot vacuums, whey protein, laundry pods, Japanese sunscreen, champagne and Porsches.

![Demo home: sample reports](screenshots/home.png)

## What a report gives you

- **Top 3 picks:** best value, best of class and a budget pick, each with its target price and a Google Flights-style gauge showing whether today's price is lower than usual, typical or higher than usual, plus *on sale now* or *wait for a sale* (and which sale).
- **Deals found:** specific offers seen while researching, with store, price, price per unit and link.
- **Price per unit that makes sense for the category:** for example ¢ per pod, $ per ml of paint or $ per square foot of toilet paper, so different pack sizes compare fairly.
- **Where extra money stops paying off:** the price per unit above which you mostly pay for brand or rarity, with a chart.
- **Prices by segment:** the price range for each segment of the market, split by whatever drives price in that category: carat weight for diamond jewelry, ply for toilet paper, organic vs. conventional for food, or budget / mid-range / premium when nothing else fits. Each segment gets a typical price and a best-value pick.
- **Brands compared:** a short profile of every brand in the report, with its positioning, pros and cons, price range, who it suits and a verdict.
- **Evidence:** a guide to reading the specs, marketing claims that don't matter, value traps, tiers, what experts and owners agree on, a product table with scores, sale timing, and ready-made shopping lists.
- **Two reading modes:** a 3-minute Quick read or the Full report. Export either as an HTML file, a Word document or a PDF.

![A report: strike price, our call, deals found](screenshots/report.png)

## How it works

1. **Research.** Claude maps the category: brands, tiers, specs, and reviews from experts and owners. In **Live prices** mode it opens real store pages in the Claude desktop app's browser to read current prices. **Quick estimate** mode works from Claude's own knowledge.
2. **Structure.** The research is turned into JSON that matches a schema, in three parts that run in parallel. The parts are merged, checked and cleaned (gaps, filler text, mismatched units).
3. **Render.** One self-contained HTML file draws the report, with charts as inline SVG. There's no framework and no build step for the app itself.

Several reports can run at once (up to three). Each shows in the sidebar with its current step while it runs; you can read other reports meanwhile, and a finished one lands at the top of the list.

The full app runs as a Claude Artifact. Report generation uses the viewer's own Claude account, and reports are saved there too. **The demo here is read-only:** generation is turned off, and it shows reports that were already made.

The thinking behind the reports is in [FRAMEWORK.md](FRAMEWORK.md).

## Use it with any AI tool (no API key)

The same viewer also works without Claude, through copy-paste prompts:

1. Open `viewer.html` in a browser.
2. Fill in the category, then copy the **research prompt** into an AI chat with web search turned on.
3. Copy the **structuring prompt** into the same chat. It replies with JSON.
4. Paste the reply into the viewer. It checks the data and draws the report.

If the reply gets cut off, switch to **three smaller prompts** and paste all three replies together. The prompts are also plain files in [`prompts/`](prompts/).

## What's in the repo

| Path | What it is |
|---|---|
| `viewer.html` | The whole app in one file: report generator, viewer, library and exports |
| `artifact.html` | The version published as a Claude Artifact (built from `viewer.html`) |
| `docs/index.html` | The read-only demo (built from `viewer.html` and `samples/`), served by GitHub Pages |
| `samples/` | Sample report data (JSON) used by the demo |
| `prompts/` | Copy-paste prompts for any AI tool |
| `schema/` | JSON Schema for a report, in full and split into three parts |
| `FRAMEWORK.md` | The method: the four calculations each report makes and how the report is layered |
| `build-artifact.mjs` / `build-demo.mjs` / `build-prompts.mjs` / `build-package.mjs` | Build scripts (Node, no dependencies) |
| `package-README.md` | The README inside the shareable kit zip |

## Building

```bash
node build-demo.mjs      # viewer.html + samples/*.json → docs/index.html
node build-artifact.mjs  # viewer.html → artifact.html
node build-prompts.mjs   # viewer.html → prompts/*.md + schema/*.schema.json
node build-package.mjs   # → package/value-maxxing-kit.zip, the shareable kit (viewer, prompts, schema, example reports)
```

To add a report to the demo, open it in the app, choose **Download → Report file**, and pull out its data. The file has a `<script id="vm-report-data">` tag holding `{ expertise, report }`. Save that as `samples/<name>.json`, then run `node build-demo.mjs`.

## Notes

- Prices in the sample reports were checked on each report's research date. They've likely changed since.
- The diapers, figure skates, Porsche, toilet paper and watercolor paper reports were rebuilt from older exports, which didn't save the one-line verdict. Their recommendation is worked out from the product data instead.
