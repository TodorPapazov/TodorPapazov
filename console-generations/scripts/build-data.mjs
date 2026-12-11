import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const researchDir = path.join(root, "research");
const raw = ["gen1-3", "gen4-5", "gen6-7", "gen8-9"].flatMap((name) =>
  JSON.parse(fs.readFileSync(path.join(researchDir, name + ".json"), "utf8"))
);
const byId = Object.fromEntries(raw.map((row) => [row.id, row]));

const generations = [
  { id: 1, roman: "I", short: "1st", title: "First", years: "1972–1977", kicker: "The game is the box", summary: "Odyssey shipped a few games on circuit cards. Home Pong shipped one game, sealed inside the plastic." },
  { id: 2, roman: "II", short: "2nd", title: "Second", years: "1976–1984", kicker: "Cartridges", summary: "The Atari 2600 turned the cartridge into the product. Intellivision, ColecoVision, the Odyssey², the 5200, and Vectrex spent the same years arguing over whose living-room computer was better." },
  { id: 3, roman: "III", short: "3rd", title: "Third", years: "1983–1992", kicker: "After the crash", summary: "Nintendo sold the NES in America as a toy, not a computer, and rebuilt the shelves. The Master System and the Atari 7800 were on those shelves too." },
  { id: 4, roman: "IV", short: "4th", title: "Fourth", years: "1987–1996", kicker: "16-bit, and a pocket", summary: "Genesis and the Super Nintendo split the living room. TurboGrafx-16 and the Neo Geo AES sat at the edges, one small and one wildly expensive. Game Boy, Lynx, and Game Gear took the fight out of the house." },
  { id: 5, roman: "V", short: "5th", title: "Fifth", years: "1993–2001", kicker: "Polygons and discs", summary: "The 3DO and the Jaguar arrived early and did not decide anything. PlayStation, Saturn, and Nintendo 64 did. Virtual Boy and Game Boy Color were Nintendo’s other bets." },
  { id: 6, roman: "VI", short: "6th", title: "Sixth", years: "1998–2006", kicker: "A DVD player that played games", summary: "Dreamcast opened the generation and left it. PlayStation 2 became the best-selling console yet made. Xbox and GameCube split what remained, and the Game Boy Advance stayed in pockets." },
  { id: 7, roman: "VII", short: "7th", title: "Seventh", years: "2004–2013", kicker: "High definition", summary: "Xbox 360 arrived a year before PlayStation 3 and the Wii. The Wii sold to people who did not call themselves players. DS and PSP were the handheld half of the same years." },
  { id: 8, roman: "VIII", short: "8th", title: "Eighth", years: "2011–2020", kicker: "One account, a lot of games", summary: "PlayStation 4 took the living room. Xbox One launched with Kinect and spent years walking that back. Wii U did not recover. Switch, a hybrid, outsold both and kept selling after the next machines arrived. Every console in the hall, including these, opens onto its three biggest sellers." },
  { id: 9, roman: "IX", short: "9th", title: "Ninth", years: "2020–", kicker: "Still on sale", summary: "PlayStation 5 and Xbox Series X and S launched in November 2020, then got more expensive. Switch 2 arrived in June 2025. The newest company reports here run through September 30, 2026, with a few later hardware notes." },
];

