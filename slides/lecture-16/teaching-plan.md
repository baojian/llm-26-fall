# Lecture 16 · Assignments and the final project

December 23, 2026 · HGX103 · 135 teaching minutes · Asia/Shanghai

[Slides](index.html) · [Notebook](practice.ipynb) · [Submission checklist](../../docs/lecture-16-final-project.html) · [Assessment](../../index.html#assessment)

**How does your work become a course grade?** Students will identify what
earns credit in each assignment, distinguish a proposal from a progress
report, audit a claim against the final rubric and calculate an individual
course grade. The seven exercises use fictional data and are ungraded.
Paper works throughout. Use invented marks on the projector and discuss
individual feedback privately.

## 1 · Three assignments in order · 13:30–14:15

For each assignment, first account for the 100 points. Compare examples,
let the class solve one problem, then connect the report to one
fictional student’s marks of 82, 94 and 88.
When discussing class results, use the number of recorded marks as the
denominator. Separate implementation credit from the grade after review
and any late adjustment. Exclude blank entries from these summaries.

| Time | Start at | Discussion |
| --- | --- | --- |
| 13:30–13:33 | Opening | Use slide 2 to count five quizzes, three assignments and three project scores. Ask why the final report, source code and experiment record earn one score. Preview the four discussions on slide 3. |
| 13:33–13:46 | A1 · Tokenization and language models | Review five parts. Compare predictions on six bytes. Give E01 four minutes. Discuss the two corpora and read a distribution. |
| 13:46–13:59 | A2 · Build a small language model | Spend four minutes on controls and decoding. Give E02 four minutes. Explain 60 + 34 = 94 and read the distribution. |
| 13:59–14:12 | A3 · SFT, reward modeling and PPO | Trace the three signals and distinguish the PPO policies. Give E03 five minutes. Explain 60 + 28 = 88 and compare recorded scores. |
| 14:12–14:15 | Assignment scores | Apply the late multiplier once. Compare the three assignments and discuss what a full implementation score establishes. |

## 2 · Proposal grading · 14:25–14:46

| Time | Start at | Discussion |
| --- | --- | --- |
| 14:25–14:27 | Project submissions | Identify the three weights. Compare planning for feasibility with supplying evidence in the final report. |
| 14:27–14:30 | Review and ratings | Explain three independent assessments, the fourth check and the six final levels. Show why a checked 9 becomes 10. |
| 14:30–14:34 | Proposal arithmetic and feedback | Keep the 22.5 in the worked example. Use the calculator to compare all nines with a 10 for design, reset, then read the two fictional feedback lines. |
| 14:34–14:36 | Posted grades | Distinguish the submitted population from the class. Discuss aggregate results only. Explain why the score is independent of class rank. |
| 14:36–14:39 | Proposal evidence | Compare a broad topic with a specific decision. Use the library notices to ask when an honest abstention still signals retrieval failure. |
| 14:39–14:46 | E04 | Allow six minutes to write and compare plans. Count responses and name a cheaper fallback. |

## 3 · Progress grading · 14:46–15:10

| Time | Start at | Discussion |
| --- | --- | --- |
| 14:46–14:52 | Progress grading | Explain the independent reviews and five equal criteria. Raise checks from 9 to 10, observe 94 → 96 and reset. Discuss why feedback can accompany full credit. |
| 14:52–14:59 | Development results | Take a vote before and after the wrong-desk case. Ask what the aggregate hides. |
| 14:59–15:06 | E05 | Give seven minutes. Ask which variable is controlled and what would weaken each explanation. |
| 15:06–15:10 | Revised question | Mark the observation, hypothesis and next experiment. Discuss how to incorporate feedback when the project changes. |

## 4 · Final submission and individual course grade · 15:25–16:10

| Time | Start at | Discussion |
| --- | --- | --- |
| 15:25–15:31 | Final rubric | Map the five criteria to evidence. Score a fictional submission, then turn 88/100 into 30.80 course points. |
| 15:31–15:38 | Held-out evidence | Unpack a tie. Vary the mix, inspect paired changes and limit the conclusion. |
| 15:38–15:42 | Report and experiment record | Trace five correct abstentions to the labeled rows. Show one possible use of six main pages. |
| 15:42–15:50 | E06 | Give eight minutes to audit a sentence privately or with the library example. |
| 15:50–15:55 | Disclosure and submission | Show what changed after checking an AI suggestion. Ask for the three deliverables, page limit, deadline and channel. Take scope questions. |
| 15:55–16:03 | Course weights | Add five quizzes, three assignments and three project scores. Show why the project contribution is weighted only once. |
| 16:03–16:08 | E07 | Ask for a prediction before changing a mark. Compare a ten-point gain on A1 with the same gain on the final submission. Reset the example. |
| 16:08–16:10 | Course points and references | Compare the four possible gains. Open the checklist and take final questions. Keep personal grade discussions private. |

The [December 21 policy](../../index.html#project-grading) gives the proposal
5%, progress report 5% and final submission 35%. The proposal rubric assesses
feasibility. The final rubric assesses evidence and reproducibility. A
change in direction is allowed. Submit
the ACL report, code and concise experiment record privately on eLearning
by **December 30, 2026, 23:59 Asia/Shanghai**. No presentation is required.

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
- **Proposal score.** The December 22 decision uses checked original ratings.
  Add 5 to half of each original rating and round halves up. The fictional
  inputs 8, 9, 8.5, 8 and 8 give 9, 10, 9, 9 and 9. The five item points
  sum to 18 + 25 + 22.5 + 18 + 9 = 92.5. Round the total once to 93.
  The contribution is 4.65 course points. Five nines instead yield 90,
  worth 4.50 in E07. The posted score uses no curve. An unsubmitted proposal
  receives zero. Students can check their itemized feedback privately.
- **E04.** Compare one versus three passages under the same ranking and
  generator. Decide answerability from the collection. The plan covers 120
  responses before extra checks. [Lewis et al., abstract](https://arxiv.org/abs/2005.11401)
  motivates retrieval as a method. The library case is original.
- **Progress score.** Three independent readers assessed each report.
  The fourth reviewer checked criterion medians and disagreements against
  the report. Double the five whole ratings to get points. The fictional
  10, 9, 9, 10 and 9 yield 20 + 18 + 18 + 20 + 18 = 94. The report
  contributes 4.70 points. A rating of 10 can still come with advice for
  the final report. A gap only affects the relevant criterion once.
- **E05.** One more success on 20 development questions hides three fewer
  correct abstentions. Replacing a distractor at fixed token length and
  position is a proposed check. No result from that intervention is claimed.
- **E06.** [Lecture 10, Section 11](../../docs/lecture-10-data-evaluation.html#11-a-minimum-useful-experiment-report).
  The [synthetic rows](assets/library.csv) use P for answer present and M
  for missing. The last two fields are binary success flags. The chart and
  notebook agree on 31/40 for each method, six gains and six losses. M06–M09
  regress. At 10% missing the weighted rates are 75% and 83%, at 25% both are
  77.5%, and at 50% they are 81.7% and 68.3%. Reset the slider after the demo.

- **E07.** [Course weights](../../index.html#assessment). The fictional total
  is 9 + 39.6 + 4.5 + 4.7 + 30.8 = 88.60. With A1 raised from 82 to 92,
  the total rises 1.50 points. Raising the final score from 88 to 98 instead
  adds 3.50.
