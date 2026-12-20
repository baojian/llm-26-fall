# Lecture 16 · Assignments and the final project

December 23, 2026 · HGX103 · 135 teaching minutes · Asia/Shanghai

[Slides](index.html) · [Notebook](practice.ipynb) · [Final project checklist](../../docs/lecture-16-final-project.html) · [Published rubric](../../index.html#project)

**What does your evidence let you claim?** By the end of the class, students
should be able to compare models using consistent units and controls, turn a
preliminary finding into a test, and trace one sentence in a report back to
code and evidence. The six exercises are ungraded. Students can work on
paper or use the offline notebook. No one needs to share a submission.

## Period 6 · The three assignments

| Time | Slides | Discussion |
| --- | --- | --- |
| 13:30–13:33 | 1–2 | Ask whether two models that tie must make the same mistakes. Save the vote. |
| 13:33–13:45 | 3–6 | A1. Contrast n-gram counts with learned representations. E01 takes 4 minutes. Ask why a shared byte unit cannot control for genre. |
| 13:45–13:58 | 7–10 | A2. Trace a future-token edit, diagnose a restart and compare training exposure. E02 takes 4 minutes. |
| 13:58–14:11 | 11–14 | A3. Separate the learning signal from task success. E03 takes 5 minutes. Ask how many independent records explain the two losses. |
| 14:11–14:15 | 15 | Invite one new question for an existing implementation. Distinguish credited reuse from the extra project work. |

Write three prompts on the board and keep them for the next periods.
**What is the unit? What stayed fixed? Which cases got worse?** Each assignment
is worth 15% of the course grade. There is no resubmission activity.

## Period 7 · Proposal and progress reports

| Time | Slides | Discussion |
| --- | --- | --- |
| 14:25–14:29 | 16–17 | Both reports were required for feedback and each carries 0%. Revisions and changes of direction are allowed. |
| 14:29–14:38 | 18–20 | Use the fictional library question. Cover passages 2 and 3. Would an honest abstention still count as a retrieval failure? |
| 14:38–14:47 | 21–22 | E04 takes 6 minutes. Ask a partner to identify a trade-off, then count planned calls and discuss a cheaper fallback. |
| 14:47–14:56 | 23–25 | Compare the two development rows. Take a vote on deployment before and after showing the wrong-desk example. |
| 14:56–15:03 | 26 | E05 takes 7 minutes. Ask which variable is controlled and what observation would weaken each explanation. |
| 15:03–15:10 | 27–28 | Label the observed result, hypothesis and proposed check. Ask students to rewrite one question privately. |

A one-page proposal gives a reason to investigate, related work, uncertainty,
a baseline, evaluation and a feasible budget. The progress report of up to
two pages adds a working baseline, initial evidence, inspected examples, a
comparison and a follow-up. Students can reuse relevant writing. The final
report should give a new reader everything needed to evaluate the work.

## Period 8 · The final submission

| Time | Slides | Discussion |
| --- | --- | --- |
| 15:25–15:35 | 29–34 | Return to the opening vote. Inspect the two groups, vary their proportions and reconstruct the paired changes. |
| 15:35–15:43 | 35–38 | Discuss one possible report outline and the five rubric criteria. Trace five correct abstentions to the labeled rows. |
| 15:43–15:51 | 39 | E06 takes 8 minutes. Students can use their own files privately or use the library data. |
| 15:51–15:55 | 40 | Ask how the student checked an AI suggestion and what decision followed. |
| 15:55–16:05 | 41 | Open questions about scope, negative results, reuse or feasibility. Save individual feedback for private discussion. |
| 16:05–16:10 | 42–43 | Open the checklist. Ask students to name the three final items, the page limit, the submission channel and the deadline. |

Only the final report, code and concise experiment record determine the
individual project grade, worth 45% of the course grade. Earlier work and
feedback do not enter grading. Use the ACL template, at most six main pages,
with unlimited references and appendices. Submit privately on eLearning by
**December 30, 2026, 23:59 Asia/Shanghai**. No talk, poster or defense is
required. No extra experiment, topic change or new file format is prescribed
by this lecture.

## Checks and sources

- **E01.** [A1, Parts 1–5](../../assignments/a1-tokenization-and-language-models/README.md).
  With the end marker, five versus three predictions yield perplexities 4
  and 8. The six document bytes yield 1.67 versus 1.50 bits per byte.
- **E02.** [A2, Parts 1–4](../../assignments/a2-build-a-small-lm/README.md).
  The two-pass gap is 262,144 tokens. With the actual 1,048,576-token
  budget, the two invented corpus sizes give exposure ratios 2 and 8/3.
- **E03.** [A3, Sections 2–3](../../assignments/a3-sft-rm-ppo/README.md).
  One gain and two regressions yield −12.5 percentage points. Both losses
  concern one source family. A change in reward alone cannot answer the question.
- **E04.** Compare one versus three passages under the same ranking and
  generator. Decide answerability from the collection. The plan covers 120
  responses before extra checks. [Lewis et al., abstract](https://arxiv.org/abs/2005.11401)
  motivates retrieval as a method. The library case is original.
- **E05.** One more success on 20 development questions hides three fewer
  correct abstentions. Replacing a distractor at fixed token length and
  position is a proposed check. No result from that intervention is claimed.
- **E06.** [Lecture 10, Section 11](../../docs/lecture-10-data-evaluation.html#11-a-minimum-useful-experiment-report).
  The [synthetic rows](assets/library.csv) use P for answer present and M
  for missing. The last two fields are binary success flags. The chart and
  notebook agree on 31/40 for each method, six gains and six losses. M06–M09
  regress. At 10% missing the weighted rates are 75% and 83%, at 25% both are
  77.5%, and at 50% they are 81.7% and 68.3%. Reset the slider after the demo.

The notebook uses only Python’s standard library and local files. All scores
and examples are constructed for discussion, with no student work, live model
calls, training or randomness. The slide tables and notes provide a fallback
for all calculations without a laptop.
