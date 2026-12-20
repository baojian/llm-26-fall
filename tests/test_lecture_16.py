"""Run the ungraded examples and check the evidence used in Lecture 16."""

import json
import re
import shutil
from pathlib import Path

import pytest

DECK = Path(__file__).resolve().parents[1] / "slides/lecture-16"


@pytest.fixture
def practice(tmp_path, monkeypatch):
    """Execute in the isolated layout the course notebook launcher provides."""
    shutil.copytree(DECK / "assets", tmp_path / "assets")
    monkeypatch.chdir(tmp_path)
    notebook = json.loads((DECK / "practice.ipynb").read_text())
    scope = {}
    for cell in notebook["cells"]:
        if cell["cell_type"] == "code":
            assert not cell["outputs"] and cell["execution_count"] is None
            exec(compile("".join(cell["source"]), cell["id"], "exec"), scope)
    return scope


def test_exercises_match_in_order_and_minutes():
    slides = (DECK / "slides.md").read_text()
    notebook = json.loads((DECK / "practice.ipynb").read_text())
    headings = "\n".join("".join(c["source"]) for c in notebook["cells"]
                         if c["cell_type"] == "markdown")
    times = re.findall(r"Exercise (E\d+) · (\d+) minutes", slides)
    assert [label for label, _ in times] == [f"E{i:02d}" for i in range(1, 7)]
    assert times == re.findall(r"^## (E\d+) · .+ · (\d+) minutes$", headings, re.M)


def test_assignment_examples(practice):
    assert practice["metrics"] == {"A": (4, 10 / 6), "B": (8, 9 / 6)}
    assert practice["budget"] / practice["dedup"] == pytest.approx(8 / 3)
    assert practice["gap"] == 262_144
    assert practice["wins"] == [("B", 2)]
    assert practice["losses"] == [("D", 1), ("D", 2)]
    assert practice["delta"] == -12.5


def test_checkpoint_and_final_counts(practice):
    assert practice["planned"] == {"development": 40, "held out": 80}
    assert practice["dev"] == {"one": (12, 4), "three": (16, 1)}
    assert [r["question"] for r in practice["missing"] if r["one"] > r["three"]] == [
        "M06", "M07", "M08", "M09",
    ]
    chart = json.loads((DECK / "assets/library-outcomes.json").read_text())
    groups = [practice[key] for key in ("present", "missing", "rows")]
    assert [len(group) for group in groups] == [30, 10, 40]
    for trace, key in zip(chart["data"], ("one", "three"), strict=True):
        counts = [practice["successes"](group, key) for group in groups]
        assert counts == ([22, 9, 31] if key == "one" else [26, 5, 31])
        assert trace["text"] == [f"{n}/{len(group)}" for n, group in zip(counts, groups)]
        assert trace["y"] == pytest.approx([100 * n / len(group) for n, group in zip(counts, groups)])


def test_reweighting_reverses_the_comparison(practice):
    score = practice["weighted_success"]
    for fraction, expected in [(0, 4 / 30), (0.1, 0.08), (0.25, 0), (0.5, -2 / 15), (1, -0.4)]:
        assert score("three", fraction) - score("one", fraction) == pytest.approx(expected)
