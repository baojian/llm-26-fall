# Course progress, LLM agents and final project review

## Current progress · December 20, 2026

The instructor confirms that Lectures 8–10 have covered InstructGPT, SFT,
reward models, REINFORCE/PPO, GRPO and DPO. These are prerequisites for the
remaining course. The GRPO/DPO examples collected in the Lecture 09 supplement
now serve as review. Lecture 10's
data preparation, evaluation and experimental-design materials remain the
protocol reference for the experiments below.

**Lectures 11 and 12 covered diffusion models.** Lecture 11 introduced
diffusion models and diffusion language models. Lecture 12 focused on
**learning the denoiser in DDPM and D3PM**, then explained how these ideas
lead to language models such as **LLaDA and Dream**.
Lectures 13–15 cover tools, retrieval, memory and learning from feedback.
The December 20 revision dedicates [Lecture 16](../slides/lecture-16/) to
the three assignments, proposal and progress reports, and final submission.
The [current schedule](schedule.md) and [notes index](README.md) carry this
sequence. The [December 21 grading update](../index.html#project-grading) assigns
5%, 5% and 35% to the three project submissions.

Lectures 01–10 have slide and notebook packages. Lecture 11 has an available
[69-slide deck](../slides/lecture-11/) with the instructor's original figures
and demonstrations. Lecture 12 is recorded below as completed teaching;
there is no separate published Lecture 12 slide or notebook package.
Lectures 13–15 share [Intro to Agentic Systems](../slides/lecture-13/).
Lecture 13 ended on slide 34, on procedural memory. The
[Lecture 14 restart](../slides/lecture-13/#/architecture-tools) opens slide 35, on tools.
The weekly plans below describe the proposed classroom activities.
Lecture 10 has 57 core slides, five offline exercises and an optional
appendix; its [teaching plan](../slides/lecture-10/teaching-plan.md) reserves
15 minutes for Quiz 4 after 120 minutes of instruction.

The [schedule adjustment proposal](schedule-adjustment-proposal.md) records the
approved assessment dates and the October 9 proposal-deadline extension.
The [course page](../index.html#schedule)
and [dated schedule](schedule.md) carry the matching sequence. All planning
dates and class times use **Asia/Shanghai (UTC+08:00)**.

## Design decisions

- Assume Python and an introductory machine-learning course. Teach the PyTorch
  details needed for the common exercises, and provide a preparation notebook.
- Plan 16 teaching meetings. The Week 5 meeting moves from October 7 to
  Saturday, October 10. Teach Transformers there and advance later topics by
  one meeting. Use the last meeting to revisit assignment experiments and
  help students check their individual project submissions.
- Retain NLP foundations and the useful spring notebooks. Add explicit data,
  training, resource-accounting, and evaluation work from CS336.
- Build on the completed post-training sequence. Use brief prerequisite checks
  instead of another SFT, PPO, DPO or GRPO derivation. Connect these methods
  to learning from agent trajectories in Lecture 15.
- Carry one small, versioned task collection through the three agent lectures
  where suitable. Keep its evaluation questions held out
  of model tuning. Each class changes one declared factor
  and produces an interpretable comparison; students need not change projects.
- Use one individual project per student. No presentations, posters, oral
  defenses, assigned project pods, or shared group deliverables are required.
- Allow substantial AI assistance. Grade the question, design, evidence,
  interpretation, and reproducibility. More experimental iteration is encouraged;
  code volume and application feature count are not learning objectives.
- Record diffusion foundations and denoiser learning as completed in
  Lectures 11–12. The previous standalone retrieval, inference and later
  diffusion plans are superseded. Teach retrieval and inference budgets
  within agent examples where they support the lesson.
- Write teaching materials in English, following the repository guidelines.

## Teaching sequence

Each meeting has 135 minutes of instruction, excluding breaks. The default is
three 45-minute periods: concepts/worked example, experiment/interpretation,
and guided practice. Quizzes take 15 minutes from practice and cover material
already taught. Advanced work is an extension choice rather than a second
mandatory curriculum delivered during every meeting.

| Week | Date | Topic | Evidence students should be able to produce |
| ---: | --- | --- | --- |
| 1 | Sep 9 | Introduction and tokenization | A correct BPE trace and bilingual tokenization comparison |
| 2 | Sep 16 | Language models, cross-entropy, and perplexity | A bigram baseline and a checked loss calculation |
| 3 | Sep 23 | Embeddings and PyTorch | A tensor trace through a small neural LM |
| 4 | Sep 30 | Neural LMs and recurrent attention | A tiny training loop, recurrent-state trace, and additive source alignment |
| 5 | Sat, Oct 10 | The Transformer as a working model | A decoder block with shape and causal-mask checks |
| 6 | Oct 14 | Pretraining and decoding | A training curve, resumed run, and diagnosed failure |
| 7 | Oct 21 | Compute budgets and scaling; Jiaxuan Zou guest session | A compute estimate and a scaling prediction checked at a held-out scale |
| 8 | Oct 28 | InstructGPT, SFT and reward models — taught | Response-token masking and a checked preference-pair likelihood |
| 9 | Nov 4 | REINFORCE, PPO and GAE — taught | A policy-gradient trace; old-policy versus reference-policy roles |
| 10 | Nov 11 | Data preparation, evaluation and experimental design | A controlled data-policy comparison, leakage audit and paired uncertainty |
| 11 | Nov 18 | [Diffusion models and diffusion language models](../slides/lecture-11/) — taught | Explain forward corruption and reverse denoising, then connect continuous and discrete diffusion to text generation |
| 12 | Nov 25 | Learning denoisers: DDPM, D3PM and diffusion language models — taught | Explain what the denoiser learns and how discrete denoising supports LLaDA- and Dream-like models |
| 13 | Dec 2 | LLM agents I: foundations and tool use | Trace and check a bounded agent loop against a direct-generation baseline |
| 14 | Dec 9 | LLM agents II: retrieval, memory and planning | Compare evidence access and planning policies under the same task and action budget |
| 15 | Dec 16 | LLM agents III: learning from feedback | Distinguish memory-based improvement from parameter updates and audit trajectory rewards |
| 16 | Dec 23 | [Assignments and the final project](../slides/lecture-16/) | Explain grading for A1–A3 and the three project submissions, then calculate a course grade |
| 17 | Dec 30 | Final submission; no lecture | Report, code, and experiment record |

BERT is introduced as a bidirectional architecture/objective contrast in Week 5,
revisited through classification in Week 10, and provides a contrast for
masked prediction in the diffusion sequence and representations in retrieval.
It has no standalone survey week. The last meeting uses a retrieval example
to connect the assignments and the individual project. All classroom exercises
are ungraded. Project checkpoints remain written submissions.

The instructor moved scaling to Week 7 for Jiaxuan Zou's guest talk,
[How to Build a Scientific Scaling Ladder](https://jiaxuanzou0714.github.io/blog/2026/how-to-build-scientific-scaling-ladder/),
in the third period. Data and evaluation are collected in the Week 10 materials;
the instructor's November 11 coverage update applies to the post-training sequence
across Weeks 8–10 without assigning every algorithm to a particular meeting.
Assessment dates remain as listed in the [current schedule](schedule.md).

## Lecture 11: Diffusion models and diffusion language models

**November 18 · taught.** How can a model generate data by reversing a
corruption process, and how does this idea apply to language?
The [69-slide lecture](../slides/lecture-11/) covers both diffusion models and
diffusion language models, preserving the instructor's explanations,
equations, illustrations and animated examples.

| Content | Coverage in the slides |
| --- | --- |
| Diffusion intuition and mechanisms | Forward corruption, reverse denoising, training and sampling |
| Generative-model foundations | Autoencoders, VAEs, VQ-VAE, DDPMs and D3PMs |
| Diffusion language models | Mercury, LLaDA and Dream, with the original generation demonstrations |

Use the [references in the deck](../slides/lecture-11/#/references) for the
papers behind these explanations. The existing figures and demonstrations run
in the browser on a CPU; classroom viewing requires **0 GPU-hours** and no
model training. This release contains the slides, with no companion notebook
or newly assigned exercises. Assessment requirements remain unchanged.

## Lecture 12: Learning denoisers in DDPM and D3PM

**November 25 · taught; coverage confirmed November 29.** How do we learn
the denoiser, and why does this make diffusion language models possible?
This meeting continued Lecture 11's diffusion topic, focusing on the learned
reverse process in DDPM and D3PM and the connection to LLaDA- and Dream-like
language models.

| Topic | Focus of the lesson |
| --- | --- |
| DDPM denoiser learning | Relate the forward corruption process, denoising training target and learned reverse generation process |
| D3PM denoiser learning | Move from continuous noise to discrete transitions and learn to recover discrete data |
| Diffusion language models | Connect discrete denoising and masked-token prediction to iterative language generation, including LLaDA and Dream |

For review, use the [Lecture 11 slides](../slides/lecture-11/) and the primary
papers: [DDPM](https://arxiv.org/abs/2006.11239),
[D3PM](https://arxiv.org/abs/2107.03006),
[LLaDA](https://arxiv.org/abs/2502.09992) and
[Dream](https://arxiv.org/abs/2508.15487).
This is a record of taught coverage, not a claim that a separate Lecture 12
deck, notebook or new exercise package has been released. The project progress
update deadline remains November 25, 23:59 Asia/Shanghai.

## Lecture 13: LLM agents I — foundations and tool use

**December 2 · 135 minutes · preparation plan.** What turns a language model
into an agent that can act on observations and use tools?
Start with a direct model response, a fixed workflow and a bounded agent loop
on the same small tasks. Students should identify the state, available actions,
tool results and stopping rule, then explain the value and cost of interaction.

| Period | Teaching route | Proposed student evidence |
| --- | --- | --- |
| 1, 45 min | Agent, environment and trajectory; model calls versus fixed workflows; observe–act loops | E01, 8 min: trace the observations, tool calls and termination in one episode |
| 2, 45 min | Tool schemas, argument validation, execution and error recovery | E02, 10 min: repair a malformed call and handle a timeout in a local tool environment |
| 3, 45 min | ReAct-style interaction; direct generation versus tool use at a declared budget | E03, 12 min: compare task success, tool calls, tokens, latency and budget exhaustion |

Read [ReAct](https://arxiv.org/abs/2210.03629), focusing on its interaction
pattern and example trajectories. Prepare a CPU environment with a calculator
and a small document lookup tool, plus saved model decisions for replay.
Use explicit action and time limits and treat tool-returned text as evidence
rather than instructions for the controller. Include both successful and failed
episodes. Replay checks the environment and control logic; it is not a measured
live-model success rate. A3 remains due December 4, 23:59 Asia/Shanghai, with
no requirement to extend or rerun it for this class.

## Lecture 14: LLM agents II — retrieval, memory and planning

**December 9 · 120 teaching minutes + 15 minutes for Quiz 5 · preparation
plan.** How should an agent find evidence, retain useful information and
decide what to do next?
Extend Lecture 13's environment with a small course-notes collection and
replayable multi-step tasks. Students should separate retrieval failures,
unsupported answers and planning failures, and compare memory or planning
choices under the same context and action budgets.

| Period | Teaching route | Proposed student evidence |
| --- | --- | --- |
| 1, 45 min | Retrieval as a tool; BM25 and dense retrieval; evidence IDs, context construction and citation support | E01, 8 min: locate a retrieval failure and check whether an answer is supported |
| 2, 45 min | Working context, persistent memory, decomposition, replanning and recovery | E02, 10 min: revise a failed plan using observations and compare with a fixed workflow |
| 3, 30 min + quiz | Memory ablation and budget accounting on held-out tasks; then Quiz 5 | E03, 10 min: compare success and cost with and without memory, inspecting one failure |

Read [RAG](https://arxiv.org/abs/2005.11401) for evidence access and
[Reflexion](https://arxiv.org/abs/2303.11366) for using feedback in memory.
Prepare BM25 retrieval, supplied embeddings and saved responses so the core
route works on CPU. Keep evaluation answers out of persistent memory and
reset state between independent tasks. Include stale evidence and an
unanswerable question; assess support and abstention as well as task success.
Quiz 5 retains its previously published core scope and December 9 date;
this schedule change does not add agent topics to it. Questions and answers
remain in the private instructor repository.

## Lecture 15: LLM agents III — learning from feedback

**December 16 · 135 minutes · preparation plan.** How can feedback improve
an agent, and when does improvement involve changing model parameters?
Connect the SFT and RL foundations from Lectures 8–10 to trajectories with
intermediate observations and tool actions. Distinguish prompting and
reflection in memory from supervised updates and reinforcement learning.

| Period | Teaching route | Proposed student evidence |
| --- | --- | --- |
| 1, 45 min | Demonstrations, tool-use trajectories and supervised learning; separate model tokens from environment observations | E01, 8 min: identify supervised targets and observations in an annotated trajectory |
| 2, 45 min | Task and step rewards, credit assignment, verifiers and policy improvement | E02, 10 min: compute a toy trajectory return and diagnose a misleading reward |
| 3, 45 min | Reflection without weight updates versus learned policies; held-out generalization and failure analysis | E03, 12 min: audit a supplied before/after comparison for data leakage, reward quality and total cost |

Read [Toolformer](https://arxiv.org/abs/2302.04761) as a tool-use learning
case and the [RL reading guide](rl-posttraining-and-agents.md) for agent
training. Contrast these with Reflexion's use of feedback in memory.
Prepare small CPU calculations and authored or reproducibly saved trajectories;
no large-agent training run is required. If supplied results are synthetic,
label them as illustrations. Report training and evaluation budgets separately,
and evaluate actual task outcomes independently of the training reward.

## Lecture 16 · Assignments and the final project

**December 23 · 135 minutes.** How is your course grade calculated?
Use the [slides](../slides/lecture-16/), [timed teaching plan](../slides/lecture-16/teaching-plan.md),
[offline notebook](../slides/lecture-16/practice.ipynb) and
[final project checklist](lecture-16-final-project.html).

| Period | Discussion | Ungraded practice |
| --- | --- | --- |
| 13:30–14:15 | Review A1, A2 and A3 in order, including each 100-point breakdown and how to read a score distribution | E01–E03 compare units, training budgets and paired outcomes |
| 14:25–14:46 | Grade a one-page proposal against its motivation, prior work, design and feasibility | E04 turn a topic into a testable question |
| 14:46–15:10 | Grade a progress report of up to two pages against measured evidence and a next test | E05 investigate a regression |
| 15:25–16:10 | Final rubric, report, code, experiment record, disclosure, submission and course grade | E06 trace a claim to its source. E07 combine all eleven scores |

The **December 22 proposal grades** use five criteria. Question and motivation
carry 20 points, experimental design 25, feasibility 25, interpretation 20
and communication 10. Three independent reviewers assessed each criterion.
A fourth reviewer checked the medians against the original proposal.

For each checked 0–10 rating, add 5 to half that rating and round to a whole
number, with halves up. This gives a final rating from 5 to 10. Multiply
each final rating by its criterion maximum and divide by 10. Keep the item
points at full precision and round their sum once, again with halves up.
Class rank plays no role. A missing submission receives zero.

The five item scores in eLearning already include their weights. For example,
18 + 25 + 22.5 + 18 + 9 = 92.5 rounds to 93, worth 4.65 course points.
The final submission has a separate rubric that assesses the evidence and
reproducibility of completed work.

For the **progress report**, three independent readers assessed each report.
A fourth reviewer checked the criterion medians and disagreements against the
submission. Each of five criteria carries 20 points. We assessed the baseline
and inspected examples, measurement and controls, the finding and a competing
explanation, the next experiment, and traceability and verification.
Double each whole rating from 5 to 10 and add the points. In the fictional
example, 10, 9, 9, 10 and 9 yield 94/100, worth 4.70 course points. A
well-explained failure can earn full credit at this stage.

A fictional library assistant links the three project discussions. Showing three
passages yields more supported answers and fewer correct abstentions. Students
can use this example throughout or work privately with their own evidence.
The examples are synthetic and require no new project experiment.

We grade each project submission out of 100. The proposal contributes 5%
of the course grade, progress contributes 5%, and the final report, code
and experiment record together contribute 35%. Students may change direction.
Five quizzes at 2% each and three assignments at 15% each supply the remaining
55%. [Course weights](../index.html#assessment) apply to everyone. Submit
individually through [eLearning](https://elearning.fudan.edu.cn/) by
**December 30, 2026, 23:59 Asia/Shanghai**. Use the ACL template with up
to six pages of main content. References and appendices have no page limit.
No presentation, poster or oral defense is required.

## Preparation status and compute budgets

Lecture 11's 69-slide package is available, and Lecture 12's taught diffusion
coverage is recorded above. The shared deck for Lectures 13–15 includes a
[practice notebook](../slides/lecture-13/practice.ipynb).
Lecture 16 has seven exercises with [offline checks](../slides/lecture-16/practice.ipynb).
All classroom activities are ungraded.
Preserve a CPU route for every lesson. The following
optional live-demo budgets are **unmeasured planning estimates**, not course-pool
allocations or claims about an already-tested model.

| Lecture | Minimum route to prepare | Optional live rehearsal: memory per GPU; total GPU-hours |
| --- | --- | --- |
| 11 | Available slides, figures and demonstrations in a CPU browser; 0 GPU-hours | None required; no model training |
| 12 | Review the existing diffusion slides and papers on CPU; 0 GPU-hours | None required; no new experiment is claimed |
| 13 | CPU tools and replayed agent episodes; 0 GPU-hours | One 16–24 GB GPU; up to 0.25 GPU-hours for bounded generation across all runs |
| 14 | CPU retrieval, memory and planning traces; 0 GPU-hours | One 16–24 GB GPU; up to 0.25 GPU-hours for bounded generation across all runs |
| 15 | CPU trajectory calculations and feedback comparisons; 0 GPU-hours | One 16–24 GB GPU; up to 0.25 GPU-hours for inference across all runs; no large-agent training |
| 16 | Synthetic assignment examples and project review on CPU, 0 GPU-hours | None required |

These are per-lecture totals across devices and attempts, not per-run allowances.
Pin the model and data before a live rehearsal; measure memory/runtime and reduce
scope if the estimate does not hold. Record any external compute source and cost
separately from a course-pool request. No multi-GPU training is required.

## Spring material to retain, shorten, and move

The following are changes to required fall coverage. Keep the spring materials
available as references; do not delete their source files.

| Spring material | Retain or reuse | Remove from core or relocate | Use the time for |
| --- | --- | --- | --- |
| L01 introduction/tokenization | Ambiguity, BPE, vocabulary decisions, bilingual examples | Long product/history tour; regex tutorial moves to preparation | Bytes/Unicode, round-trip checks, and tokenizer tradeoffs |
| L02 n-grams | Chain rule, MLE, sampling, held-out loss, additive smoothing, interpolation | Katz backoff and Good–Turing/Kneser–Ney details become optional; consolidate repeated NPLM introduction | Explicit NLL/cross-entropy connection and baseline interpretation |
| L03 classification/embeddings | Distributional hypothesis, embedding lookup, one skip-gram example, similarity, contextual representations | Repeated NB/LR derivations and full word2vec gradient sequence; GloVe/SVD/fastText survey optional; TF-IDF moves to retrieval | Batching, autograd, output projections, and shape reasoning |
| L04 neural LMs | Existing PyTorch introduction, small feedforward LM, tiny-batch training | Micrograd and full LSTM training remain optional; Q/K/V and causal self-attention move to L05 | Training-loop diagnosis, recurrent memory and gates, and Bahdanau alignment |
| L05 attention/Transformers | Attention intuition, Q/K/V, multiple heads, residuals, normalization | Repeated BPE walkthrough, detailed MT results, constituency parsing, long encoder–decoder tour | One consistent decoder implementation and modern component comparisons |
| L06 GPT/pretraining | Existing GPT training notebook, AdamW, scheduling, checkpoint use, HellaSwag example | ELMo history and repeated beam-search variants shortened; model-generation catalog optional | Make training configuration and failure diagnosis explicit outcomes |
| L07 benchmarks | Representative task examples and distinctions between loss and downstream scores | Dataset-by-dataset GLUE/SuperGLUE catalog and many leaderboard slides become reference tables | Contamination, prompt sensitivity, uncertainty, metrics, and error analysis |
| BERT notebook | Masked prediction, contextual embeddings, classification example | Standalone BERT/SpanBERT family survey | Integrate architecture comparison with evaluation and retrieval |
| SFT/RM/PPO notebook | SFT, response-token masking, preference data, reward diagnostics; PPO/GAE as taught | Full classroom notebook implementation optional; A3 separately requires its fixed GPT-2 SFT/RM/PPO recipe | Post-training foundations completed across Weeks 8–10; learning from agent trajectories in Week 15 |
| L10 retrieval/RAG | TF-IDF/BM25, dense retrieval, reranking, pipeline and evaluation | Detailed ColBERT internals optional; retrieval is integrated into Week 14's agent lesson | Evidence support, abstention, and retrieval-versus-generation failure analysis |
| Frontier sessions | Diffusion and denoiser learning in Weeks 11–12; agents in Weeks 13–15 and project review in Week 16 | Standalone inference survey and additional diffusion meeting superseded | Agent tools, memory, learning, evaluation and applications with explicit budgets |

Spring sources inspected:
[course outline](https://baojian.github.io/llm-26/),
[slide sources](https://github.com/baojian/llm-26/tree/main/slides),
[neural-LM notebook](https://github.com/baojian/llm-26/blob/main/lecture-04-neural-lms/lecture-04-neural-lms.ipynb),
[GPT notebook](https://github.com/baojian/llm-26/blob/main/lecture-06-gpts/lecture-06-gpts.ipynb),
and [post-training notebook](https://github.com/baojian/llm-26/blob/main/lecture-08-sft-rm-ppo/lecture-08-sft-rm-ppo.ipynb).

## CS336 incorporation map

Lecture numbering follows the [Spring 2026 CS336 schedule](https://cs336.stanford.edu/).
These are selected adaptations with local datasets, starter code, and compute
budgets. The full Stanford assignment workload and infrastructure are not
requirements for this course.

| Source | Fall use | Adaptation boundary |
| --- | --- | --- |
| L01 tokenization; A1 basics | Weeks 1–2; A1 | Small correctness-focused tokenizer exercise; no high-throughput implementation requirement |
| L02 PyTorch and resource accounting | Weeks 3, 6, 7 | Tensor mechanics and resource estimates; detailed hardware arithmetic optional |
| L03 architectures; A1 components | Week 5; A2 | One coherent decoder baseline; one modern-component ablation optional |
| L13–14 data; A4 | Week 10; Lecture 02 tasks, A2 or project | Small supplied corpus, filtering/deduplication, and controlled comparison |
| L09/L11 scaling; A3 | Week 7 | Fit supplied run results and optionally add small local runs; no Stanford API dependency |
| L12 evaluation | Week 10 and project | Choose appropriate tasks, audit validity, and qualify conclusions |
| L15–16 post-training; A5 | Weeks 8–10; A3 context | SFT/RM/PPO, DPO and GRPO already covered; A3 requires its supplied GPT-2 SFT/RM/PPO recipe |
| L10 inference; A2 systems selections | Supporting material for Weeks 13–15 | Account for agent latency, tokens and total attempts; caching/batching/quantization, custom kernels and distributed training remain optional depth |

Source repositories:
[lectures](https://github.com/stanford-cs336/lectures),
[A1 basics](https://github.com/stanford-cs336/assignment1-basics),
[A2 systems](https://github.com/stanford-cs336/assignment2-systems),
[A3 scaling](https://github.com/stanford-cs336/assignment3-scaling),
[A4 data](https://github.com/stanford-cs336/assignment4-data),
[A5 alignment](https://github.com/stanford-cs336/assignment5-alignment).
Before preparing handouts, pin the exact source revision: public repositories
can change independently of a course schedule, and README year labels can lag.
The [Lecture 10 source map](../slides/lecture-10/optional-reading.md#cs336-data-and-evaluation-materials)
pins the data/evaluation readings and distinguishes Stanford adaptations,
the instructor's benchmark slides and our own fixtures.

## Individual projects and AI assistance

Students choose a meaningful uncertainty rather than merely a list of features
to implement. Building a system is welcome when it enables the investigation.
The proposal establishes importance, prior work, plausible alternatives,
evaluation, and feasibility. Careful replication, useful failure analysis, or
a sound negative result can earn full credit.

Written milestones are Week 7 proposal, Week 12 progress update (including a
baseline and initial results), and Week 17 final report. These replace the former posters, oral defenses,
pod comparison pages, and mandatory reviewer roles. Students can reuse and revise
checkpoint text in the final report. Peer discussion and individual office-hour
consultations remain available.

AI assistance is allowed for implementation, engineering, research exploration,
and iteration. Students verify sources, check computations, inspect examples,
and own their conclusions. Keep a concise record of important decisions and
traceable experiments; do not require a full chat transcript or an artificial
list of rejected AI suggestions. Quizzes and designated concept checks assess
individual understanding without AI.

The tiny model trained in A2 supports learning about pretraining. A supplied
pretrained checkpoint supports SFT and application experiments. Projects on
later topics can start from a supplied baseline; students need not wait for the
relevant lecture or depend on their own early training run succeeding.

## Assessment context and workload

Use the published category weights: quizzes 10%, practical assignments 45%,
and individual project 45%. A1, A2, and A3 each contribute 15%.
They establish common skills and can provide infrastructure for the project;
the final project identifies its additional question and experiments rather
than receiving duplicate credit for the same submission.

| Submission | Released | Due |
| --- | --- | --- |
| A1: Tokenization and language models | Week 2, Sep 16 | Week 4, Sep 30 |
| A2: Build and investigate a small LM | Week 5, Oct 10 | Week 8, Sat, Oct 31 |
| [A3: SFT, Reward Modeling, and PPO](../assignments/a3-sft-rm-ppo/README.md) | Week 10, Nov 13 | Week 13, Fri, Dec 4 |
| Project proposal | Project introduced Week 1 | Week 7, Oct 21 |
| Project progress update, including baseline and initial results | Follows proposal feedback | Week 12, Nov 25 |
| Final report, code, experiment record | Builds on the written checkpoints | Week 17, Dec 30 |

Quiz weeks are 3, 5, 7, 10, and 14. All five quizzes count, each contributing
2% of the course grade. A3's November 13 release package follows its original
November 11 schedule. The instructor moved its deadline two days to Friday,
December 4, preserving the 21-day window and 15% weight. It uses A2's
late-submission policy, measured from the new deadline. All
submission deadlines are at 23:59 (Asia/Shanghai); A2 is due on Saturday,
October 31. No practical deadline coincides with a project deadline or the
holiday. Core data-quality and scaling exercises can use supplied results
when extra training would exceed the pilot-tested budget.

Under the December 21 grading update, the proposal contributes 5% of the
course grade, the progress report 5%, and the final report, code and
experiment record together 35%. Grade each submission separately out of 100.

The final submission rubric allocates 20% to question and motivation, 25% to
experimental design, 25% to evidence and reproducibility, 20% to interpretation
and iteration, and 10% to written communication and AI disclosure.
Incorporate the teaching team’s written feedback into the final report.
The proposal and progress report each count only in their own score.

Undergraduate and master's students have the same
required work, learning objectives, rubric, points, and maximum scores.
Optional practice carries no extension bonus or extra-credit grading track.

## Checks before each lecture release

1. Keep the classroom route, notebook exercise order, expected answers and
   reading sections consistent. Pilot the stated timing and compute budget.
2. Execute the CPU examples, inspect every rendered slide, and check links,
   equations, mobile reading pages and browser interactions.
3. Record commands, revisions, configuration, seeds, resource use and artifact
   locations for reported experiments. Label synthetic fixtures and estimates.
4. Keep quizzes, reference solutions and grading administration in the private
   instructor repository. Use the existing assessment dates and project rules.
