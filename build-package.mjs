// Builds package/value-maxxing-kit.zip: the shareable kit a friend unzips and
// uses with any AI tool (viewer.html + copy-paste prompts + schema + example
// reports). Everything comes from this folder, so rebuild after any change:
//
//   node build-prompts.mjs && node build-package.mjs
//
// Uses the system `zip` command (built into macOS and most Linux).
import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync, copyFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, "package");
const stage = path.join(out, "value-maxxing-kit");
const zipPath = path.join(out, "value-maxxing-kit.zip");

rmSync(out, { recursive: true, force: true });
mkdirSync(path.join(stage, "prompts"), { recursive: true });
mkdirSync(path.join(stage, "schema"), { recursive: true });
mkdirSync(path.join(stage, "example-reports"), { recursive: true });

const copy = (from, to) => copyFileSync(path.join(here, from), path.join(stage, to || from));
copy("viewer.html");
copy("FRAMEWORK.md");
copy("package-README.md", "README.md");
for (const f of readdirSync(path.join(here, "prompts"))) if (f.endsWith(".md")) copy("prompts/" + f);
for (const f of readdirSync(path.join(here, "schema"))) if (f.endsWith(".schema.json")) copy("schema/" + f);

// The example report is a real sample, trimmed to exactly the schema's keys.
const EXAMPLE = "whey-protein.json";
const schema = JSON.parse(readFileSync(path.join(here, "schema/report.schema.json"), "utf8"));
const ex = JSON.parse(readFileSync(path.join(here, "samples", EXAMPLE), "utf8")).report;
const trimmed = Object.fromEntries(Object.keys(schema.properties).filter((k) => k in ex).map((k) => [k, ex[k]]));
const missing = schema.required.filter((k) => !(k in trimmed));
if (missing.length) throw new Error(`example report is missing ${missing.join(", ")}`);
writeFileSync(path.join(stage, "schema/example-report.json"), JSON.stringify(trimmed, null, 2) + "\n");

// Every demo report, in the format the viewer's "Open a report file…" accepts.
const samples = readdirSync(path.join(here, "samples")).filter((f) => f.endsWith(".json")).sort();
for (const f of samples) copy("samples/" + f, "example-reports/" + f);

if (!existsSync(path.join(stage, "viewer.html"))) throw new Error("viewer.html missing from the package");
execFileSync("zip", ["-r", "-q", "-X", zipPath, "value-maxxing-kit"], { cwd: out });
const kb = Math.round(readFileSync(zipPath).length / 1024);
console.log(`package/value-maxxing-kit.zip written (${samples.length} example reports, ${kb} KB)`);