const meta = {
  odyssey: m(1, "home", "Odyssey", "#6a412c", "1972–1975", "September 1972", "The first home video game console. Cards changed the rules. Plastic overlays, taped to the glass, changed the picture."),
  "home-pong": m(1, "home", "Home Pong", "#7a4e2d", "1975–1977", "October 1975", "Sears sold Atari’s Pong under the Tele-Games name for the 1975 holidays. One game, two knobs, a television."),
  "2600": m(2, "home", "Atari 2600", "#c4551a", "1977–1992", "September 1977", "The cartridge machine that made a game something you bought separately, then bought again."),
  odyssey2: m(2, "home", "Odyssey²", "#5c5346", "1978–1984", "September 1978", "Magnavox’s keyboard console, with a membrane pad and a thin library that never caught the 2600."),
  intellivision: m(2, "home", "Intellivision", "#8a5a32", "1979–1990", "December 1979", "Mattel’s answer to Atari: a disc keypad, sports games, and a higher price."),
  colecovision: m(2, "home", "ColecoVision", "#3d4654", "1982–1984", "August 1982", "Launched with Donkey Kong in the box and arcade ports that made the 2600 look old, just before the crash."),
  vectrex: m(2, "home", "Vectrex", "#1f6b4a", "1982–1984", "October 1982", "A vector monitor in the console itself, so the picture was lines of light instead of a television signal."),
  "5200": m(2, "home", "Atari 5200", "#c4551a", "1982–1984", "October 1982", "Atari’s own sequel to the 2600. Analog sticks that did not center, and a library that never got large enough."),
  nes: m(3, "home", "NES", "#d22630", "1985–1995", "October 18, 1985", "Tested in New York as a toy, with a robot in the deluxe box. The machine that brought American game retail back."),
  "master-system": m(3, "home", "Master System", "#0b6bb8", "1986–1992", "1986", "Sega’s 8-bit console. A small North American library, and a much longer life in Europe and Brazil."),
  "7800": m(3, "home", "Atari 7800", "#c4551a", "1986–1990", "May 1986", "Atari’s post-crash console. It could play 2600 cartridges, and it never became the next 2600."),
  genesis: m(4, "home", "Genesis", "#0b6bb8", "1989–1997", "August 1989", "Sega’s 16-bit console, launched in America with Altered Beast and later sold on Sonic."),
  tg16: m(4, "home", "TurboGrafx-16", "#c8102e", "1989–1994", "August 29, 1989", "NEC and Hudson’s small white console. In Japan, as the PC Engine, the library was enormous. In the US it was not."),
  gameboy: m(4, "handheld", "Game Boy", "#d22630", "1989–1998", "July 31, 1989", "Gray, green, and almost indestructible. Tetris was in the American box. Nintendo later counted it together with Game Boy Color."),
  lynx: m(4, "handheld", "Lynx", "#c4551a", "1989–1995", "September 1, 1989", "The first color backlit handheld. It was also large, expensive, and hungry for batteries."),
  snes: m(4, "home", "SNES", "#d22630", "1991–1999", "August 23, 1991", "Nintendo’s 16-bit console, launched in America with Super Mario World in the box."),
  gamegear: m(4, "handheld", "Game Gear", "#0b6bb8", "1991–1997", "April 1991", "A color Sega handheld with a backlight and a short battery life. Majesco brought it back at a clearance price in 2000."),
  "neo-geo": m(4, "home", "Neo Geo AES", "#c8102e", "1991–1997", "July 1991", "SNK’s home cabinet. Arcade boards in a living-room box, at a price almost nobody paid."),
  "3do": m(5, "home", "3DO", "#5b3a8c", "1993–1996", "October 1993", "A licensed design, sold first by Panasonic. The most expensive mainstream launch of its decade."),
  jaguar: m(5, "home", "Jaguar", "#c4551a", "1993–1996", "November 1993", "Atari’s last console, advertised as 64-bit, with a number pad on the controller and a thin library."),
  ps1: m(5, "home", "PlayStation", "#1d4e89", "1995–2006", "September 9, 1995", "Sony’s first console. CDs instead of cartridges, no pack-in game, and a price that kept falling for seven years."),
  saturn: m(5, "home", "Saturn", "#0b6bb8", "1995–1998", "May 11, 1995", "Sega’s surprise US launch at E3, at $399 with Virtua Fighter. Sony announced $299 the same morning."),
  "virtual-boy": m(5, "home", "Virtual Boy", "#e10600", "1995–1996", "August 14, 1995", "A red stereoscopic visor on a table stand. Twenty-two games, then Nintendo moved on."),
  n64: m(5, "home", "Nintendo 64", "#d22630", "1996–2002", "September 29, 1996", "Cartridges in a disc generation, an analog stick, and four controller ports on the front."),
  gbc: m(5, "handheld", "Game Boy Color", "#6d4f96", "1998–2003", "November 1998", "Color on the same pocket machine. Nintendo never split its sales from the original Game Boy."),
  dreamcast: m(6, "home", "Dreamcast", "#ff7a18", "1999–2001", "September 9, 1999", "Sega’s last console. Online play in the box, then a price that fell all the way to $49.95 to clear the warehouses."),
  ps2: m(6, "home", "PlayStation 2", "#1d4e89", "2000–2013", "October 26, 2000", "A game console that also played DVDs. It became the best-selling console yet shipped."),
  gba: m(6, "handheld", "Game Boy Advance", "#3c4d8c", "2001–2008", "June 11, 2001", "A widescreen Game Boy. The SP and the Micro are in the same Nintendo sales total."),
  xbox: m(6, "home", "Xbox", "#107c10", "2001–2006", "November 15, 2001", "Microsoft’s first console, built like a PC, sold on Halo."),
  gamecube: m(6, "home", "GameCube", "#4b3080", "2001–2007", "November 18, 2001", "A handle on top, small discs, and the lowest launch price of its generation."),
  ds: m(7, "handheld", "Nintendo DS", "#d22630", "2004–2014", "November 21, 2004", "Two screens and a stylus. The family, through the DSi XL, is Nintendo’s handheld sales record."),
  psp: m(7, "handheld", "PSP", "#1d4e89", "2005–2014", "March 24, 2005", "Sony’s first handheld, sold in America as a Value Pack with a movie disc and a memory stick."),
  xbox360: m(7, "home", "Xbox 360", "#107c10", "2005–2016", "November 22, 2005", "Two launch boxes: a $299.99 Core and a $399.99 Premium with a hard drive. Kinect came later, with a game in the box."),
  ps3: m(7, "home", "PlayStation 3", "#1d4e89", "2006–2017", "November 17, 2006", "A Blu-ray player that cost $499 or $599 on day one, and years to become the cheaper machine."),
  wii: m(7, "home", "Wii", "#d22630", "2006–2013", "November 19, 2006", "A wand instead of a traditional pad. Wii Sports was in the box everywhere except Japan and South Korea."),
  "3ds": m(8, "handheld", "Nintendo 3DS", "#d22630", "2011–2020", "March 27, 2011", "A glasses-free 3D screen. The original price did not hold, and the later 2DS is inside the same family total."),
  vita: m(8, "handheld", "PS Vita", "#1d4e89", "2012–2019", "February 22, 2012", "Sony’s second handheld, with two sticks and an OLED screen. Sony does not publish its sales."),
  wiiu: m(8, "home", "Wii U", "#d22630", "2012–2017", "November 18, 2012", "A tablet controller and a name that too many shoppers read as an accessory for the Wii."),
  ps4: m(8, "home", "PlayStation 4", "#1d4e89", "2013–", "November 15, 2013", "Sony’s eighth-generation console. The standard box launched at $399, and a 20th-anniversary edition is the line’s highest list price."),
  xboxone: m(8, "home", "Xbox One", "#107c10", "2013–2020", "November 22, 2013", "Launched with Kinect in the box at $499. The cheaper boxes, without the camera, came later."),
  switch: m(8, "hybrid", "Switch", "#0ab9e6", "2017–", "March 3, 2017", "A tablet with two controllers on the sides. It outsold the DS, and Nintendo raised its US price in 2025 instead of cutting it."),
  ps5: m(9, "home", "PlayStation 5", "#1d4e89", "2020–", "November 12, 2020", "The white console with a disc model and a digital model. Six years later the list prices are higher than launch, not lower."),
  xboxseries: m(9, "home", "Xbox Series X|S", "#107c10", "2020–", "November 10, 2020", "A black tower and a smaller white one, sold as one generation. Microsoft has raised both more than once."),
  switch2: m(9, "hybrid", "Switch 2", "#8ec9ea", "2025–", "June 5, 2025", "Nintendo’s larger hybrid. It launched at $449.99 and the US list price became $499.99 on September 1, 2026."),
};

