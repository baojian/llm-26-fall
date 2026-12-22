# Course Schedule and Class Periods

**Natural Language Processing and Large Language Models (CS40008.01)** meets on
**Wednesdays, periods 6–8 (13:30–16:10)** in **HGX103, Handan Campus**, during
teaching weeks 1–16 of the first semester of the 2026–2027 academic year.

## Class periods

Fudan schedules classes in numbered 45-minute periods. Our course is listed as
**Wednesday, periods 6–8**, which means **13:30–16:10**.

### Our weekly slot

| Period | Time        | Break after |
| ------:| ----------- | ----------- |
| 6      | 13:30–14:15 | 10 min      |
| 7      | 14:25–15:10 | 15 min      |
| 8      | 15:25–16:10 | —           |

Three periods give 135 minutes of class time across a 2 h 40 min window.

### Full daily timetable

| Period | Start     | End       | Block                      |
| ------:| --------- | --------- | -------------------------- |
| 1      | 08:00     | 08:45     | Morning                    |
| 2      | 08:55     | 09:40     | Morning                    |
| 3      | 09:55     | 10:40     | Morning                    |
| 4      | 10:50     | 11:35     | Morning                    |
| 5      | 11:45     | 12:30     | Morning                    |
| **6**  | **13:30** | **14:15** | **Afternoon (our course)** |
| **7**  | **14:25** | **15:10** | **Afternoon (our course)** |
| **8**  | **15:25** | **16:10** | **Afternoon (our course)** |
| 9      | 16:20     | 17:05     | Afternoon                  |
| 10     | 17:15     | 18:00     | Afternoon                  |
| 11     | 18:30     | 19:15     | Evening                    |
| 12     | 19:25     | 20:10     | Evening                    |
| 13     | 20:20     | 21:05     | Evening                    |

Breaks are 10 minutes between consecutive periods, except 15 minutes before periods 3 and 8, a lunch break between periods 5 and 6, and a dinner break between periods 10 and 11.

## Meeting dates

Weeks follow the university academic calendar: they run Sunday through Saturday, and week 0 is the registration and orientation week.

