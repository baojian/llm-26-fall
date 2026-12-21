# Repository Guidelines

## Project Structure & Module Organization

This repository contains course materials for Fudan University’s Fall 2026 NLP and LLM course. `README.md` is the course entry point, while `docs/` holds shared documentation such as `docs/schedule.md`. Python dependencies and version requirements live in `pyproject.toml`; `uv.lock` records the reproducible environment. Put personal notes, experiments, and exercise solutions under `workspace/`, whose contents are ignored except for `workspace/README.md`.

There is currently no package or test directory. Add course-facing examples and exercises outside `workspace/` using descriptive directories as the repository grows; keep related tests in `tests/` when executable code is introduced.

## Build, Test, and Development Commands

- `uv sync`: create or refresh `.venv` from the tracked lockfile.
- `uv run python path/to/script.py`: run Python with project dependencies.
- `uv add <package>`: add a runtime dependency and update both dependency files.
- `uv add --dev <package>`: add development tooling.
- `uv run pytest`: run tests once pytest and a test suite are added.
- `uv run ruff check .`: run lint checks once Ruff configuration is added.

Prefer `uv run` to manually activating the virtual environment. Commit `uv.lock` whenever `pyproject.toml` dependency changes alter it.

## Coding Style & Naming Conventions

Write all repository content in English. Use four-space indentation for Python, `snake_case` for modules and functions, and `PascalCase` for classes. Choose descriptive, lowercase Markdown filenames (for example, `docs/tokenization.md`). Keep Markdown headings hierarchical, prose concise, and links relative within the repository. No formatter or linter is configured yet; follow surrounding style and keep future tooling changes separate and documented.

## Testing Guidelines

No test framework or coverage threshold is currently configured. For new executable material, add focused pytest tests named `tests/test_<topic>.py`, with test functions named `test_<behavior>`. Include normal cases and failure or edge cases. Verify documentation links and commands manually when changing course notes.

## Course Assessment Policy

Instructor decision, September 15, 2026: undergraduate and master's students are treated equally throughout this course. Use the same required work, learning objectives, grading criteria, point allocations, and maximum scores for both groups.

There are no starred parts, graduate-only extensions, extension bonus points, or extra-credit grading tracks. Do not vary an assignment, project rubric, or grade calculation by degree level. Older plans describing these distinctions are superseded; correct conflicting handouts, rubrics, submission instructions, and grading code when working on them.

Graded assignments and project deliverables are submitted privately through eLearning. Public assignment releases contain instructions, starter code, supplied data, and public tests. Reference solutions, hidden tests, and grading administration belong in the private instructor repository; student submissions and grades must not be committed to either repository.

Instructor decision, October 9, 2026: the final individual-project report allows
up to **six pages of main content**. References and appendices do not count
toward this limit and have no page limit. Code and a concise experiment record
are also required. Apply this limit equally to all students.

The December 21, 2026 instructor decision supersedes the December 20
project grading rule for Fall 2026. Grade the proposal, progress report and
final submission separately out of 100. They contribute 5%, 5% and 35% of
the course grade respectively, for a total of 45%. Apply the five rubric
shares (20%, 25%, 25%, 20%, 10%) only to the final report, code and
experiment record. The last criterion covers writing and AI disclosure.
Count each earlier submission once, in its own score.

Instructor decision, October 9, 2026: students may propose an NLP or LLM project
based on their own interests. Present this as the first project category, ahead
of the suggested topics. Use the same individual scope, proposal process,
checkpoints, and grading rubric for student-proposed and suggested projects.

Instructor direction, October 9, 2026: offer relevant readings without a fixed
reference-count requirement and make each project's compute needs explicit. Cover CPU,
one-GPU, two-GPU, and larger requirements; distinguish minimum hardware from
optional parallel runs. Prefer CPU studies and short GPU runs. Discourage
projects that depend on many GPUs or long training runs in our small shared
pool. State memory per GPU and total GPU-hours across all devices and runs.
A cited paper's full compute scale is not the course project scope. Mark
unmeasured budgets as planning estimates and preserve a smaller fallback;
proposed hour limits are not resource allocations.

