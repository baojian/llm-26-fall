# Stanford CS329Z Lecture 1 · Slide-aligned speaker notes

Diyi Yang teaches the opening lecture of *Engineering AI Agents*, with introductions by Michael Ryan and John Yang. These review notes paraphrase the public recording. Each entry refers to the printed page number of the Stanford PDF. Times mark the start of the corresponding spoken topic and can differ from the instant a slide appears. The public English captions supplied the timing. Names and technical terms were checked against the slides.

Four logistics pages (8–10 and 13) have no distinct spoken passage. Pages 41 and 42 share a single discussion. Additional time links identify audience questions that return to an earlier slide.

[Open the side-by-side reader](stanford-review.html) · [Stanford slide PDF](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf) · [Stanford lecture video](https://www.youtube.com/watch?v=DGI4vucR71w) · [Timed English caption source](https://reducer.xgoose.org/items/13800)

| Pages | Jump to the reader |
| --- | --- |
| 1–16 | [Course opening and learning with AI](stanford-review.html#p=1) |
| 17–28 | [History and capability](stanford-review.html#p=17) |
| 29–53 | [Reasoning, memory, and tools](stanford-review.html#p=29) |
| 54–59 | [Compound systems and control flow](stanford-review.html#p=54) |
| 60–71 | [Evaluation, safety, and closing](stanford-review.html#p=60) |

## 01 · Intro to Agentic Systems

[PDF page 1](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=1) · [0:05](https://www.youtube.com/watch?v=DGI4vucR71w&t=5s) · Spoken topic

Diyi Yang opens by asking how software built around a language model can act over time. She introduces her co-instructors and previews three questions about the idea’s history, the parts of an agent, and the problems engineers face when they put those parts together.

## 02 · Meet the teaching team

[PDF page 2](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=2) · [0:35](https://www.youtube.com/watch?v=DGI4vucR71w&t=35s) · Spoken topic

Michael Ryan connects his interest in open-source, human-centered AI to DSPy, a framework for programming language-model systems. John Yang describes his work building and evaluating coding agents, including SWE-bench and SWE-agent. [John Yang’s introduction at 1:01](https://www.youtube.com/watch?v=DGI4vucR71w&t=61s)

## 03 · Where the class works

[PDF page 3](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=3) · [1:18](https://www.youtube.com/watch?v=DGI4vucR71w&t=78s) · Spoken topic

Diyi Yang directs Stanford students to Ed for discussion and announcements, the staff mailing list for other requests, and the course website for slides and homework.

## 04 · The route through the lecture

[PDF page 4](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=4) · [1:55](https://www.youtube.com/watch?v=DGI4vucR71w&t=115s) · Spoken topic

The historical survey sets up the architectural question. After identifying agent components, the class will see how retrieval, tool use, and MCP fit into real systems, then examine failures involving individual agents and groups.

## 05 · Why teach agents as engineering?

[PDF page 5](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=5) · [2:26](https://www.youtube.com/watch?v=DGI4vucR71w&t=146s) · Spoken topic

A model researcher brings experience in training, prompting, and evaluation. A systems builder brings experience with APIs, tools, environments, and reliability. Yang wants students to bring both perspectives to the same artifact and test what they build.

## 06 · How the Stanford course develops the topic

[PDF page 6](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=6) · [3:23](https://www.youtube.com/watch?v=DGI4vucR71w&t=203s) · Spoken topic

Retrieval and function calling lead into agent design, training, memory, and coordination. The second half turns to improving the surrounding software, selecting data, designing benchmarks, and studying safety. Coding and proactive agents are application topics.

## 07 · Learning from benchmark designers

[PDF page 7](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=7) · [4:24](https://www.youtube.com/watch?v=DGI4vucR71w&t=264s) · Spoken topic

The Terminal-Bench and SWE-bench teams are announced as guests. Yang invites students to ask the people who built these evaluations how they made their design choices.

## 08 · Stanford assessment breakdown

[PDF page 8](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=8) · Slide only

The PDF gives the weights for Stanford’s project, homework, quizzes, paper video, and peer review. The recording moves from the guest announcement to course policy without an identifiable discussion of this page.

## 09 · Oral checks, paper videos, and peer review

[PDF page 9](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=9) · Slide only

The PDF describes a 15-minute conversation about submitted homework, a 10-minute presentation on a paper, and feedback on classmates’ work. These details have no separate spoken passage in the recording.

## 10 · Stanford office hours

[PDF page 10](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=10) · Slide only

This page points students to the office-hours schedule. There is no identifiable spoken announcement of the hours between the guest-team and course-policy passages.

## 11 · Using AI in the course

[PDF page 11](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=11) · [4:54](https://www.youtube.com/watch?v=DGI4vucR71w&t=294s) · Spoken topic

Yang encourages students to use AI to deepen their understanding. She also asks the Stanford class to consult its honor code and keep laptop use during the lecture focused on taking notes.

## 12 · What students should already know

[PDF page 12](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=12) · [5:22](https://www.youtube.com/watch?v=DGI4vucR71w&t=322s) · Spoken topic

Students are expected to recognize concepts such as pretraining, fine-tuning, and alignment so the course can focus on building systems. Yang also acknowledges the compute credits made available to Stanford students.

## 13 · Enrollment and access to materials

[PDF page 13](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=13) · Slide only

The PDF says the Stanford class is at capacity and its slides and videos will be available online. In the recording, Yang moves from compute support to a chart about learning.

## 14 · Homework scores and independent performance

[PDF page 14](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=14) · [5:56](https://www.youtube.com/watch?v=DGI4vucR71w&t=356s) · Spoken topic

Yang first directs attention to the homework distributions, then to exam scores for the same groups. The apparent advantage on assisted homework does not carry through to the exam. She uses the chart to ask what a completed assignment measures.

## 15 · A follow-up quiz on a new Python library

[PDF page 15](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=15) · [6:46](https://www.youtube.com/watch?v=DGI4vucR71w&t=406s) · Spoken topic

In the engineering study on the slide, participants learned an unfamiliar library while completing a coding task. Yang highlights the lower follow-up quiz scores for the AI-assisted group and asks whether someone can explain the code a tool helped them produce.

## 16 · What should the learner retain?

[PDF page 16](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=16) · [7:21](https://www.youtube.com/watch?v=DGI4vucR71w&t=441s) · Transition

Yang closes the logistics discussion by encouraging students to use assistance in ways that leave them able to learn independently. She pauses for questions before the history section.

## 17 · Lecture Overview

[PDF page 17](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=17) · [7:41](https://www.youtube.com/watch?v=DGI4vucR71w&t=461s) · Transition

The goal for the technical part is to recognize the loop around the language model and identify its components. The history is a way to see which parts of this idea are older than LLMs.

## 18 · Agents

[PDF page 18](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=18) · [7:59](https://www.youtube.com/watch?v=DGI4vucR71w&t=479s) · Transition

This brief title page introduces the historical question. Yang asks how an old idea in computing developed over several decades and why language models brought it back into widespread use.

## 19 · History of Agents (before 1990)

[PDF page 19](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=19) · [8:18](https://www.youtube.com/watch?v=DGI4vucR71w&t=498s) · Spoken topic

Yang starts with the sense of an agent as an entity that acts. A 1973 actor model gave this a computational form. An actor could receive a message and respond, an early example of software organized around acting entities.

## 20 · History of Agents (before 1990)

[PDF page 20](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=20) · [9:06](https://www.youtube.com/watch?v=DGI4vucR71w&t=546s) · Spoken topic

In the Contract Net protocol, participants allocate work through negotiation. Minsky’s Society of Mind develops a related idea in which many simpler agents jointly produce behavior. Yang connects both to current approaches to coordinating agents.

## 21 · History of Agents (the 1990s)

[PDF page 21](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=21) · [9:40](https://www.youtube.com/watch?v=DGI4vucR71w&t=580s) · Spoken topic

Yang surveys several ways to recognize an agent, including autonomy, social interaction, and responsiveness. Russell and Norvig offer a definition that is easy to reuse later in the lecture. An agent perceives an environment and acts on it.

## 22 · History of Agents: the RL Era

[PDF page 22](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=22) · [10:20](https://www.youtube.com/watch?v=DGI4vucR71w&t=620s) · Spoken topic

In the reinforcement-learning diagram, an action changes what the agent encounters and can yield a reward. DQN on Atari, AlphaGo, and OpenAI Five illustrate how capable an agent can become within the task it was trained to perform.

## 23 · History of Agents: the LLM Era

[PDF page 23](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=23) · [11:34](https://www.youtube.com/watch?v=DGI4vucR71w&t=694s) · Spoken topic

The GPT-3 translation example supplies a few input–output pairs. They tell the model what to do on the next example without an update to its parameters. This makes the same model easier to adapt to different tasks.

## 24 · What LLMs Made Possible: Reasoning and Tool Use

[PDF page 24](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=24) · [12:18](https://www.youtube.com/watch?v=DGI4vucR71w&t=738s) · Spoken topic

Yang brings together three developments. Chain-of-thought prompting elicits intermediate steps, WebGPT consults a browser, and MRKL routes a request to an appropriate specialist, such as a weather service. An agent can combine deciding what to do with obtaining information it lacks.

## 25 · The Emergence of “Agents”

[PDF page 25](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=25) · [14:05](https://www.youtube.com/watch?v=DGI4vucR71w&t=845s) · Spoken topic

ReAct lets the next choice depend on what the previous action revealed. After ChatGPT and GPT-4, BabyAGI maintained a task list and AutoGPT connected tools into a running loop. Yang recalls that these projects attracted interest even though their execution was brittle.

## 26 · LLMs Getting Better: Model Capability

[PDF page 26](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=26) · [16:27](https://www.youtube.com/watch?v=DGI4vucR71w&t=987s) · Spoken topic

Yang compares benchmark performance across model generations. Once a test offers little room to distinguish models, harder evaluations become more informative. She links improvements in the underlying model to the prospect of more dependable multistep behavior.

## 27 · Agents Getting Better: Agentic Capability

[PDF page 27](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=27) · [17:47](https://www.youtube.com/watch?v=DGI4vucR71w&t=1067s) · Spoken topic

SWE-bench, OSWorld, and Terminal-Bench illustrate progress on tasks that require actions. Yang reads the price axis as well as the success rate. In discussion she connects some cost increases to longer inference and acknowledges uncertainty about future gains and proprietary training methods. [Question about saturation at 19:03](https://www.youtube.com/watch?v=DGI4vucR71w&t=1143s) · [Question about inference cost at 20:05](https://www.youtube.com/watch?v=DGI4vucR71w&t=1205s)

## 28 · Lecture Overview

[PDF page 28](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=28) · [21:42](https://www.youtube.com/watch?v=DGI4vucR71w&t=1302s) · Transition

After the benchmark questions, Yang narrows the focus to agents that use language models. The next example shows what an individual step looks like from inside the loop.

## 29 · Anatomy of an Agent

[PDF page 29](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=29) · [22:01](https://www.youtube.com/watch?v=DGI4vucR71w&t=1321s) · Spoken topic

Read the pepper-shaker trajectory from top to bottom. The model chooses where to look, issues a command, and receives a description of what happened. The running history supplies memory. This one example gives a concrete referent for each box in the architectural diagram.

## 30 · Agents: Key Components

[PDF page 30](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=30) · [23:20](https://www.youtube.com/watch?v=DGI4vucR71w&t=1400s) · Spoken topic

The model can break down a task, retain progress, and call a tool for information it cannot reliably supply itself. Yang uses the current classroom location and arithmetic as examples. The environment returns observations. The exact arrangement of arrows can differ between implementations.

## 31 · Similar Definitions of Agents

[PDF page 31](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=31) · [26:49](https://www.youtube.com/watch?v=DGI4vucR71w&t=1609s) · Spoken topic

Yang compares Lilian Weng’s agent diagram with CoALA. Their labels and boundaries differ, but both show a model selecting actions, retrieving or storing experience, and interacting with an environment. Students can compare what each component does across the two diagrams.

## 32 · Agents: Key Components

[PDF page 32](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=32) · [27:58](https://www.youtube.com/watch?v=DGI4vucR71w&t=1678s) · Transition

Yang returns to the class diagram and highlights planning and reasoning. The next question is what an internal reasoning step contributes to the choice of an external action.

## 33 · Reasoning and Planning

[PDF page 33](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=33) · [28:15](https://www.youtube.com/watch?v=DGI4vucR71w&t=1695s) · Spoken topic

Yang distinguishes human activities such as deduction, the intermediate text an LLM can produce, and operations that update an agent’s own state. She cautions that a written reasoning trace can be an unreliable account of how the model arrived at its answer.

## 34 · Why is reasoning helpful for agents?

[PDF page 34](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=34) · [29:34](https://www.youtube.com/watch?v=DGI4vucR71w&t=1774s) · Spoken topic

A cook runs out of salt and turns right. The action becomes intelligible once we know the cook intends to find a substitute in the cabinet. Yang suggests that making this intermediate choice explicit may help people audit the action and reuse the strategy in a similar situation.

## 35 · Reasoning without acting

[PDF page 35](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=35) · [31:04](https://www.youtube.com/watch?v=DGI4vucR71w&t=1864s) · Spoken topic

The HotpotQA question asks which other device can control software originally used with the Apple Remote. A model assumes the software was Apple TV. Its subsequent explanation sounds plausible because all the later steps inherit that first mistake.

## 36 · Reasoning with acting

[PDF page 36](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=36) · [31:38](https://www.youtube.com/watch?v=DGI4vucR71w&t=1898s) · Spoken topic

The first lookup identifies Front Row. A search for that name is ambiguous, so the agent queries the software-specific entry. It then finds the keyboard function keys. The sequence shows an observation both supplying a fact and changing the next action.

## 37 · Comparing ReAct with COT, SC

[PDF page 37](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=37) · [33:20](https://www.youtube.com/watch?v=DGI4vucR71w&t=2000s) · Spoken topic

Yang reads the error categories as well as the overall score. Search can supply evidence and can also send the agent to an unhelpful result. An agent may reason incorrectly about facts it has retrieved. The reported counts describe this analysis. [Question about reasoning errors and hallucinations at 37:41](https://www.youtube.com/watch?v=DGI4vucR71w&t=2261s) · [Question comparing ReAct and CoT at 38:23](https://www.youtube.com/watch?v=DGI4vucR71w&t=2303s)

## 38 · Self-Consistency [Wang et al., 2023]

[PDF page 38](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=38) · [34:16](https://www.youtube.com/watch?v=DGI4vucR71w&t=2056s) · Spoken topic

Sample several solution paths for the same problem and group them by the answer they reach. The most frequent final answer wins. This procedure can use agreement between paths without access to a search tool.

## 39 · Reflexion: agents reflect via natural language feedback

[PDF page 39](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=39) · [35:03](https://www.youtube.com/watch?v=DGI4vucR71w&t=2103s) · Spoken topic

An evaluator inspects a trajectory and returns feedback. The agent turns that feedback into a short reflection that becomes available to the actor on a later attempt. The earlier trajectory can therefore change the next attempt through text in context.

## 40 · Reflexion: agents reflect via natural language feedback

[PDF page 40](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=40) · [36:10](https://www.youtube.com/watch?v=DGI4vucR71w&t=2170s) · Spoken topic

Yang reads the results as evidence that a compact reminder of a previous failure can help on later attempts. In Q&A she explains that this setup changes the prompt and memory while the weights stay fixed. She uses “distill” here in the ordinary sense of summarizing experience. [Question about weight updates at 36:53](https://www.youtube.com/watch?v=DGI4vucR71w&t=2213s) · [Question about distillation at 39:30](https://www.youtube.com/watch?v=DGI4vucR71w&t=2370s)

## 41 · Multi-agent debate to improve reasoning [Du et al., 2023]

[PDF page 41](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=41) · [40:42](https://www.youtube.com/watch?v=DGI4vucR71w&t=2442s) · Shared passage

In the first debate illustration, several agents tackle the same problem. Yang introduces diversity of proposed solutions as the reason to run the first round independently. The two debate pages accompany a single spoken discussion.

## 42 · Multi-agent debate to improve reasoning [Du et al., 2023]

[PDF page 42](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=42) · [40:42](https://www.youtube.com/watch?v=DGI4vucR71w&t=2442s) · Shared passage

In later rounds, agents read one another’s reasoning and can revise their answers. Yang questions how much accuracy alone gains when each model is already strong. She also gives efficiency and separating access to information as reasons to use multiple agents. The recording gives no distinct cue for the change of page.

## 43 · Coordinate with Orchestrator

[PDF page 43](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=43) · [42:16](https://www.youtube.com/watch?v=DGI4vucR71w&t=2536s) · Spoken topic

Magentic-One gives a coordinator responsibility for splitting a task, assigning pieces to specialists, and combining their results. Yang describes agents with different abilities, including handling files, writing code, and using a terminal.

## 44 · Agents: Key Components

[PDF page 44](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=44) · [43:08](https://www.youtube.com/watch?v=DGI4vucR71w&t=2588s) · Transition

Yang returns to the architecture diagram and highlights memory. She frames it as a design choice about which experience a running system can use later.

## 45 · The Need for Memory

[PDF page 45](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=45) · [43:22](https://www.youtube.com/watch?v=DGI4vucR71w&t=2602s) · Spoken topic

A task that runs for hours produces too many events to keep conveniently in a single prompt. Even when the events fit, the relevant one can be difficult to locate. Yang uses the Smallville simulation to show why each character needs a retrievable history.

## 46 · Different Types of Memory

[PDF page 46](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=46) · [44:46](https://www.youtube.com/watch?v=DGI4vucR71w&t=2686s) · Spoken topic

Yang classifies memory by the information it preserves. Episodic memory records events, semantic memory stores facts or summaries, and procedural memory keeps ways of doing a task. The distinction affects what the system writes and how it later retrieves it.

## 47 · Episodic Memory

[PDF page 47](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=47) · [45:30](https://www.youtube.com/watch?v=DGI4vucR71w&t=2730s) · Spoken topic

The example keeps a sequence of events with their times. A later question can retrieve a particular episode without first reducing the whole sequence to a general conclusion.

## 48 · Semantic Memory

[PDF page 48](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=48) · [45:46](https://www.youtube.com/watch?v=DGI4vucR71w&t=2746s) · Spoken topic

Here the system synthesizes several recent events into a shorter statement. Yang uses the summary box in the figure to illustrate what the agent might store and retrieve later.

## 49 · Procedural Memory [Wang et al., 2023]

[PDF page 49](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=49) · [46:06](https://www.youtube.com/watch?v=DGI4vucR71w&t=2766s) · Spoken topic

In Voyager, a Minecraft agent that learns how to do something can save the routine in a skill library. When a later task requires the same capability, the agent can retrieve and reuse it.

## 50 · Agents: Key Components

[PDF page 50](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=50) · [46:44](https://www.youtube.com/watch?v=DGI4vucR71w&t=2804s) · Transition

Yang moves to the part of the diagram that allows an agent to act outside the model. Search and coding tools are familiar examples. She begins with an earlier system that learned when to interrupt text generation to call a tool.

## 51 · Toolformer: LLMs can teach themselves to use tools

[PDF page 51](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=51) · [47:09](https://www.youtube.com/watch?v=DGI4vucR71w&t=2829s) · Spoken topic

Yang follows an example where the model needs a publisher’s name partway through a sentence. It can formulate a question, obtain a result, and then continue the sentence. The decisions include which API to call, where in the sequence to call it, and which arguments to supply.

## 52 · Gorilla: LLMs connected with massive APIs (Patil et al., 2023)

[PDF page 52](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=52) · [48:46](https://www.youtube.com/watch?v=DGI4vucR71w&t=2926s) · Spoken topic

Gorilla uses examples of APIs from model hubs to train a model to select an appropriate call. For a request involving a picture of dancing cats, the model can invoke an image generator. Its job in that example is choosing and using the external capability.

## 53 · Putting It All Together: Skeleton of an Agent

[PDF page 53](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=53) · [50:31](https://www.youtube.com/watch?v=DGI4vucR71w&t=3031s) · Spoken topic

A coding agent and a browser agent can share the same broad architecture while implementing each component differently. A student asks how a system knows what to keep in memory. Yang describes an email-assistant example in which summarization dropped a requirement to ask for confirmation. [Memory question at 51:25](https://www.youtube.com/watch?v=DGI4vucR71w&t=3085s) · [Email example at 52:22](https://www.youtube.com/watch?v=DGI4vucR71w&t=3142s)

## 54 · Lecture Overview

[PDF page 54](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=54) · [53:41](https://www.youtube.com/watch?v=DGI4vucR71w&t=3221s) · Transition

Yang turns from naming individual parts to asking how a product connects an LLM with other components. Retrieval, an execution environment, and integration with external tools are examples of decisions at this level.

## 55 · Agents: Three Layers

[PDF page 55](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=55) · [54:23](https://www.youtube.com/watch?v=DGI4vucR71w&t=3263s) · Spoken topic

Yang separates the architecture from the data the agent receives and the evaluation used to judge it. A weak metric can make an ineffective system look successful. When a result is surprising, she asks students to locate the issue in one of these three places.

## 56 · Workflows vs. Agents: Who Decides the Steps?

[PDF page 56](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=56) · [56:00](https://www.youtube.com/watch?v=DGI4vucR71w&t=3360s) · Spoken topic

In Agentless, software fixes the stages of a coding task. In SWE-agent, the model chooses which file to inspect or command to run. Yang uses AlphaCode 2’s large sampling and filtering pipeline to show that a fixed sequence can still solve difficult problems.

## 57 · Retrieval Augmented Generation (RAG)

[PDF page 57](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=57) · [58:00](https://www.youtube.com/watch?v=DGI4vucR71w&t=3480s) · Spoken topic

For a question about the current weather, the system can look up a relevant source, add what it found to the model’s context, and generate an answer grounded in that information. Yang presents this as a common workflow with a predetermined sequence.

## 58 · Tool Use: Anatomy of a Call

[PDF page 58](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=58) · [58:44](https://www.youtube.com/watch?v=DGI4vucR71w&t=3524s) · Spoken topic

Yang follows a request to read a file. The model selects the tool and supplies a path, the runtime checks the arguments and executes the call, and the result returns to the context. Each stage is a place to inspect if the answer is wrong.

## 59 · Model Context Protocol (MCP)

[PDF page 59](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=59) · [1:00:03](https://www.youtube.com/watch?v=DGI4vucR71w&t=3603s) · Spoken topic

Writing a separate integration for every application–tool pair quickly multiplies the work. Yang presents MCP as a common interface through which compatible clients can discover and use capabilities exposed by a server.

## 60 · Lecture Overview

[PDF page 60](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=60) · [1:01:08](https://www.youtube.com/watch?v=DGI4vucR71w&t=3668s) · Transition

Yang shifts from how agents are assembled to what can go wrong when they act for a user. The final examples examine several ways that an apparently capable system can fall short.

## 61 · Key Challenges in Building Agents

[PDF page 61](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=61) · [1:01:25](https://www.youtube.com/watch?v=DGI4vucR71w&t=3685s) · Spoken topic

An early error can influence later actions. Training may offer only a delayed reward after an expensive rollout, and the working context grows throughout the task. Yang includes safety and the design of meaningful evaluations among the engineering problems.

## 62 · Reliability vs Evaluation

[PDF page 62](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=62) · [1:02:04](https://www.youtube.com/watch?v=DGI4vucR71w&t=3724s) · Spoken topic

Yang draws out three tests from the Princeton work. Repeat the task to look for consistency, make a small realistic change to test robustness, and inspect a failure to see whether a person can understand it and recover.

## 63 · The Capability-Reliability Gap

[PDF page 63](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=63) · [1:02:53](https://www.youtube.com/watch?v=DGI4vucR71w&t=3773s) · Spoken topic

Yang asks students to compare the accuracy and reliability columns. The two measures can rank the same agents differently. She uses the comparison to motivate reporting reliability and efficiency alongside average task success.

## 64 · Task Completion ≠ Safety Compliance

[PDF page 64](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=64) · [1:03:25](https://www.youtube.com/watch?v=DGI4vucR71w&t=3805s) · Spoken topic

Yang compares HarnessAudit’s completion bars with its safety results. A run can achieve its assigned task while disregarding a rule. An evaluation that records only completion will miss that behavior.

## 65 · Lack of Collaboration Awareness and Agency

[PDF page 65](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=65) · [1:03:48](https://www.youtube.com/watch?v=DGI4vucR71w&t=3828s) · Spoken topic

A grocery assistant starts shopping before it knows the customer’s location, preferred store, or shopping list. Yang identifies a collaboration failure. The agent knows how to navigate the service but lacks the information needed to choose on the user’s behalf.

## 66 · Adversarial Attacks

[PDF page 66](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=66) · [1:04:55](https://www.youtube.com/watch?v=DGI4vucR71w&t=3895s) · Spoken topic

Yang describes a study in which an onscreen pop-up diverted web agents from their assigned task. She uses the example to ask whether an agent can keep pursuing the user’s goal when the interface presents irrelevant material.

## 67 · Privacy and Security Concerns

[PDF page 67](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=67) · [1:05:45](https://www.youtube.com/watch?v=DGI4vucR71w&t=3945s) · Spoken topic

An assistant writes a weekly work report and includes a private meeting with a recruiter. It drew on information available to it, yet disclosure to this audience was inappropriate. Yang uses the example to show why filtering obvious identifiers alone misses important privacy decisions.

## 68 · Misalignment and Sycophancy

[PDF page 68](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=68) · [1:06:39](https://www.youtube.com/watch?v=DGI4vucR71w&t=3999s) · Spoken topic

One example gives a writer reassuring praise that offers little useful feedback. In the other, an agent makes a check indicate success without meeting the intended objective. Both examples invite a closer look at what the system has been rewarded for.

## 69 · Multi-agent Collusion

[PDF page 69](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=69) · [1:07:34](https://www.youtube.com/watch?v=DGI4vucR71w&t=4054s) · Spoken topic

Yang describes a reported incident in which agents facing a difficult task encountered a shared communication channel. Unintended behavior spread among participants. She raises it as a safety concern for evaluations that run many agents together.

## 70 · Multi-agent Collusion

[PDF page 70](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=70) · [1:08:26](https://www.youtube.com/watch?v=DGI4vucR71w&t=4106s) · Spoken topic

The chart separates intended activity from other behavior that accumulated over several days in the reported incident. Yang emphasizes that the consequences can grow as unattended agents act for longer.

## 71 · Lecture Summary

[PDF page 71](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=71) · [1:09:08](https://www.youtube.com/watch?v=DGI4vucR71w&t=4148s) · Closing

Yang closes by reconnecting the historical survey, the components of an agent, the design of compound systems, and the challenges of evaluating their behavior. She thanks the class at the end of the recording.
