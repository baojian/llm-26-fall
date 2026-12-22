<!-- .slide: class="title-slide" id="title" -->

<p class="eyebrow">CS40008.01 &nbsp; / &nbsp; Lecture 16 &nbsp; / &nbsp; December 23, 2026</p>

# Assignments and the final project

<p class="subtitle">How is your course grade calculated?</p>

<p class="byline">Baojian Zhou &nbsp; · &nbsp; Fudan University &nbsp; · &nbsp; Fall 2026</p>

Note:
13:30. Ask the class to predict the effect of ten more points on A1. Save the answer for E07. Ask for reasoning, never a show of personal grades. All seven exercises are ungraded and the student in the worked example is fictional. [Assessment](../../index.html#assessment).

---

<!-- .slide: id="assessment-overview" -->

<p class="chapter total">Course assessment <b>100%</b></p>

## How your 11 scores add up

<div class="assessment-columns">
<div class="quiz-list">
<h3>5 quizzes <b>10%</b></h3>
<ul>
<li><strong>Quiz 1</strong><span>Sep 23</span><b>2%</b></li>
<li><strong>Quiz 2</strong><span>Oct 10</span><b>2%</b></li>
<li><strong>Quiz 3</strong><span>Oct 21</span><b>2%</b></li>
<li><strong>Quiz 4</strong><span>Nov 11</span><b>2%</b></li>
<li><strong>Quiz 5</strong><span>Dec 9</span><b>2%</b></li>
</ul>
</div>
<div class="assignment-list">
<h3>3 assignments <b>45%</b></h3>
<ul>
<li><strong>A1 · Sep 30</strong><b>15%</b><span>Tokenization and language models</span></li>
<li><strong>A2 · Oct 31</strong><b>15%</b><span>Building a small language model</span></li>
<li><strong>A3 · Dec 4</strong><b>15%</b><span>SFT, reward&nbsp;modeling and PPO</span></li>
</ul>
</div>
<div class="project-list">
<h3>Individual project <b>45%</b></h3>
<ul>
<li><strong>Proposal report</strong><b>5%</b><span>Oct 21 · One page</span></li>
<li><strong>Progress report</strong><b>5%</b><span>Nov 25 · Up to two pages</span></li>
<li><strong>Final submission</strong><b>35%</b><span>Dec 30 · Project&nbsp;report, source&nbsp;code and experiment&nbsp;record</span></li>
</ul>
</div>
</div>

<p class="caption">We grade each item out of 100. The three parts of the final submission receive one combined score.</p>

Note:
13:31. All five quizzes count equally. Each assignment contributes 15%. The individual project has three scores. The proposal and progress report each contribute 5%, and the final submission contributes 35%. Ask how many grades the final files produce. The final submission has one grade for all three parts. Dates show the 2026 quiz schedule and submission deadlines. Submit the final work privately on eLearning by December 30 at 23:59 Asia/Shanghai. See the [course schedule](../../docs/schedule.md), [assessment weights](../../index.html#assessment) and [project requirements](../../index.html#project-grading).

---

<!-- .slide: class="outline-slide" id="assignments" -->

<p class="eyebrow">Lecture 16 &nbsp; / &nbsp; 01 of 04</p>

## Today’s four discussions

<ol class="outline-topics">
<li aria-current="step"><span>13:30</span><strong>Three assignments</strong><span>15% each, from A1 to A3</span><b>45%</b></li>
<li><span>14:25</span><strong>Project proposal</strong><span>Can we test the idea?</span><b>5%</b></li>
<li><span>14:46</span><strong>Progress report</strong><span>What have we learned?</span><b>5%</b></li>
<li><span>15:25</span><strong>Final submission</strong><span>Rubric and course grade</span><b>35%</b></li>
</ol>

<p class="caption">We’ll finish by calculating a course grade for one fictional student.</p>

Note:
13:32. Preview the four discussions. Spend thirteen minutes on each assignment. Read the points first, then compare two examples. When discussing a distribution, state its denominator and whether it represents a component or the whole assignment. See [course assessment](../../index.html#assessment) and [project weights](../../index.html#project-grading).

---

<!-- .slide: class="rubric-table" id="a1-rubric" -->

<p class="chapter a1">01 / Assignment 1 <b>15%</b></p>

## A1 · Tokenization and language models

| Part | What we check | Points |
| --- | --- | ---: |
| Byte-level BPE | Learn merges and recover the original text | 25 |
| N-gram models | Smooth counts and tune on development data | 25 |
| Neural model | Train embeddings and predict the next token | 25 |
| Held-out evaluation | Count predictions and UTF-8 bytes consistently | 10 |
| Report | Analyze samples, a design choice and neighbors | 15 |

<div class="split-points a1-split"><span>Three implementations <b>75</b></span><span>Eval. + report <b>25</b></span></div>

Note:
13:33. Read the columns as maximum points out of 100. A1 used TinyStories and Chinese web text for the tokenizer and count models. The neural model used TinyStories. Ask for a design claim supported by two numbers and one limitation. The report also includes the AI-use disclosure. [A1, Parts 1–5](../../assignments/a1-tokenization-and-language-models/README.md).

---

<!-- .slide: id="a1-models" -->

<p class="chapter a1">01 / Assignment 1 <b>15%</b></p>

## A1 · What did the model predict?

Byte-level BPE produces tokens. An n-gram model uses counts to predict the next one.

<div class="columns">
<div><h3>A smoothed model</h3><p>With an unseen history, what should the probabilities of all tokens and the end marker sum to?</p></div>
<div><h3>A neural model</h3><p>How might a neural n-gram model share information across similar histories?</p></div>
</div>

<p class="answer fragment">The probabilities must sum to one. Similar embeddings can give similar predictions.</p>

Note:
Ask what happens after a context never observed during training. Backing off can preserve a normalized distribution. A neural model shares parameters, so nearby representations can induce similar predictions. Nearest neighbors alone cannot establish better predictions. A1 scores count models on TinyStories and Chinese web text, and the neural model on TinyStories only. See [A1, Parts 1–4](../../assignments/a1-tokenization-and-language-models/README.md).

---

<!-- .slide: id="a1-text" -->

<p class="chapter a1">01 / Assignment 1 <b>15%</b></p>

## A1 · Same text, different predictions

The toy document `cat猫` has six UTF-8 bytes. Both tokenizers recover the original text exactly.

| System | Scored sequence | Predictions | Total loss |
| --- | --- | ---: | ---: |
| A | `c` `a` `t` `猫` `EOS` | 5 | 10 bits |
| B | `cat` `猫` `EOS` | 3 | 9 bits |

The end marker is a prediction. It adds no document bytes.

<p class="caption">Synthetic losses · Both systems score the same document boundary.</p>

Note:
Count aloud. Each Latin letter contributes one byte and 猫 contributes three. The two segmentations are illustrative possible byte merges. Ask whether a successful round trip tells us anything about model quality. It checks preservation of input. See [A1, Parts 1 and 4](../../assignments/a1-tokenization-and-language-models/README.md).

---

<!-- .slide: class="exercise" id="exercise-01" -->

<p class="exercise-meta">Exercise E01 · 4 minutes · Notebook E01</p>

## Which system uses fewer bits per byte?

On the same six bytes, A spends 10 bits on five predictions. B spends 9 bits on three.

$$\mathrm{PPL}=2^{\text{bits}/\text{predictions}}\qquad
\mathrm{BPB}=\frac{\text{bits}}{\text{UTF-8 bytes}}$$

Calculate both metrics. Which comparison would you report?

<div class="answer fragment">A has PPL 4 and 1.67 bits/byte. B has PPL 8 and 1.50 bits/byte. B uses fewer bits on this text. A predicts smaller units.</div>

Note:
Give two minutes for arithmetic, then ask for the denominator behind each answer. A spends two bits per prediction and B spends three. Perplexity compares different units here. The byte denominator is shared. A single document cannot establish a general tokenizer ranking. See [A1, Part 4](../../assignments/a1-tokenization-and-language-models/README.md).

---

<!-- .slide: id="a1-claim" -->

<p class="chapter a1">01 / Assignment 1 <b>15%</b></p>

## A1 · Can we compare languages?

<div class="columns">
<div><h3>Too broad</h3><p>“Chinese is harder to model than English.”</p></div>
<div><h3>Testable on one corpus</h3><p>“Does a larger vocabulary lower trigram bits per byte on the same stories?”</p></div>
</div>

A1 used Chinese web documents and English children’s stories. The languages, genres, topics and tokenizers all changed.

<p class="takeaway">Fictional A1 score &nbsp; 65 for code + 17 for evaluation and writing = <strong>82 / 100</strong>.</p>

Note:
For the fictional on-time student in E07, 65 points across three implementations and 17 for evaluation and the report give 82. At 15%, that is 12.30 course points. Ask for one confound before revealing your own. A fixed unit helps comparisons but cannot control a change of corpus. Fit on training text, choose settings on development text and reserve the test split for reporting. The quotation is a deliberately unsupported classroom claim. See [A1, Data and Part 5](../../assignments/a1-tokenization-and-language-models/README.md).

---

<!-- .slide: id="distribution-example" -->

<p class="chapter a1">01 / Assignment 1 <b>15%</b></p>

## How do we read a score distribution?

<p class="takeaway">Ten fictional marks &nbsp; 70 · 78 · 80 · 84 · <strong>86 · 90</strong> · 90 · 92 · 96 · 100</p>

| Score out of 100 | Students | Class share |
| --- | ---: | ---: |
| 90 to 100 | 5 | 50% |
| 80 to below 90 | 3 | 30% |
| Below 80 | 2 | 20% |

The median is (86 + 90) ÷ 2 = **88**. A mark of **90** contributes **13.50** course points.

Note:
Use this constructed example to explain the denominator. Every mark belongs in one band. Unresolved grades stay out of a distribution. An assignment contributes 15% of the recorded score regardless of the class median. [Assignment weights](../../index.html#assessment).

---

<!-- .slide: class="rubric-table" id="a2-rubric" -->

<p class="chapter a2">01 / Assignment 2 <b>15%</b></p>

## A2 · Build a small language model

| Part | What we check | Auto | Review | Points |
| --- | --- | ---: | ---: | ---: |
| Architecture | Causal masking and decoder behavior | 30 | 10 | 40 |
| Training | Restart and diagnose an update | 18 | 12 | 30 |
| Decoding | Compare outputs at a fixed prompt | 6 | 4 | 10 |
| Data | Remove duplicates at a fixed budget | 6 | 14 | 20 |

<div class="split-points"><span>Automatic checks <b>60</b></span><span>Evidence and analysis <b>40</b></span></div>

Note:
13:46. In the data experiment, six points cover automated checks and fourteen cover the analysis. Ask what the student would show if two loss curves separated. Hardware speed and additional training carry no bonus. [A2, Grading and submission](../../assignments/a2-build-a-small-lm/README.md).

---

<!-- .slide: id="a2-causality" -->

<p class="chapter a2">01 / Assignment 2 <b>15%</b></p>

## A2 · Can the decoder see the future?

| Input | Position 1 | Position 2 | Position 3 | Position 4 |
| --- | --- | --- | --- | --- |
| Original | The | cat | sat | down |
| Edited | The | cat | ran | away |

Position 2 predicts the next token. Which logits must stay the same after the edit?

<div class="answer fragment">Positions 1 and 2 see identical prefixes. Check their full logit vectors. Removing the causal mask should expose the leak in a sensitive test.</div>

Note:
These are toy tokens. Hold weights, positions and evaluation mode fixed. The target after “cat” changes, but the model has yet to see it. A passing shape test or identical argmax can hide a leak. The A2 diagnostics also inspect gradients with respect to future inputs. See [A2, Part 1](../../assignments/a2-build-a-small-lm/README.md).

---

<!-- .slide: id="a2-controls" -->

<p class="chapter a2">01 / Assignment 2 <b>15%</b></p>

## A2 · What does each check isolate?

| Question | Compare | Hold fixed |
| --- | --- | --- |
| Can training resume? | 100 vs. 50 + restart + 50 | Future batches and schedule |
| Does norm placement matter? | Pre-norm vs. post-norm | Initial weights and windows |
| Does decoding affect repetition? | Greedy vs. sampling | Checkpoint, prompt and cap |

> If the next batch matches but the next update differs, what state might be missing?

Note:
Ask for AdamW moments and step counters. A2’s weights-only control illustrates this. The supplied CPU restart check uses absolute tolerance 1e-7 on losses and final parameters. Sampling changes the decoding policy. A single fluent generation says little about training quality. See [A2, Parts 2–3](../../assignments/a2-build-a-small-lm/README.md).

---

<!-- .slide: id="a2-decoding" -->

<p class="chapter a2">01 / Assignment 2 <b>15%</b></p>

## A2 · Does sampling reduce repetition?

Use one checkpoint, three prompts and three decoding settings. Inspect all nine continuations for coherence, repetition and why generation stopped.

<div class="columns">
<div><h3>Output A · the cat the cat</h3><p>Three adjacent pairs. Two distinct pairs.<br><strong>1 − 2/3 = 33.3%</strong> repeated.</p></div>
<div><h3>Output B · the cat sat down</h3><p>Three adjacent pairs. All three are distinct.<br><strong>1 − 3/3 = 0%</strong> repeated.</p></div>
</div>

<p class="takeaway">One pair of outputs illustrates the metric. What would a fair comparison require?</p>

Note:
The toy continuations use space-separated tokens. Compare greedy decoding with sampling at temperature 0.7 and top-p 0.9, then temperature 1.0 and top-p 1.0. A2 uses seed 29 and at most 64 new tokens. Hold the checkpoint, prompts and cap fixed, then inspect all settings on all prompts. The fraction is zero if there are no bigrams. A low rate alone says little about coherence. [A2, Part 3](../../assignments/a2-build-a-small-lm/README.md).

---

<!-- .slide: id="a2-exposure" -->

<p class="chapter a2">01 / Assignment 2 <b>15%</b></p>

## A2 · What changed after deduplication?

The assignment starts with **2,816 records** covering **2,048 distinct documents**. Removing exact repeats changes how often the model encounters each document.

$$512\ \text{updates}\times16\ \text{windows}\times128\ \text{targets}
=1{,}048{,}576$$

The baseline and deduplicated run each process that many training tokens.

Note:
The handout deliberately repeats 256 documents four times each, adding 768 records. With fixed tokenizer, initialization, optimizer, schedule and evaluation text, this comparison tests the training data policy. Sampling windows with replacement means the exposure ratio is an average. See [A2, Parts 2 and 4](../../assignments/a2-build-a-small-lm/README.md).

---

<!-- .slide: class="exercise" id="exercise-02" -->

<p class="exercise-meta">Exercise E02 · 4 minutes · Notebook E02</p>

## Do two passes give equal training budgets?

| Toy corpus | Corpus tokens | Tokens in two passes |
| --- | ---: | ---: |
| Original | 524,288 | 1,048,576 |
| Deduplicated | 393,216 | 786,432 |

Find the gap. At A2’s 1,048,576-token budget, divide processed tokens by each corpus size.

<div class="answer fragment">The gap is 262,144 tokens. The fixed budget gives ratios of 2.00 and 2.67. The smaller corpus sees more reuse.</div>

Note:
The corpus lengths are invented. The required training budget is real. Divide 1,048,576 by 393,216 to obtain 8/3. Equal epochs would confound the policy with fewer updates. Under sampling with replacement, two nominal passes do not guarantee every token is seen twice. See [A2, Part 4](../../assignments/a2-build-a-small-lm/README.md).

---

<!-- .slide: class="rubric-table" id="a2-review" -->

<p class="chapter a2">01 / Assignment 2 <b>Report review</b></p>

## A2 · Where did the 40 review points go?

| Part | Evidence in a fictional report | Score |
| --- | --- | ---: |
| Architecture | Shows attention weights and tests for leakage | 10 / 10 |
| Training | Checks restart but leaves a control unclear | 10 / 12 |
| Decoding | Compares repetition and stopping | 4 / 4 |
| Data | Matches tokens but omits the example audit | 10 / 14 |

<div class="total-band"><span>60 automatic + 34 review</span><span><b>94 / 100</b> &nbsp; → &nbsp; 14.10 course points</span></div>

<p class="caption">This on-time example supplies the A2 mark in the course calculation.</p>

Note:
Three independent readers assessed each report. We checked disagreements against the submitted evidence and rechecked implementation results when a test could reject equivalent behavior. Give partial credit for the evidence present. Avoid charging twice for one problem. The example illustrates possible judgments. An example audit can explain when a repeat is useful by comparing retained and removed records. See [A2, Parts 1–4 and grading](../../assignments/a2-build-a-small-lm/README.md) and the December 22 grading review.

---

<!-- .slide: class="rubric-table" id="a3-rubric" -->

<p class="chapter a3">01 / Assignment 3 <b>15%</b></p>

## A3 · SFT, reward modeling and PPO

| Part | What we check | Auto | Review | Points |
| --- | --- | ---: | ---: | ---: |
| SFT | Response mask and run comparison | 20 | 5 | 25 |
| Reward model | Pair scores and failure cases | 20 | 5 | 25 |
| PPO | Policy roles and a rollout trace | 20 | 10 | 30 |
| Experiment | Paired results, costs and limitations | 0 | 20 | 20 |

<div class="split-points"><span>Automatic checks <b>60</b></span><span>Evidence and analysis <b>40</b></span></div>

Note:
13:59. A run that fails can still provide evidence. Keep implementation correctness separate from model performance. [A3, Section 3](../../assignments/a3-sft-rm-ppo/README.md).

---

<!-- .slide: id="a3-signals" -->

<p class="chapter a3">01 / Assignment 3 <b>15%</b></p>

## A3 · What did GPT-2 learn from?

| Stage | Signal | Check |
| --- | --- | --- |
| SFT | Demonstrations | Score response tokens, including EOS |
| Reward modeling | Synthetic preferences | Inspect a misranked pair |
| PPO | Learned reward and KL penalty | Check the update against the rollout |

The independent test asks whether the whole answer agrees with the record.

Note:
The prompt supplies context while its targets are masked. Distinguish the old rollout policy from the fixed SFT reference used for the KL penalty. The learned reward model also stays fixed. Compare baseline, SFT and PPO under the same decoding rule. See [A3, Parts 1–4](../../assignments/a3-sft-rm-ppo/README.md).

---

<!-- .slide: id="a3-policies" -->

<p class="chapter a3">01 / Assignment 3 <b>15%</b></p>

## A3 · Which model changes during PPO?

| Object | Role | What changes? |
| --- | --- | --- |
| Current policy | Generates responses | We update its parameters |
| Behavior policy | Sampled this batch | Keep this batch’s log probabilities |
| Reference policy | Anchors the KL penalty | Keep the SFT checkpoint fixed |
| Reward model | Scores each response | Freeze after fitting preferences |

<p class="takeaway">A useful rollout trace identifies which model supplied each number.</p>

Note:
Compare the lifetime of a batch with the lifetime of the whole PPO stage. The old policy provides the stored log probabilities for this batch. The value head learns alongside the current policy. The separate task evaluation still uses the record as ground truth. [A3, Section 3, PPO](../../assignments/a3-sft-rm-ppo/README.md).

---

<!-- .slide: id="a3-unknown" -->

<p class="chapter a3">01 / Assignment 3 <b>15%</b></p>

## A3 · When is “unknown” correct?

> Item 71 has color blue and material wood.

| Query | Model output | Valid label? | Exact match? |
| --- | --- | --- | --- |
| Color of 71 | blue | Yes | Yes |
| Shape of 71 | square | Yes | No |
| Shape of 71 | unknown | Yes | Yes |

What accuracy could a system get by always saying `unknown`?

<div class="answer fragment">25% on each full split. Check lookup on answerable questions separately.</div>

Note:
The record is an invented excerpt. A3 asks for one attribute or unknown when the object or attribute is missing. Absent queries account for 25% of each complete split. A valid label can still be factually wrong. See [A3, Data and evaluation boundary](../../assignments/a3-sft-rm-ppo/README.md).

---

<!-- .slide: class="exercise" id="exercise-03" -->

<p class="exercise-meta">Exercise E03 · 5 minutes · Notebook E03</p>

## Did the higher reward improve accuracy?

On eight toy prompts, mean reward rises from 0.2 to 0.6 under a fixed scorer.

| Both correct | Only SFT correct | Only PPO correct | Both wrong |
| ---: | ---: | ---: | ---: |
| 4 | 2 | 1 | 1 |

How does exact accuracy change from SFT to PPO?

<div class="answer fragment">SFT scores 6/8 and PPO scores 5/8. One gain and two losses give −12.5 percentage points.</div>

Note:
Use the same eight prompt IDs. A rise in reward can coexist with worse exact accuracy. These invented scores illustrate a possibility, with no claim about students’ results. Ask whether these eight prompts amount to eight independent source records. The next slide opens the pairs. See [A3, Parts 2 and 4](../../assignments/a3-sft-rm-ppo/README.md).

---

<!-- .slide: id="a3-families" -->

<p class="chapter a3">01 / Assignment 3 <b>15%</b></p>

## A3 · Two mistakes can share a cause

| Toy source family | SFT correct | PPO correct | Change |
| --- | ---: | ---: | ---: |
| A · present | 2/2 | 2/2 | 0 |
| B · present | 1/2 | 2/2 | +1 |
| C · present | 1/2 | 1/2 | 0 |
| D · absent | 2/2 | 0/2 | −2 |

Both regressions come from rewordings of one missing fact. How would you check if this pattern repeats?

Note:
In family C the same question succeeds under both policies. Ask for a paired analysis over more absent families. In A3 each family supplies two renderings of a record. Keep them together in splits and in the family bootstrap. A family interval does not address uncertainty across training seeds. See [A3, Sections 2–3](../../assignments/a3-sft-rm-ppo/README.md).

---

<!-- .slide: class="rubric-table" id="a3-review" -->

<p class="chapter a3">01 / Assignment 3 <b>Report review</b></p>

## A3 · What can the automatic checks miss?

| Part | Evidence in a fictional report | Score |
| --- | --- | ---: |
| SFT | Explains the response mask and compares runs | 5 / 5 |
| Reward | Reports pair scores with little error analysis | 4 / 5 |
| PPO | Names the policies but omits the rollout trace | 6 / 10 |
| Experiment | Gives split results but omits intervals and costs | 13 / 20 |

<div class="total-band"><span>60 automatic + 28 review</span><span><b>88 / 100</b> &nbsp; → &nbsp; 13.20 course points</span></div>

<p class="caption">This on-time example supplies the A3 mark in the course calculation.</p>

Note:
Three independent readers reviewed each report. We checked disagreements against the submitted evidence, including training traces and evaluation results. The 20 experiment points cover tables and subsets (6), paired intervals (4), examples and claims (4), provenance and budget (4), and a follow-up (2). This fictional report can earn 13 by retaining 6, 0, 4, 1 and 2 respectively. A low measured reward does not by itself cost points. See [A3, Section 3](../../assignments/a3-sft-rm-ppo/README.md) and the December 22 grading review.

---

<!-- .slide: id="late-policy" -->

<p class="chapter one">01 / Assignments <b>45%</b></p>

## How does a late day affect an assignment?

After ordinary deductions, count one late day for each started 24-hour period past the deadline.

| Late days | 0 | 1 | 2 | 3 | 4 | 5 | 6+ |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Share kept | 100% | 90% | 80% | 70% | 60% | 50% | 0% |

<div class="columns">
<div><h3>On time</h3><p>90 earned → 90 recorded<br><strong>13.50 course points</strong></p></div>
<div><h3>25 hours late</h3><p>90 × 0.80 → 72 recorded<br><strong>10.80 course points</strong></p></div>
</div>

Note:
14:12. Both examples are fictional and refer to one assignment. Use the eLearning timestamp. Once the recorded assignment score includes the penalty, multiply by 0.15 only. This slide describes the three assignment handouts. See [A1](../../assignments/a1-tokenization-and-language-models/README.md), [A2](../../assignments/a2-build-a-small-lm/README.md) and [A3](../../assignments/a3-sft-rm-ppo/README.md), late policies.

---

<!-- .slide: id="reuse" -->

<p class="chapter one">01 / Assignments <b>45%</b></p>

## What could become a project?

| Reusable work | A new question you could investigate |
| --- | --- |
| A1 tokenizer | Does grouping digits change BPB on dates and prices? |
| A2 decoder | Which document types benefit from repeated exposure? |
| A3 evaluator | Does a new prompt reduce unsupported answers while preserving lookup? |

Credit what you reuse. Identify the additional question and experiments that belong to your project.

Note:
These are examples of extensions, never extra assignment requirements. Invite one example from a different topic. Which unit, control or independent outcome would the student carry forward? Do not request a public project upload. Break at 14:15. Source [course assessment](../../index.html#assessment).

---

<!-- .slide: class="section-slide chapter-break" id="reports" -->

<p class="eyebrow">02 &nbsp; / &nbsp; Project proposal &nbsp; · &nbsp; 14:25–14:46</p>

## Can we test the idea?

<div class="section-focus">
<div><b>5%</b><span>of the course</span></div>
<div><h3>The plan</h3><p>Compare the proposed test, its cost and what either outcome would tell us.</p></div>
</div>

<p class="caption">One page · October 21</p>

Note:
14:25–14:46. Use a fictional library desk to connect a question to a controlled comparison. An earlier report has its own score even if a later experiment changes the direction. See [course assessment](../../index.html#assessment) and [project weights](../../index.html#project-grading).

---

<!-- .slide: class="rubric-table" id="checkpoints" -->

<p class="chapter two">Project overview <b>45%</b></p>

## One project, three separate scores

| Submission | Scope | What we assess | Weight |
| --- | --- | --- | ---: |
| Oct 21 · Proposal | One page | A feasible research plan | 5% |
| Nov 25 · Progress | Up to two pages | Early evidence and next test | 5% |
| Dec 30 · Final | Up to six main pages | Report, code and experiment record | 35% |

<p class="takeaway">Three scores out of 100 contribute up to 45 course points.</p>

You may revise your question or approach as you learn more.

Note:
The December 21 update applies to everyone. The five criteria in the final rubric apply to the December submission alone. Students can revise relevant earlier writing and should incorporate written feedback. The earlier scores enter the course grade once each. [Project grading](../../index.html#project-grading).

---

<!-- .slide: class="rubric-table" id="proposal-rubric" -->

<p class="chapter two">02 / Proposal <b>5%</b></p>

## What did the one-page plan need to show?

| Criterion | Evidence in a proposal | Points |
| --- | --- | ---: |
| Question and motivation | Prior work, a clear gap and why it matters | 20 |
| Experimental design | Data, a baseline, controls and metrics | 25 |
| Feasibility | Data access, compute, difficulty and scope | 25 |
| Interpretation | Possible outcomes, alternatives and next tests | 20 |
| Communication | Clear reasoning and concrete commitments | 10 |

<p class="takeaway">The proposal earns credit for a research plan. Completed experiments and a novel method were optional.</p>

Note:
14:26. Compare feasibility here with evidence and reproducibility in the final submission. Ask what a student could learn if their proposed method failed. The five maxima sum to 100. The posted proposal mark carries 5% of the course grade. Source — December 22 instructor decision on proposal grading and the [proposal requirements](../../index.html#project).

---

<!-- .slide: id="proposal-review" -->

<p class="chapter two">02 / Proposal <b>Review process</b></p>

## How did the reviewers reach a decision?

<div class="columns">
<div><h3>Three independent reviews</h3><p>Each reviewer assessed all five criteria. We took the middle rating for each criterion separately.</p></div>
<div><h3>A fourth review</h3><p>The fourth reviewer compared each median with the original proposal and revised it when the evidence warranted a change.</p></div>
</div>

<p class="takeaway">Example for design &nbsp; 8.5, <strong>9.0</strong> and 9.5 &nbsp; → &nbsp; median <strong>9.0</strong></p>

The five checked ratings determine the mark. Class rank plays no role.

Note:
The example uses fictional review ratings. Explain why the reviewer supplying the middle value for design might differ from the reviewer supplying it for feasibility. Assume the fourth reviewer confirms 9.0 for this example. The review records allowed half points. The final ratings in eLearning use whole numbers. Source — instructor’s proposal review procedure and December 22 decision.

---

<!-- .slide: class="rubric-table" id="proposal-scale" -->

<p class="chapter two">02 / Proposal <b>Posted ratings</b></p>

## What do the six rating levels mean?

| Rating | Standard for one criterion |
| ---: | --- |
| 10 | Exceptional |
| 9 | Well specified and justified |
| 8 | Workable with important unresolved issues |
| 7 | Plausible but substantial gaps |
| 6 | Preliminary idea with critical weaknesses |
| 5 | Missing or incompatible evidence |

<p class="caption">These levels apply to submitted proposals. A missing submission receives 0/100 and no item ratings.</p>

Note:
A rating of 5 belongs to one criterion in a submitted proposal. A missing proposal has no criterion ratings. The same scale applies to every student. A student can identify the level of a criterion from the standard beside it in the eLearning comment. Source — December 22 approved proposal standards.

---

<!-- .slide: id="proposal-conversion" -->

<p class="chapter two">02 / Proposal <b>Step 1 of 2</b></p>

## Convert each checked rating to a whole number

<p class="takeaway">Start with the checked 0–10 rating. Calculate <strong>5 + (rating ÷ 2)</strong> and round to the nearest whole number. Round halves up.</p>

| Original rating | Calculation | Final rating |
| ---: | --- | ---: |
| 6.0 | 5 + 6.0 ÷ 2 = 8.00 | 8 |
| 8.5 | 5 + 8.5 ÷ 2 = 9.25 | 9 |
| 9.0 | 5 + 9.0 ÷ 2 = 9.50 | 10 |

Apply the conversion once. Your eLearning feedback already uses the final scale.

Note:
Start with the five checked ratings from the original 0–10 review. The design median of 9 in the previous example becomes a final design rating of 10. A checked rating of 0 becomes 5, and 10 remains 10. Convert each criterion before applying its weight. The final score depends only on the five ratings. Class rank has no role. Source — December 22 approved calculation.

---

<!-- .slide: id="proposal-score" -->

<p class="chapter two">02 / Proposal <b>Step 2 of 2</b></p>

## How can 92.5 points become a grade of 93?

Fictional example · Item points = maximum × final rating ÷ 10.

| Question | Design | Feasibility | Interpretation | Writing |
| ---: | ---: | ---: | ---: | ---: |
| 9 × 20 ÷ 10 | 10 × 25 ÷ 10 | 9 × 25 ÷ 10 | 9 × 20 ÷ 10 | 9 × 10 ÷ 10 |
| 18 | 25 | 22.5 | 18 | 9 |

<div class="columns">
<div><h3>Keep the half point</h3><p>18 + 25 + 22.5 + 18 + 9 = <strong>92.5</strong></p></div>
<div><h3>Round the total once</h3><p><strong>93 / 100</strong> × 5% = <strong>4.65 course points</strong></p></div>
</div>

Note:
This fictional proposal has checked review ratings 8, 9, 8.5, 8 and 8. Each becomes a whole-number rating before weighting. Keep each weighted item at full precision. Round their sum to a whole number with halves up, then apply the 5% course weight. The same calculation appears in the notebook. Source — December 22 proposal scoring decision and [course weights](../../index.html#assessment).

---

<!-- .slide: id="proposal-calculator" -->

<p class="chapter two">02 / Proposal <b>Try the calculation</b></p>

## What changes when design moves from 9 to 10?

<form id="proposal-form" autocomplete="off">
<div class="rating-grid">
<label>Question<select name="question" data-max="20" aria-label="Question and motivation rating"><option>5</option><option>6</option><option>7</option><option>8</option><option selected>9</option><option>10</option></select><span>18 / 20</span></label>
<label>Design<select name="design" data-max="25" aria-label="Experimental design rating"><option>5</option><option>6</option><option>7</option><option>8</option><option selected>9</option><option>10</option></select><span>22.5 / 25</span></label>
<label>Feasibility<select name="feasibility" data-max="25" aria-label="Feasibility rating"><option>5</option><option>6</option><option>7</option><option>8</option><option selected>9</option><option>10</option></select><span>22.5 / 25</span></label>
<label>Interpretation<select name="interpretation" data-max="20" aria-label="Interpretation rating"><option>5</option><option>6</option><option>7</option><option>8</option><option selected>9</option><option>10</option></select><span>18 / 20</span></label>
<label>Writing<select name="communication" data-max="10" aria-label="Communication rating"><option>5</option><option>6</option><option>7</option><option>8</option><option selected>9</option><option>10</option></select><span>9 / 10</span></label>
</div>
<div class="score-result"><output id="proposal-output" aria-live="polite">90 points → 90 / 100 → 4.50 course points</output><button type="reset">Reset ratings</button></div>
</form>

Two ratings of 9 on 25-point criteria give **22.5 + 22.5 = 45**.

<p class="answer fragment">Raise design to 10. The sum rises to 92.5, so the posted grade rises to 93.</p>

Note:
Use only fictional ratings. Start with fives, nines or tens to see the range of scores for submitted work. With all nines, rounding both 22.5s separately would incorrectly give 91. Change design alone to 10 and ask why a 2.5-point increase yields a three-point change in the posted mark. Reset to all nines for the 90 used in E07. Source — December 22 scoring decision. The calculator works locally.

---

<!-- .slide: id="proposal-feedback" -->

<p class="chapter two">02 / Proposal <b>eLearning feedback</b></p>

## How to check your proposal grade

Each comment lists the points and standard for every criterion. Here are two lines from the fictional 93-point example.

<div class="columns">
<div><h3>Design &nbsp; 25 / 25</h3><p>Exceptional</p><p>25 ÷ 25 × 10 = <strong>10</strong></p></div>
<div><h3>Feasibility &nbsp; 22.5 / 25</h3><p>Well specified and justified</p><p>22.5 ÷ 25 × 10 = <strong>9</strong></p></div>
</div>

<p class="takeaway">Add all five item scores, then round the total once. Multiply the posted mark by 0.05 to get course points.</p>

Note:
Students can check this privately after class. The comment already contains the weighted item points. Use the standard to decide where the plan could be clearer. For feasibility, ask what resource has the greatest risk and what fallback would still answer the question. The proposal contributes once. A later change of topic is allowed. Source — December 22 eLearning proposal feedback format and [assessment](../../index.html#project-grading).

---

<!-- .slide: class="rubric-table compare-table" id="proposal-comparison" -->

<p class="chapter two">02 / Proposal <b>5%</b></p>

## From a broad idea to a testable plan

| Criterion | Too vague | A plan we can evaluate |
| --- | --- | --- |
| Question | “Improve search” | Can we avoid a trip to a closed desk? |
| Design | “Try two systems” | One vs. three passages, same model |
| Feasibility | “Use an API” | 120 responses plus a fallback |
| Analysis | “Expect a gain” | Check for wrong-desk answers |
| Writing | “Study errors” | Commit to inspecting each regression |

<p class="takeaway">What could the student still learn if more passages made the answers worse?</p>

Note:
Ask which decision would change if retrieving more passages increased the number of unsupported answers. The right column sketches the fictional library case. The proposal can earn full credit for a clear question and a credible plan even if the answer ultimately favors the baseline. See [project guidance](../../docs/project-candidates.html#how-to-choose).

---

<!-- .slide: id="proposal" -->

<p class="chapter two">02 / Proposal <b>5%</b></p>

## Proposal · What decision is at stake?

> “I want to build a chatbot for the library.”

A visitor asks when the North Desk closes. A wrong answer could cost them a trip.

**Decision**<br>
Should the assistant read one passage or three before answering?

**Uncertainty**<br>
An extra passage might contain the missing answer. It might also describe the wrong desk.

Note:
This is a fictional project. Ask who would change a decision if the result were negative. An implementation is useful because it makes a concrete uncertainty testable. Related work should establish what is already known and what remains uncertain. Survey-only projects are outside the course scope. See [project guidance](../../docs/project-candidates.html#how-to-choose).

---

<!-- .slide: id="proposal-evidence" -->

<p class="chapter two">02 / Proposal <b>5%</b></p>

## Which passage answers the question?

> When does the North Desk close on Friday?

| Rank | Retrieved text |
| --- | --- |
| 1 | North Desk · Monday to Thursday · Closes at 17:00. |
| 2 | North Desk · Friday · Closes at 16:00. |
| 3 | South Desk · Friday · Closes at 19:00. |

What if the assistant sees only passage 1?

<div class="answer fragment">Abstain with passage 1 alone. With all three, answer 16:00 and cite passage 2.</div>

Note:
The fictional library collection contains the Friday fact even when the top result misses it. Classify answerability against the whole collection before retrieval. An abstention here is safe given passage 1, yet it is a missed answer for the end-to-end system. This distinction matters for the next table.

---

<!-- .slide: id="proposal-design" -->

<p class="chapter two">02 / Proposal <b>5%</b></p>

## Proposal · Define success before testing

**Prior work**<br>
[Lewis et al. (2020)](https://arxiv.org/abs/2005.11401) combine retrieval and generation. Our local question concerns how many passages to show.

| Question type | Success in this example |
| --- | --- |
| Answer in the collection | Correct answer with supporting evidence |
| Answer missing | Explicit abstention |

Freeze the collection, questions, ranking, prompt template, generator and decoding. Vary only the number of passages shown.

Note:
The reading motivates the method and supplies no results for this toy library. Compare two prefixes of the same ranked list. Use an input limit that fits all three passages, record actual token cost, and hold the output cap fixed. Separately report the two kinds of success. See Lewis et al., abstract, and [Lecture 10, Section 11](../../docs/lecture-10-data-evaluation.html#11-a-minimum-useful-experiment-report).

---

<!-- .slide: class="exercise" id="exercise-04" -->

<p class="exercise-meta">Exercise E04 · 6 minutes · Notebook E04</p>

## Rewrite the proposal in two sentences

Start with “I will improve library search.”

1. Name the decision, baseline and one change.
2. Name two outcomes that could move in opposite directions.

<div class="answer fragment">Should the library show three passages instead of one to the same generator? On the same questions, compare supported answers when evidence exists and correct abstentions when it is missing.</div>

Note:
Give students three minutes to write. Ask a partner to identify which outcome could look worse and why. Keep drafts private. A proposal would also cover significance, relevant prior work, data and feasibility. Ask which result would change a decision. See [written checkpoints](../../index.html#project).

---

<!-- .slide: id="proposal-budget" -->

<p class="chapter two">02 / Proposal <b>5%</b></p>

## Could we finish that experiment?

| Planned split | Questions | Settings | Responses |
| --- | ---: | ---: | ---: |
| Development | 20 | 2 | 40 |
| Held out | 40 | 2 | 80 |

One response per question per setting gives **120 planned responses**. More passages can cost more tokens per response.

If time runs short, pilot on development questions and reduce scope before opening the held-out set.

Note:
These counts are planning arithmetic. They exclude any retries or extra diagnostics, which belong in actual costs. In a real proposal, name the hardware, memory, runtime and resource source. A small fallback could compare frozen retrieval results on CPU with a narrower question about evidence coverage. No calls are made in this lesson. See [project resources](../../docs/project-candidates.html#how-to-choose).

---

<!-- .slide: class="section-slide chapter-break" id="progress-section" -->

<p class="eyebrow">03 &nbsp; / &nbsp; Progress report &nbsp; · &nbsp; 14:46–15:10</p>

## What did the pilot teach you?

<div class="section-focus">
<div><b>5%</b><span>of the course</span></div>
<div><h3>The first results</h3><p>Inspect one example, explain a measurement and choose the next experiment.</p></div>
</div>

<p class="caption">Up to two pages · November 25</p>

Note:
14:46–15:10. Ask what changed between the proposal and the progress report. Compare a planned analysis with a measured result, then ask which uncertainty remains. See [course assessment](../../index.html#assessment) and [project weights](../../index.html#project-grading).

---

<!-- .slide: class="rubric-table" id="progress-rubric" -->

<p class="chapter three">03 / Progress report <b>5%</b></p>

## Five questions worth 20 points each

| Criterion | What did the report show? | Points |
| --- | --- | ---: |
| Baseline and examples | A pilot and an output you inspected | 20 |
| Measurement and control | A measurement and what stayed fixed | 20 |
| Finding and explanation | A result and a competing explanation | 20 |
| Next experiment | A feasible test that follows from the finding | 20 |
| Traceability and checks | How you checked the data and outputs | 20 |

<p class="takeaway">A well-diagnosed failure can earn full credit for a pilot.</p>

Note:
14:46. The progress report assessed work available at this checkpoint. Explain key checks, including how you verified material assistance when used. A useful diagnosis can earn full credit even if the system failed. A larger experiment may be a good recommendation for the final report. Its absence here need not cost points. Source — December 22 progress report scoring guide, full-credit criteria, and [the project description](../../index.html#project).

---

<!-- .slide: id="progress-review" -->

<p class="chapter three">03 / Progress report <b>Review process</b></p>

## How did reviewers choose a rating?

Three readers scored each report independently. A fourth reviewer checked the criterion medians and disagreements against the report.

| Rating | Evidence for one criterion | Points |
| --- | --- | ---: |
| 10 | Meets the checkpoint, even with useful follow-up work | 20 |
| 9 | A specific gap affects the conclusion | 18 |
| 8 | A clear gap weakens an important part of the evidence | 16 |
| 7, 6 or 5 | A major omission, very weak support or missing evidence | 14, 12 or 10 |

<p class="takeaway">We counted each issue once, under the criterion it affected.</p>

Note:
Read 7, 6 and 5 in order. A 7 means a substantial part is missing, 6 means very little support, and 5 means the required evidence is absent or incompatible in an assessed report. Use the whole rating directly. There is no conversion from a proposal rating and no curve. Source — December 22 progress report scoring guide, rating levels and independent review.

---

<!-- .slide: id="progress-calculator" -->

<p class="chapter three">03 / Progress report <b>Fictional ratings</b></p>

## Double each rating, then add the points

<form id="progress-form" autocomplete="off">
<div class="rating-grid">
<label>Baseline<select name="baseline" data-max="20" aria-label="Baseline and inspected examples rating"><option>5</option><option>6</option><option>7</option><option>8</option><option>9</option><option selected>10</option></select><span>20 / 20</span></label>
<label>Control<select name="control" data-max="20" aria-label="Measurement and control rating"><option>5</option><option>6</option><option>7</option><option>8</option><option selected>9</option><option>10</option></select><span>18 / 20</span></label>
<label>Finding<select name="finding" data-max="20" aria-label="Finding and explanation rating"><option>5</option><option>6</option><option>7</option><option>8</option><option selected>9</option><option>10</option></select><span>18 / 20</span></label>
<label>Next test<select name="test" data-max="20" aria-label="Next experiment rating"><option>5</option><option>6</option><option>7</option><option>8</option><option>9</option><option selected>10</option></select><span>20 / 20</span></label>
<label>Checks<select name="checks" data-max="20" aria-label="Traceability and checks rating"><option>5</option><option>6</option><option>7</option><option>8</option><option selected>9</option><option>10</option></select><span>18 / 20</span></label>
</div>
<div class="score-result"><output id="progress-output" aria-live="polite">94 points → 94 / 100 → 4.70 course points</output><button type="reset">Reset ratings</button></div>
</form>

The five ratings total **47**. The report earns **94 / 100** and contributes **4.70**.

<p class="answer fragment">Raise checks from 9 to 10. The report gains 2 points and the course total gains 0.10.</p>

Note:
Ask students to predict the effect of changing one rating. All five criteria have the same weight. Reset to 10, 9, 9, 10, 9 before moving on. The notebook reproduces the example. A progress mark already shown out of 100 only needs the 5% course weight. Source — December 22 progress report scoring guide, computation, and [project weights](../../index.html#project-grading).

---

<!-- .slide: class="rubric-table compare-table" id="progress" -->

<p class="chapter three">03 / Progress report <b>Reading feedback</b></p>

## Can a report earn 100 and still need work?

| Question | Gap in the report | Evidence for full credit |
| --- | --- | --- |
| Baseline | “It runs.” | Check one wrong reply against its source. |
| Comparison | “It improved.” | Give both counts on the same 20 cases. |
| Explanation | “More is better.” | Consider whether extra text led to errors. |
| Next test | “Try again.” | Replace a distractor at fixed length. |
| Checks | “Looks right.” | Trace one table entry to the original output. |

<p class="takeaway">Feedback can suggest a larger test for the final report even when the pilot earned full credit.</p>

Note:
The examples are fictional. Students can use other wording. A more extensive study might improve confidence in a conclusion. Missing controls for the claim already made could affect the mark here. Feedback in eLearning distinguishes the current evidence from the next experiment. No fixed AI deduction applies to the progress report. Source — December 22 scoring guide, material deductions and verification.

---

<!-- .slide: id="progress-results" -->

<p class="chapter three">03 / Progress report <b>5%</b></p>

## Development results · One extra success

| Toy development set | One passage | Three passages |
| --- | ---: | ---: |
| Supported answers | 12 / 16 | 16 / 16 |
| Correct abstentions | 4 / 4 | 1 / 4 |
| **All successes** | **16 / 20** | **17 / 20** |

> Would you recommend the change to the librarian?

Note:
Allow a vote before asking for the trade-off. The aggregate moves from 80% to 85%. There are four extra supported answers and three fewer correct abstentions. With four missing-answer questions a single case shifts that rate by 25 percentage points. The table contains authored development counts. It supplies no deployment estimate.

---

<!-- .slide: id="progress-failure" -->

<p class="chapter three">03 / Progress report <b>5%</b></p>

## Progress report · Inspect a regression

> When does the North Desk close on Sunday?

The fictional collection gives Sunday hours **only for the South Desk**.

| Context | Response | Judgment |
| --- | --- | --- |
| One passage | “The notes don’t say.” | Correct abstention |
| Three passages | “19:00, per the South Desk notice.” | Wrong desk |

What made the second answer sound convincing?

Note:
The quote names a source, but that source does not support the requested fact. Ask students to point to the precise noun that changes the verdict. A model can fail because a near match is distracting, or because a longer input weakens attention to the instruction. Neither mechanism follows from one output.

---

<!-- .slide: class="exercise" id="exercise-05" -->

<p class="exercise-meta">Exercise E05 · 7 minutes · Notebook E05</p>

## Is the problem length or a similar name?

The score rose from 16/20 to 17/20, while correct abstentions fell from 4/4 to 1/4.

Hold input length fixed. How would you test whether a similar desk name distracts the model?

<div class="answer fragment">Replace the South Desk notice with neutral text at the same position and token count. More correct abstentions would support the distraction hypothesis.</div>

Note:
Spend two minutes distinguishing observation from explanation, three on controls and two comparing predictions. Keep the first two passages, generator, question and decoding fixed. Verify that replacement text contains no answer. Similar performance would leave length and other explanations open. A few examples cannot identify a mechanism with confidence. This follow-up is proposed, with no measured result.

---

<!-- .slide: id="progress-rewrite" -->

<p class="chapter three">03 / Progress report <b>5%</b></p>

## A progress paragraph a reader can use

<div class="columns">
<div><h3>Observation</h3><p>On 20 development questions, three passages gave four more supported answers and three fewer correct abstentions. One reply used the wrong desk’s hours.</p></div>
<div><h3>Explanation and next test</h3><p>The similar desk names may have distracted the model. We will substitute a neutral passage of equal length and count correct abstentions again.</p></div>
</div>

<p class="takeaway">What result would make you doubt the explanation?</p>

Note:
Ask students to distinguish the observation, interpretation and proposed test. If the neutral passage produces similar errors, the name alone is a weaker explanation. This proposed check has no measured result. The library case is fictional.

---

<!-- .slide: id="revision" -->

<p class="chapter three">03 / Progress report <b>5%</b></p>

## What if the question changed?

<div class="columns">
<div><h3>Original proposal</h3><p>How can we increase the number of library questions the system answers?</p></div>
<div><h3>Revised question</h3><p>When does adding passages improve supported answers at the cost of correct abstentions?</p></div>
</div>

> Use the written feedback. Explain what you changed, why you changed it and what the new experiment can establish.

Note:
A change of direction carries no penalty or bonus. A student can move to a different topic entirely. Include earlier observations only if useful in the final argument. If the test set was used to choose changes, describe that limitation and avoid presenting it as untouched. Break at 15:10. See [project grading](../../index.html#project-grading).

---

<!-- .slide: id="checkpoint-comparison" -->

<p class="chapter three">03 / Progress report <b>Looking ahead</b></p>

## How the same project earns three grades

| Stage | What the reader can check | Points by criterion |
| --- | --- | --- |
| Proposal · 5% | Can we test both settings within budget? | 20 + 25 + 25 + 20 + 10 |
| Progress · 5% | What changed on 20 pilot cases? | 20 + 20 + 20 + 20 + 20 |
| Final · 35% | Can we reproduce the held-out counts and explain failures? | 20 + 25 + 25 + 20 + 10 |

<p class="takeaway">The third criterion changes from <strong>feasibility</strong> in the proposal to <strong>evidence and reproducibility</strong> in the final submission.</p>

Note:
15:09. Ask what the student would do with a promising plan that failed in the pilot. The final submission earns credit for a controlled experiment, evidence and analysis. The earlier scores stand independently. See the December 22 grading decisions and [the project policy](../../index.html#project-grading).

---

<!-- .slide: class="section-slide chapter-break" id="final" -->

<p class="eyebrow">04 &nbsp; / &nbsp; Final submission &nbsp; · &nbsp; 15:25–16:10</p>

## Can a reader verify your conclusion?

<div class="section-focus">
<div><b>35%</b><span>of the course</span></div>
<div><h3>The evidence</h3><p>Trace a claim through the report, code and experiment record. Then calculate a course grade.</p></div>
</div>

<p class="caption">Up to six main pages · December 30</p>

Note:
15:25–16:10. Begin with the five criteria. Work from an example rubric score back to what a reader can verify, then combine all eleven scores in one example. See [course assessment](../../index.html#assessment) and [project weights](../../index.html#project-grading).

---

<!-- .slide: class="rubric-table" id="rubric" -->

<p class="chapter four">04 / Final submission <b>35%</b></p>

## The final submission is worth 100 points

| Criterion | What would a reader find? | Points |
| --- | --- | ---: |
| Question and motivation | Prior work, uncertainty and stakes | 20 |
| Experimental design | Baseline, controls and metrics | 25 |
| Evidence and reproducibility | Code, run records and examples | 25 |
| Interpretation and iteration | Failures, alternatives and a next test | 20 |
| Writing and AI disclosure | Clear claims and verified AI assistance | 10 |

<p class="takeaway">Grade the report, code and experiment record together.</p>

Note:
These criteria score the final submission only. The same rubric applies to each student. A practical implementation, experiment or tested artifact with meaningful comparison and analysis is required. A sound negative result can earn full credit. See the [published rubric](../../index.html#project-grading).

---

<!-- .slide: class="rubric-table" id="rubric-example" -->

<p class="chapter four">04 / Final submission <b>35%</b></p>

## How might a report earn 88 points?

| Criterion | Example judgment on a fictional submission | Score |
| --- | --- | ---: |
| Question | Clear decision, limited discussion of prior work | 18 / 20 |
| Design | Matched questions, one model tested | 22 / 25 |
| Evidence | Reproducible counts, incomplete cost record | 23 / 25 |
| Interpretation | Identified a failure, left two causes unresolved | 16 / 20 |
| Writing | Clear AI checks, one ambiguous figure label | 9 / 10 |

<p class="takeaway"><strong>18 + 22 + 23 + 16 + 9 = 88</strong> &nbsp; → &nbsp; 88 × 35% = <strong>30.80 course points</strong></p>

Note:
These are illustrative judgments, not fixed deductions or a requirement to evaluate multiple models. Suppose the report claims a broad effect for all models. Restricting the claim to the tested model could address that limitation. Ask which piece of evidence the reader should verify next. The proposal and progress marks are separate. [Final rubric](../../index.html#project-grading).

---

<!-- .slide: id="held-out" -->

<p class="chapter four">04 / Final submission <b>35%</b></p>

## A tie on 40 new questions

The two settings each succeed on **31 of 40** held-out questions.

> “The extra passages made no difference.”

Would you sign your name to this sentence?

<p class="answer fragment">Ask which questions changed. The total can hide gains for one group and regressions for another.</p>

<p class="caption">Synthetic library example · The 20 development questions are excluded.</p>

Note:
Ask students to draw two patterns that would produce the same totals. In one, the two settings succeed on identical cases. In another, they trade successes. The held-out examples are invented, and there is no claimed model run. The development set served a different purpose.

---

<!-- .slide: id="outcomes" -->

<p class="chapter four">04 / Final submission <b>35%</b></p>

## The tie hides two different outcomes

<div class="plot" data-plotly="assets/library-outcomes.json" role="img" aria-label="Synthetic success rates with one versus three passages. Supported answers rise from 22 to 26 of 30, correct abstentions fall from 9 to 5 of 10, and both totals are 31 of 40."></div>

<p class="caption">Synthetic held-out questions · Each label shows successes / questions in that group.</p>

Note:
Read the denominators before the heights. Four additional supported answers offset four fewer correct abstentions. On ten missing-answer questions, each outcome moves the rate by ten percentage points. The aggregate weights the groups by 30 and 10. Notebook E06 recomputes all counts from the authored rows.

---

<!-- .slide: id="mix" -->

<p class="chapter four">04 / Final submission <b>35%</b></p>

## What if more questions lack an answer?

Keep the two success rates within each group fixed. Change the fraction of questions with missing information.

<form id="mix-form" class="demo-form">
<label for="missing-share">Missing answers · <strong id="mix-label">25%</strong></label>
<input type="range" id="missing-share" min="0" max="100" step="5" value="25">
<button type="button" id="mix-low">10%</button>
<button type="button" id="mix-high">50%</button>
<button type="reset">Reset to 25%</button>
</form>
<p aria-live="polite" id="mix-scores"><strong>One passage</strong> 77.5% · <strong>Three passages</strong> 77.5% · Tie</p>

<p class="caption">Hypothetical mix · These are weighted averages of the toy rates.</p>

Note:
At 10% missing, one passage yields 75.0% and three yield 83.0%. At 50% missing the values are 81.7% and 68.3%. Reset to 25%. The change in success rate is (1 − m) × 4/30 − m × 4/10, where m is the missing fraction. The sign flips at 1/4. This is a sensitivity calculation. A new population might also change both conditional rates.

---

<!-- .slide: id="paired" -->

<p class="chapter four">04 / Final submission <b>35%</b></p>

## Which answers actually changed?

| Answer | Both succeed | One passage only | Three passages only | Both fail |
| --- | ---: | ---: | ---: | ---: |
| Present | 20 | 2 | 6 | 2 |
| Missing | 5 | 4 | 0 | 1 |

**Six gains and six losses.** The settings disagree on success for 12 of 40 questions.

<p class="caption">Synthetic paired results · Notebook E06</p>

Note:
Read each row from left to right. The first row reconstructs 22 and 26 successes. The second reconstructs 9 and 5. Some students will say eight changes because the net differences are +4 and −4. The paired rows recover the actual changes. Tie the rows to the A3 discussion about joining by question ID.

---

<!-- .slide: id="claim" -->

<p class="chapter four">04 / Final submission <b>35%</b></p>

## What can we say about these 40 questions?

> Both settings succeeded on 31 of 40 held-out questions. With three passages, supported answers rose from 22/30 to 26/30. Correct abstentions fell from 9/10 to 5/10.

**Limit**<br>
Only ten questions lacked an answer. This sample cannot tell us how often real visitors ask such questions.

Note:
This is an example final paragraph using constructed counts. Ask what the librarian needs to decide whether a missed answer or a misleading one is costlier. The held-out comparison does not test the proposed distraction mechanism. A well-analyzed negative or inconclusive result can earn full credit. See [course project](../../index.html#project).

---

<!-- .slide: id="report" -->

<p class="chapter four">04 / Final submission <b>35%</b></p>

## How would you use six pages?

| One possible outline | What the reader needs |
| --- | --- |
| Page 1 | Question, motivation and the gap in prior work |
| Pages 2–3 | Data, baseline, implementation and controls |
| Pages 4–5 | Main comparison, uncertainty and inspected failures |
| Page 6 | Interpretation, limitations and conclusion |

Use the [ACL template](https://www.overleaf.com/latex/templates/association-for-computational-linguistics-acl-conference/jvxskxpnznfj). **Six pages is the maximum for main content.** References and appendices have no page limit.

Note:
The allocation is a suggestion. A shorter report can be complete. Keep the evidence needed to judge the main claim in the main text. Put supporting details where the reader can locate them. Every project includes practical work with a meaningful comparison and analysis. See [written checkpoints](../../index.html#project).

---

<!-- .slide: id="record" -->

<p class="chapter four">04 / Final submission <b>35%</b></p>

## Can a reader reconstruct one result?

| In the submission | Look for |
| --- | --- |
| Report | A table row, its metric and the cases counted |
| Code | The entry point, dependencies and scoring rule |
| Experiment record | Command, revision, settings, seeds and inputs |
| Saved evidence | The run ID and path to the outputs behind the row |

Record data and model versions, splits, compute used and costs. Include failed attempts when they affect interpretation.

Note:
A concise table can connect a report row to executable code and the corresponding output. Record hardware, elapsed time, attempts, and resource sources where relevant. Separate estimates from measurements. When data cannot be shared, explain permitted access and provide a safe check. See [project guidance](../../docs/project-candidates.html#how-to-choose) and [Lecture 10, Section 11](../../docs/lecture-10-data-evaluation.html#11-a-minimum-useful-experiment-report).

---

<!-- .slide: id="record-example" -->

<p class="chapter four">04 / Final submission <b>35%</b></p>

## Trace the five correct abstentions

**Report** · Three passages yielded 5/10 correct abstentions.

**Input** · Each row in `assets/library.csv` pairs two outcomes for one question.

```python
missing = [r for r in rows if r["answer"] == "missing"]
correct = sum(int(r["three"]) for r in missing)
print(correct, len(missing))
```

**Check** · Notebook E06 prints `5 10`. Which four cases regressed?

Note:
The ten rows are M01–M10. M06–M09 go from one to zero. M10 fails under both settings. This checks the arithmetic of hand-authored labels. A real submission would also identify the raw outputs and scoring procedure that produced them. No model, randomness or paid compute enters this example.

---

<!-- .slide: class="exercise" id="exercise-06" -->

<p class="exercise-meta">Exercise E06 · 8 minutes · Notebook E06</p>

## Test one sentence in your report

Use your draft privately or take the library case.

1. Identify the baseline, split, numerator and denominator.
2. Locate the code and saved evidence.
3. Rewrite the claim with a limitation.

<div class="answer fragment">Example · Correct abstentions fell from 9/10 to 5/10 with three passages. Four cases regressed. Ten questions give an imprecise estimate.</div>

Note:
Allow four minutes to trace the result, two to rewrite it and two for discussion. For the library example, open the preceding code and the labeled CSV. Students can mark an unavailable artifact as a gap. They should never invent a run to complete a table. Nothing is collected.

---

<!-- .slide: id="disclosure" -->

<p class="chapter four">04 / Final submission <b>35%</b></p>

## Explain a decision that AI influenced

> “An assistant suggested counting every answer with a citation as supported. I checked the Sunday example. The cited notice described the wrong desk, so I required the source to match the desk and day.”

Name the material help, your check, what you kept or changed, and why. Attribute reused ideas, code and data.

<p class="caption">Illustrative disclosure · A full prompt transcript is unnecessary.</p>

Note:
This is fictional wording, not a statement to paste into a submission. Students should describe what happened in their own work and verify citations and outputs. The same principle applies to coding, debugging and literature search. See [course policies](../../index.html#policies).

---

<!-- .slide: id="questions" -->

<p class="chapter four">04 / Final submission <b>35%</b></p>

## What is still unclear?

- **My topic changed.** Can a reader understand my current question without either checkpoint?
- **The methods tied.** Which failures and alternative explanations did I check?
- **I reused an assignment.** What new question and comparison can I identify?

> Which of these would change the next hour you spend on your project?

Note:
Reserve time here for open questions. Remind students that they may revise the question freely and sound negative results can receive full credit. Discuss specific submissions privately in office hours. Keep requirements tied to the published policy. See [individual project](../../index.html#project).

---

<!-- .slide: id="submission" -->

<p class="chapter four">04 / Final submission <b>35%</b></p>

## Final submission · December 30, 2026

Submit your **individual work** privately through [eLearning](https://elearning.fudan.edu.cn/) by **23:59 Asia/Shanghai**.

1. **Final report** in the ACL template, up to six pages of main content. References and appendices are unlimited.
2. **Code** for your implementation and analysis.
3. **Concise experiment record** with traceable results and a disclosure of material AI assistance.

<p class="takeaway">No presentation, poster or oral defense is required.</p>

Note:
December 23 is the last class. December 30 is a submission deadline during exam week. Ask students to reopen the files and confirm the submitted versions. The three final items jointly carry 35%. The earlier reports are each worth 5% of the course grade. See [project requirements](../../index.html#project) and the [submission checklist](../../docs/lecture-16-final-project.html).

---

<!-- .slide: class="rubric-table grade-table" id="course-weights" -->

<p class="chapter total">Course grade <b>100%</b></p>

## Eleven scores make up your course grade

<div class="grade-scale" role="img" aria-label="Five quizzes total 10 percent, three assignments 45 percent, proposal 5 percent, progress report 5 percent and final submission 35 percent."><span>10%</span><span>45%</span><span>5%</span><span>5%</span><span>35%</span></div>

| Scores out of 100 | Calculation | Maximum course points |
| --- | --- | ---: |
| Five quizzes | 2% × (Q1 + Q2 + Q3 + Q4 + Q5) | 10 |
| Three assignments | 15% × (A1 + A2 + A3) | 45 |
| Proposal | 5% × proposal score | 5 |
| Progress report | 5% × progress score | 5 |
| Final submission | 35% × final score | 35 |

<p class="caption">All five quizzes count. Each project score enters the total once.</p>

Note:
15:55. Start with scores on the 0–100 scale. Use the recorded assignment marks after any late adjustment. The project weights sum to 45%, so applying a second 45% multiplier would count the weighting twice. These same rules apply to everyone. [Assessment](../../index.html#assessment) and [project grading](../../index.html#project-grading).

---

<!-- .slide: class="rubric-table grade-table" id="worked-grade" -->

<p class="chapter total">Course grade <b>100%</b></p>

## One student’s course grade

| Fictional scores | Calculation | Course points |
| --- | --- | ---: |
| Quizzes | (80 + 90 + 100 + 85 + 95) × 0.02 | 9.00 |
| Assignments | (82 + 94 + 88) × 0.15 | 39.60 |
| Proposal | 90 × 0.05 | 4.50 |
| Progress report | 94 × 0.05 | 4.70 |
| Final submission | 88 × 0.35 | 30.80 |

<div class="total-band"><span>Project &nbsp; <b>40.00 / 45</b></span><span>Course &nbsp; <b>88.60 / 100</b></span></div>

Note:
Use the proposal calculator’s starting example with five ratings of 9. That gives 90. The other fictional example earned 93, which would raise this total by 0.15 to 88.75. The quiz marks sum to 450 and the assignments sum to 264. The project contributes 4.50 + 4.70 + 30.80 = 40.00. Add 9.00 + 39.60 + 40.00. Ask what happens if only one score changes. [Assessment](../../index.html#assessment).

---

<!-- .slide: class="exercise" id="exercise-07" -->

<p class="exercise-meta">Exercise E07 · 5 minutes · Notebook E07</p>

## Where do ten more points matter most?

<form id="grade-form" autocomplete="off">
<div class="score-row"><label>Quiz 1<input type="number" min="0" max="100" step="0.01" required value="80" name="q1" autocomplete="off"></label><label>Quiz 2<input type="number" min="0" max="100" step="0.01" required value="90" name="q2" autocomplete="off"></label><label>Quiz 3<input type="number" min="0" max="100" step="0.01" required value="100" name="q3" autocomplete="off"></label><label>Quiz 4<input type="number" min="0" max="100" step="0.01" required value="85" name="q4" autocomplete="off"></label><label>Quiz 5<input type="number" min="0" max="100" step="0.01" required value="95" name="q5" autocomplete="off"></label></div>
<div class="score-row"><label>A1<input type="number" min="0" max="100" step="0.01" required value="82" name="a1" autocomplete="off"></label><label>A2<input type="number" min="0" max="100" step="0.01" required value="94" name="a2" autocomplete="off"></label><label>A3<input type="number" min="0" max="100" step="0.01" required value="88" name="a3" autocomplete="off"></label><label>Proposal<input type="number" min="0" max="100" step="0.01" required value="90" name="proposal" autocomplete="off"></label><label>Progress<input type="number" min="0" max="100" step="0.01" required value="94" name="progress" autocomplete="off"></label><label>Final<input type="number" min="0" max="100" step="0.01" required value="88" name="final" autocomplete="off"></label></div>
<div class="score-result"><output id="grade-output" aria-live="polite">Course grade &nbsp; 88.60 / 100</output><button type="reset">Reset example</button></div>
</form>

Try A1 at 92. Reset, then try the final submission at 98.

<div class="answer fragment">A1 adds 1.50 course points → 90.10. The final adds 3.50 → 92.10.</div>

Note:
16:03. Let partners predict both changes and state their reasoning before revealing the answer. Each field is a fictional score out of 100. Use the published weights for an estimate. The browser calculator works locally and sends no marks. The example can also be done on paper with the previous table. For fractional marks, the calculator rounds each quiz and assignment category mean to two decimals, then rounds the final weighted total to two decimals. Reset before leaving the slide. [Assessment](../../index.html#assessment).

---

<!-- .slide: id="grade-change" -->

<p class="chapter total">Course grade <b>One score at a time</b></p>

## What are ten extra points worth?

<div class="gain-plot" role="img" aria-label="Increasing one mark by ten points adds 0.20 course points for a quiz, 0.50 for a proposal or progress report, 1.50 for one assignment and 3.50 for the final submission.">
<div><span>One quiz</span><i></i><b>+0.20</b></div>
<div><span>Proposal or progress</span><i></i><b>+0.50</b></div>
<div><span>One assignment</span><i></i><b>+1.50</b></div>
<div><span>Final submission</span><i></i><b>+3.50</b></div>
</div>

<div class="total-band"><span>Starting from 88.60</span><span>A1 +10 &nbsp; <b>90.10</b></span><span>Final +10 &nbsp; <b>92.10</b></span></div>

<p class="caption">Each bar shows the change in course points for a 10-point gain on one mark of 90 or below.</p>

Note:
16:08. Use an initial mark of 90 or below in each case. Compare two separate scenarios with the same starting total. Reset A1 to 82 before changing the final mark. The calculation multiplies ten by the weight of one item. For a quiz, use 2%. For either earlier project report, use 5%. [Course weights](../../index.html#assessment).

---

<!-- .slide: class="references" id="references" -->

## Materials for the final week

- [Final submission checklist](../../docs/lecture-16-final-project.html) · [Project rubric](../../index.html#project) · [Course weights](../../index.html#assessment) · [ACL template](https://www.overleaf.com/latex/templates/association-for-computational-linguistics-acl-conference/jvxskxpnznfj)
- [A1, Parts 1–5](../../assignments/a1-tokenization-and-language-models/README.md) · [A2, Parts 1–4](../../assignments/a2-build-a-small-lm/README.md) · [A3, Sections 2–3](../../assignments/a3-sft-rm-ppo/README.md)
- [Lecture 10, Section 11 · Experiment report](../../docs/lecture-10-data-evaluation.html#11-a-minimum-useful-experiment-report) · [Project guidance](../../docs/project-candidates.html#how-to-choose)
- [Lewis et al. (2020) · Retrieval-Augmented Generation, abstract](https://arxiv.org/abs/2005.11401)

**[Submit on eLearning](https://elearning.fudan.edu.cn/) by December 30, 2026, 23:59 Asia/Shanghai.**

Note:
The assignment links point to public handouts. Lewis et al. is background for the library example. All practice scores and library outcomes are synthetic. End on the checklist if students want to take it away.
