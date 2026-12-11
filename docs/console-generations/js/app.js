(function () {
  const hall = window.HALL;
  const glyphs = window.GLYPHS || {};
  const hallView = document.getElementById("hall-view");
  const hallEl = document.getElementById("hall");
  const railEl = document.getElementById("rail");
  const dossierEl = document.getElementById("dossier");
  const searchEl = document.getElementById("q");
  const colophon = document.getElementById("colophon-line");

  const state = { form: "all", q: "", scrollY: 0 };

  const money = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  });

  function formatUnits(n) {
    if (n == null || Number.isNaN(n)) return null;
    if (n >= 1e6) {
      const text = (n / 1e6).toLocaleString("en-US", { maximumFractionDigits: 2 });
      return text + " million";
    }
    return new Intl.NumberFormat("en-US").format(n);
  }

  function moneyText(fig) {
    if (!fig || fig.usd == null) return fig && fig.display ? fig.display : null;
    return money.format(fig.usd);
  }

  function byId(id) {
    return hall.consoles.find((c) => c.id === id);
  }

  function visible() {
    const q = state.q.trim().toLowerCase();
    return hall.consoles.filter((c) => {
      if (state.form !== "all" && c.form !== state.form) return false;
      if (!q) return true;
      const gen = hall.generations.find((g) => g.id === c.generation);
      const blob = [c.name, c.short, c.maker, c.form, gen && gen.title, String(c.generation)]
        .join(" ")
        .toLowerCase();
      return blob.includes(q);
    });
  }

  function glyphFor(c) {
    return glyphs[c.id] || monogram(c);
  }

  function monogram(c) {
    const letters = (c.short || c.name).slice(0, 3);
    return `<svg viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="50" y="36" width="140" height="78" rx="12" fill="${c.color || "#444"}"/>
      <text x="120" y="84" text-anchor="middle" fill="#f7f3eb" font-family="Georgia, serif" font-size="28">${letters}</text>
    </svg>`;
  }

  function renderRail() {
    railEl.innerHTML = hall.generations
      .map(
        (g) => `<li><a href="#gen-${g.id}" data-gen="${g.id}"><strong>${g.roman}</strong><span>${g.short}</span></a></li>`
      )
      .join("");
  }

  function watchGenerations() {
    observer.disconnect();
    document.querySelectorAll(".generation").forEach((section) => observer.observe(section));
  }

  function renderHall() {
    const list = visible();
    if (!list.length) {
      hallEl.innerHTML = `<p class="empty">No console matches that search.</p>`;
      watchGenerations();
      return;
    }
    const groups = hall.generations
      .map((g) => ({ g, items: list.filter((c) => c.generation === g.id) }))
      .filter((group) => group.items.length);
    hallEl.innerHTML = groups
      .map(({ g, items }) => {
        const cards = items
          .map(
            (c) => `<button class="card" type="button" data-open="${c.id}" style="--maker:${c.color}">
              <span class="card-bar"></span>
              <span class="glyph">${glyphFor(c)}</span>
              <span class="card-form">${labelForm(c.form)} · ${c.maker}</span>
              <span class="card-name">${escapeHtml(c.short || c.name)}</span>
              <span class="card-meta">${escapeHtml(c.window)}</span>
              <span class="card-open">Open the dossier</span>
            </button>`
          )
          .join("");
        return `<section class="generation" id="gen-${g.id}">
          <p class="gen-mark" aria-hidden="true">${g.roman}</p>
          <div class="gen-head">
            <p class="gen-kicker">${escapeHtml(g.kicker)}</p>
            <h2>${escapeHtml(g.title)} generation</h2>
            <p class="gen-years">${escapeHtml(g.years)}</p>
            <p class="gen-summary">${escapeHtml(g.summary)}</p>
          </div>
          <div class="row">${cards}</div>
        </section>`;
      })
      .join("");
    watchGenerations();
  }

  function labelForm(form) {
    if (form === "handheld") return "Handheld";
    if (form === "hybrid") return "Hybrid";
    return "Home";
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function statTile(label, value, note, muted) {
    return `<div class="stat${muted ? " is-muted" : ""}">
      <div class="label">${escapeHtml(label)}</div>
      <div class="value">${escapeHtml(value)}</div>
      <div class="note">${escapeHtml(note || "")}</div>
    </div>`;
  }

  function priceTile(label, fig, emptyNote) {
    const value = (fig && fig.display) || moneyText(fig);
    if (!value) return statTile(label, "—", emptyNote || "Not a separate official price.", true);
    return statTile(label, value, fig.note || "");
  }

  function renderDossier(id) {
    const c = byId(id);
    if (!c) {
      dossierEl.hidden = true;
      hallView.hidden = false;
      return;
    }
    const list = visible();
    const index = list.findIndex((item) => item.id === c.id);
    const prev = index > 0 ? list[index - 1] : null;
    const next = index >= 0 && index < list.length - 1 ? list[index + 1] : null;
    const gen = hall.generations.find((g) => g.id === c.generation);
    const hw = c.hardware || { display: "—", note: "A lifetime shipment total was not confirmed." };
    const hwLine = hw.display === "—"
      ? escapeHtml(hw.note || "A lifetime shipment total was not confirmed.")
      : `<strong>${escapeHtml(hw.display)}</strong> consoles shipped. ${escapeHtml(hw.note || "")}`;

    const gamesValue = c.games && c.games.display
      ? c.games.display
      : c.games && c.games.count != null
        ? new Intl.NumberFormat("en-US").format(c.games.count)
        : "—";
    const gamesMuted = gamesValue === "—";
    const soldValue = c.software && c.software.display
      ? c.software.display
      : formatUnits(c.software && c.software.units);
    const avgValue = c.avgGame && (c.avgGame.display || moneyText(c.avgGame));

    const topGames = (c.topGames || []).filter((g) => g && g.title);
    const maxUnits = Math.max(...topGames.map((g) => g.units || 0), 1);
    const sellerHeading = topGames.length === 1 ? "Biggest seller" : topGames.length === 3 ? "Three biggest sellers" : "Biggest sellers";
    const sellers = topGames
      .map((game, i) => {
        const units = game.display || formatUnits(game.units) || "Units unpublished";
        const width = game.units ? Math.max(8, Math.round((game.units / maxUnits) * 100)) : 0;
        const bar = game.units ? `<div class="bar" aria-hidden="true"><span style="width:${width}%"></span></div>` : "";
        return `<div class="seller">
          <div class="rank">${i + 1}</div>
          <div>
            <h4>${escapeHtml(game.title)}</h4>
            <p class="game-note">${escapeHtml(game.note || "")}</p>
            ${bar}
          </div>
          <div class="units">${escapeHtml(units)}</div>
        </div>`;
      })
      .join("");

    const sources = (c.sources || [])
      .map((s) => `<li><a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.label)}</a></li>`)
      .join("");

    dossierEl.hidden = false;
    hallView.hidden = true;
    dossierEl.innerHTML = `
      <div class="plinth">
        <div class="plinth-top">
          <button class="text-btn" type="button" data-close>← All consoles</button>
          <span class="plinth-kicker">${escapeHtml(gen.roman)} · ${escapeHtml(labelForm(c.form))}</span>
        </div>
        <div class="plinth-stage">${glyphFor(c)}</div>
        <p class="plinth-caption">${hwLine}</p>
      </div>
      <div class="sheet">
        <p class="sheet-kicker">${escapeHtml(gen.title)} generation · ${escapeHtml(gen.years)}</p>
        <h2>${escapeHtml(c.name)}</h2>
        <p class="sheet-sub">${escapeHtml(c.maker)} · ${escapeHtml(c.window)} · ${escapeHtml(c.launched)}</p>
        <p class="blurb">${escapeHtml(c.blurb)}</p>
        <div class="stats">
          ${priceTile("Launch MSRP", c.msrp)}
          ${priceTile("Highest price", c.priceHigh, "Only one official US price was listed.")}
          ${priceTile("Lowest price", c.priceLow, "No lower official US price is documented.")}
          ${statTile("Games created", gamesValue, (c.games && c.games.note) || "A reliable library count was not found.", gamesMuted)}
          ${avgValue ? statTile("Average price per game", avgValue, (c.avgGame && c.avgGame.note) || "") : statTile("Average price per game", "—", (c.avgGame && c.avgGame.note) || "Publishers do not report an average of every game released.", true)}
          ${soldValue ? statTile("Games sold", soldValue, (c.software && c.software.note) || "") : statTile("Games sold", "—", (c.software && c.software.note) || "A lifetime software total was not published.", true)}
        </div>
        <section class="sellers">
          <h3>${sellerHeading}</h3>
          <p class="hint">${topGames.length ? "Copies sold on this console. Pack-ins are marked when the publisher counted them." : escapeHtml(c.topNote || "The publisher did not release a bestseller list, and outside rankings disagree.")}</p>
          ${sellers}
        </section>
        <details class="sources">
          <summary>Sources and how these figures were read</summary>
          <ul>${sources}</ul>
        </details>
        <div class="nav-row">
          ${prev ? `<button class="text-btn ink" type="button" data-open="${prev.id}">← ${escapeHtml(prev.short || prev.name)}</button>` : "<span></span>"}
          ${next ? `<button class="text-btn ink" type="button" data-open="${next.id}">${escapeHtml(next.short || next.name)} →</button>` : "<span></span>"}
        </div>
        <p class="keys">Arrow keys move between consoles. Escape returns to the hall.</p>
      </div>`;
    window.scrollTo(0, 0);
    document.title = `${c.name} — The Generation Hall`;
  }

  function showHall() {
    dossierEl.hidden = true;
    dossierEl.innerHTML = "";
    hallView.hidden = false;
    document.title = "The Generation Hall — Console generations";
    window.scrollTo(0, state.scrollY);
  }

  function openConsole(id) {
    if (!byId(id)) return;
    if (dossierEl.hidden) state.scrollY = window.scrollY;
    if (location.hash !== "#console/" + id) {
      history.pushState(null, "", "#console/" + id);
    }
    renderDossier(id);
  }

  function closeConsole() {
    if (location.hash) history.pushState(null, "", location.pathname + location.search);
    showHall();
  }

  function neighbor(dir) {
    const id = (location.hash || "").replace("#console/", "");
    const list = visible();
    const index = list.findIndex((c) => c.id === id);
    if (index < 0) return;
    const next = list[index + dir];
    if (next) openConsole(next.id);
  }

  function currentFromHash() {
    const hash = location.hash || "";
    if (hash.startsWith("#console/")) return hash.slice("#console/".length);
    return null;
  }

  hallEl.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-open]");
    if (!btn) return;
    openConsole(btn.getAttribute("data-open"));
  });
  dossierEl.addEventListener("click", (event) => {
    if (event.target.closest("[data-close]")) {
      closeConsole();
      return;
    }
    const btn = event.target.closest("[data-open]");
    if (btn) openConsole(btn.getAttribute("data-open"));
  });

  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.form = chip.getAttribute("data-form");
      document.querySelectorAll(".chip").forEach((el) => el.classList.toggle("is-on", el === chip));
      renderHall();
    });
  });

  searchEl.addEventListener("input", () => {
    state.q = searchEl.value;
    renderHall();
  });

  window.addEventListener("hashchange", () => {
    const id = currentFromHash();
    if (id) renderDossier(id);
    else if (!dossierEl.hidden) showHall();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !dossierEl.hidden) {
      closeConsole();
      return;
    }
    if (dossierEl.hidden) return;
    if (event.key === "ArrowRight") neighbor(1);
    if (event.key === "ArrowLeft") neighbor(-1);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      const visibleEntries = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (!visibleEntries.length) return;
      const id = visibleEntries[0].target.id.replace("gen-", "");
      document.querySelectorAll(".rail a").forEach((a) => {
        a.classList.toggle("is-current", a.getAttribute("data-gen") === id);
      });
    },
    { rootMargin: "-40% 0px -50% 0px", threshold: [0.1, 0.3] }
  );

  colophon.textContent = `${hall.consoles.length} consoles across ${hall.generations.length} generations. Figures compiled ${hall.compiled}.`;
  renderRail();
  renderHall();

  const deep = currentFromHash();
  if (deep) renderDossier(deep);
})();