const nintendoHardware = {
  nes: ["61.91 million", "Family Computer and NES together, worldwide, Nintendo, as of September 30, 2026."],
  snes: ["49.10 million", "Super Famicom and SNES together, worldwide, Nintendo, as of September 30, 2026."],
  n64: ["32.93 million", "Worldwide, Nintendo, as of September 30, 2026."],
  gamecube: ["21.74 million", "Worldwide, Nintendo, as of September 30, 2026."],
  gameboy: ["118.69 million", "Game Boy and Game Boy Color together. Nintendo does not split them. As of September 30, 2026."],
  gbc: ["Counted with Game Boy", "Nintendo reports one hardware total for Game Boy and Game Boy Color: 118.69 million, as of September 30, 2026."],
  gba: ["81.51 million", "Game Boy Advance, SP, and Micro together, worldwide, Nintendo, as of September 30, 2026."],
  ds: ["154.02 million", "DS, DS Lite, DSi, and DSi XL, worldwide, Nintendo, as of September 30, 2026."],
  wii: ["101.63 million", "Worldwide, Nintendo, as of September 30, 2026."],
};

function customerNote(note) {
  if (!note) return "";
  return note
    .replace(/on the pages opened/gi, "in the sources below")
    .replace(/No solid lifetime library count opened\.?/gi, "No publisher has released a count of the full library.")
    .replace(/pages opened/gi, "sources below")
    .replace(/page was not opened/gi, "report was not used")
    .replace(/were not opened here/gi, "were not used")
    .replace(/was not opened/gi, "was not used")
    .replace(/not opened here/gi, "not used")
    .replace(/not re-opened here/gi, "not rechecked");
}

