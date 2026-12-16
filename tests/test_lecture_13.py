"""Check the library example, the student notebook, and the Stanford review guide."""
import importlib.util
import json
import re
import shutil
import sys
from pathlib import Path

import pytest

DECK = Path(__file__).resolve().parents[1] / "slides/lecture-13"
spec = importlib.util.spec_from_file_location("pickup", DECK / "assets/pickup.py")
pickup = importlib.util.module_from_spec(spec)
spec.loader.exec_module(pickup)


@pytest.mark.parametrize(("policy", "budget", "expected"), [
    ("direct", 2, (0, 0)), ("one_read", 2, (1, 3)),
    ("follow", 2, (3, 5)), ("follow", 1, (1, 3)), ("follow", 0, (0, 0)),
])
def test_supported_completions_and_read_cost(policy, budget, expected):
    runs = [pickup.replay(world, policy, budget) for world in pickup.load_cases().values()]
    assert (sum(pickup.supported(*run) for run in runs), sum(len(trace) for trace, _ in runs)) == expected


def test_citation_requires_the_observed_record():
    world = pickup.load_cases()["moved"]
    trace, decision = pickup.replay(world)
    assert not pickup.supported(trace[:1], decision)
    assert pickup.observe(world, "read_bulletin", "H17")["kind"] == "invalid_reference"
    assert not pickup.supported(trace, ("answer", "East Desk", "B4"))


def test_notebook_in_student_directory(tmp_path, monkeypatch):
    shutil.copytree(DECK / "assets", tmp_path / "assets")
    monkeypatch.chdir(tmp_path)
    monkeypatch.setattr(sys, "path", sys.path.copy())
    namespace = {}
    for cell in json.loads((DECK / "practice.ipynb").read_text())["cells"]:
        if cell["cell_type"] == "code":
            exec(compile("".join(cell["source"]), "<lecture13>", "exec"), namespace)


def test_stanford_notes_match_pdf_pages_and_spoken_cues():
    notes = (DECK / "stanford-notes.md").read_text()
    entries = re.findall(r"^## (\d{2}) · .+\n\n([^\n]+)", notes, re.MULTILINE)
    assert [int(page) for page, _ in entries] == list(range(1, 72))
    times = {}
    for page, metadata in entries:
        number = int(page)
        assert f"lecture01.pdf#page={number})" in metadata
        cue = re.search(r"\[([\d:]+)\]\(https://www.youtube.com/watch\?v=DGI4vucR71w&t=(\d+)s\)", metadata)
        if number in {8, 9, 10, 13}:
            assert metadata.endswith("Slide only") and cue is None
            continue
        assert cue
        seconds = 0
        for field in cue[1].split(":"):
            seconds = seconds * 60 + int(field)
        assert seconds == int(cue[2])
        times[number] = seconds
    assert list(times.values()) == sorted(times.values())
    assert times[41] == times[42]
    assert len(set(times.values())) == 66


def test_lecture_follows_the_stanford_topic_sequence_and_recording():
    slides = [slide for slide in (DECK / "slides.md").read_text().split("\n---\n")
              if 'data-stanford-lecture=' not in slide]
    guide = (DECK / "stanford-notes.md").read_text()
    entries = re.split(r"^## \d{2} · [^\n]+\n\n", guide, flags=re.MULTILINE)[1:]
    source_titles = dict(re.findall(r"^## (\d{2}) · (.+)$", guide, re.MULTILINE))
    lecture_pdf = "https://web.stanford.edu/class/cs329z/slides/lecture01.pdf"
    cover = slides[0].split("Note:\n", 1)[0]
    assert 'data-stanford-page="1"' in cover
    assert re.search(rf'<a href="{re.escape(lecture_pdf)}">[^<]*Diyi Yang · Stanford CS329Z</a>', cover)
    cover_title = re.search(r"^# (.+)$", cover, re.MULTILINE)[1]
    assert cover_title == source_titles["01"] == json.loads((DECK / "lecture.json").read_text())["title"]
    pages = []
    positions = []
    for index, slide in enumerate(slides[1:], start=1):
        page = re.search(r'data-stanford-page="(\d+)"', slide)
        if page is None:
            continue
        number = int(page[1])
        pages.append(number)
        positions.append(index)
        body = slide.split("Note:\n", 1)[0]
        assert re.search(r"^## (.+)$", body, re.MULTILINE)[1] == source_titles[f"{number:02d}"]
        metadata = entries[number - 1].strip().split("\n\n", 1)[0]
        cue = re.search(r"https://www\.youtube\.com/watch\?v=DGI4vucR71w&t=\d+s", metadata)[0]
        for url in (f"{lecture_pdf}#page={number}", f"stanford-review.html#p={number}", cue):
            assert url not in body.replace("&amp;", "&")
    # Stanford page 54 divides a shared section; page 60 now introduces RAG.
    assert pages == [*range(17, 54), *range(55, 60), *range(61, 71), 60]
    assert positions == list(range(positions[0], positions[0] + len(pages)))


