# Value Maxxing kit

Type a product category and get a **buying strategy** instead of one "best product": your top 3 picks with a price check on each, what you should expect to pay, prices broken down by segment, a profile of every brand, and when to buy.

This kit works with **any AI tool that can search the web** (Claude, ChatGPT, Gemini and others). No API key, no account, nothing to install.

## The 3-step workflow (easiest: use `viewer.html`)

1. Open **`viewer.html`** in a browser (double-click it).
2. Under **"Use another AI tool instead (copy-paste prompts)"**:
   - **Step 1.** Type a category, optionally your situation, and how much you know. Click *Copy* and paste it into a **new AI chat with web search on**. The AI writes a long research brief.
   - **Step 2.** In the same chat, click *Copy* on the structuring prompt and send it. The AI replies with a JSON code block.
   - **Step 3.** Paste that reply into the viewer. It checks the data, then draws the full report.

If the AI's reply gets cut off in step 2, switch to **three smaller prompts**, send them one after another, and paste all three replies together. They merge automatically.

## What a report shows you

- **Top 3 picks**: best value, best of class and a budget pick. Each has a Google Flights-style gauge showing whether today's price is lower than usual, typical or higher than usual, a target price, and whether to buy now or wait for a sale.
- **Prices by segment**: the price range for each part of the market, split by whatever drives price in that category (carat weight for diamonds, ply for toilet paper, organic vs. conventional for food, or budget / mid-range / premium).
- **Brands compared**: what each brand is known for, pros and cons, price range and a verdict.
- **Price per unit that makes sense**: for example cents per pod or dollars per carat, so different sizes compare fairly, plus the point where paying more stops buying much more quality.
- **Evidence**: how to read the specs, marketing claims to ignore, value traps, sale timing and ready-made shopping lists.
- **Quick read or Full report**, and export to an HTML file, Word or PDF.

## Try it first

The `example-reports/` folder has 12 finished reports (diamond tennis bracelets, robot vacuums, whey protein, Japanese sunscreen, champagne and more). In the viewer, click **Open a report file…** and pick one to see what you'll get.

## No viewer? Use the files directly

- `prompts/1-research-prompt.md`: the research prompt (fill in the [brackets])
- `prompts/2-structure-prompt-all-in-one.md`: turns the brief into JSON
- `prompts/2-structure-prompt-part1..3.md`: the same, split in three
- The research brief is readable on its own; the JSON is only needed for the viewer.

## What's in the box

| Path | What it is |
|---|---|
| `viewer.html` | Single-file app: prompt builder and report viewer. Works offline. |
| `example-reports/` | 12 finished reports to open in the viewer |
| `FRAMEWORK.md` | The thinking behind it |
| `prompts/` | Copy-paste prompts for any AI tool |
| `schema/report.schema.json` | JSON Schema of a report |
| `schema/part1..3.schema.json` | The schema split into three smaller schemas |
| `schema/example-report.json` | A complete valid example (whey protein) |

## Tips

- **Use a tool with web search.** Without it, prices are guesses. The prompt tells the AI to stop if it can't browse.
- **Check prices before buying.** They come from whatever the AI found when it did the research.
- **Long replies are the usual failure.** Chat tools limit reply length; that's what the three-part mode is for.
- What you type and paste saves as you go, so reloading doesn't lose it. Reports you open are kept under **My reports** in your browser. For a copy that survives clearing your browser, use **Manage & back up → Download backup**.
- Developers: the prompts and schema are plain text and JSON. Wire them to any model API (a research call with web search, then a structuring call with the schema) and paste the result into the viewer.
