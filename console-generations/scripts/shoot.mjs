import { spawnSync } from "child_process";
import fs from "fs";
import os from "os";
import path from "path";

const chrome = "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe";
const out = path.join(os.tmpdir(), "hall-shots");
fs.mkdirSync(out, { recursive: true });

function shot(name, url, width, height) {
  const file = path.join(out, name + ".png");
  const result = spawnSync(chrome, [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
    `--window-size=${width},${height}`,
    `--screenshot=${file}`,
    url,
  ], { encoding: "utf8" });
  if (result.status !== 0) {
    console.error(name, result.stderr || result.stdout);
    process.exit(result.status || 1);
  }
  console.log(file, fs.statSync(file).size);
}

function dom(name, url) {
  const result = spawnSync(chrome, [
    "--headless=new",
    "--disable-gpu",
    "--dump-dom",
    url,
  ], { encoding: "utf8", maxBuffer: 20 * 1024 * 1024 });
  const html = result.stdout || "";
  fs.writeFileSync(path.join(out, name + ".html"), html);
  console.log(name, "dom", html.length);
  return html;
}

const base = "http://127.0.0.1:4173/";
shot("hall", base, 1440, 1400);
shot("mobile", base, 390, 900);
shot("nes", base + "#console/nes", 1440, 1400);
shot("switch2", base + "#console/switch2", 1440, 1400);
shot("ps5", base + "#console/ps5", 1440, 1200);

const hall = dom("hall", base);
const nes = dom("nes", base + "#console/nes");
const ps5 = dom("ps5", base + "#console/ps5");
const checks = [
  ["hall cards", hall.includes("data-open=\"nes\"") && hall.includes("data-open=\"switch2\"")],
  ["hall gens", hall.includes("Ninth generation") && hall.includes("Eighth generation")],
  ["nes price", nes.includes("$179.99") && nes.includes("Super Mario Bros.")],
  ["nes sold", nes.includes("500.01 million")],
  ["ps5 range", ps5.includes("$499.99") && ps5.includes("$899.99") && ps5.includes("$399.99")],
  ["ps5 game", ps5.includes("Grand Theft Auto VI")],
];
let failed = false;
for (const [label, ok] of checks) {
  console.log(ok ? "PASS" : "FAIL", label);
  if (!ok) failed = true;
}
if (failed) process.exit(1);
console.log("shots in", out);
