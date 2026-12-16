# Stanford CS329Z Lecture 2 · LLMs for Builders

Michael Ryan teaches this lecture. These notes cover original PDF pages 149–176, beginning with *LLMs for Agents*. The times mark the corresponding spoken topic in the recording. Page 176 pairs Stanford’s printed RAG announcement with Ryan’s closing thanks.

[Open the side-by-side reader](stanford-review.html?lecture=2#p=149) · [Stanford slide PDF](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf#page=149) · [Stanford lecture video](https://www.youtube.com/watch?v=Vr1NzH8bT44) · [Timed English captions](https://reducer.xgoose.org/items/13857)

| Pages | Jump to the reader |
| --- | --- |
| 149–159 | [LLM core and structured I/O](stanford-review.html?lecture=2#p=149) |
| 160–173 | [Context engineering and recursive language models](stanford-review.html?lecture=2#p=160) |
| 174–176 | [Stanford lecture recap and closing](stanford-review.html?lecture=2#p=174) |

## 149 · LLMs for Agents

[PDF page 149](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf#page=149) · [1:04:58](https://www.youtube.com/watch?v=Vr1NzH8bT44&t=3898s) · Spoken topic

Ryan returns to the agent architecture from Lecture 1. The final part of his lecture asks two questions about the model inside that architecture. What form must its output take for the next component to use it, and what information should it receive on its next turn?

## 150 · Agents: Key Components

[PDF page 150](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf#page=150) · [1:05:10](https://www.youtube.com/watch?v=Vr1NzH8bT44&t=3910s) · Spoken topic

Point to the red outline around the model. Yang’s earlier diagram shows the surrounding system, while Ryan uses the same diagram to focus on the boundary of one component. An observation enters the core and the resulting decision has to travel back into the system.

## 151 · Structured I/O

[PDF page 151](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf#page=151) · [1:05:24](https://www.youtube.com/watch?v=Vr1NzH8bT44&t=3924s) · Spoken topic

Ryan introduces structured input and output as the first design problem. A student reading a model’s answer can interpret an informal description. A program needs to know where each value is and what kind of value to expect.

## 152 · Motivating Structured I/O

[PDF page 152](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf#page=152) · [1:05:28](https://www.youtube.com/watch?v=Vr1NzH8bT44&t=3928s) · Spoken topic

Read the picture from left to right. Once several components exchange messages, each boundary becomes a design decision. A calculator may expect two numbers, for example. The caller and the receiving component must agree on how those numbers will be represented.

[Berkeley AI Research, The Shift from Models to Compound AI Systems](https://bair.berkeley.edu/blog/2024/02/18/compound-ai-systems/)

## 153 · Constrained Decoding

[PDF page 153](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf#page=153) · [1:05:41](https://www.youtube.com/watch?v=Vr1NzH8bT44&t=3941s) · Spoken topic

Ryan uses a JSON object with a required summary field. The braces and field name are fixed. Other parts, such as the summary text, still depend on what the model predicts. The finite-state machine records which continuations are valid at the current position.

[Zheng et al., SGLang](https://arxiv.org/abs/2312.07104)

## 154 · Constrained Decoding

[PDF page 154](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf#page=154) · [1:06:44](https://www.youtube.com/watch?v=Vr1NzH8bT44&t=4004s) · Spoken topic

The lecture moves from format to speed. When the next part of a string is already determined, the runtime can avoid repeated model decisions. Read the vertical axis as normalized throughput. The figure compares complete serving systems, so it does not isolate the contribution of constrained decoding alone.

[Zheng et al., SGLang](https://arxiv.org/abs/2312.07104)

## 155 · DSPy Signatures

[PDF page 155](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf#page=155) · [1:07:00](https://www.youtube.com/watch?v=Vr1NzH8bT44&t=4020s) · Spoken topic

Ryan’s example turns Sarah’s request to meet on Thursday into a name, an email address and an intent. Read the declaration from the input field to the three output fields. The email can be absent, and intent is restricted to the three labels shown. The example code assumes DSPy and typing.Literal are imported.

[DSPy, Signatures](https://dspy.ai/learn/programming/signatures/)

## 156 · DSPy Signatures: Peek inside

[PDF page 156](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf#page=156) · [1:07:42](https://www.youtube.com/watch?v=Vr1NzH8bT44&t=4062s) · Spoken topic

Ryan opens the prompt behind the signature. The adapter describes the fields to the model and asks for them in an expected order, with markers that the parser recognizes. The declared signature, the instructions it produces and any decoder-level constraint are distinct parts of the implementation.

[DSPy, Signatures](https://dspy.ai/learn/programming/signatures/)

## 157 · Constrain the Model: Classifiers

[PDF page 157](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf#page=157) · [1:08:00](https://www.youtube.com/watch?v=Vr1NzH8bT44&t=4080s) · Spoken topic

Here the output space is small and known in advance. Ryan describes training a classifier on top of embeddings. The downstream component can read the scores of the allowed labels directly. Sentiment is his simple example of a language model serving as one component of a larger system.

[Jay Alammar, A Visual Guide to Using BERT for the First Time](https://jalammar.github.io/a-visual-guide-to-using-bert-for-the-first-time/)

## 158 · Constrain the Model: System One Models

[PDF page 158](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf#page=158) · [1:08:22](https://www.youtube.com/watch?v=Vr1NzH8bT44&t=4102s) · Spoken topic

Ryan uses an open research example to illustrate what he calls System One models. A game state and possible actions have separate representations. Their dot products score how well each action fits. The set of options can change from one decision to the next, including when the options are tools.

[Contrastive action models, project page](https://contrastive-lm.notion.site/)

## 159 · Example: Tool Calling

[PDF page 159](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf#page=159) · [1:09:33](https://www.youtube.com/watch?v=Vr1NzH8bT44&t=4173s) · Spoken topic

Ryan returns to Toolformer. Each marked span has a tool name, an argument and a place for the result. A reader can often infer what a malformed request was supposed to mean. The runtime needs a parseable call before it can invoke the calculator or lookup tool.

[Schick et al., Toolformer](https://arxiv.org/abs/2302.04761)

## 160 · Context Engineering

[PDF page 160](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf#page=160) · [1:10:16](https://www.youtube.com/watch?v=Vr1NzH8bT44&t=4216s) · Spoken topic

Ryan shifts from the format of a model’s output to the information supplied as input. A tool result, a new message or a retrieved document can all change the next decision. The system has to decide what to carry forward.

## 161 · Prompt engineering vs. context engineering

[PDF page 161](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf#page=161) · [1:10:20](https://www.youtube.com/watch?v=Vr1NzH8bT44&t=4220s) · Spoken topic

On the left, a system message and a user message are sufficient to frame one response. On the right, the agent has access to more information than it can use at once. Ryan draws attention to the selection step and to the fact that tool results can become inputs on a later turn.

[Anthropic, Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)

## 162 · What goes in the context of an agent?

[PDF page 162](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf#page=162) · [1:10:58](https://www.youtube.com/watch?v=Vr1NzH8bT44&t=4258s) · Spoken topic

Ryan names five possible inputs. Use the email assistant to distinguish a standing instruction, a past preference and a fresh observation. Each can influence the next response, but they have different roles. The assistant needs a policy for selecting and organizing them.

[Anthropic, Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)

## 163 · Why not just put everything? Context Rot

[PDF page 163](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf#page=163) · [1:11:32](https://www.youtube.com/watch?v=Vr1NzH8bT44&t=4292s) · Spoken topic

Ryan uses OOLONG to explain the difference between retrieving a single fact and aggregating evidence across many records. One matching article cannot answer which month had more. The model must repeatedly make the right classification and preserve the counts across the whole input.

[Bertsch et al., OOLONG](https://arxiv.org/abs/2511.02817)

## 164 · Why not just put everything? Context Rot

[PDF page 164](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf#page=164) · [1:12:12](https://www.youtube.com/watch?v=Vr1NzH8bT44&t=4332s) · Spoken topic

Ryan now reads the actual OOLONG curves. The horizontal axis is context length, and the vertical axis is the task score. Several models struggle as more material must be processed. A supported window size says how much text can be supplied. It does not establish how accurately a model can use all of it.

[Bertsch et al., OOLONG](https://arxiv.org/abs/2511.02817)

## 165 · There is no one way to build the context, this will be something you experiment with in HW1.

[PDF page 165](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf#page=165) · [1:12:45](https://www.youtube.com/watch?v=Vr1NzH8bT44&t=4365s) · Spoken topic

HW1 is a reference to Stanford’s agent assignment. Ryan describes context construction as an engineering choice that students can test. He next considers excess tools, retrieval, prefix reuse and evaluation. No Fudan assignment is introduced on this slide.

## 166 · Avoid bloat

[PDF page 166](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf#page=166) · [1:12:56](https://www.youtube.com/watch?v=Vr1NzH8bT44&t=4376s) · Spoken topic

Ryan uses Pi’s deliberately small tool set to ask whether a longer list would help. Read across one model group in the figure. The same model runs under several harnesses. The experiment compares whole harnesses, so the chart alone cannot assign a difference in success to the number of tools.

[Arena, The Coding Agent Harness Tax](https://arena.ai/blog/coding-agents-harness-tax)

## 167 · Avoid bloat

[PDF page 167](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf#page=167) · [1:13:39](https://www.youtube.com/watch?v=Vr1NzH8bT44&t=4419s) · Spoken topic

Ryan gives retrieval as a second way to control context size. Keep the larger collection available outside the prompt, use the current request to find candidate records, and include the useful ones in this turn. A later question may select a different subset.

[NVIDIA, Build a RAG Agent with NVIDIA Nemotron](https://developer.nvidia.com/blog/build-a-rag-agent-with-nvidia-nemotron/)

## 168 · Add sequentially

[PDF page 168](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf#page=168) · [1:13:58](https://www.youtube.com/watch?v=Vr1NzH8bT44&t=4438s) · Spoken topic

Ryan ties input ordering to the transformer’s key–value cache. In a causal model, appending text leaves the prefix intact. If a matching cache is available, the runtime can reuse the stored keys and values for those tokens and compute the new suffix.

## 169 · Add sequentially

[PDF page 169](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf#page=169) · [1:14:24](https://www.youtube.com/watch?v=Vr1NzH8bT44&t=4464s) · Spoken topic

Ryan inserts a word at the front of the same sequence. The old tokens now occupy different positions and attend to a different past. Apply that idea to an agent that inserts a newly attached document at the start of every turn. Reusing the old prefix becomes impossible from the point of the edit.

## 170 · Evaluate context choices empirically

[PDF page 170](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf#page=170) · [1:14:43](https://www.youtube.com/watch?v=Vr1NzH8bT44&t=4483s) · Spoken topic

Ryan uses the Toolformer comparison to illustrate an ablation. For a context policy, one might compare two ways of formatting the same evidence, such as Markdown and YAML, on the same examples. The curves shown measure tool access. They do not measure which of those formats is better.

[Schick et al., Toolformer](https://arxiv.org/abs/2302.04761)

## 171 · Compaction

[PDF page 171](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf#page=171) · [1:15:12](https://www.youtube.com/watch?v=Vr1NzH8bT44&t=4512s) · Spoken topic

When the context gets long, a compact summary must determine what survives. Keeping everything leaves little room for the next turn. Ryan revisits Yang’s reported email example, in which the summary dropped a requirement for user confirmation. Ask students to identify the exact instruction that the next model call still needs.

[Anthropic, Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)

## 172 · Different Philosophy: Recursive LMs (RLMs)

[PDF page 172](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf#page=172) · [1:16:00](https://www.youtube.com/watch?v=Vr1NzH8bT44&t=4560s) · Spoken topic

Ryan describes an alternative way to handle a long input. The root model can use a code environment to inspect or split material that stays outside its immediate prompt. It can delegate a question about a selected piece to another model call and use that answer in the final aggregation.

[Zhang, Kraska and Khattab, Recursive Language Models](https://arxiv.org/abs/2512.24601)

## 173 · Recursive LMs (RLMs)

[PDF page 173](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf#page=173) · [1:17:11](https://www.youtube.com/watch?v=Vr1NzH8bT44&t=4631s) · Spoken topic

Ryan returns to the same long-context benchmark to show what changed when the system could inspect the input recursively. Compare the two GPT-5-mini rows first. Its score rises from 23.2% to 51.1% on this task. The chart reports one dataset configuration and does not establish the same gain for other tasks.

[Alex Zhang, Recursive Language Models](https://alexzhang13.github.io/blog/2025/rlm/)

## 174 · Summary

[PDF page 174](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf#page=174) · [1:17:24](https://www.youtube.com/watch?v=Vr1NzH8bT44&t=4644s) · Spoken topic

Ryan closes the agent-specific section and begins the recap of his full class. These two questions let the Fudan audience return to the two design decisions developed in this excerpt.

## 175 · Summary

[PDF page 175](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf#page=175) · [1:17:27](https://www.youtube.com/watch?v=Vr1NzH8bT44&t=4647s) · Spoken topic

Ryan reviews all five topics in the Stanford class. The first four are the background covered on pages 1–148 there. The Fudan excerpt begins with the fifth. Reconnect that last topic to the concrete decisions about which outputs a tool can parse and which evidence a model should receive.

## 176 · See you on Wednesday for RAG!

[PDF page 176](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf#page=176) · [1:17:45](https://www.youtube.com/watch?v=Vr1NzH8bT44&t=4665s) · Closing remarks

The RAG announcement is printed on the Stanford slide. The recording closes with Ryan thanking the audience.
