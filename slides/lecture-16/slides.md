<!-- .slide: class="title-slide" id="title" -->

<p class="eyebrow">CS40008.01 · Lecture 16 · December 23, 2026</p>

# Assignments and the final project

<p class="subtitle">What does your evidence let you claim?</p>

<p class="byline">Baojian Zhou<br>Fudan University · Fall 2026</p>

Note:
Period 6, 13:30–14:15. Open with a show of hands. Who has seen two models tie on a metric but make different mistakes? We will return to that question with a fictional library example. All exercises are ungraded. The public handouts supply the assignment specifications. All example scores are synthetic.

---

<!-- .slide: class="outline-slide" id="assignments" -->

## Today’s discussion

<ol class="outline-topics"><li aria-current="step">Three assignments</li><li>Proposal and progress reports</li><li>Final project submission</li></ol>

<p class="caption">13:30–14:15 · Compare scores, check controls and inspect mistakes.</p>

Note:
Each assignment contributes 15% of the course grade. Use a fresh example for each discussion. Invite students to talk about a check they found useful without showing anyone’s files or asking for marks. Source [course assessment](../../index.html#assessment).

---

<!-- .slide: id="a1-models" -->

## A1 · What did the model predict?

Byte-level BPE produces tokens. An n-gram model uses counts to predict the next one.

<div class="columns">
<div><h3>An unseen history</h3><p>What should the probabilities across all tokens and the end marker sum to?</p></div>
<div><h3>A familiar pattern</h3><p>How might a neural n-gram model share information across similar histories?</p></div>
</div>

<p class="answer fragment">The probabilities must sum to one. Similar embeddings can give similar predictions.</p>

Note:
Ask what happens after a context never observed during training. Backing off can preserve a normalized distribution. A neural model shares parameters, so nearby representations can induce similar predictions. Nearest neighbors alone cannot establish better predictions. A1 scores count models on TinyStories and Chinese web text, and the neural model on TinyStories only. See [A1, Parts 1–4](../../assignments/a1-tokenization-and-language-models/README.md).

---

<!-- .slide: id="a1-text" -->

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

## A1 · What can we infer across languages?

> “Chinese is harder to model than English.”

A1 used Chinese web documents and English children’s stories. Topic, genre, sampling and tokenizers all differ.

**A narrower question**<br>
On the same held-out stories, does changing the vocabulary lower bits per byte for our trigram model?

Note:
Ask for one confound before revealing your own. A fixed unit helps comparisons but cannot control a change of corpus. Fit on training text, choose settings on development text and reserve the test split for reporting. The quotation is a deliberately unsupported classroom claim. See [A1, Data and Part 5](../../assignments/a1-tokenization-and-language-models/README.md).

---

<!-- .slide: id="a2-causality" -->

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

<!-- .slide: id="a2-exposure" -->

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

<!-- .slide: id="a3-signals" -->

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

<!-- .slide: id="a3-unknown" -->

## A3 · When is “unknown” correct?

> Item 71 has color blue and material wood.

| Query | Model output | Valid label? | Exact match? |
| --- | --- | --- | --- |
| Color of 71 | blue | Yes | Yes |
| Shape of 71 | square | Yes | No |
| Shape of 71 | unknown | Yes | Yes |

What accuracy could a system get by always saying `unknown`?

<div class="answer fragment">25% on each complete A3 split. Inspect answerable questions separately to see whether lookup works.</div>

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

<!-- .slide: id="reuse" -->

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

<!-- .slide: class="outline-slide" id="reports" -->

## Today’s discussion

<ol class="outline-topics"><li>Three assignments</li><li aria-current="step">Proposal and progress reports</li><li>Final project submission</li></ol>

<p class="caption">14:25–15:10 · Turn a question into a comparison and a next experiment.</p>

Note:
Period 7. Revisit both checkpoints through a fictional library help desk. The class can use this case throughout. Students who prefer to work on their own topic should keep notes private. No one needs to present a report.

---

<!-- .slide: id="checkpoints" -->

## What role did each report play?

| Required checkpoint | Scope | Purpose | Course weight |
| --- | --- | --- | ---: |
| Oct 21 · Proposal | One page | Plan a test | 0% |
| Nov 25 · Progress report | Up to two pages | Interpret early evidence | 0% |

Both checkpoints were for feedback. You can change your question or approach.

**Only the final report, code and experiment record determine the project grade, worth 45% of the course grade.**

Note:
Earlier submissions, comments and changes of direction do not enter grading. Make the final argument self-contained. Students may revise relevant checkpoint text into the report. See [project grading](../../index.html#project-grading) and [project guidance](../../docs/project-candidates.html#how-to-choose).

---

<!-- .slide: id="proposal" -->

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

<!-- .slide: id="progress" -->

## Progress report · What have we learned?

> “The pipeline works. I will try a larger model.”

Which part of this update tells us whether to retrieve more passages?

- Show a working baseline and one controlled change.
- Inspect a case where the two systems disagree.
- Offer a competing explanation and a test that could distinguish it.

Note:
Use the quoted sentence as a hypothetical opening. Ask what evidence a reader needs before agreeing to spend more resources. Keep intended work in the future tense. A timing measurement or screenshot alone cannot show whether the comparison worked. See [written checkpoints](../../index.html#project).

---

<!-- .slide: id="progress-results" -->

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

## A progress paragraph a reader can use

> On 20 development questions, three passages yielded four more supported answers but three fewer correct abstentions. One reply used the wrong desk’s hours.

> Extra context may distract the model. We will replace the misleading passage with an equally long neutral one and recheck abstentions.

Which sentence describes a result? Which proposes a test?

Note:
Ask students to annotate observation, interpretation and next action. The proposed replacement need not become the final project. Keep the original rows available, including regressions. A helpful progress report opens a concrete question for feedback. This paragraph is synthetic.

---

<!-- .slide: id="revision" -->

## What if the question changed?

<div class="columns">
<div><h3>Original proposal</h3><p>How can we increase the number of library questions the system answers?</p></div>
<div><h3>Revised question</h3><p>When does adding passages improve supported answers at the cost of correct abstentions?</p></div>
</div>

> Make the final report stand on its own. Explain your current question, the comparison you ran and what remains uncertain.

Note:
A change of direction carries no penalty or bonus. A student can move to a different topic entirely. Include earlier observations only if useful in the final argument. If the test set was used to choose changes, describe that limitation and avoid presenting it as untouched. Break at 15:10. See [project grading](../../index.html#project-grading).

---

<!-- .slide: class="outline-slide" id="final" -->

## Today’s discussion

<ol class="outline-topics"><li>Three assignments</li><li>Proposal and progress reports</li><li aria-current="step">Final project submission</li></ol>

<p class="caption">15:25–16:10 · Check a claim, trace a result and review what to submit.</p>

Note:
Period 8. Keep the last several minutes for submission questions. Begin with the same library example, now using the separate held-out split. Tell students to keep the development result on the board for comparison.

---

<!-- .slide: id="held-out" -->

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

## The tie hides two different outcomes

<div class="plot" data-plotly="assets/library-outcomes.json" role="img" aria-label="Synthetic success rates with one versus three passages. Supported answers rise from 22 to 26 of 30, correct abstentions fall from 9 to 5 of 10, and both totals are 31 of 40."></div>

<p class="caption">Synthetic held-out questions · Each label shows successes / questions in that group.</p>

Note:
Read the denominators before the heights. Four additional supported answers offset four fewer correct abstentions. On ten missing-answer questions, each outcome moves the rate by ten percentage points. The aggregate weights the groups by 30 and 10. Notebook E06 recomputes all counts from the authored rows.

---

<!-- .slide: id="mix" -->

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

## What can we say about these 40 questions?

> Both settings succeeded on 31 of 40 held-out questions. With three passages, supported answers rose from 22/30 to 26/30. Correct abstentions fell from 9/10 to 5/10.

**Limit**<br>
Only ten questions lacked an answer. This sample cannot tell us how often real visitors ask such questions.

Note:
This is an example final paragraph using constructed counts. Ask what the librarian needs to decide whether a missed answer or a misleading one is costlier. The held-out comparison does not test the proposed distraction mechanism. A well-analyzed negative or inconclusive result can earn full credit. See [course project](../../index.html#project).

---

<!-- .slide: id="report" -->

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

<!-- .slide: id="rubric" -->

## How the project is graded

| Criterion | Project share | Reader’s check |
| --- | ---: | --- |
| Question and motivation | 20% | What remains uncertain? |
| Experimental design | 25% | Is the comparison fair? |
| Evidence and reproducibility | 25% | Can I trace the reported result? |
| Interpretation and iteration | 20% | What else could explain the failure? |
| Written communication | 10% | Are conclusions and AI use clear? |

<p class="caption">This rubric applies to everyone. The project contributes 45% of the course grade.</p>

Note:
These shares add to 100% of the project grade. Only the final report, code and experiment record are assessed. Iteration can be shown through experiments and analysis in the final submission. It does not depend on following previous feedback. See the [published rubric](../../index.html#project).

---

<!-- .slide: id="record" -->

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

## Explain a decision that AI influenced

> “An assistant suggested counting every answer with a citation as supported. I checked the Sunday example. The cited notice described the wrong desk, so I required the source to match the desk and day.”

Name the material help, your check, what you kept or changed, and why. Attribute reused ideas, code and data.

<p class="caption">Illustrative disclosure · A full prompt transcript is unnecessary.</p>

Note:
This is fictional wording, not a statement to paste into a submission. Students should describe what happened in their own work and verify citations and outputs. The same principle applies to coding, debugging and literature search. See [course policies](../../index.html#policies).

---

<!-- .slide: id="questions" -->

## What is still unclear?

- **My topic changed.** Can a reader understand my current question without either checkpoint?
- **The methods tied.** Which failures and alternative explanations did I check?
- **I reused an assignment.** What new question and comparison can I identify?

> Which of these would change the next hour you spend on your project?

Note:
Reserve time here for open questions. Remind students that they may revise the question freely and sound negative results can receive full credit. Discuss specific submissions privately in office hours. Keep requirements tied to the published policy. See [individual project](../../index.html#project).

---

<!-- .slide: id="submission" -->

## Final submission · December 30, 2026

Submit your **individual work** privately through [eLearning](https://elearning.fudan.edu.cn/) by **23:59 Asia/Shanghai**.

1. **Final report** in the ACL template, up to six pages of main content. References and appendices are unlimited.
2. **Code** for your implementation and analysis.
3. **Concise experiment record** with traceable results and a disclosure of material AI assistance.

No presentation, poster or oral defense is required.

Note:
December 23 is the last class. December 30 is a submission deadline during exam week. Ask students to reopen the files and confirm the submitted versions. The two previous reports are ungraded feedback checkpoints. Only these final materials count. See [project requirements](../../index.html#project) and the [submission checklist](../../docs/lecture-16-final-project.html).

---

<!-- .slide: class="references" id="references" -->

## Materials for the final week

- [Final submission checklist](../../docs/lecture-16-final-project.html) · [Project requirements and rubric](../../index.html#project) · [ACL template](https://www.overleaf.com/latex/templates/association-for-computational-linguistics-acl-conference/jvxskxpnznfj)
- [A1, Parts 4–5](../../assignments/a1-tokenization-and-language-models/README.md) · [A2, Parts 2–4](../../assignments/a2-build-a-small-lm/README.md) · [A3, Sections 2–3](../../assignments/a3-sft-rm-ppo/README.md)
- [Lecture 10, Section 11 · Experiment report](../../docs/lecture-10-data-evaluation.html#11-a-minimum-useful-experiment-report) · [Project guidance](../../docs/project-candidates.html#how-to-choose)
- [Lewis et al. (2020) · Retrieval-Augmented Generation, abstract](https://arxiv.org/abs/2005.11401)

**[Submit on eLearning](https://elearning.fudan.edu.cn/) by December 30, 2026, 23:59 Asia/Shanghai.**

Note:
The assignment links point to public handouts. Lewis et al. is background for the library example. All practice scores and library outcomes are synthetic. End on the checklist if students want to take it away.
