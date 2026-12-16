const byId = id => document.getElementById(id);
const lectures = {
  1: {
    title: "Intro to Agentic Systems", byline: "Diyi Yang · With Michael Ryan and John Yang",
    firstPage: 1, notesFile: "./stanford-notes.md", images: "",
    video: "DGI4vucR71w", captions: "13800",
    chapters: [[1, "Course opening and learning with AI"], [17, "History and capability"],
      [29, "Reasoning, memory, and tools"], [54, "Compound systems and control flow"],
      [60, "Evaluation, safety, and closing"]],
  },
  2: {
    title: "LLMs for Builders", byline: "Michael Ryan · Pages 149–176",
    firstPage: 149, notesFile: "./stanford-lecture02-notes.md", images: "lecture-02/",
    video: "Vr1NzH8bT44", captions: "13857",
    chapters: [[149, "LLM core and structured I/O"], [160, "Context engineering and recursive language models"],
      [174, "Recap and closing"]],
  },
  3: {
    title: "RAG + Agents", byline: "Diyi Yang · Complete lecture",
    firstPage: 1, notesFile: "./stanford-lecture03-notes.md", images: "lecture-03/",
    localPdf: "assets/stanford-rag/lecture03.pdf",
    video: "psLc-46GqY0", captions: "13925",
    chapters: [[1, "Course opening and Stanford projects"], [9, "Why retrieval"],
      [15, "The RAG pipeline"], [22, "Indexing and chunking"], [39, "Retrievers and evaluation"],
      [55, "Agentic RAG"], [62, "Failure modes"]],
  },
};
const requested = Number(new URLSearchParams(location.search).get("lecture"));
const lectureNumber = Object.hasOwn(lectures, requested) ? requested : 1;
const lecture = lectures[lectureNumber];
const { firstPage, notesFile, chapters } = lecture;

function parseNotes(markdown) {
  const headings = [...markdown.matchAll(/^## (\d{2,3}) · (.+)$/gm)];
  return headings.map((heading, index) => {
    const section = markdown.slice(heading.index + heading[0].length, headings[index + 1]?.index).trim();
    const [metadata, ...paragraphs] = section.split(/\n\s*\n/);
    const pdf = metadata.match(/\[PDF page \d+\]\((https:\/\/[^)]+)\)/);
    const video = metadata.match(/\[([\d:]+)\]\((https:\/\/[^)]+)\)/);
    const number = Number(heading[1]);
    if (!pdf || number !== firstPage + index || !paragraphs.length) {
      throw new Error("Invalid notes for slide " + heading[1]);
    }
    const related = [];
    const body = paragraphs.map(paragraph => paragraph.replace(/\[([^\]]+)\]\((https:\/\/[^)]+)\)/g, (_, label, url) => {
      related.push({ label, url });
      return "";
    }).replace(/[\s·]+$/, "")).filter(Boolean);
    return { number, title: heading[2], pdf: pdf[1], time: video?.[1], video: video?.[2],
      status: metadata.split(" · ").at(-1), body, related };
  });
}

function pageFromHash() {
  const match = /^#p=(\d+)$/.exec(location.hash);
  return match ? Number(match[1]) : firstPage;
}

