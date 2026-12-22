# Reveal.js lecture framework

Use one shared visual system for the course, with a Markdown file and companion
notebook for each lecture. The [sample deck](example/index.html) demonstrates
the layouts using a short tokenization lesson. It is a format sample, not the
complete first lecture.

[Lecture 01](lecture-01/index.html) combines course introduction, local-model
experiments, Unicode, and byte BPE for three 45-minute periods. Its
[teaching plan](lecture-01/teaching-plan.md) maps the timing and sources; its
[notebook](lecture-01/lecture-01-exercise.ipynb) contains the complete
Spring example texts, Ollama demonstrations, matching E01–E06 exercises, and
optional multimodal experiments. Its 71 slides include ten historical content
pages and three September 2026 updates on models, Terminal-Bench Science, and
the Navier–Stokes research announcement, plus two Turing test illustrations,
restored regex practice, and an interactive
BPE trace. Short practices P01–P02 accompany the six E exercises in the same
notebook order. The deck bundles the Big Data image
and Johannesburg video clip; see [media provenance](lecture-01/assets/README.md).
Course paper PDFs are kept in [papers/](../papers/README.md).

[Lecture 02](lecture-02/index.html) ports the instructor's Spring 2026
N-gram lecture into this template: probabilistic N-gram LMs, perplexity,
smoothing, and neural probabilistic LMs. Its
[teaching plan](lecture-02/teaching-plan.md) maps the timing and lists the
differences from the Spring deck; its
[notebook](lecture-02/lecture-02-exercise.ipynb) runs exercises E01–E03 and
optional practices P01–P04 offline with the standard library. Media provenance is in
[lecture-02/assets/README.md](lecture-02/assets/README.md).

[Lecture 03](lecture-03/index.html) follows token IDs through embedding lookup,
next-token loss, autograd, and a training step in 60 slides. A ten-slide
classical bridge connects counts, PPMI, SVD/GloVe, word2vec, and fastText to
current representations. The main path includes held-out coverage probes,
weight tying, contextual states, and measured and estimated training costs,
using pinned Qwen configurations. Its
[teaching plan](lecture-03/teaching-plan.md) includes the three-period timing and
the revision map from the Spring port. The
[notebook](lecture-03/lecture-03-exercise.ipynb) runs exercises E01–E06 and
optional practices P01–P03 offline on CPU. Longer classification and
static-embedding material is in [optional reading](lecture-03/classical-reading.md).
An opening visual review reuses Lecture 02’s toy corpus: trace bigram counts,
normalize, and sample a next token before the neural computation.
Seven editable diagrams and a PPMI heatmap accompany the explanations; browser
controls demonstrate row lookup and the memory cost of changing table dimensions.
See [asset provenance](lecture-03/assets/README.md) for the teaching figure,
model metadata, and retained Spring images.

[Lecture 04](lecture-04/index.html) develops a fixed-window neural LM,
recurrent states, LSTM memory, and additive attention in an RNN encoder–decoder
in 39 slides. Its [teaching plan](lecture-04/teaching-plan.md) records the
boundary with Lecture 05 and maps three 45-minute periods. The
[notebook](lecture-04/lecture-04-exercise.ipynb) runs E01–E05 offline on CPU:
context shapes, training, recurrent derivatives, gates, and source alignment.
Three editable diagrams, the source encoder–decoder and attention illustrations, and a
prepared NPLM loss curve accompany the examples.
Longer micrograd and recurrent training remain in
[optional reading](lecture-04/optional-reading.md). See
[asset provenance](lecture-04/assets/README.md).

