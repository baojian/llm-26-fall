const record = (action, observation) => ({ action, observation });

export function chooseAction(history) {
  if (!history.length) return { tool: "lookup_hold", ref: "H17" };
  const last = history.at(-1).observation;
  if (last.kind === "ready") return { end: "answer", text: last.desk, source: last.source };
  if (last.kind === "redirect") return { tool: "read_bulletin", ref: last.bulletin };
  return { end: "abstain", text: "Pickup desk unverified", source: last.source };
}

export function observe(world, action) {
  if (action.tool === "lookup_hold" && action.ref === "H17") return world.hold;
  if (action.tool === "read_bulletin" && Object.hasOwn(world.bulletins, action.ref)) {
    return world.bulletins[action.ref];
  }
  return { kind: "invalid_reference", source: action.ref };
}

function describe(observation) {
  if (observation.kind === "ready") return observation.source + " gives the pickup location as " + observation.desk + ".";
  if (observation.kind === "redirect") return observation.source + " directs you to bulletin " + observation.bulletin + ".";
  return observation.source + " could not be read.";
}

function setPrintSources(deck) {
  const stanford = "https://web.stanford.edu/class/cs329z/slides/";
  for (const link of deck.querySelectorAll('a[href^="assets/stanford-"]')) {
    const sourcePdf = /\/(lecture\d{2}\.pdf(?:#page=\d+)?)$/.exec(link.getAttribute("href"));
    if (sourcePdf) {
      link.href = stanford + sourcePdf[1];
      continue;
    }
    const slide = link.closest("section[data-stanford-page]");
    if (slide) {
      const lecture = (slide.dataset.stanfordLecture ?? "1").padStart(2, "0");
      link.href = stanford + "lecture" + lecture + ".pdf#page=" + slide.dataset.stanfordPage;
    }
  }
  for (const link of deck.querySelectorAll("a[data-print-href]")) {
    link.href = link.dataset.printHref;
    link.textContent = link.dataset.printLabel;
  }
}

function connectScrollLinks(reveal) {
  function setPageHash(slide) {
    const hash = "#/" + slide.id;
    if (location.hash !== hash) history.replaceState(history.state, "", hash);
  }
  function showPage(hash) {
    if (!hash || !reveal.isScrollView()) return false;
    const slide = document.getElementById(hash.replace(/^#\/?/, ""));
    const page = slide?.closest(".scroll-page");
    if (!page) return false;
    // Scroll to the page itself so a named link lands on the same slide as in presentation mode.
    page.scrollIntoView({ block: "start", behavior: "instant" });
    setPageHash(slide);
    return true;
  }
  window.courseReady.then(() => showPage(reveal.getRevealElement().dataset.entryHash));
  window.addEventListener("hashchange", () => showPage(location.hash));
  reveal.on("slidechanged", ({ currentSlide }) => {
    if (reveal.isScrollView()) setPageHash(currentSlide);
  });
  reveal.getSlidesElement().addEventListener("click", event => {
    const link = event.target.closest('a[href^="#"]');
    if (link && showPage(link.hash)) {
      event.preventDefault();
      event.stopPropagation();
    }
  }, true);
}

export async function initialize(reveal) {
  if (reveal.isPrintView()) setPrintSources(reveal.getSlidesElement());
  else connectScrollLinks(reveal);
  const panel = document.getElementById("pickup-replay");
  if (!panel) return;
  const response = await fetch(new URL("./assets/pickup-cases.json", import.meta.url));
  if (!response.ok) throw new Error("Could not load the library teaching records.");
  const worlds = await response.json();
  const next = panel.querySelector("[data-next]");
  const result = panel.querySelector("[data-result]");
  const status = panel.querySelector("[data-status]");
  const buttons = [...panel.querySelectorAll("[data-world]")];
  let selected = "moved";
  let history = [];
  const limit = 2;

  function reset(key) {
    selected = key;
    history = [];
    for (const button of buttons) button.setAttribute("aria-pressed", String(button.dataset.world === key));
    next.disabled = false;
    result.textContent = "Request: Where can I collect hold H17 today?";
    status.textContent = worlds[key].label + " · 0 of 2 reads";
  }

  function advance() {
    const action = chooseAction(history);
    if (action.end) {
      result.textContent = action.text + " [" + action.source + "]";
      status.textContent = worlds[selected].label + " · " + history.length + " of 2 reads · " + action.end;
      next.disabled = true;
      return;
    }
    if (history.length >= limit) {
      result.textContent = "Stopped at the read limit.";
      next.disabled = true;
      return;
    }
    const observation = observe(worlds[selected], action);
    history.push(record(action, observation));
    status.textContent = worlds[selected].label + " · " + history.length + " of 2 reads";
    result.textContent = action.tool + "(" + action.ref + ") → " + describe(observation);
  }

  for (const button of buttons) button.addEventListener("click", () => reset(button.dataset.world));
  panel.querySelector("[data-reset]").addEventListener("click", () => reset(selected));
  next.addEventListener("click", advance);
  reset(selected);
}