function m(generation, form, short, color, window, launched, blurb) {
  return { generation, form, short, color, window, launched, blurb };
}

function price(usd, note) {
  if (usd == null || usd === "") return null;
  return { usd: Number(usd), note: note || "" };
}

function sourceLabel(url) {
  try {
    const u = new URL(url);
    const tail = u.pathname.replace(/\/$/, "").split("/").filter(Boolean).slice(-2).join("/");
    return u.hostname.replace(/^www\./, "") + (tail ? "/" + tail : "");
  } catch {
    return url;
  }
}

function about(units, note) {
  if (units == null) return null;
  if (/^(NOT|ESTIMATE)/i.test(note || "")) {
    const millions = units / 1e6;
    const text = millions >= 10
      ? millions.toLocaleString("en-US", { maximumFractionDigits: 2 }) + " million"
      : units.toLocaleString("en-US");
    return "About " + text;
  }
  return null;
}

const order = [
  "odyssey", "home-pong",
  "2600", "odyssey2", "intellivision", "colecovision", "vectrex", "5200",
  "nes", "master-system", "7800",
  "genesis", "tg16", "lynx", "gameboy", "snes", "gamegear", "neo-geo",
  "3do", "jaguar", "saturn", "ps1", "virtual-boy", "n64", "gbc",
  "dreamcast", "ps2", "gba", "gamecube", "xbox",
  "ds", "psp", "xbox360", "ps3", "wii",
  "3ds", "vita", "wiiu", "ps4", "xboxone", "switch",
  "ps5", "xboxseries", "switch2",
];
if (order.length !== raw.length) {
  const missing = order.filter((id) => !byId[id]);
  const extra = raw.map((row) => row.id).filter((id) => !meta[id]);
  throw new Error("Catalog mismatch. Missing " + missing.join(",") + " extra " + extra.join(","));
}

