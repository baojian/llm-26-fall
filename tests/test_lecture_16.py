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
    assert [label for label, _ in times] == [f"E{i:02d}" for i in range(1, 8)]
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


def test_grade_example_and_weights(practice):
    from decimal import Decimal

    grade = practice["course_grade"]
    assert practice["final_mark"] == 88
    assert practice["baseline_grade"] == Decimal("88.60")
    assert practice["higher_a1"] == Decimal("90.10")
    assert practice["higher_final"] == Decimal("92.10")
    weights = [2] * 5 + [15] * 3 + [5, 5, 35]
    for i, weight in enumerate(weights):
        scores = [0] * len(weights)
        scores[i] = 100
        assert grade(scores[:5], scores[5:8], *scores[8:]) == weight
    assert grade([100] * 5, [100] * 3, 100, 100, 100) == 100
    with pytest.raises(ValueError):
        grade([95] * 4, [95] * 3, 95, 95, 95)
    with pytest.raises(ValueError):
        grade([95] * 5, [95] * 3, 95, 95, 101)


def test_lecture_order_and_rubric_points():
    sections = (DECK / "slides.md").read_text().split("\n---\n")
    by_id = {re.search(r'\.slide: .*?id="([^"]+)"', section)[1]: section
             for section in sections}
    order = list(by_id)
    topics = ["a1-rubric", "a2-rubric", "a3-rubric", "proposal-rubric",
              "progress-rubric", "progress-calculator", "rubric", "course-weights", "worked-grade", "exercise-07"]
    assert [key for key in order if key in topics] == topics
    for key, points in {
        "a1-rubric": [25, 25, 25, 10, 15],
        "a2-rubric": [40, 30, 10, 20],
        "a3-rubric": [25, 25, 30, 20],
        "proposal-rubric": [20, 25, 25, 20, 10],
        "progress-rubric": [20, 20, 20, 20, 20],
        "rubric": [20, 25, 25, 20, 10],
        "course-weights": [10, 45, 5, 5, 35],
    }.items():
        rows = re.findall(r"^\| .* \| (\d+) \|$", by_id[key], re.M)
        assert list(map(int, rows)) == points
        assert sum(points) == 100
    for key in ("a2-rubric", "a3-rubric"):
        parts = re.findall(r"(\d+) \| (\d+) \| (\d+) \|$", by_id[key], re.M)
        assert len(parts) == 4
        assert all(int(auto) + int(ta) == int(total) for auto, ta, total in parts)
        assert sum(int(row[0]) for row in parts) == 60


def test_posted_proposal_score(practice):
    from decimal import Decimal

    assert practice["design_median"] == 9
    assert practice["ratings"] == [9, 10, 9, 9, 9]
    assert practice["items"] == [18, 25, Decimal("22.5"), 18, 9]
    assert practice["posted"] == 93
    assert practice["contribution"] == Decimal("4.65")
    rating = practice["proposal_rating"]
    assert [rating(i / 2) for i in range(21)] == [
        5, 5, 6, 6, 6, 6, 7, 7, 7, 7, 8, 8, 8, 8, 9, 9, 9, 9, 10, 10, 10,
    ]


def test_proposal_rounding_keeps_both_half_points(practice):
    grade = practice["proposal_grade"]
    assert grade([9] * 5)[1:] == (90, 4.5)
    assert grade([5] * 5)[1] == 50
    assert grade([10] * 5)[1] == 100
    for invalid in ([], [0] * 5, [9, 8.5, 9, 9, 9]):
        with pytest.raises(ValueError):
            grade(invalid)


def test_progress_ratings_and_course_points(practice):
    from decimal import Decimal

    grade = practice["progress_grade"]
    assert practice["progress_items"] == [20, 18, 18, 20, 18]
    assert practice["progress_mark"] == 94
    assert practice["progress_points"] == Decimal("4.70")
    assert grade([10, 9, 9, 10, 10])[1:] == (96, Decimal("4.80"))
    assert grade([5] * 5)[1] == 50
    assert grade([10] * 5)[1] == 100
    for i in range(5):
        ratings = [10] * 5
        ratings[i] -= 1
        assert grade(ratings)[1] == 98
    for invalid in ([], [4] * 5, [9, 8.5, 9, 9, 9], [11] * 5):
        with pytest.raises(ValueError):
            grade(invalid)


def test_worked_assignment_examples(practice):
    slides = (DECK / "slides.md").read_text().split("\n---\n")
    for assignment, expected in zip([2, 3], [94, 88], strict=True):
        page = next(s for s in slides if f'id="a{assignment}-review"' in s)
        parts = re.findall(r"^\| .* \| (\d+) / (\d+) \|$", page, re.M)
        assert sum(int(cap) for _, cap in parts) == 40
        assert 60 + sum(int(mark) for mark, _ in parts) == expected
        assert practice["assignments"][assignment - 1] == expected