[Lecture 05](lecture-05/index.html) combines the complete component test deck
with the original runnable Transformer walkthrough. It covers self-attention,
sinusoidal positions and RoPE, multi-head attention, residuals, LayerNorm, FFNs,
and the original paper's experiments. The second revision uses “Noa can be
annoying but she …” across the component diagrams, demos, and notebooks.
All component topics and reveal sequences remain; the original test deck is
kept unchanged as an archive. The [practice notebook](lecture-05/practice.ipynb)
contains E01–E06 in slide order. The separate
[implementation notebook](lecture-05/lecture-05-exercise.ipynb) covers
P01 and E01–E05: masked outputs, tensor shapes, positions, normalization,
parameter counts, complete-model causality, and measured training curves.
The 62-slide deck includes two visual bridges to EleutherAI's RoPE blog:
complex multiplication and different rotation speeds within one head.
Core E02 adds independent numerical checks for these explanations.
Its [teaching plan](lecture-05/teaching-plan.md) distinguishes the full material
bank from the classroom route and reserves the final 15 minutes for Quiz 2.
See the [integration guide](lecture-05/README.md),
[optional reading](lecture-05/optional-reading.md), and
[asset provenance](lecture-05/assets/README.md).

[Lecture 06](lecture-06/index.html) continues the Noa decoder through shifted
batches, AdamW, learning-rate schedules, clipping, validation, checkpoint
recovery, and greedy/temperature/top-p decoding. Its 52-slide deck has a
47-slide classroom route and five optional appendix pages. The
[notebook](lecture-06/practice.ipynb) follows E01–E06 and runs offline on CPU
after `uv sync --extra tokenization`. It includes a real fresh-process restart
comparison and a weights-only control. See the [teaching plan](lecture-06/teaching-plan.md),
[reading guide](lecture-06/optional-reading.md), and [asset provenance](lecture-06/assets/README.md).

[Lecture 07](lecture-07/index.html) introduces compute budgets, model/data
allocation, and scaling-law extrapolation in 34 slides, including a welcome for
Jiaxuan Zou's guest session. Its [teaching plan](lecture-07/teaching-plan.md)
fits the instructor material around Quiz 3 and reserves the third period for
the guest. Four ungraded exercises in the
[notebook](lecture-07/practice.ipynb) run offline with Python's standard library.
An interactive budget curve and a deliberately failed larger-scale prediction
use explicitly synthetic data. Three editable diagrams explain compute and
validation; see the [reading guide](lecture-07/optional-reading.md) and
[provenance](lecture-07/assets/README.md).

[Lecture 08](lecture-08/index.html) consolidates InstructGPT, response-masked SFT,
preferences and reward models. Its 31 slides and four offline exercises match
[the notes](../docs/lecture-08-instructgpt.html) and
[teaching plan](lecture-08/teaching-plan.md).

[Lecture 09](lecture-09/index.html) develops REINFORCE, baselines, PPO and GAE.
Its 41-slide material bank includes four core exercises and a clearly marked
GRPO/DPO supplement with two optional practices. The instructor confirmed on
November 11 that these topics were covered across Lectures 8–10; the supplement
now serves as review. See [the notes](../docs/lecture-09-policy-optimization.html) and
[teaching plan](lecture-09/teaching-plan.md).

[Lecture 10](lecture-10/index.html) connects data preparation and quality to
evaluation and experimental design. The revised 95-slide material bank has
a 57-slide core, 38-slide optional extension, five core exercises and three
optional practices. The 2025 benchmark material supplies data-schema,
question–article lineage and distractor-audit cases. Paired comparisons and
uncertainty are core; E02 also checks source IDs after QA conversion.
Fourteen source figures trace evaluation from GPT-1 through verified GPT-6/6.1
interfaces and modern HLE, SWE-bench, Terminal-Bench and Agents’ Last Exam cases.
A dated atlas adds more 2026 benchmarks. Two bridges audit SFT/RM/PPO exposure and show an incomplete
reward verifier. The notebook executes the authored verifier counterexample.
See [the notes](../docs/lecture-10-data-evaluation.html),
[teaching plan](lecture-10/teaching-plan.md),
[reading guide](lecture-10/optional-reading.md), and
[asset provenance](lecture-10/assets/README.md).
All three notebooks run offline on CPU with the standard library (0 GPU-hours).

