import fs from "fs";
import path from "path";
import vm from "vm";
import { fileURLToPath } from "url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "js", "data.js"), "utf8"), sandbox);
vm.runInNewContext(fs.readFileSync(path.join(root, "js", "glyphs.js"), "utf8"), sandbox);
const hall = sandbox.window.HALL;
const glyphs = sandbox.window.GLYPHS;
const problems = [];
if (hall.consoles.length < 40) problems.push("too few consoles: " + hall.consoles.length);
for (const c of hall.consoles) {
  if (!glyphs[c.id]) problems.push("missing glyph " + c.id);
  if (!c.blurb || !c.maker || !c.generation) problems.push("missing copy " + c.id);
  if (c.id !== "tg16" && !c.msrp) problems.push("missing msrp " + c.id);
  if (!c.games) problems.push("missing games " + c.id);
  if (!c.software) problems.push("missing software " + c.id);
  if (!c.avgGame) problems.push("missing avg " + c.id);
  if (!Array.isArray(c.topGames)) problems.push("bad top " + c.id);
  if (c.topGames.length > 3) problems.push("too many top " + c.id);
  for (const g of c.topGames) {
    if (!g.title) problems.push("blank title " + c.id);
  }
  if (c.priceLow && c.priceHigh && c.priceLow.usd > c.priceHigh.usd) problems.push("low above high " + c.id);
  if (c.priceLow && c.msrp && c.priceHigh && c.priceLow.usd > c.msrp.usd && c.priceLow.usd > c.priceHigh.usd) {
    problems.push("price order " + c.id);
  }
}
const gens = new Set(hall.consoles.map((c) => c.generation));
for (let i = 1; i <= 9; i++) if (!gens.has(i)) problems.push("missing generation " + i);
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log("ok", hall.consoles.length, "consoles", Object.keys(glyphs).length, "glyphs");
console.log(hall.consoles.map((c) => c.generation + " " + c.id + " msrp=" + (c.msrp ? c.msrp.usd : "—") + " games=" + (c.games.display || c.games.count || "—") + " sold=" + (c.software.units || "—") + " top=" + c.topGames.length).join("\n"));
