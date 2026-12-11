/* Product drawings for the hall. Shapes and colors stand in for the hardware. No wordmarks. */
window.GLYPHS = {};

function paint(id, body) {
  window.GLYPHS[id] = `<svg viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;
}

paint("odyssey", `
  <rect x="34" y="58" width="172" height="46" rx="4" fill="#6a412c"/>
  <rect x="40" y="52" width="160" height="28" rx="3" fill="#8b5a3c"/>
  <rect x="78" y="40" width="84" height="16" rx="2" fill="#efe4d4"/>
  <circle cx="96" cy="48" r="4" fill="#2a241c"/>
  <circle cx="120" cy="48" r="4" fill="#2a241c"/>
  <circle cx="144" cy="48" r="4" fill="#2a241c"/>
  <rect x="52" y="78" width="22" height="8" rx="2" fill="#cbb89a"/>
  <rect x="166" y="78" width="22" height="8" rx="2" fill="#cbb89a"/>
`);

paint("home-pong", `
  <rect x="28" y="62" width="184" height="40" rx="4" fill="#7a4e2d"/>
  <rect x="36" y="54" width="168" height="22" rx="3" fill="#9a6840"/>
  <circle cx="70" cy="74" r="10" fill="#1a140f"/>
  <circle cx="70" cy="74" r="3" fill="#d8c3a2"/>
  <circle cx="170" cy="74" r="10" fill="#1a140f"/>
  <circle cx="170" cy="74" r="3" fill="#d8c3a2"/>
  <rect x="104" y="70" width="32" height="6" rx="2" fill="#1a140f"/>
`);

paint("2600", `
  <rect x="46" y="34" width="148" height="22" rx="3" fill="#6b4423"/>
  <path d="M40 56 h160 l14 46 H26 Z" fill="#1c1c1c"/>
  <rect x="58" y="70" width="54" height="8" rx="2" fill="#3a3a3a"/>
  <rect x="128" y="68" width="16" height="14" rx="2" fill="#c4551a"/>
  <rect x="150" y="68" width="16" height="14" rx="2" fill="#3a3a3a"/>
  <rect x="108" y="44" width="24" height="8" rx="1" fill="#111"/>
`);

paint("odyssey2", `
  <rect x="36" y="48" width="168" height="62" rx="6" fill="#d7d4cc"/>
  <rect x="44" y="56" width="92" height="46" rx="3" fill="#1d1d1d"/>
  <rect x="146" y="58" width="46" height="42" rx="3" fill="#2a2a2a"/>
  <circle cx="160" cy="72" r="4" fill="#c9c6be"/>
  <circle cx="176" cy="72" r="4" fill="#c9c6be"/>
  <circle cx="160" cy="86" r="4" fill="#c9c6be"/>
  <circle cx="176" cy="86" r="4" fill="#c9c6be"/>
`);

paint("intellivision", `
  <rect x="40" y="46" width="160" height="64" rx="8" fill="#5a3b28"/>
  <circle cx="120" cy="78" r="22" fill="#c6a15a"/>
  <circle cx="120" cy="78" r="8" fill="#3a2718"/>
  <rect x="58" y="66" width="18" height="24" rx="3" fill="#2a1c12"/>
  <rect x="164" y="66" width="18" height="24" rx="3" fill="#2a1c12"/>
`);

paint("colecovision", `
  <path d="M36 96 L70 46 h100 l34 50 Z" fill="#3c4148"/>
  <rect x="86" y="58" width="68" height="14" rx="2" fill="#1b1d21"/>
  <rect x="78" y="80" width="28" height="10" rx="2" fill="#22252b"/>
  <rect x="134" y="80" width="28" height="10" rx="2" fill="#22252b"/>
  <circle cx="120" cy="86" r="5" fill="#9aa3ad"/>
`);

paint("5200", `
  <rect x="32" y="50" width="176" height="58" rx="6" fill="#202226"/>
  <rect x="44" y="60" width="70" height="38" rx="3" fill="#101114"/>
  <rect x="126" y="62" width="66" height="34" rx="3" fill="#cfc8bc"/>
  <circle cx="146" cy="79" r="4" fill="#222"/>
  <circle cx="162" cy="79" r="4" fill="#222"/>
  <circle cx="178" cy="79" r="4" fill="#222"/>
`);

paint("vectrex", `
  <rect x="78" y="22" width="84" height="96" rx="6" fill="#1a1a1a"/>
  <rect x="88" y="32" width="64" height="52" rx="3" fill="#d7ffe4"/>
  <path d="M100 70 L120 40 L132 62" fill="none" stroke="#123226" stroke-width="2"/>
  <rect x="96" y="92" width="48" height="8" rx="2" fill="#333"/>
  <rect x="58" y="108" width="124" height="10" rx="2" fill="#2a2a2a"/>
`);

paint("nes", `
  <rect x="28" y="48" width="150" height="52" rx="6" fill="#dedcd6"/>
  <rect x="28" y="48" width="150" height="14" rx="6" fill="#c9c7c0"/>
  <rect x="40" y="56" width="126" height="8" rx="2" fill="#2a2a2a"/>
  <rect x="46" y="76" width="22" height="10" rx="2" fill="#b9b7b0"/>
  <rect x="74" y="76" width="22" height="10" rx="2" fill="#c4473a"/>
  <rect x="168" y="78" width="52" height="26" rx="8" fill="#d4d2cb"/>
  <rect x="176" y="86" width="12" height="10" rx="1" fill="#222"/>
  <circle cx="204" cy="91" r="4" fill="#c4473a"/>
`);

paint("master-system", `
  <rect x="30" y="52" width="180" height="48" rx="5" fill="#1b1b1b"/>
  <rect x="30" y="52" width="180" height="10" fill="#d0122d"/>
  <rect x="48" y="70" width="70" height="8" rx="2" fill="#111"/>
  <circle cx="150" cy="76" r="6" fill="#3a3a3a"/>
  <circle cx="172" cy="76" r="6" fill="#3a3a3a"/>
  <rect x="186" y="68" width="10" height="16" rx="2" fill="#d0122d"/>
`);

paint("7800", `
  <rect x="34" y="50" width="172" height="52" rx="4" fill="#2b2b2b"/>
  <rect x="46" y="60" width="78" height="10" rx="2" fill="#111"/>
  <rect x="140" y="62" width="48" height="28" rx="3" fill="#c8c2b6"/>
  <circle cx="154" cy="76" r="3" fill="#333"/>
  <circle cx="174" cy="76" r="3" fill="#333"/>
`);

paint("genesis", `
  <rect x="26" y="58" width="188" height="40" rx="8" fill="#161616"/>
  <rect x="40" y="66" width="92" height="8" rx="2" fill="#0c0c0c"/>
  <circle cx="168" cy="78" r="8" fill="#2a2a2a"/>
  <circle cx="192" cy="78" r="5" fill="#3a3a3a"/>
  <rect x="150" y="48" width="28" height="14" rx="2" fill="#111"/>
`);

paint("tg16", `
  <rect x="58" y="58" width="124" height="36" rx="6" fill="#f4f1ea"/>
  <rect x="70" y="66" width="70" height="8" rx="2" fill="#d9d3c8"/>
  <circle cx="158" cy="76" r="7" fill="#222"/>
  <rect x="92" y="46" width="36" height="16" rx="2" fill="#111"/>
`);

paint("snes", `
  <rect x="30" y="56" width="146" height="44" rx="8" fill="#e7e4dc"/>
  <rect x="44" y="64" width="16" height="28" rx="3" fill="#6d6294"/>
  <rect x="70" y="68" width="62" height="8" rx="2" fill="#c9c4ba"/>
  <circle cx="148" cy="74" r="5" fill="#d24b4b"/>
  <circle cx="160" cy="84" r="5" fill="#3c7d4e"/>
  <rect x="176" y="74" width="40" height="22" rx="11" fill="#d7d3ea"/>
  <circle cx="188" cy="85" r="3" fill="#3b6fbf"/>
  <circle cx="198" cy="85" r="3" fill="#d2b23a"/>
`);

paint("neo-geo", `
  <rect x="22" y="48" width="196" height="58" rx="4" fill="#141414"/>
  <rect x="22" y="48" width="196" height="12" fill="#c8102e"/>
  <rect x="40" y="70" width="90" height="10" rx="1" fill="#2a2a2a"/>
  <circle cx="160" cy="78" r="7" fill="#333"/>
  <circle cx="182" cy="78" r="7" fill="#333"/>
  <circle cx="204" cy="78" r="7" fill="#c8102e"/>
`);

paint("gameboy", `
  <rect x="78" y="18" width="84" height="118" rx="8" fill="#c8c4b6"/>
  <rect x="90" y="30" width="60" height="48" rx="3" fill="#8ea86b"/>
  <rect x="96" y="88" width="16" height="16" rx="2" fill="#2c2c28"/>
  <circle cx="132" cy="92" r="6" fill="#a33b3b"/>
  <circle cx="146" cy="100" r="6" fill="#a33b3b"/>
  <rect x="104" y="112" width="32" height="6" rx="3" fill="#6e6a60"/>
`);

paint("gamegear", `
  <rect x="46" y="40" width="148" height="78" rx="8" fill="#1c1c1c"/>
  <rect x="62" y="50" width="116" height="46" rx="3" fill="#7f9c86"/>
  <rect x="96" y="104" width="48" height="8" rx="2" fill="#333"/>
`);

paint("lynx", `
  <rect x="28" y="48" width="184" height="62" rx="10" fill="#2a2a2a"/>
  <rect x="70" y="58" width="100" height="42" rx="3" fill="#6f8f78"/>
  <circle cx="48" cy="80" r="8" fill="#111"/>
  <rect x="180" y="68" width="16" height="24" rx="3" fill="#111"/>
`);

paint("3do", `
  <rect x="30" y="58" width="180" height="40" rx="4" fill="#1a1a1a"/>
  <circle cx="120" cy="78" r="14" fill="#2e2e2e"/>
  <circle cx="120" cy="78" r="5" fill="#8d8d8d"/>
  <rect x="48" y="70" width="28" height="6" rx="1" fill="#333"/>
  <rect x="164" y="70" width="28" height="6" rx="1" fill="#333"/>
`);

paint("jaguar", `
  <rect x="28" y="46" width="184" height="64" rx="6" fill="#171717"/>
  <rect x="44" y="58" width="70" height="28" rx="3" fill="#101010"/>
  <g fill="#3a3a3a">
    <circle cx="140" cy="66" r="4"/><circle cx="156" cy="66" r="4"/><circle cx="172" cy="66" r="4"/>
    <circle cx="140" cy="80" r="4"/><circle cx="156" cy="80" r="4"/><circle cx="172" cy="80" r="4"/>
    <circle cx="140" cy="94" r="4"/><circle cx="156" cy="94" r="4"/><circle cx="172" cy="94" r="4"/>
  </g>
  <circle cx="198" cy="78" r="8" fill="#c8102e"/>
`);

paint("ps1", `
  <rect x="48" y="46" width="144" height="64" rx="18" fill="#cfcfcf"/>
  <circle cx="120" cy="78" r="16" fill="#bdbdbd"/>
  <circle cx="120" cy="78" r="6" fill="#8d8d8d"/>
  <rect x="70" y="66" width="18" height="8" rx="2" fill="#9a9a9a"/>
`);

paint("saturn", `
  <rect x="36" y="52" width="168" height="52" rx="26" fill="#1c1c1c"/>
  <circle cx="120" cy="78" r="16" fill="#2a2a2a"/>
  <circle cx="120" cy="78" r="6" fill="#555"/>
  <rect x="58" y="72" width="22" height="8" rx="2" fill="#333"/>
`);

paint("virtual-boy", `
  <rect x="54" y="70" width="132" height="28" rx="8" fill="#2a2a2a"/>
  <path d="M70 70 Q120 28 170 70" fill="#3a3a3a"/>
  <rect x="86" y="46" width="68" height="22" rx="6" fill="#e10600"/>
  <circle cx="108" cy="57" r="6" fill="#5a0000"/>
  <circle cx="132" cy="57" r="6" fill="#5a0000"/>
  <rect x="40" y="92" width="28" height="8" rx="2" fill="#222"/>
  <rect x="172" y="92" width="28" height="8" rx="2" fill="#222"/>
`);

paint("n64", `
  <path d="M34 70 h50 l10-22 h52 l10 22 h50 v22 H34 Z" fill="#d5d5d5"/>
  <rect x="96" y="58" width="48" height="16" rx="2" fill="#2f6d4f"/>
  <rect x="108" y="48" width="24" height="12" rx="2" fill="#222"/>
  <circle cx="70" cy="80" r="5" fill="#d24b4b"/>
  <circle cx="170" cy="80" r="5" fill="#3b6fbf"/>
`);

paint("gbc", `
  <rect x="80" y="16" width="80" height="120" rx="10" fill="#6d4f96" opacity="0.95"/>
  <rect x="92" y="30" width="56" height="46" rx="3" fill="#9cb48a"/>
  <rect x="98" y="88" width="14" height="14" rx="2" fill="#2a2036"/>
  <circle cx="132" cy="92" r="6" fill="#d7d2e4"/>
  <circle cx="144" cy="102" r="6" fill="#d7d2e4"/>
`);

paint("dreamcast", `
  <rect x="40" y="50" width="160" height="56" rx="10" fill="#f4f4f4"/>
  <circle cx="120" cy="78" r="16" fill="#f7f7f7" stroke="#ff7a18" stroke-width="4"/>
  <circle cx="120" cy="78" r="4" fill="#ff7a18"/>
  <rect x="58" y="68" width="24" height="8" rx="2" fill="#ddd"/>
`);

paint("ps2", `
  <rect x="78" y="22" width="84" height="108" rx="8" fill="#1a1a1a"/>
  <rect x="90" y="36" width="60" height="8" rx="2" fill="#111"/>
  <circle cx="120" cy="86" r="14" fill="#2a2a2a"/>
  <circle cx="120" cy="86" r="4" fill="#666"/>
  <rect x="100" y="108" width="40" height="6" rx="2" fill="#333"/>
`);

paint("gba", `
  <rect x="22" y="52" width="196" height="52" rx="10" fill="#3c4d8c"/>
  <rect x="78" y="60" width="84" height="36" rx="3" fill="#8ea3c9"/>
  <circle cx="48" cy="78" r="8" fill="#24315c"/>
  <circle cx="190" cy="74" r="6" fill="#d24b4b"/>
  <circle cx="202" cy="84" r="6" fill="#d24b4b"/>
`);

paint("gamecube", `
  <rect x="70" y="36" width="100" height="78" rx="8" fill="#4b3080"/>
  <rect x="92" y="28" width="56" height="14" rx="4" fill="#3a2468"/>
  <circle cx="120" cy="78" r="16" fill="#2a1848"/>
  <rect x="108" y="70" width="24" height="6" rx="1" fill="#111"/>
  <rect x="78" y="100" width="18" height="8" rx="2" fill="#6a48a8"/>
`);

paint("xbox", `
  <rect x="36" y="40" width="168" height="74" rx="6" fill="#1a1a1a"/>
  <circle cx="120" cy="76" r="18" fill="#107c10"/>
  <circle cx="120" cy="76" r="7" fill="#0b5c0b"/>
  <rect x="52" y="52" width="28" height="6" rx="1" fill="#2a2a2a"/>
`);

paint("ds", `
  <rect x="62" y="18" width="116" height="56" rx="6" fill="#f2f2f2"/>
  <rect x="74" y="26" width="92" height="38" rx="2" fill="#9aa4b0"/>
  <rect x="62" y="76" width="116" height="58" rx="6" fill="#e7e7e7"/>
  <rect x="74" y="84" width="92" height="34" rx="2" fill="#c5ccd4"/>
  <rect x="108" y="72" width="24" height="6" rx="2" fill="#bbb"/>
`);

paint("psp", `
  <rect x="22" y="48" width="196" height="62" rx="12" fill="#1b1b1b"/>
  <rect x="70" y="58" width="100" height="42" rx="3" fill="#3a3a3a"/>
  <circle cx="46" cy="80" r="10" fill="#111"/>
  <circle cx="196" cy="74" r="6" fill="#222"/>
  <circle cx="196" cy="90" r="6" fill="#222"/>
`);

paint("xbox360", `
  <path d="M28 88 Q70 40 120 48 Q170 40 212 88 Q170 78 120 82 Q70 78 28 88 Z" fill="#f7f7f7"/>
  <path d="M78 70 Q120 58 162 70" fill="none" stroke="#ddd" stroke-width="6"/>
  <circle cx="120" cy="74" r="6" fill="#d0d0d0"/>
`);

paint("ps3", `
  <path d="M30 96 Q40 48 120 44 Q200 48 210 96 Q160 70 120 74 Q80 70 30 96 Z" fill="#141414"/>
  <path d="M70 78 Q120 60 170 78" fill="none" stroke="#2a2a2a" stroke-width="4"/>
`);

paint("wii", `
  <rect x="104" y="22" width="32" height="100" rx="6" fill="#f7f7f7"/>
  <rect x="112" y="36" width="16" height="6" rx="1" fill="#ddd"/>
  <circle cx="120" cy="100" r="5" fill="#dedede"/>
  <rect x="70" y="118" width="100" height="6" rx="2" fill="#d8d8d8"/>
`);

paint("3ds", `
  <rect x="58" y="16" width="124" height="58" rx="6" fill="#2a2a2a"/>
  <rect x="70" y="24" width="100" height="36" rx="2" fill="#3d4a58"/>
  <rect x="168" y="28" width="6" height="22" rx="2" fill="#888"/>
  <rect x="58" y="78" width="124" height="58" rx="6" fill="#1c1c1c"/>
  <rect x="78" y="88" width="84" height="30" rx="2" fill="#333"/>
  <circle cx="78" cy="122" r="6" fill="#111"/>
`);

paint("vita", `
  <rect x="28" y="46" width="184" height="66" rx="18" fill="#1a1a1a"/>
  <rect x="72" y="56" width="96" height="46" rx="4" fill="#2c2c2c"/>
  <circle cx="48" cy="72" r="8" fill="#111"/>
  <circle cx="48" cy="92" r="5" fill="#222"/>
  <circle cx="192" cy="78" r="8" fill="#111"/>
  <circle cx="192" cy="96" r="5" fill="#222"/>
`);

paint("wiiu", `
  <rect x="46" y="36" width="148" height="88" rx="12" fill="#f3f3f3"/>
  <rect x="58" y="46" width="124" height="58" rx="4" fill="#9eb0c0"/>
  <circle cx="74" cy="112" r="6" fill="#ddd"/>
  <circle cx="166" cy="112" r="6" fill="#ddd"/>
  <rect x="108" y="106" width="24" height="8" rx="2" fill="#ccc"/>
`);

paint("ps4", `
  <path d="M36 70 L70 46 h100 l34 24 -20 28 H56 Z" fill="#1c1c1c"/>
  <path d="M78 64 h84 l8 10 H70 Z" fill="#2a2a2a"/>
  <rect x="108" y="86" width="24" height="6" rx="1" fill="#333"/>
`);

paint("xboxone", `
  <rect x="28" y="58" width="184" height="42" rx="4" fill="#1a1a1a"/>
  <rect x="40" y="66" width="120" height="8" rx="1" fill="#2c2c2c"/>
  <circle cx="190" cy="79" r="7" fill="#107c10"/>
`);

paint("switch", `
  <rect x="22" y="40" width="28" height="74" rx="8" fill="#0ab9e6"/>
  <rect x="190" y="40" width="28" height="74" rx="8" fill="#ff3c28"/>
  <rect x="46" y="36" width="148" height="82" rx="6" fill="#2b2b2b"/>
  <rect x="54" y="44" width="132" height="66" rx="3" fill="#1a1a1a"/>
  <circle cx="36" cy="62" r="4" fill="#e9fbff"/>
  <circle cx="204" cy="62" r="4" fill="#ffe8e4"/>
`);

paint("ps5", `
  <path d="M58 28 h28 c18 18 22 70 8 96 H70 C54 100 50 48 58 28 Z" fill="#f5f5f5"/>
  <path d="M154 28 h28 c8 20 4 72 -12 96 h-24 C162 100 150 46 154 28 Z" fill="#f5f5f5"/>
  <rect x="96" y="30" width="48" height="94" rx="6" fill="#1a1a1a"/>
  <rect x="108" y="48" width="24" height="10" rx="2" fill="#2a2a2a"/>
`);

paint("xboxseries", `
  <rect x="78" y="18" width="46" height="114" rx="3" fill="#161616"/>
  <circle cx="101" cy="36" r="7" fill="#107c10"/>
  <rect x="132" y="48" width="40" height="84" rx="4" fill="#f2f2f2"/>
  <circle cx="152" cy="64" r="5" fill="#d0d0d0"/>
`);

paint("switch2", `
  <rect x="18" y="36" width="30" height="82" rx="8" fill="#8ec9ea"/>
  <rect x="192" y="36" width="30" height="82" rx="8" fill="#f09990"/>
  <rect x="42" y="30" width="156" height="94" rx="7" fill="#1a1a1a"/>
  <rect x="50" y="38" width="140" height="78" rx="3" fill="#0e0e0e"/>
  <circle cx="33" cy="58" r="4" fill="#f4fbff"/>
  <circle cx="207" cy="58" r="4" fill="#fff1ef"/>
`);