[Lecture 11](lecture-11/index.html) covers diffusion models and diffusion
language models: forward noising and learned denoising, autoencoder/VAE and
DDPM/D3PM foundations, then Mercury, LLaDA and Dream. It preserves all 69 slides of the instructor's
diffusion-language-model PowerPoint in their original order and content-page
layout. It uses 113 editable HTML text boxes, 31 KaTeX equations, and 69
original illustration instances, including five GIFs. The click reveal and
source links run inside the shared Reveal.js viewer. Page headings are revised,
the cover matches the course format, and original page numbers are removed.
Body content remains unchanged and no notebook is added. See the [conversion guide](lecture-11/README.md) and
[source provenance](lecture-11/assets/README.md).

Lecture 12 continued the diffusion sequence, focusing on learning denoisers
in DDPM and D3PM and the connection to LLaDA- and Dream-like models. Its
[coverage record](../docs/course-revision.html#lecture-12-learning-denoisers-in-ddpm-and-d3pm)
links the existing slides and review papers; no separate Lecture 12 deck or
notebook is published.

[Intro to Agentic Systems](lecture-13/index.html) is the shared deck for
Lectures 13–15. Its 132 slides cover agent history, architectures and compound
systems, structured I/O and context engineering, challenges, and RAG with agents.
Lecture 14 [continues at slide 35](lecture-13/index.html#/architecture-tools).
The [practice notebook](lecture-13/practice.ipynb) and
[source reader](lecture-13/stanford-review.html) accompany the deck.

[Lecture 16](lecture-16/index.html) reviews A1, A2 and A3 in order, then
grades a proposal, a progress report and a final submission. The
[teaching plan](lecture-16/teaching-plan.md) maps 70 slides to four discussions.
The [offline notebook](lecture-16/practice.ipynb) covers E01–E07. Use the
fictional scores to try the proposal, progress and course grade calculators. See the
[final project checklist](../docs/lecture-16-final-project.html).

## Teaching from a classroom browser

Once the slide files reach the branch published by GitHub Pages, open the deck
at `/llm-26-fall/slides/FOLDER/` on the classroom computer. The HTML, styles,
equations, and demonstration assets are hosted with the course. No local
installation or instructor laptop is required for viewing.

- **Space / arrows:** advance through slides and staged answers.
- **Esc:** overview of the deck.
- **F:** fullscreen.
- **S:** speaker view with notes. The browser may ask to allow a popup.
- **Notebook:** open your working copy in JupyterLab in a new browser tab when
  using the local course server.
- **References:** open the reading slide.
- **Print:** open the PDF print layout in a new tab.
- **EN / 中文:** switch the course interface language. The preference is shared
  with the course homepage, reading pages, and notebook launcher on the same
  website. Existing deck content remains in English; Chinese mode displays
  this availability explicitly. The Lecture 01 preprocessing reader has full
  English and Chinese text and diagrams.

The print layout has **−**, **+**, **100%**, and **Fit page** controls for
previewing the slides at different sizes. These controls and their zoom level
do not change the exported PDF's page dimensions.

The sample's text demonstration runs in the browser. Python notebook work uses
the local workflow below. On the public course website, the Notebook link shows
these setup instructions. Check website access on the classroom network before
the lecture.

## Students: open slides and notebooks locally

From your copy of this repository, run:

```sh
uv sync
uv run python scripts/slides.py serve
```

Open `http://127.0.0.1:8000/slides/example/` (or the lecture's folder) and click
**Notebook**. A new tab opens JupyterLab with a personal copy at
`workspace/slides/FOLDER/NOTEBOOK.ipynb`. Lecture 01 uses
`workspace/slides/lecture-01/lecture-01-exercise.ipynb`; the sample uses
`workspace/slides/example/practice.ipynb`. Later clicks reopen that copy and
preserve saved answers. The lecture's `assets/` folder is copied the first time
it is needed; existing personal files are not replaced by new course releases.

To receive an updated handout, rename your existing personal notebook in
JupyterLab, then click **Notebook** again. Keep the renamed file for your earlier
answers. Lecture 01's text-model demonstrations require a separate Ollama
installation and model; preparation is explained inside the notebook. Its core
tokenization exercises run offline without Ollama.

Lecture 01's optional vision experiment uses the bundled Big Data image and an already
installed vision-capable model. Its recorded clip plays with manual controls
in the slides or notebook. These demonstrations and the article-authorship
poll add no timed exercises beyond E01–E06. Sentiment is E01 and translation
is E02; Unicode and tokenization exercises continue as E03–E06. These IDs are
separate from the gallery's five task groups, which combine image and video
generation in Task 5.

For optional Stable Diffusion generation, retain the optional packages when
starting the preview:

```sh
uv sync --extra tokenization --extra multimodal
uv run --extra tokenization --extra multimodal python scripts/slides.py serve
```

Prepare the complete model pipeline separately and set `SD_MODEL` in the
notebook. The generation cell loads only local or cached weights; installing
the Python packages does not download a model. Other users can keep the basic
setup above.

The launcher checks registered local Jupyter servers. It reuses one when its
root directory includes this notebook, JupyterLab is available, and its
`python3` kernel uses the same uv environment. Otherwise it starts JupyterLab
with the course environment on an available local port. Different browser tabs
use separate JupyterLab workspaces while sharing the server.

JupyterLab and ipykernel are included in `pyproject.toml` and `uv.lock`. Each
student runs their own server on their own computer. A public website or a
generic static server cannot start Jupyter; use `scripts/slides.py serve` for
this integration. GPU exercises still need the course compute environment.

JupyterLab keeps running when the slide preview stops, so ongoing notebook work
continues. Shut it down from JupyterLab when finished. Its local settings,
runtime files, and logs are stored in ignored `workspace/.jupyter/`.

The course page's Lecture 01 slide and exercise links open the local server at
`http://127.0.0.1:8000`, including when clicked from the public course page.
Start the preview before clicking either link. If using another port, open the
local `index.html` on that port; its material links keep the same server address.
Paper links point to PDFs hosted with the course and also work locally.

## Files you edit

```text
slides/
  shared/                 One theme and initialization script
  vendor/                 Pinned Reveal.js, KaTeX, and Plotly browser assets
  template/               Starter files copied by the creation command
  example/                Checked sample with a browser demonstration
  lecture-01/             Lecture 01 deck and lecture-01-exercise.ipynb
  lecture-02/             Lecture 02 deck and lecture-02-exercise.ipynb
  lecture-03/             Lecture 03 deck and lecture-03-exercise.ipynb
  lecture-04/             Lecture 04 deck and lecture-04-exercise.ipynb
  lecture-05/             Lecture 05 deck, practice and implementation notebooks
  01-tokenization/        A lecture created when its content is ready
    index.html            Shared viewer shell
    lecture.json          Title, language, and optional demo module
    slides.md             Explanations, exercises, and references
    practice.ipynb        Runnable examples in the same order
    assets/               Chart data, drawings, videos, and their sources
```

The `01-tokenization/` folder above illustrates the creation command's output.
Each lecture can set `notebook` in `lecture.json` to a filename such as
`lecture-01-exercise.ipynb`. The default is `practice.ipynb`; the file must be
inside the lecture folder.

Lecture 01 also provides `lecture-01-exercise-tokenization.ipynb` for extended
practice from the Spring course, with minimum edit distance removed. Install
its optional dependencies with `uv sync --extra tokenization` and launch the
preview with `uv run --extra tokenization python scripts/slides.py serve`.
Open it through the course page's **Extended practice** link or the deck's
**Extended tokenization notebook** slide. The default **Notebook** link keeps
the timed classroom exercises E01–E06.

Additional notebooks are listed in `additional_notebooks` in `lecture.json`.
Use `../shared/notebook.html?lecture=FOLDER&notebook=FILENAME.ipynb` to open one.
The launcher accepts only listed notebooks and creates separate personal
copies. It adds newly supplied assets without replacing existing student files.

## Create and preview a lecture

From the repository root:

```sh
uv run python scripts/slides.py new 1 "Tokenization"
uv run python scripts/slides.py serve
```

Open `http://127.0.0.1:8000/slides/01-tokenization/`. Edit `slides.md` and reload
the browser. The creation command refuses to overwrite an existing folder.
Replace all `REPLACE:` prompts before treating the deck as ready.

The creation command is for preparing materials. Students use the same local
preview command to work through notebooks; the lecturer can also present the
published slides directly from a classroom browser.

## Reusable slide layouts

Separate slides with a line containing `---`. Use a clear slide ID and a short
title. Detailed explanations follow `Note:` and appear in speaker view.

```markdown
<!-- .slide: id="unicode" -->

## Code points and UTF-8 bytes

A code point identifies a character value. UTF-8 encodes it as bytes.

Note:
Ask students to predict the byte count for a Chinese word.
```

The shared styles provide:

| Layout | How to use it |
| --- | --- |
| Title | `class="title-slide"` with title, subtitle, and byline |
| Section introduction | `class="section-slide"` with one central idea |
| Topic outline | `class="outline-slide"`, a list with `class="outline-topics"`, and `aria-current="step"` on the current topic |
| Explanation | A heading and a few short paragraphs or list items |
| Comparison | `<div class="columns">` containing two `<div>` elements; add `columns-wide-left` for a 60% / 40% split |
| Code | A fenced Python block, usually 6–12 lines |
| Exercise | `class="exercise"`, an exercise ID, time, and a task |
| Answer | `<div class="answer fragment">` after the exercise |
| Results | A native Markdown or HTML table with labeled columns |
| References | `class="references" id="references"` and precise readings |

Use `$$ ... $$` for display equations and `$ ... $` for inline math. The sample
also demonstrates a local `demo.js` with editable input and a reset button.
Keep custom interaction code out of the Markdown and the shared initializer.

Repeat the same topic outline at section transitions. The current topic appears
in bold black, while the others appear in gray. A caption can identify the
current teaching period. See Lecture 01 for the four-topic example.

## Standard visual toolkit

Reveal.js is the presentation shell. When preparing a lecture, use Plotly.js
for interactive charts, Excalidraw for diagrams, and Manim for animated
mechanisms where they help the explanation. The shared viewer handles their
prepared assets; individual lectures do not need their own library setup.

### Plotly.js

Place a Plotly figure specification with `data`, `layout`, and optional `config`
in the lecture's `assets/` folder, then embed it:

```html
<div class="plot" data-plotly="assets/loss.json" role="img"
     aria-label="Describe the plotted result and its units."></div>
```

The viewer loads its local Plotly bundle only when a chart is present. Loss
curves, distributions, and heatmaps use the same convention. Shared defaults
provide readable text and consistent colors. The sample's
[figure specification](example/assets/sequence-length.json) plots checked toy
corpus counts. Label simulated data explicitly and keep measurement provenance
with real results. Use SVG-based traces for reliable PDF export.

### Excalidraw

Keep the editable drawing and an exported SVG together. Embed the export:

```html
<img class="diagram" src="assets/tokenizer.svg"
     data-excalidraw-source="assets/tokenizer.excalidraw"
     alt="Text passes through the tokenizer to produce token IDs.">
```

Prepare and export the drawing before publication. Use generous label sizes
and ensure exported fonts and images work without remote requests. The browser
shows the finished drawing; live Excalidraw editing is not part of this viewer.

### Manim

Keep the scene's Python source, the rendered MP4, and a summary poster together:

```html
<video class="animation" src="assets/bpe.mp4"
       data-manim-source="assets/bpe.py" poster="assets/bpe-summary.svg"
       controls playsinline preload="metadata"
       aria-label="Two BPE merges combine l, o, and w into the token low."></video>
```

Render the scene using Manim during preparation, then copy the finished media
into the lecture folder. The classroom browser plays the video with normal
controls; changing slides pauses it. The viewer uses the poster in the PDF.
Use a short silent clip with visible explanations, or provide captions for
narration. Manim and Excalidraw are authoring tools, so they are not installed
or run by the classroom viewer. Their exports must exist before publishing.

Recorded video examples use the same `video.animation` element, controls,
descriptive label, and poster, but omit `data-manim-source` when the clip was
not produced by a Manim scene. Keep its source attribution in the lecture's
asset notes. Lecture 01's recorded clip demonstrates this convention;
its extracted poster appears in print, and playback is manual.

Official guides: [Plotly.js](https://plotly.com/javascript/getting-started/),
[Excalidraw exports](https://docs.excalidraw.com/docs/@excalidraw/excalidraw/api/utils/export),
and [Manim rendering](https://docs.manim.community/en/stable/tutorials/quickstart.html).

## Checks before class

Install authoring dependencies once:

```sh
npm ci --prefix slides
npm --prefix slides run browser:install
```

Check a deck and generate review images:

```sh
npm --prefix slides run check -- example
npm --prefix slides run pdf -- example
uv run python -m pytest tests/
```

The checker tests every slide at 1440×900, 1280×720, and 1024×768. It rejects
overflowing content, small text, missing local assets, unmatched exercise IDs,
unfinished placeholders, and slide-specific style overrides. It also checks
sample interactions and runs with external runtime requests blocked.

Lecture-related PRs run these checks automatically and save downloadable
screenshots and PDFs. See [lecture checks and review previews](../docs/lecture-quality.md)
for the workflow, artifacts, and pre-class rehearsal.

Review the images and PDF in `slides/.checks/example/`. Long text should become
another slide. A successful check does not establish that the teaching content
is accurate or that the visual composition is effective.

With the local course preview running, check the JupyterLab integration with
`npm --prefix slides run check:notebook`. This opens the sample notebook twice
to verify server reuse and the course kernel, without editing or executing
cells. JupyterLab remains available afterward.

To check Lecture 01 instead, run
`npm --prefix slides run check:notebook -- http://127.0.0.1:8000 lecture-01`.
Append `--course-page` to test its exercise link directly from `index.html`.
Append `--notebook=lecture-01-exercise-tokenization.ipynb` to check the extended
notebook instead. This also works with `--course-page`.

For PDF export directly in Chrome or Chromium, open **Print**, choose **Save as
PDF**, landscape orientation, no margins, and background graphics. The PDF shows
staged answers in their final state. Speaker notes remain outside the PDF.

## Working with an AI assistant

Use the [authoring prompt](authoring-prompt.md) and the local [authoring rules](AGENTS.md).
Ask for a teaching outline and a small pilot before expanding to a full lecture.
Keep shared CSS stable while revising content, and inspect screenshots after
each substantive edit.

## Dependencies and publication

Reveal.js, KaTeX, and Plotly versions are pinned in `package.json` and `package-lock.json`.
The vendored assets are tracked so the existing GitHub Pages deployment can
serve the slides without a separate build pipeline. Update them deliberately:

```sh
npm ci --prefix slides
uv run python scripts/slides.py vendor
```

Retain the third-party licenses in `vendor/`. Commit a new lecture through a PR,
merge it through the repository's usual workflow, and verify the published URL.
An unmerged local draft is not yet available on the public course website.

Official documentation:
[Markdown](https://revealjs.com/markdown/),
[math](https://revealjs.com/math/),
[speaker view](https://revealjs.com/speaker-view/),
[PDF export](https://revealjs.com/pdf-export/).