The project page uses seven sections: preparation and overview, resource
requirements, student-proposed projects, open-source contributions, previous
projects and papers, the 48 candidates grouped by topic, and other guidance.
Students may use resources they obtain outside the course pool; record their source and cost separately
from any course-pool request. Survey-only projects are not allowed. Every
project must include an implementation, experiment, or tested artifact with
a meaningful comparison and analysis. Related work remains required background.

## Task Solution Merge Policy — Mandatory

Instructor decision, September 20, 2026: merge student exercise solutions
**only after the task's published deadline, in one batch per task**.

- Apply this to every PR containing a student task solution or a correction
  to one, regardless of its title, author, or file location. Review and run
  checks before the deadline, but do not merge or enable auto-merge.
- Before any merge, read the task's `task.toml`, `instruction.md`, and release
  issue; verify that their deadlines agree and that the current time is
  strictly after the cutoff in its stated time zone. A missing, ambiguous,
  or conflicting deadline blocks merging. Passing tests does not waive this
  rule. The three released Lecture 01 exercises cannot merge before
  **October 1, 2026, 00:00 (Asia/Shanghai, UTC+08:00)**, following the
  instructor-confirmed extension to September 30, 2026, 23:59.
- After the deadline, review all on-time PRs for that task before starting
  its single batch. Resolve outstanding reviews or obtain the instructor's
  decision on them first. Keep individual student PRs for attribution; merge
  the accepted PRs together in that batch, then refresh the progress board.
- Record the batch's PR numbers, reviewed head commits, deadline, and status
  in the task's `merge-batch.md` through a PR before merging solutions;
  record completion afterward. Check this record and the task's merge
  history before starting. An interrupted batch may resume; do not start a
  second batch or add submissions to a completed batch.
- Late submissions, later solution fixes, and any exception to the deadline
  or single-batch rule require an explicit instructor decision naming the
  task and exception. A general request to "merge student PRs" does not
  override this policy. Do not change a deadline to bypass it.

Instructor decision, October 1, 2026: the deadline for
`l01-tokenization/digit-grouping`, `l01-tokenization/gpt2-pretokenizer`, and
`l01-tokenization/han-runs` was extended to **September 30, 2026, 23:59
(Asia/Shanghai)**. For the October 1 review, accept late submissions to these
optional activities, including digit-grouping PR #258, and include them in
each task's single batch. The instructor also authorized the teaching team to
fix minor bugs, formatting, file locations, and explanations during this
review. Preserve the student PRs for attribution and record teaching-team
corrections separately. This exception does not reopen the archived survey.

Survey responses and course-material fixes containing no student exercise
solutions follow their own review rules. Public PRs and forks remain visible
before merge; this policy delays publication on `main`, not access to the
PRs. Work requiring private submissions must use eLearning or another
instructor-approved private channel.

## Survey Policy

The Lecture 01 LLM-app survey allows any number of selections, including zero
(instructor decision, September 16, 2026). Include responses with more than two
selected apps in the results. The former two-app limit is superseded.

Instructor decision, September 20, 2026: the survey submission deadline was
**23:59 on September 20, 2026 (Asia/Shanghai, UTC+08:00)**. On-time responses
were reviewed even when their merge happened afterward. Collection issue #6
is closed and outstanding survey PRs were resolved before migration.

Issue #139 archived the accepted survey under
`tasks/l01-tokenization/llm-app-survey/` on September 21, 2026. Keep accepted
response contents, filenames, totals, and participation intact. The instructor
then removed the old `surveys/` directory; its closure notice and migration
information are retained in the archive README. Keep the survey in this archive.
Do not accept new responses or ask accepted students to resubmit.
The survey has its own tally, not a Python task interface; count its
participation once and separately from coding-task correctness.

## Commit & Pull Request Guidelines

Recent commits use short, lowercase, imperative summaries such as `configure uv Python environment`; follow that pattern and keep each commit focused. Make changes through pull requests rather than committing directly to `main`. PRs should explain the purpose, list validation performed, link relevant issues, and include screenshots only for visual output. Never commit secrets, model weights, checkpoints, logs, or experiment outputs; keep secrets in ignored `.env` files and provide `.env.example` when configuration must be documented.