function readCourseScripts(markdown) {
  const scripts = new Map();
  for (const slide of markdown.split(/^---\r?$/m)) {
    const [body, notes] = slide.split(/^Notes?:[ \t]*\r?$/m, 2);
    if (!notes) continue;
    const source = notes.match(/\]\(stanford-review\.html(?:\?lecture=(\d+))?#p=(\d+)\)/);
    const page = body.match(/\bdata-stanford-page="(\d+)"/)?.[1] ?? source?.[2];
    const lecture = body.match(/\bdata-stanford-lecture="(\d+)"/)?.[1] ?? source?.[1] ?? 1;
    if (page && Number(lecture) === lectureNumber) {
      const [speech] = notes.trim().split(/\r?\n\s*\r?\n(?=\[)/, 1);
      scripts.set(Number(page), speech);
    }
  }
  return scripts;
}

function setPage(number) {
  if (number >= firstPage && number < firstPage + notes.length) location.hash = "p=" + number;
}

function displaySource(note) {
  const frame = byId("slide-image");
  const img = new Image();
  img.alt = "Stanford slide " + note.number + ", " + note.title;
  img.addEventListener("error", () => {
    if (!img.isConnected) return;
    const pdfFrame = document.createElement("iframe");
    pdfFrame.title = img.alt;
    pdfFrame.src = lecture.localPdf ? lecture.localPdf + "#page=" + note.number : note.pdf;
    frame.replaceChildren(pdfFrame);
  }, { once: true });
  frame.replaceChildren(img);
  const folder = "assets/stanford-reader/" + lecture.images;
  img.src = folder + "page-" + String(note.number).padStart(2, "0") + ".jpg";
}

function externalLink(label, url) {
  const anchor = document.createElement("a");
  anchor.textContent = label;
  anchor.href = url;
  anchor.target = "_blank";
  anchor.rel = "noopener";
  return anchor;
}

function render() {
  const lastPage = firstPage + notes.length - 1;
  const number = Math.min(lastPage, Math.max(firstPage, pageFromHash()));
  const note = notes[number - firstPage];
  if (location.hash && location.hash !== "#p=" + number) history.replaceState(null, "", "#p=" + number);
  byId("slide-select").value = String(number);
  byId("previous").disabled = number === firstPage;
  byId("next").disabled = number === lastPage;
  byId("image-caption").textContent = "Stanford CS329Z · Lecture " + lectureNumber + " · Original page " + number;
  byId("pdf").href = note.pdf;
  byId("page-count").textContent = "Slide " + (number - firstPage + 1) + " / " + notes.length;
  byId("status").textContent = note.status;
  byId("note-title").textContent = note.title;
  const speech = courseScripts.get(number);
  byId("course-script").hidden = !speech;
  byId("course-script-text").textContent = speech ?? "";
  byId("note-body").replaceChildren(...note.body.map(text => {
    const p = document.createElement("p");
    p.textContent = text;
    return p;
  }));
  const watch = byId("watch");
  watch.hidden = !note.video;
  if (note.video) {
    watch.href = note.video;
    watch.textContent = "▶  Play from " + note.time;
  } else {
    watch.removeAttribute("href");
    watch.textContent = "";
  }
  byId("related").replaceChildren(...note.related.map(link => externalLink(link.label, link.url)));
  displaySource(note);
}

let notes = [];
let courseScripts = new Map();
async function start() {
  document.title = "CS329Z Lecture " + lectureNumber + " · Slide-aligned notes";
  byId("lecture-number").textContent = "Engineering AI Agents · Lecture " + lectureNumber;
  byId("lecture-title").textContent = lecture.title;
  byId("byline").textContent = lecture.byline;
  byId("original-slides").href = "https://web.stanford.edu/class/cs329z/slides/lecture" + String(lectureNumber).padStart(2, "0") + ".pdf#page=" + firstPage;
  byId("recording").href = "https://www.youtube.com/watch?v=" + lecture.video;
  byId("captions").href = "https://reducer.xgoose.org/items/" + lecture.captions;
  const switcher = byId("lecture-select");
  switcher.value = String(lectureNumber);
  switcher.addEventListener("change", () => {
    location.href = "stanford-review.html?lecture=" + switcher.value + "#p=" + lectures[switcher.value].firstPage;
  });
  byId("notes-link").href = notesFile;
  const [response, courseResponse] = await Promise.all([
    fetch(notesFile, { cache: "no-cache" }),
    fetch("./slides.md", { cache: "no-cache" }).catch(() => null),
  ]);
  if (!response.ok) throw new Error("Could not load the Markdown notes.");
  notes = parseNotes(await response.text());
  if (courseResponse?.ok) courseScripts = readCourseScripts(await courseResponse.text());
  if (!notes.length) throw new Error("No slide notes were found.");
  const select = byId("slide-select");
  let group;
  for (const note of notes) {
    const chapter = chapters.find(([first]) => first === note.number);
    if (chapter) {
      group = document.createElement("optgroup");
      group.label = chapter[1];
      select.append(group);
    }
    group.append(new Option(String(note.number).padStart(2, "0") + " · " + note.title, String(note.number)));
  }
  select.addEventListener("change", () => setPage(Number(select.value)));
  byId("previous").addEventListener("click", () => setPage(Number(select.value) - 1));
  byId("next").addEventListener("click", () => setPage(Number(select.value) + 1));
  document.addEventListener("keydown", event => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey ||
        event.target.closest("select, input, textarea, [contenteditable='true']")) return;
    const change = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (change) {
      event.preventDefault();
      setPage(Number(select.value) + change);
    }
  });
  window.addEventListener("hashchange", render);
  render();
  byId("loading").hidden = true;
  byId("reader").hidden = false;
}
start().catch(error => {
  byId("loading").textContent = "The reader could not load the slide notes. Open the Markdown notes above or use the local course preview.";
  console.error(error);
});