| Week / lecture | Date | Topic | Coursework |
| ---: | --- | --- | --- |
| 1 | Wed, Sep 9, 2026 | Introduction and tokenization | First class |
| 2 | Wed, Sep 16, 2026 | N-gram language models | A1 released |
| 3 | Wed, Sep 23, 2026 | Embeddings and PyTorch for language models | Quiz 1 |
| 4 | Wed, Sep 30, 2026 | Neural LMs and Recurrent Attention | A1 due |
| 5 | **Sat, Oct 10, 2026** | **Attention and the Transformer** | **Make-up class**; Quiz 2; [A2 released](../assignments/a2-build-a-small-lm/README.md); [candidate projects](project-candidates.html) |
| 6 | Wed, Oct 14, 2026 | Pretraining and decoding in practice | — |
| 7 | Wed, Oct 21, 2026 | Compute budgets and scaling; guest talk by Jiaxuan Zou | Quiz 3; Project proposal due |
| 8 | Wed, Oct 28, 2026 | [InstructGPT, SFT and reward models](lecture-08-instructgpt.html) | A2 due **Sat, Oct 31** |
| 9 | Wed, Nov 4, 2026 | [Reinforcement learning, REINFORCE and PPO](lecture-09-policy-optimization.html) | — |
| 10 | Wed, Nov 11, 2026 | [Data preparation, evaluation and experimental design](lecture-10-data-evaluation.html) | Quiz 4; [A3 release Friday, Nov 13](../assignments/a3-sft-rm-ppo/README.md) |
| 11 | Wed, Nov 18, 2026 | [Diffusion models and diffusion language models](../slides/lecture-11/) | — |
| 12 | Wed, Nov 25, 2026 | [Learning denoisers: DDPM, D3PM and diffusion language models](course-revision.html#lecture-12-learning-denoisers-in-ddpm-and-d3pm) | Project progress update due |
| 13 | Wed, Dec 2, 2026 | [LLM agents I: foundations and tool use](course-revision.html#lecture-13-llm-agents-i-foundations-and-tool-use) · [Shared slides](../slides/lecture-13/) | A3 due Friday, Dec 4 |
| 14 | Wed, Dec 9, 2026 | [LLM agents II: retrieval, memory and planning](course-revision.html#lecture-14-llm-agents-ii-retrieval-memory-and-planning) · [Shared slides](../slides/lecture-13/) (continue from slide 35) | Quiz 5 |
| 15 | Wed, Dec 16, 2026 | [LLM agents III: learning from feedback](course-revision.html#lecture-15-llm-agents-iii-learning-from-feedback) · [Shared slides](../slides/lecture-13/) | — |
| 16 | Wed, Dec 23, 2026 | [Assignments and the final project](course-revision.html#lecture-16-assignments-and-the-final-project) · [Slides](../slides/lecture-16/) | Last class · [Submission checklist](lecture-16-final-project.html) |

- October 7 falls on the National Day holiday. Its meeting moves to Saturday,
  October 10; time and room follow the university make-up-day notice.
- There are 16 meetings of three 45-minute periods: 48 academic periods,
  matching the registered allocation. Lecture numbers follow these meetings.
- Lecture 07 covered compute budgets and scaling to align with
  [Jiaxuan Zou's](https://jiaxuanzou0714.github.io/) guest session on
  **October 21, 15:25–16:10 (Asia/Shanghai), period 8**, in HGX103.
  The topic is [How to Build a Scientific Scaling Ladder](https://jiaxuanzou0714.github.io/blog/2026/how-to-build-scientific-scaling-ladder/).
  The first two periods introduce compute budgets and scaling laws, with
  the existing 15-minute Quiz 3 slot in the first period. Quiz 3, the project
  proposal deadline, and the A2 deadline retain their published dates.
- **November 11 update:** The instructor confirms that the post-training
  sequence across Lectures 8–10 includes InstructGPT, SFT, reward models,
  REINFORCE/PPO, GRPO and DPO. The Lecture 09 supplement now serves as review;
  Lecture 10's data/evaluation materials remain the experiment-protocol
  reference. Assignment dates, published quiz scope and weights are unchanged.
- **November 18 update:** Lecture 11 covers diffusion models and diffusion
  language models, with its slide deck linked above. It introduces forward
  noising, learned denoising, training and sampling, then Mercury, LLaDA and
  Dream. This replaces the earlier adaptation/distillation plan for Lecture 11.
- **November 29 update:** The instructor confirms that both Lectures 11 and 12
  covered diffusion models. Lecture 12 focused on learning the denoiser in
  DDPM and D3PM and why these ideas lead to LLaDA- and Dream-like language
  models. Lectures 13–15 cover LLM agent foundations, tool use, retrieval,
  memory, planning and learning from feedback.
  This supersedes the earlier retrieval/inference/diffusion/synthesis sequence.
- Quiz 5 stays on December 9 with its previously published core scope;
  the schedule change does not add agent topics to the quiz.
- December 23 starts with A1, A2 and A3 in order. We then discuss how we grade
  the proposal, the progress report and the final submission. We finish by
  calculating one student's course grade from all eleven scores.
- Submit all three parts of the [individual project](../index.html#project-grading)
  through eLearning. Each submission is graded separately out of 100.
- Weeks 17–18 (Dec 27, 2026 – Jan 9, 2027) are exam weeks with no classes.
  The final project report, code, and experiment record are due December 30.
- Holiday dates follow the university administration office's notices. The
  Mid-Autumn Festival (Sep 25–27, 2026) and New Year's Day (Jan 1, 2027) do
  not fall on a Wednesday in weeks 1–16.

## Assessment dates

All submission deadlines below are **23:59, Asia/Shanghai (UTC+08:00)**.
Quizzes take place in class and assess material already taught. All students
have the same requirements, points, and deadlines.

| Item | Release / quiz date | Submission deadline |
| --- | --- | --- |
| Quiz 1 | September 23 | In class |
| Quiz 2 | October 10 | In class |
| Quiz 3 | October 21 | In class |
| Quiz 4 | November 11 | In class |
| Quiz 5 | December 9 | In class |
| A1: Tokenization and language models | September 16 | September 30 |
| [A2: Build and investigate a small language model](../assignments/a2-build-a-small-lm/README.md) | October 10 | October 31, 23:59 (Asia/Shanghai) |
| [A3: SFT, Reward Modeling, and PPO](../assignments/a3-sft-rm-ppo/README.md) | November 13 | Friday, December 4 |
| Project proposal | Project introduced September 9 | October 21 |
| Project progress update | Follows proposal feedback | November 25 |
| Final report, code, and experiment record | Builds on project checkpoints | December 30 |

The A3 release package is dated November 13, following the instructor's
November 13 confirmation; its original scheduled release was November 11.
The instructor extended the deadline from December 2 to **Friday, December 4,
2026, 23:59 Asia/Shanghai**, preserving the 21-day work window. The 15% course
weight is unchanged. A3 uses the same late-submission policy as A2, measured
from the new deadline; see the handout for the exact rule.

The [September 29 review proposal](schedule-adjustment-proposal.md) records
the schedule adjustment and explains the three-week assignment windows.
On October 9, the instructor extended the project proposal deadline to
October 21 to give students more time to consider their project questions.
Quizzes contribute 10% of the course grade and assignments contribute 45%.
The remaining 45% comes from the proposal (5%), progress report (5%) and
final submission (35%). The final submission includes the report, code
and experiment record.

## Sources

- Week numbers and dates: the official Fudan University 2026–2027 academic
  calendar (复旦大学2026—2027学年校历).
- Period times: the Fudan University 2025–2026 academic calendar
  (复旦2025—2026学年校历, 作息时间表). The 2026–2027 calendar sheet does not
  reprint the period times, and they have not changed in recent years. If the
  university issues a revised timetable, this file will be updated.