def test_builders_excerpt_matches_original_pages_titles_and_spoken_cues():
    slides = (DECK / "slides.md").read_text().split("\n---\n")
    positions = [i for i, slide in enumerate(slides) if 'data-stanford-lecture="2"' in slide]
    assert positions == list(range(positions[0], positions[-1] + 1))
    assert 'data-stanford-page="59"' in slides[positions[0] - 1]
    assert 'data-stanford-page="61"' in slides[positions[-1] + 1]
    guide = (DECK / "stanford-lecture02-notes.md").read_text()
    entries = re.findall(r"^## (\d{3}) · (.+)\n\n([^\n]+)\n\n(?=\S)", guide, re.MULTILINE)
    assert [int(entry[0]) for entry in entries] == list(range(149, 177))
    previous = -1
    # The classroom excerpt skips the HW1 announcement and ends with recursive LM results.
    classroom_pages = {*range(149, 165), *range(166, 174)}
    excerpt = [entry for entry in entries if int(entry[0]) in classroom_pages]
    for position, (number, title, metadata) in zip(positions, excerpt, strict=True):
        body = slides[position].split("Note:\n", 1)[0]
        assert f'data-stanford-page="{number}"' in body
        assert re.search(r"^## (.+)$", body, re.MULTILINE)[1] == title
        cue = re.search(r"\[(\d+):(\d{2}):(\d{2})\]\((https://www.youtube.com/watch\?v=Vr1NzH8bT44&t=(\d+)s)\)", metadata)
        assert cue
        seconds = int(cue[1]) * 3600 + int(cue[2]) * 60 + int(cue[3])
        assert seconds == int(cue[5]) and seconds > previous
        previous = seconds
        pdf = f"https://web.stanford.edu/class/cs329z/slides/lecture02.pdf#page={number}"
        assert pdf in metadata
        for link in (pdf, cue[4], f"stanford-review.html?lecture=2#p={number}"):
            assert link not in body


def test_section_outlines_link_to_the_first_content_slide():
    slides = (DECK / "slides.md").read_text().split("\n---\n")
    ids = [re.search(r'<!-- \.slide: [^>]*\bid="([^"]+)"', slide)[1] for slide in slides]
    sections_with_outlines = [
        ("agents-before-llms", "History of Agents"),
        ("architecture-household-task", "Agent Architectures and Compound AI Systems"),
        ("builders-components", "Structured I/O and Context Engineering"),
        ("rag-why-retrieval", "RAG + Agents"),
    ]
    topics = [*sections_with_outlines[:3], ("challenges-overview", "Key Challenges of LLM Agents"), sections_with_outlines[3]]
    outlines = [i for i, slide in enumerate(slides) if 'class="outline-slide"' in slide]
    assert outlines[0] == 1
    for i, (current, _) in zip(outlines, sections_with_outlines, strict=True):
        body = slides[i].split("\nNote:\n", 1)[0]
        assert body.count('<ul class="outline-topics lecture-contents">') == 1
        items = body.split("</ul>")[0]
        assert re.findall(r'<li(?: aria-current="step")?><a href="#([^"]+)">([^<]+)</a></li>', items) == topics
        assert re.findall(r'<li aria-current="step"><a href="#([^"]+)">', items) == [current]
        assert body.count('href="#rag-why-retrieval"') == 1
        assert ids[i + 1] == current