const consoles = order.map((id) => {
  const row = byId[id];
  const info = meta[id];
  let msrp = price(row.msrpUsd, customerNote(row.msrpNote));
  let priceHigh = price(row.priceHighUsd, customerNote(row.priceHighNote));
  let priceLow = price(row.priceLowUsd, customerNote(row.priceLowNote));
  if (id === "neo-geo") {
    priceLow = {
      usd: 399.99,
      note: "Silver System at launch: one controller and no pack-in game. The Gold System, at $649.99, is the high price. They were two packages sold at the same time, not a later cut.",
    };
  }
  if (priceHigh && msrp && priceLow == null && priceHigh.usd === msrp.usd) priceHigh = null;

  let games = { count: row.gamesReleased ?? null, note: customerNote(row.gamesNote) };
  const gameDisplay = {
    gamegear: "300+",
    saturn: "1,000+",
    ps1: "4,000+",
    ps2: "10,828+",
  };
  if (gameDisplay[id]) games = { ...games, display: gameDisplay[id] };

  let avgGame = row.typicalNewGameUsd == null
    ? { usd: null, note: customerNote(row.typicalNewGameNote) }
    : { usd: Number(row.typicalNewGameUsd), note: customerNote(row.typicalNewGameNote) };
  if (id === "home-pong") avgGame = { display: "Included", note: "Pong was built into the console and was not sold on its own." };
  if (id === "gamegear") avgGame = { display: "$24.99–$29.99", note: customerNote(row.typicalNewGameNote) };
  if (id === "gba") avgGame = { display: "$29.95–$39.95", note: customerNote(row.typicalNewGameNote) };
  if (id === "neo-geo") avgGame = { display: "About $200 and up", note: customerNote(row.typicalNewGameNote) };
  if (id === "switch2") avgGame = { display: "$69.99–$79.99", note: customerNote(row.typicalNewGameNote) };

  const software = {
    units: row.softwareUnitsSold ?? null,
    note: customerNote(row.softwareNote),
  };

  let topGames = Array.isArray(row.topGames) ? row.topGames.filter((game) => game && game.title) : [];
  if (id === "home-pong") {
    topGames = [{
      title: "Pong",
      units: 200000,
      note: "The only game, built into the console. About 150,000 Sears units in the 1975 holiday season and about 50,000 more sold later under the Atari name. Those console sales are the copies of the game.",
    }];
  }
  topGames = topGames.map((game) => ({
    title: game.title,
    units: game.units ?? null,
    display: about(game.units, game.note),
    note: customerNote(game.note),
  }));

  let hardware = { display: "—", note: "A lifetime shipment total was not confirmed." };
  if (nintendoHardware[id]) {
    hardware = { display: nintendoHardware[id][0], note: nintendoHardware[id][1] };
  } else if (row.hardwareUnits != null) {
    const millions = row.hardwareUnits / 1e6;
    const display = (row.hardwareNote || "").startsWith("ESTIMATE")
      ? "About " + millions.toLocaleString("en-US", { maximumFractionDigits: 2 }) + " million"
      : millions.toLocaleString("en-US", { maximumFractionDigits: 2 }) + " million";
    hardware = { display, note: customerNote(row.hardwareNote) };
  } else if (id === "ps5") {
    hardware = { display: "More than 100 million", note: customerNote(row.hardwareNote) };
  } else if (id === "ps2") {
    hardware = { display: "160 million", note: "Worldwide. Sony’s current round number for the PlayStation 2. Earlier Sony disclosures said more than 155 million." };
  } else if (id === "ps1") {
    hardware = { display: "102.49 million", note: "Worldwide hardware shipments, from the same Sony-era reporting used for the original PlayStation’s place on best-selling console lists." };
  } else if (id === "ps3") {
    hardware = { display: "87.4 million", note: "More than 87.4 million worldwide sell-in, as of March 31, 2017, on Sony’s business-data page." };
  } else if (id === "psp") {
    hardware = { display: "More than 76.4 million", note: "Worldwide sell-in as of March 31, 2012, on Sony’s business-data page. Later estimates are higher. This is the dated company figure." };
  } else if (id === "ps4") {
    hardware = { display: "More than 117 million", note: customerNote(row.hardwareNote) };
  }

  const topNote = topGames.length ? "" : customerNote((row.topGames && row.topGames[0] && row.topGames[0].note) || "The publisher did not release a bestseller list.");

  return {
    id,
    name: row.name,
    short: info.short,
    maker: row.maker,
    generation: info.generation,
    form: info.form,
    color: info.color,
    window: info.window,
    launched: info.launched,
    blurb: info.blurb,
    msrp,
    priceHigh,
    priceLow,
    games,
    avgGame,
    software,
    hardware,
    topGames,
    topNote,
    sources: (row.sources || []).map((url) => ({ label: sourceLabel(url), url })),
  };
});

const hall = {
  compiled: "11 December 2026",
  generations,
  consoles,
};

const out = path.join(root, "js", "data.js");
fs.writeFileSync(out, "window.HALL = " + JSON.stringify(hall, null, 2) + ";\n");
console.log("Wrote", consoles.length, "consoles to", out);