def test_rag_appendix_opens_with_why_retrieval_and_keeps_the_technical_sequence():
    slides = (DECK / "slides.md").read_text().split("\n---\n")
    end_of_core = next(i for i, slide in enumerate(slides) if 'id="outline-challenges"' in slide)
    assert 'href="#rag-why-retrieval"' in slides[end_of_core]
    assert not any('id="references"' in slide or 'id="rag-appendix"' in slide for slide in slides)
    appendix = slides[end_of_core + 1:]
    guide = (DECK / "stanford-lecture03-notes.md").read_text()
    entries = re.findall(r"^## (\d{2}) · (.+)\n\n([^\n]+)\n\n(?=\S)", guide, re.MULTILINE)
    assert [int(entry[0]) for entry in entries] == list(range(1, 64))
    source_pages = range(10, 64)
    assert 'id="rag-why-retrieval"' in appendix[0]
    assert 'id="rag-failure-modes"' in appendix[-1]
    assert (DECK / "assets/stanford-rag/lecture03.pdf").read_bytes().startswith(b"%PDF-")
    previous = -1
    for n, slide in zip(source_pages, appendix, strict=True):
        number, title, metadata = entries[n - 1]
        front = slide.split("Note:\n", 1)[0]
        assert int(number) == n and f'data-stanford-lecture="3" data-stanford-page="{n}"' in front
        assert re.search(r"^## (.+)$", front, re.MULTILINE)[1] == title
        pdf_page = f"https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page={n}"
        assert pdf_page in metadata
        assert "youtube.com" not in front
        for image in re.findall(r'<img src="([^"]+)"', front):
            assert (DECK / image).is_file() and f"lecture03.pdf#page={n}" in front
        video = re.search(r"\[([\d:]+)\]\((https://www.youtube.com/watch\?v=psLc-46GqY0&t=(\d+)s)\)", metadata)
        assert video
        seconds = 0
        for field in video[1].split(":"):
            seconds = seconds * 60 + int(field)
        assert seconds == int(video[3]) and seconds > previous
        previous = seconds
    assert len([slide for slide in appendix if 'class="rag-contents"' in slide]) == 5


def test_chinese_manuscript_matches_each_slide_and_its_presenter_notes():
    slides = (DECK / "slides.md").read_text().split("\n---\n")
    handout = (DECK / "lecture-notes.zh.md").read_text()
    stanford_cue = re.compile(
        r"stanford-review\.html|lecture0[123]\.pdf#page=|DGI4vucR71w|Vr1NzH8bT44|psLc-46GqY0|"
        r"斯坦福第\s*\d+\s*讲第\s*\d+\s*页|录像\s+\d+:\d{2}|原课图文对照"
    )
    assert not stanford_cue.search(handout)
    headings = list(re.finditer(r"^### \[第 (\d+) 页\]\(\./index\.html#/([^)]+)\) .+$", handout, re.MULTILINE))
    assert len(headings) == len(slides)
    for i, (heading, slide) in enumerate(zip(headings, slides)):
        face, notes = slide.split("\nNote:\n", 1)
        assert not stanford_cue.search(notes), heading[2]
        speech = re.split(r"\n\n(?=\[)", notes, maxsplit=1)[0].strip()
        assert int(heading[1]) == i + 1 and f'id="{heading[2]}"' in face
        end = headings[i + 1].start() if i + 1 < len(headings) else len(handout)
        printed = handout[heading.end():end].split("\n<a id=", 1)[0].strip()
        assert speech == printed
        assert re.search(r"[\u4e00-\u9fff]", speech) and speech not in face
