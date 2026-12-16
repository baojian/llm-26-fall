<!-- .slide: class="title-slide" id="title" data-stanford-page="1" -->

<p class="eyebrow">CS40008.01 · Lecture 13 · December 2, 2026</p>

# Intro to Agentic Systems

<p class="byline">Baojian Zhou<br>Fudan University · NLP and LLMs</p>

<p class="source"><a href="https://web.stanford.edu/class/cs329z/slides/lecture01.pdf">Diyi Yang · Stanford CS329Z</a></p>

Note:
假设你让课程助手提前一天提醒你交作业。它打开作业说明，看到原定周三截止，又发现老师发了一条延期通知。助手点开通知，确认这次作业改到周五晚上八点，就把提醒设在周四晚上八点。等日历返回“提醒已创建”，它才告诉你办好了。大家想一想，哪条信息让助手改了计划？它又是怎么知道提醒真的设好了？

---

<!-- .slide: class="outline-slide" id="outline-history" data-stanford-page="17" -->

## Lecture Overview

<ul class="outline-topics lecture-contents">
  <li aria-current="step"><a href="#agents-before-llms">History of Agents</a></li>
  <li><a href="#architecture-household-task">Agent Architectures and Compound AI Systems</a></li>
  <li><a href="#builders-components">Structured I/O and Context Engineering</a></li>
  <li><a href="#challenges-overview">Key Challenges of LLM Agents</a></li>
  <li><a href="#rag-why-retrieval">RAG + Agents</a></li>
</ul>

Note:
先用提醒交作业的例子记住三个问题。助手能看到什么？它能做什么？谁告诉它做成功了？我们先看这些问题在智能体历史上是怎样出现的，再看架构和复合系统如何分工。第三部分看程序怎样读懂模型的输出，以及下一轮该让模型看到哪些信息。第四部分讨论怎样检查智能体办事是否可靠、安全。最后用 RAG + Agents 把这些问题放在一起。手头的资料不够时，智能体该查什么，什么时候可以停？

---

<!-- .slide: class="history-page" id="agents-before-llms" data-stanford-page="18" -->

## Agents

<figure class="source-art">
  <a href="assets/stanford-history/source-18.svg">
    <img src="assets/stanford-history/source-18.svg" alt="Robot, action-space landscape, coding assistants, and a task interface from the opening collage.">
  </a>
</figure>

Note:
先看左边的机器人。它能通过摄像头看到桌面，还能伸手把东西拿起来。再看右边的任务界面。一个软件助手如果能读到任务清单、更新一项任务，并看到更新结果，也有自己的观察和动作。以后遇到一个叫作 agent 的产品，我们就用这两个问题来认识它。

---

<!-- .slide: class="history-page" id="history-actors" data-stanford-page="19" -->

## History of Agents (before 1990)

The Latin *agens* means “one who acts.” In the **Actor model**, the parts of a program communicate by sending messages.

<div class="history-explainer">
  <img class="history-flow" src="assets/actor-cell.svg" alt="A caller sends Store 4 to a cell holding 3. The cell now holds 4. The caller asks for the value, and the cell sends 4 back.">
  <figure>
    <a href="https://ijcai.org/proceedings/1973/0031.pdf"><img src="assets/stanford-history/actor-paper.png" alt="Title, authors, and abstract of the original Actor paper. Open the paper."></a>
    <figcaption>Hewitt, Bishop &amp; Steiger (1973)<br><a href="https://ijcai.org/proceedings/1973/0031.pdf#page=5">The cell example on p. 239</a></figcaption>
  </figure>
</div>

Note:
看左边这张图。假设有个小程序只负责记住一个数，论文里叫它 cell。它原来存着 3。另一个程序想把它改成 4，就发一条消息说“存个 4”。谁动手改这个数？是收到消息的 cell 自己改。过一会儿，对方又问“你现在存着几？”这次箭头往回走，cell 发回 4。像这样，程序可以拆成许多能收发消息的小单元，每个单元就是一个 actor。它还可以创建新的 actor，把一部分工作交给它们。几个 actor 可以同时做各自的事，需要配合时就给对方发消息。

---

<!-- .slide: class="history-page" id="history-coordination" data-stanford-page="20" -->

## History of Agents (before 1990)

**Contract Net (1980).** Who should check the assignment deadline?

<div class="history-explainer contract-example">
  <img class="history-flow" src="assets/contract-net-messages.svg" alt="The manager asks A and B for the deadline. A offers the syllabus, B offers the latest notice. The manager awards the task to B, who reports Friday at 8 pm with a link.">
  <div class="history-readings">
    <figure>
      <a href="https://reidgsmith.com/The_Contract_Net_Protocol_Dec-1980.pdf"><img src="assets/stanford-history/contract-net.png" alt="Open Reid G. Smith’s original Contract Net paper."></a>
      <figcaption>Reid G. Smith (1980)</figcaption>
    </figure>
    <figure class="history-book">
      <img src="assets/stanford-history/society-of-mind.jpg" alt="Cover of Marvin Minsky’s The Society of Mind.">
      <figcaption><strong>The Society of Mind (1986)</strong><br>Minsky asked how groups of simple agents could produce complex behavior.</figcaption>
    </figure>
  </div>
</div>

<p class="history-followup"><a href="https://arxiv.org/pdf/2601.08815">Agent Contracts (2026)</a> adds tool budgets, time limits, and criteria for success.</p>

Note:
课程助手想确认作业哪天交。它发出任务，甲说“我有课程大纲”，乙说“我能查老师最新的延期通知”。这就是投标。助手选了乙，乙去查，回报“周五晚上八点”，并附上出处。发任务、投标、选人、交结果，这就是合同网。明斯基的《心智社会》则问，各自只会做一件小事的部件，怎样配合出复杂行为？2026 年的《Agent Contracts》又给分工加上了明确约定，例如总共只能查两次，乙再找人帮忙，也得共用这两次。

---

<!-- .slide: class="history-page" id="history-definitions" data-stanford-page="21" -->

## History of Agents (the 1990s)

<figure class="source-art">
  <a href="assets/stanford-history/source-21.svg">
    <img src="assets/stanford-history/source-21.svg" alt="Three 1990s sources connect autonomous agents, social ability and reactivity, and perception through sensors and action through actuators.">
  </a>
</figure>

Note:
这页的三本著作和论文从不同角度解释“智能体”。看中间的说法，它能自己行动、和别的智能体合作、对变化作出反应，还能主动发起行动。按右边课本的定义，传感器接收环境信息，执行器把动作送回环境。扫地机器人碰到椅腿，转弯继续走，就是一个来回。

---

<!-- .slide: class="history-page" id="history-reinforcement-learning" data-stanford-page="22" -->

## History of Agents: the RL Era

<figure class="source-art">
  <a href="assets/stanford-history/source-22.svg">
    <img src="assets/stanford-history/source-22.svg" alt="The state, action, and reward loop beside AlphaGo, OpenAI Five, and the DQN architecture for Atari.">
  </a>
</figure>

<p class="caption"><a href="https://research.google/blog/from-pixels-to-actions-human-level-control-through-deep-reinforcement-learning/" target="_blank" rel="noopener noreferrer">Watch DQN play Atari Breakout (DeepMind)</a></p>

Note:
沿左边的箭头走一圈。智能体选一个动作，环境返回新的状态和奖励。右边的 DQN 玩雅达利游戏，输入是屏幕画面，输出是各个手柄动作的价值。现在让开一步也许拿不到分，却可能让后面整局得分更高，这正是它要学的选择。

---

<!-- .slide: class="history-page" id="history-in-context-learning" data-stanford-page="23" -->

## History of Agents: the LLM Era

<figure class="source-art">
  <a href="assets/stanford-history/source-23.svg">
    <img src="assets/stanford-history/source-23.svg" alt="Transformer encoder and decoder beside GPT-3 in-context translation, with the task description, examples, and prompt labeled.">
  </a>
</figure>

Note:
看右边的翻译提示。先写“把英语译成法语”，再给几对例子，最后只留下 cheese 和一个箭头，模型就接着做翻译。它在这一次输入里读懂了任务和答案的样子，模型参数没有更新。这就是上下文学习。后面讲 ReAct 时，我们会把几轮观察和动作写成例子，让同一个模型照着示范选下一步。

---

<!-- .slide: class="history-page" id="history-reasoning-and-tools" data-stanford-page="24" -->

## What LLMs Made Possible: Reasoning and Tool Use

<figure class="source-art">
  <a href="assets/stanford-history/source-24.svg">
    <img src="assets/stanford-history/source-24.svg" alt="Chain-of-thought arithmetic, WebGPT browser grounding, and the MRKL routing example.">
  </a>
</figure>

Note:
这页把三种能力放在一起。左图上半部分用网球题示范怎么算，下半部分绿色的回答算的是食堂的苹果。23 个苹果用掉 20 个，再买 6 个，还剩 9 个。中间的 WebGPT 可以先浏览网页，再根据查到的资料回答。右边的 MRKL 会把请求送给适合的模块，比如计算器。三者合起来，智能体既可以先想一步，也可以发现自己还缺一条外部信息。

---

<!-- .slide: class="history-page" id="history-early-language-agents" data-stanford-page="25" -->

## The Emergence of “Agents”

<figure class="source-art">
  <a href="assets/stanford-history/source-25.svg">
    <img src="assets/stanford-history/source-25.svg" alt="Timeline of ReAct, ChatGPT, GPT-4, BabyAGI, and AutoGPT, with the original dates and illustrations.">
  </a>
</figure>

Note:
沿时间线从左向右看。2022 年的 ReAct 已经把推理、行动和观察接成一圈。ChatGPT、GPT-4 之后，BabyAGI 把新任务放回待办列表，AutoGPT 把模型和工具接进可以重复运行的程序。注意这里的变化，上一步得到的结果，成了下一步选择的依据。

---

<!-- .slide: class="history-page" id="history-model-capability" data-stanford-page="26" -->

## LLMs Getting Better: Model Capability

<figure class="source-art">
  <a href="assets/stanford-history/source-26.svg">
    <img src="assets/stanford-history/source-26.svg" alt="Epoch AI benchmark curves for successive model generations, including different improvement rates.">
  </a>
</figure>

Note:
看左半边的 MMLU 曲线，沿着同一种颜色比较几代模型。同一批题上分数升高，说明模型在这项测试上进步了。再看右半边，新加入的测试起点不同、难度也不同。读这种图时，先固定一项测试，再谈分数涨了多少。

---

<!-- .slide: class="history-page" id="history-agent-capability" data-stanford-page="27" -->

## Agents Getting Better: Agentic Capability

<figure class="source-art">
  <a href="assets/stanford-history/source-27.svg">
    <img src="assets/stanford-history/source-27.svg" alt="Cost and task performance in SWE-bench Verified, OSWorld, and Terminal-Bench.">
  </a>
</figure>

Note:
左图的纵轴是开源软件问题的解决率，衡量的是系统能不能交出可用的修复。右边的桌面操作和终端任务还画出了花费。同一张图上，如果两个点完成率接近，可以再比一比谁花的 API 费用少。模型的答题成绩和整个智能体办事的成绩，需要分别测量。

---

<!-- .slide: class="outline-slide" id="history-to-architecture" data-stanford-page="28" -->

## Lecture Overview

<ul class="outline-topics lecture-contents">
  <li><a href="#agents-before-llms">History of Agents</a></li>
  <li aria-current="step"><a href="#architecture-household-task">Agent Architectures and Compound AI Systems</a></li>
  <li><a href="#builders-components">Structured I/O and Context Engineering</a></li>
  <li><a href="#challenges-overview">Key Challenges of LLM Agents</a></li>
  <li><a href="#rag-why-retrieval">RAG + Agents</a></li>
</ul>

Note:
接下来把一个智能体拆开看。厨房里的任务很具体，要找到胡椒瓶，把它放进抽屉。我们会先顺着这条记录找出规划、记忆、工具和环境，再看几种部件怎样搭成一个能工作的系统。

---

<!-- .slide: class="architecture-page" id="architecture-household-task" data-stanford-page="29" -->

## Anatomy of an Agent

<div class="original-anatomy">
  <figure>
    <a href="assets/stanford-architecture/pepper-shaker-trace.png"><img src="assets/stanford-architecture/pepper-shaker-trace.png" alt="Original ReAct trace. Think steps plan the search. The agent locates the pepper shaker, takes it, opens drawer 1, and puts it inside."></a>
    <figcaption>(ReAct: Yao et al., 2022)</figcaption>
  </figure>
  <dl>
    <dt>the model</dt><dd>→ <strong>LLM Core</strong></dd>
    <dt>Think[…]</dt><dd>→ <strong>Planning &amp; Reasoning</strong></dd>
    <dt>traces so far</dt><dd>→ <strong>Memory</strong></dd>
    <dt>Act:</dt><dd>→ <strong>Tools</strong></dd>
    <dt>Obs:</dt><dd>→ <strong>Environment</strong></dd>
  </dl>
</div>

Note:
左边记录了 ReAct 在文字模拟的厨房里怎样完成任务。目标是把胡椒瓶放进抽屉，在 3 号台面找到瓶子以后，还要拿起它、打开 1 号抽屉、再放进去。对照右边五行来看，作决定的是语言模型，Think 是打算，走过的记录可以当记忆，Act 是交给工具的动作，Obs 是环境返回的结果。读到“找到瓶子”时，任务其实才做了一半。

[Yao et al., ReAct](https://arxiv.org/abs/2210.03629)

---

<!-- .slide: class="architecture-page" id="architecture-components" data-stanford-page="30" -->

## Agents: Key Components

<figure class="source-art">
  <a href="assets/stanford-architecture/source-30.svg">
    <img src="assets/stanford-architecture/source-30.svg" alt="Planning and memory feed the LLM core. It uses tools and takes actions, and the external environment returns observations.">
  </a>
</figure>

Note:
顺着图走一圈。模型根据目标和已有记忆决定先检查台面，工具把这个决定变成可执行的动作，厨房环境再把观察送回来。假如反馈是“抽屉还关着”，下一步就可以先开抽屉。判断系统是否形成了反馈循环，就看这条返回的信息能不能改变下一次选择。

---

<!-- .slide: class="architecture-page" id="architecture-frameworks" data-stanford-page="31" -->

## Similar Definitions of Agents

<figure class="source-art">
  <a href="assets/stanford-architecture/source-31.svg">
    <img src="assets/stanford-architecture/source-31.svg" alt="Weng’s architecture, with memory, planning, tools and action, alongside CoALA’s reasoning, retrieval, learning, and environment.">
  </a>
</figure>

Note:
左右是同一个问题的两种画法。左图把规划、记忆和工具放在模型周围，右边的 CoALA 还把“读记忆、写经验、对外行动”分别画出来。比如记住“瓶子在 3 号台面”改变的是内部记录，真正把瓶子拿起来才会改变厨房。沿着这两个动作，就能在两张图里找到相同的分工。

[Lilian Weng, LLM Powered Autonomous Agents](https://lilianweng.github.io/posts/2023-06-23-agent/) · [Sumers et al., CoALA](https://arxiv.org/abs/2309.02427)

---

<!-- .slide: class="architecture-page" id="architecture-planning" data-stanford-page="32" -->

## Agents: Key Components

<figure class="source-art">
  <a href="assets/stanford-architecture/source-32.svg">
    <img src="assets/stanford-architecture/source-32.svg" alt="The agent architecture with a red frame around Planning &amp; Reasoning.">
  </a>
</figure>

Note:
这次只看红框里的“规划与推理”。目标还是把瓶子放进抽屉，规划把它拆成找到、拿起、放好几个步骤。推理决定这些步骤怎么接起来。如果观察说还没拿到瓶子，就得先处理这件事，后面的“放进去”才做得成。

---

<!-- .slide: class="architecture-page" id="architecture-meaning-of-reasoning" data-stanford-page="33" -->

## Reasoning and Planning

<div class="original-reasoning">
  <ul>
    <li><em>For humans:</em> mental processes such as deduction, analogy and planning</li>
    <li><em>For LLMs:</em> intermediate generations that imitate various (but not all) human mental processes</li>
    <li><em>For agents:</em> internal actions that update the agent’s own state</li>
  </ul>
<figure class="original-reasoning-graphic">
  <a href="assets/stanford-architecture/source-33.svg">
    <img src="assets/stanford-architecture/source-33.svg" alt="A robot sends an action to the world and receives an observation. StrategyQA and Date Understanding show intermediate reasoning.">
  </a>
</figure>
</div>

Note:
人会做演绎、打比方，也会提前规划。对语言模型，我们能直接看到的是它写出的中间步骤。右下两题，一题先比较梨和水的密度，再判断浮沉，另一题先算音乐会延期后的日期，再往前推十天。对智能体，这些推算可以改变下一步打算。真正向环境发出动作时，才走上面那条 Action 箭头。

---

<!-- .slide: class="architecture-page" id="architecture-cooking" data-stanford-page="34" -->

## Why is reasoning helpful for agents?

<figure class="source-art">
  <a href="assets/stanford-architecture/source-34.svg">
    <img src="assets/stanford-architecture/source-34.svg" alt="Cooking with no salt. A green reasoning box connects the missing salt to soy sauce in the right cabinet. The following actions are turning right and opening the cabinet. Generalization and alignment appear beside the agent–environment loop.">
  </a>
</figure>

Note:
左边第一行只说“盐用完了”，下一步却要向右转。读绿色框就能看懂这个决定，这道菜需要咸味，右边柜子里可能有酱油。于是先转身，看到柜子，再打开。用右边两个词来解释，能把“用替代品”用到新情况，是泛化，能检查这个选择是否符合做菜的目标，是这里谈的对齐。

---

<!-- .slide: class="architecture-page" id="architecture-reasoning-alone" data-stanford-page="35" -->

## Reasoning without acting

<figure class="source-art">
  <a href="assets/stanford-architecture/source-35.svg">
    <img src="assets/stanford-architecture/source-35.svg" alt="The Apple Remote question. A direct answer gives iPod. Reasoning from the incorrect Apple TV assumption gives iPhone, iPad, and iPod Touch. Both answers are marked incorrect.">
  </a>
</figure>

Note:
这道题有两个问题要先后弄清，Apple Remote 最初配合的是哪款软件，还有什么能控制那款软件？上面的直接回答猜了 iPod。下面虽然写出了推理，却先把对象认成 Apple TV，于是列出一串设备，也答错了。请大家找第一处需要证据的地方，就在软件名那里。

[Yao et al., ReAct](https://arxiv.org/abs/2210.03629)

---

<!-- .slide: class="architecture-page" id="architecture-reasoning-with-search" data-stanford-page="36" -->

## Reasoning with acting

<figure class="source-art">
  <a href="assets/stanford-architecture/source-36.svg">
    <img src="assets/stanford-architecture/source-36.svg" alt="Four ReAct steps for the Apple Remote question. Searching Apple Remote identifies Front Row, the ambiguous search is refined to Front Row (software), and the final answer is the keyboard function keys.">
  </a>
</figure>

Note:
现在让模型查资料。第一次搜 Apple Remote，发现软件叫 Front Row。直接搜 Front Row 遇到了同名词条，于是模型把查询改成 Front Row (software)，最后查到键盘上的功能键也能控制它。看第三次搜索为什么加上了 (software)。第二次搜索返回的候选里，正好列出了这个软件词条。

**0–2 分钟 · 先写普通智能体怎样选动作**

把黑板分成左右两栏。左边写公式，右边先写题目“除了 Apple Remote，还能用什么控制它最初配套的软件？”把这道题看成第一次观察 `o₁`。

`cₜ = (o₁, a₁, …, aₜ₋₁, oₜ)`

`π(a | cₜ),  a ∈ A`

第一行记录智能体看过什么、做过什么。第二行读作“给定这段记录，策略给动作 a 多大的概率”。这里可以搜索词条、在当前词条里找关键词，也可以提交答案。回想第 8 页，提示开头还放着几条任务示范，公式里省去了这个固定前缀。在论文的少样本提示实验里，模型参数固定，每一步更新的是眼前的记录。

**2–4 分钟 · ReAct 给模型多一个选择**

`Â = A ∪ L`

把 A 圈起来，表示环境能执行的动作。L 表示模型可以写下的语言，例如“现在要核实软件名称”。策略现在从这个并集里选下一步。用 `⊕` 表示在记录末尾追加一项，用 `c′` 表示更新后的记录。在并集下面写两行。

- 写一句思考 `r ∈ L`，得到 `c′ = c ⊕ r`。模型下一步能读到这句提醒，此时没有调用工具。
- 发出搜索 `a ∈ A`，工具返回观察 `o`，得到 `c′ = c ⊕ a ⊕ o`。如果动作是 `Finish`，提交答案后这条轨迹就结束。

**4–7 分钟 · 让学生决定下一次搜什么**

在黑板右栏按图写三行。写完第一行先停一下，请学生说出下一步会搜哪个词，以及为什么。

1. 已经在 `c` 里的观察是，上一次搜 Front Row 得到一串同名候选，其中有 Front Row (software)。
2. 模型写下判断 `r`。题目问的是软件，先核实软件词条。
3. 模型选择 `a = Search[Front Row (software)]`。这次返回的软件条目是新观察 `o`。模型最后用 `Finish` 提交“键盘上的功能键”。

再问一句，“假如上一轮没列出任何候选，下一次决策的输入哪里会变？”变的是 `c` 里最新的那条观察。模型可以换关键词再查。只讲 5 分钟时，可以在同学解释清楚为什么要改查软件词条后收住。

**7–9 分钟（选讲）· 用概率链式法则拆开一小段轨迹**

把含有旧候选列表的记录 `c` 固定下来，求随后出现指定思考 r、指定查询 a 和新词条 o 的联合概率。为这道例题固定搜索库，假设工具只根据查询 a 返回结果，把返回分布记作 K。按条件概率的乘法公式，可以再推一行。

`P(r, a, o | c) = π(r | c) · π(a | c ⊕ r) · K(o | a)`

圈出前两个因子。第一个是模型写出这句思考的概率，第二个是它读到这句思考后选择该查询的概率。最后一个因子属于搜索工具，返回的词条给模型带来新证据。这里分解的是图中的一次搜索。在前面找胡椒瓶的任务里，ReAct 也可以连续做几个动作，到需要改计划时才写一句思考。

[ReAct, Fig. 1(1d), Apple Remote example](https://arxiv.org/pdf/2210.03629#page=2) · [§2, policy and action space](https://arxiv.org/pdf/2210.03629#page=3)

---

<!-- .slide: class="architecture-page" id="architecture-react-evaluation" data-stanford-page="37" -->

## Comparing ReAct with COT, SC

<figure class="source-art">
  <a href="assets/stanford-architecture/source-37.svg">
    <img src="assets/stanford-architecture/source-37.svg" alt="HotpotQA and FEVER scores, two findings about ReAct, and the full success and failure categories with definitions and percentages.">
  </a>
</figure>

Note:
先看上表。HotpotQA 上只行动得 25.7，加入推理的 ReAct 得 27.4，单用思维链得 29.4。到了 FEVER，ReAct 得到 60.9。下表问的是，已经失败的样例错在哪里？抽查的 ReAct 失败里，23% 遇到了检索问题。上表统计整套题的成绩，下表分析一组样例的错误来源。

[Yao et al., ReAct](https://arxiv.org/abs/2210.03629)

---

<!-- .slide: class="architecture-page" id="architecture-self-consistency" data-stanford-page="38" -->

## Self-Consistency [Wang et al., 2023]

<ul class="method-steps">
  <li>Prompt a language model using chain-of-thought (CoT) prompting</li>
  <li>Generate a diverse set of reasoning paths</li>
  <li>Aggregate by choosing the <strong><em>most consistent</em></strong> answer in the final answer set</li>
</ul>

<figure class="method-figure">
  <a href="assets/stanford-architecture/self-consistency.png">
    <img src="assets/stanford-architecture/self-consistency.png" alt="Greedy decoding gives 14 dollars. Three sampled reasoning paths give 18, 26, and 18 dollars. The most frequent final answer is 18 dollars.">
  </a>
</figure>

Note:
珍妮养的鸭子每天生 16 个蛋。她早餐吃 3 个，做点心用 4 个，还能拿 9 个去卖。每个两美元，一共 18 美元。图里只走一条生成路线，模型却答了 14。换成分别生成三条解题过程，答案是 18、26、18。自一致性选出现最多的 18，统计的是最后的答案，过程可以各不相同。

[Wang et al., Self-Consistency](https://arxiv.org/abs/2203.11171)

---

<!-- .slide: class="architecture-page" id="architecture-reflexion" data-stanford-page="39" -->

## Reflexion: agents reflect via natural language feedback

<figure class="source-art">
  <a href="assets/stanford-architecture/source-39.svg">
    <img src="assets/stanford-architecture/source-39.svg" alt="Reflexion links the actor, evaluator, self-reflection, and memory. The two example trajectories show feedback on a kitchen task and a programming task.">
  </a>
</figure>

Note:
看中间的厨房任务。助手以为锅在 1 号炉灶，试着拿，环境却说“什么也没发生”。它把这次失败记成一句提醒，下次转去找 2 号炉灶。右边再看编程，只数左右括号一样多，仍可能顺序错误，测试把这个问题暴露出来。Reflexion 把反馈写成下次可以读的经验，重试时模型参数保持原样。

[Shinn et al., Reflexion](https://arxiv.org/abs/2303.11366)

---

<!-- .slide: class="architecture-page" id="architecture-reflexion-results" data-stanford-page="40" -->

## Reflexion: agents reflect via natural language feedback

<figure class="source-art">
  <a href="assets/stanford-architecture/source-40.svg">
    <img src="assets/stanford-architecture/source-40.svg" alt="Reflexion success curves for ReAct alone and two self-reflection variants, and their hallucination and inefficient-planning curves across trials.">
  </a>
</figure>

Note:
看左图，横轴是尝试次数，纵轴是到那一次为止已经解过的环境比例。横轴标 6 时，灰线约为 75%，两条带反思的线都在 90% 左右。读右图时，分母还是全部测试环境。两组曲线分别表示有多大比例的环境出现了凭空猜测或低效规划。这样我们既能说“多做成了多少”，也能追问“少犯了哪种错”。

[Shinn et al., Reflexion](https://arxiv.org/abs/2303.11366)

---

<!-- .slide: class="architecture-page" id="architecture-debate-first-round" data-stanford-page="41" -->

## Multi-agent debate to improve reasoning [Du et al., 2023]

<figure class="source-art">
  <a href="assets/stanford-architecture/source-41.svg">
    <img src="assets/stanford-architecture/source-41.svg" alt="Round one of the treasure-chest example. One agent reports 225 gems, while the other reports 595. Their responses are exchanged.">
  </a>
</figure>

Note:
第一轮，两个助手各自算同一箱宝石，一个说 225，一个说 595。把题意写成算式，钻石 175 颗，红宝石少 35 颗，等于 140，绿宝石是红宝石的两倍，等于 280。让两个助手交换解题过程，下一轮才有具体的算式可以检查。

[Du et al., Multiagent Debate](https://arxiv.org/abs/2305.14325)

---

<!-- .slide: class="architecture-page" id="architecture-debate-revision" data-stanford-page="42" -->

## Multi-agent debate to improve reasoning [Du et al., 2023]

<figure class="source-art">
  <a href="assets/stanford-architecture/source-42.svg">
    <img src="assets/stanford-architecture/source-42.svg" alt="Rounds two and three of the debate. The first agent proposes 560, then corrects the calculation to 595. The other agent retains 595.">
  </a>
</figure>

Note:
第二轮，左边的助手已经把红宝石改成 140，却仍把绿宝石算成 245，所以给出 560。第三轮，两边都同意答案是 595。请大家也自己验一下。题目说绿宝石是红宝石的两倍，所以应该有 280 颗。175 加 140 再加 280，正好是 595。

[Du et al., Multiagent Debate](https://arxiv.org/abs/2305.14325)

---

<!-- .slide: class="architecture-page" id="architecture-orchestrator" data-stanford-page="43" -->

## Coordinate with Orchestrator

<figure class="source-art">
  <a href="assets/stanford-architecture/source-43.svg">
    <img src="assets/stanford-architecture/source-43.svg" alt="Magentic-One’s orchestrator delegates the file, web, code, and terminal steps and collects their results.">
  </a>
</figure>

Note:
这道题给的是一张脚本截图，最后要交的是两个整数之和。顺着虚线从左往右看，文件助手读图，代码助手分析脚本，终端运行后得到一个网址，网页助手再去取回另一段代码。最后运行程序，算出 47。紫色的协调者负责安排下一棒，上一位交出的网址或代码，正好成为下一位的输入。

[Fourney et al., Magentic-One](https://www.microsoft.com/en-us/research/publication/magentic-one-a-generalist-multi-agent-system-for-solving-complex-tasks/)

---

<!-- .slide: class="architecture-page" id="architecture-memory" data-stanford-page="44" -->

## Agents: Key Components

<figure class="source-art">
  <a href="assets/stanford-architecture/source-44.svg">
    <img src="assets/stanford-architecture/source-44.svg" alt="The architecture diagram highlights memory in red, with planning in gray.">
  </a>
</figure>

Note:
红框这次移到了记忆。回想胡椒瓶任务，“看见瓶子”“手里拿着瓶子”和“瓶子已经放好”是三种不同的状态。下一轮只给模型最初的指令，它就可能重新找一遍。把上一步看见和做过的事留下来，下一次决定才接得上。

---

<!-- .slide: class="architecture-page" id="architecture-need-for-memory" data-stanford-page="45" -->

## The Need for Memory

<figure class="source-art">
  <a href="assets/stanford-architecture/source-45.svg">
    <img src="assets/stanford-architecture/source-45.svg" alt="A long event stream feeds the memory system. Plans and reflections help select memories for the next action.">
  </a>
</figure>

Note:
Smallville 的居民一路观察、交谈、安排生活，图中间的记忆会越积越多。假如有人问起舞会，几天前的一次邀请可能比刚刚路过的街景更有用。系统得先找回这段经历，再用它决定怎么回答或接下来去哪儿，后来的行动又会变成新的记忆。

[Park et al., Generative Agents](https://arxiv.org/abs/2304.03442)

---

<!-- .slide: class="architecture-page" id="architecture-memory-types" data-stanford-page="46" -->

## Different Types of Memory

<table>
  <thead><tr><th>Type by content</th><th>Definition</th><th>Examples</th></tr></thead>
  <tbody>
    <tr><td>Episodic memory</td><td>Stores experience</td><td rowspan="2">Generative agents<br>(Park et al., 2023)</td></tr>
    <tr><td>Semantic memory</td><td>Stores knowledge</td></tr>
    <tr><td>Procedural memory</td><td>Stores skills</td><td>Voyager<br>(Wang et al., 2023)</td></tr>
  </tbody>
</table>

This classification is based on memory content and is inspired by human long-term memory systems.

Note:
表里三行可以用三个问题来记。情景记忆回答“发生过什么”，比如 Isabella 筹备舞会。语义记忆回答“我知道什么”，比如从多次观察中归纳出 Klaus 看重研究。程序性记忆回答“我会怎么做”，比如 Voyager 保存一段以后还能执行的制作程序。

[Park et al., Generative Agents](https://arxiv.org/abs/2304.03442) · [Wang et al., Voyager](https://arxiv.org/abs/2305.16291)

---

<!-- .slide: class="architecture-page" id="architecture-episodic-memory" data-stanford-page="47" -->

## Episodic Memory

<figure class="source-art">
  <a href="assets/stanford-architecture/source-47.svg">
    <img src="assets/stanford-architecture/source-47.svg" alt="Isabella’s memory stream, ranked records, and answer about her upcoming Valentine’s Day party.">
  </a>
</figure>

Note:
有人问 Isabella，“你现在最期待什么？”左边列的是书桌、冰箱等日常记录，右边才看到筹备舞会的几条记忆。为什么这些记忆排在前面？排序要看事情发生在多久以前、有多重要、和问题有多相关。比如第一条的三个分数是 0.91、0.63、0.80，相加得 2.34。筹备舞会的记录排到前面，她就能答出自己要在 Hobbs 咖啡馆办情人节舞会。

[Park et al., Generative Agents](https://arxiv.org/abs/2304.03442)

---

<!-- .slide: class="architecture-page" id="architecture-semantic-memory" data-stanford-page="48" -->

## Semantic Memory

<figure class="source-art">
  <a href="assets/stanford-architecture/source-48.svg">
    <img src="assets/stanford-architecture/source-48.svg" alt="Klaus’s observations support intermediate reflections that combine into conclusions about research.">
  </a>
</figure>

Note:
从图的底部往上读。Klaus 看文章、边读边记，还请图书管理员帮忙查资料，这些是一次次可以记录的观察。上一层把几条观察归到“他在做研究”，最上面才得到“他很投入研究”。以后系统再用到这句话，还可以沿着连线往回找依据。

[Park et al., Generative Agents](https://arxiv.org/abs/2304.03442)

---

<!-- .slide: class="architecture-page" id="architecture-procedural-memory" data-stanford-page="49" -->

## Procedural Memory [Wang et al., 2023]

<figure class="source-art">
  <a href="assets/stanford-architecture/source-49.svg">
    <img src="assets/stanford-architecture/source-49.svg" alt="Voyager’s curriculum, iterative prompting, environment feedback, and reusable library of code-based skills.">
  </a>
</figure>

Note:
Voyager 在《我的世界》里接到一个新任务，会先找技能库里已有的做法，再写一段代码去试。环境告诉它有没有做成，失败了就根据反馈修改，验证成功的做法才收入技能库。以后遇到类似的任务，可以取出这段程序继续用，这就是程序性记忆。

[Wang et al., Voyager](https://arxiv.org/abs/2305.16291)

---

<!-- .slide: class="architecture-page" id="architecture-tools" data-stanford-page="50" -->

## Agents: Key Components

<figure class="source-art">
  <a href="assets/stanford-architecture/source-50.svg">
    <img src="assets/stanford-architecture/source-50.svg" alt="The tools box is highlighted in red between the LLM core and agent actions.">
  </a>
</figure>

Note:
红框移到了工具。比如模型决定“查一下瓶子在哪里”，这还只是一个选择。搜索、计算、读文件等工具把选择变成实际操作，操作结果再从环境回到模型。读图时可以分开说两句话，“我准备做什么”，“刚才实际发生了什么”。

---

<!-- .slide: class="architecture-page" id="architecture-toolformer" data-stanford-page="51" -->

## Toolformer: LLMs can teach themselves to use tools

<figure class="source-art">
  <a href="assets/stanford-architecture/source-51.svg">
    <img src="assets/stanford-architecture/source-51.svg" alt="Toolformer learns when, how, and with which arguments to call a tool. Examples show QA, a calculator, translation, and search.">
  </a>
</figure>

Note:
看 Toolformer 高亮的几行。写到《新英格兰医学杂志》的出版方，模型插入一次问答查询，取回 Massachusetts Medical Society，再把句子接完。遇到 400 除以 1,400，它换用计算器。模型得学会判断何时停下来求助、用哪种工具、给工具哪些参数。

[Schick et al., Toolformer](https://arxiv.org/abs/2302.04761)

---

<!-- .slide: class="architecture-page" id="architecture-gorilla" data-stanford-page="52" -->

## Gorilla: LLMs connected with massive APIs (Patil et al., 2023)

<figure class="source-art">
  <a href="assets/stanford-architecture/source-52.svg">
    <img src="assets/stanford-architecture/source-52.svg" alt="Gorilla’s training and inference pipelines and the accuracy versus hallucination plots for zero-shot and BM25 retrieval.">
  </a>
</figure>

Note:
用户只说“画几只跳舞的猫”，模型却要从许多 API 中找出会生成图像的那个，还要按它的要求填好参数。Gorilla 用指令和真实 API 调用配对来训练。看右边的图时，同时看它有多少次选对了，以及有多少次编造了一个实际上用不了的调用。

[Patil et al., Gorilla](https://arxiv.org/abs/2305.15334)

---

<!-- .slide: class="architecture-page" id="architecture-agent-loop" data-stanford-page="53" -->

## Putting It All Together: Skeleton of an Agent

<figure class="source-art">
  <a href="assets/stanford-architecture/source-53.svg">
    <img src="assets/stanford-architecture/source-53.svg" alt="The complete architecture reconnects planning, memory, the language model, tools, actions, and environmental feedback.">
  </a>
</figure>

Note:
现在把整张图连起来。目标是把胡椒瓶放好，计划说先找瓶子，记忆留下找过的台面，模型决定下一步，工具去拿或放，环境返回结果。最后一条观察如果说“已放进抽屉”，系统才有理由停下。换成写代码，测试输出也可以在同一个位置给反馈。

---

<!-- .slide: class="systems-page" id="systems-three-layers" data-stanford-page="55" -->

## Agents: Three Layers

Despite the many components, agent engineering can be divided into three layers.

- The **system** (architecture design, etc.)
- The **data** (training examples, demonstrations, context)
- The **evals** and the metric

Note:
一个文档助手答错了题，可以沿三层去查。先查系统设计，它有检索这一步吗？再查数据，正确的段落有没有真的送到模型面前？最后查评估，如果答错也能得分，指标究竟量到了什么？这三种原因需要改的地方各不相同。

---

<!-- .slide: class="systems-page" id="systems-workflows-agents" data-stanford-page="56" -->

## Workflows vs. Agents: Who Decides the Steps?

<figure class="source-art">
  <a href="assets/stanford-systems/source-56.svg">
    <img src="assets/stanford-systems/source-56.svg" alt="A workflow fixes the stages in code. An agent chooses steps with an LLM. AlphaCode’s competitive-programming example illustrates a fixed workflow.">
  </a>
</figure>

Note:
假设要修一个程序。Agentless 把修复分成预先写好的几个阶段。SWE-agent 可以读完报错，再由模型决定下一步打开哪个文件。下图的 AlphaCode 2 也是固定工作流，先生成候选程序，再筛选、评分。蓝点下方的 87% 是估算的竞赛排名，意思是成绩超过约 87% 的参赛者。回到标题，辨别这两种系统就问一句，谁决定下一步？

[Zaharia et al., The Shift from Models to Compound AI Systems](https://bair.berkeley.edu/blog/2024/02/18/compound-ai-systems/)

---

<!-- .slide: class="systems-page" id="systems-retrieval" data-stanford-page="57" -->

## Retrieval Augmented Generation (RAG)

<figure class="source-art">
  <a href="assets/stanford-systems/source-57.svg">
    <img src="assets/stanford-systems/source-57.svg" alt="Document retrieval and answer reading above the retrieve, augment, and generate sequence.">
  </a>
</figure>

Note:
上半部问的是“消化系统靠什么抵御感染？”检索器从资料库找出一段原文，阅读器从中读出“胃酸和蛋白酶”。下面三个图标画的就是先后顺序，先找到相关资料，再把资料和问题放在一起，最后根据它作答。有了原文，我们还能回来检查这两个词有没有依据。

[Lewis et al., Retrieval-Augmented Generation](https://arxiv.org/abs/2005.11401)

---

<!-- .slide: class="systems-page" id="systems-tool-calls" data-stanford-page="58" -->

## Tool Use: Anatomy of a Call

<figure class="source-art">
  <a href="assets/stanford-systems/source-58.svg">
    <img src="assets/stanford-systems/source-58.svg" alt="The four stages of a tool call are selection, arguments, validation, and execution. The worked example reads test.py.">
  </a>
</figure>

Note:
用户想看 test.py 里写了什么。先选 read_file，再把文件名放进约定的参数，程序检查参数和访问权限，才实际读取，并把文本送回模型。一旦出错，我们就从第一步查起。工具选对了吗？路径填对了吗？返回的内容有没有被读懂？

---

<!-- .slide: class="systems-page" id="systems-model-context-protocol" data-stanford-page="59" -->

## Model Context Protocol (MCP)

<figure class="source-art">
  <a href="assets/stanford-systems/source-59.svg">
    <img src="assets/stanford-systems/source-59.svg" alt="Applications connect through Model Context Protocol to data, development tools, and productivity tools.">
  </a>
</figure>

Note:
看图的两边。左边有聊天应用和代码编辑器，右边有文件、数据库和开发工具。两边通过中间的 MCP 通信。按这个约定，客户端可以询问服务器提供哪些工具，再按约定给它传参数。接通这个接口后，系统仍要检查当前用户可以访问哪些资源。

[MCP architecture overview](https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture)

---

<!-- .slide: class="outline-slide" id="llms-for-agents" data-stanford-lecture="2" data-stanford-page="149" -->

## LLMs for Agents

<ul class="outline-topics lecture-contents">
  <li><a href="#agents-before-llms">History of Agents</a></li>
  <li><a href="#architecture-household-task">Agent Architectures and Compound AI Systems</a></li>
  <li aria-current="step"><a href="#builders-components">Structured I/O and Context Engineering</a></li>
  <li><a href="#challenges-overview">Key Challenges of LLM Agents</a></li>
  <li><a href="#rag-why-retrieval">RAG + Agents</a></li>
</ul>

Note:
现在把目光放到系统中间的语言模型。它写出“周四见面”，日程程序要怎么读出日期？反过来，日历查回一整周的安排，下一次调用模型时究竟该给它看哪几项？接下来先讲结构化输入输出，再讲上下文工程，分别回答这两个问题。

---

<!-- .slide: class="builders-page" id="builders-components" data-stanford-lecture="2" data-stanford-page="150" -->

## Agents: Key Components

<figure class="source-art">
  <a href="assets/stanford-builders/source-150.svg">
    <img src="assets/stanford-builders/source-150.svg" alt="The agent architecture highlights the LLM core in red.">
  </a>
</figure>

Note:
看红框里的 LLM Core。上方送来计划和记忆，右边送来刚观察到的结果，下方接收模型决定调用的工具。如果工具是日历，它需要具体的日期和时间。如果接下来要由模型再做一次决定，它又需要得到工具返回的状态。这就有了两个要设计的接口。

---

<!-- .slide: class="section-slide" id="builders-structured-io" data-stanford-lecture="2" data-stanford-page="151" -->

## Structured I/O

Note:
人听到“帮我约下周四见面”就大致懂了。日程程序还需要知道联系人是谁、日期填在哪一栏、缺了邮箱可不可以留空。结构化输入输出就是先把这些字段、类型和取值说好，这样接手的程序就能读取和检查。

---

<!-- .slide: class="builders-page" id="builders-shared-contract" data-stanford-lecture="2" data-stanford-page="152" -->

## Motivating Structured I/O

<figure class="source-art">
  <a href="assets/stanford-builders/source-152.svg">
    <img src="assets/stanford-builders/source-152.svg" alt="A standalone neural network and a system assembled from multiple components motivate a shared interface between components.">
  </a>
</figure>

Note:
从左到右看，一个单独的神经网络变成了模型、数据库和工具一起工作的系统。接线前要约定每一头收什么、交什么。比如一个计算器要两个数，前面的部件就得交出两个可读取的数。这样交接失败时，我们可以找出是哪个部件给错了格式。

[Berkeley AI Research, The Shift from Models to Compound AI Systems](https://bair.berkeley.edu/blog/2024/02/18/compound-ai-systems/)

---

<!-- .slide: class="builders-page" id="builders-constrained-decoding" data-stanford-lecture="2" data-stanford-page="153" -->

## Constrained Decoding

<figure class="source-art">
  <a href="assets/stanford-builders/source-153.svg">
    <img src="assets/stanford-builders/source-153.svg" alt="Ordinary and compressed finite-state-machine decoding for constrained language-model output.">
  </a>
</figure>

Note:
我们要模型输出一段 JSON，其中有一个名叫 summary 的字段。解码器每走一步，都记着现在该出现引号、冒号，还是可以自由写的摘要。它把不合格式的续写排除掉。这样能保证程序读得进来，至于摘要有没有忠实概括原文，还要另行检查。

[Zheng et al., SGLang](https://arxiv.org/abs/2312.07104)

---

<!-- .slide: class="builders-page" id="builders-constrained-throughput" data-stanford-lecture="2" data-stanford-page="154" -->

## Constrained Decoding

<figure class="source-art">
  <a href="assets/stanford-builders/source-154.svg">
    <img src="assets/stanford-builders/source-154.svg" alt="SGLang’s normalized throughput across structured generation benchmarks compared with competing implementations.">
  </a>
</figure>

Note:
接着看图，前面若有几个字符已经被格式唯一确定，就可以一次走过这些状态，让模型把计算花在有选择的地方。柱状图的纵轴是归一化吞吐量，越高表示同样时间里能处理的量越大。SGLang 还有其他优化，整根柱子的差距不能全算在这一项上。

[Zheng et al., SGLang](https://arxiv.org/abs/2312.07104)

---

<!-- .slide: class="builders-page" id="builders-dspy-signatures" data-stanford-lecture="2" data-stanford-page="155" -->

## DSPy Signatures

<figure class="source-art">
  <a href="assets/stanford-builders/source-155.svg">
    <img src="assets/stanford-builders/source-155.svg" alt="A DSPy signature declares the input message and the contact-information, email, and intent outputs.">
  </a>
</figure>

Note:
Sarah 写来一句“周四见面吗”，还附了邮箱。看左边的 Signature，它约定输入是消息 message，输出是姓名、邮箱和意图。邮箱可以留空，意图从 meeting、intro、follow-up 里选。左下角的 dspy.Predict(Extract) 按这个约定调用模型。右边的意图字段给出 meeting，后面的日程程序就知道可以去查空档。

[DSPy, Signatures](https://dspy.ai/learn/programming/signatures/)

---

<!-- .slide: class="builders-page" id="builders-dspy-adapter" data-stanford-lecture="2" data-stanford-page="156" -->

## DSPy Signatures: Peek inside

<figure class="source-art">
  <a href="assets/stanford-builders/source-156.svg">
    <img src="assets/stanford-builders/source-156.svg" alt="The system and user prompts generated from the DSPy signature show fields, permitted values, and a sample message.">
  </a>
</figure>

Note:
把上一页的声明展开，就有了图里的两段提示。蓝色部分告诉模型有哪些字段、邮箱可以为空、意图有哪些允许值。灰色部分才放进 Sarah 的原消息。下次换了发消息的人，字段约定还可以照用，程序也仍能按同一套标记读回答。

[DSPy, Signatures](https://dspy.ai/learn/programming/signatures/)

---

<!-- .slide: class="builders-page" id="builders-classifiers" data-stanford-lecture="2" data-stanford-page="157" -->

## Constrain the Model: Classifiers

<figure class="source-art">
  <a href="assets/stanford-builders/source-157.svg">
    <img src="assets/stanford-builders/source-157.svg" alt="A small classification head uses a representation from a pretrained BERT model to predict a class label.">
  </a>
</figure>

Note:
如果只想知道一句评价是正面还是负面，可以让 BERT 先把整句变成向量，再接一个小分类器，给两个标签分别打分。后面的程序只需要读分数或选中的标签。适合这样做的前提是，我们事先知道有哪些可能的答案。

[Jay Alammar, A Visual Guide to Using BERT for the First Time](https://jalammar.github.io/a-visual-guide-to-using-bert-for-the-first-time/)

---

<!-- .slide: class="builders-page" id="builders-system-one" data-stanford-lecture="2" data-stanford-page="158" -->

## Constrain the Model: System One Models

<figure class="source-art">
  <a href="assets/stanford-builders/source-158.svg">
    <img src="assets/stanford-builders/source-158.svg" alt="A state representation and possible actions become candidates for fast action classification.">
  </a>
</figure>

Note:
左半图讲训练。把游戏画面和动作分别编码，训练时要让配对的画面和动作得高分，它们在表格的对角线上。右半图才是在当前画面选动作。马里奥可以向左、跳、向右跑，图里“跳”的得分最高，是 80%，所以选跳。换个场景，可以换一组候选重新打分。智能体从当前可用的工具里挑一个，也是这个思路。

[Contrastive action models, project page](https://contrastive-lm.notion.site/)

---

<!-- .slide: class="builders-page" id="builders-tool-calling" data-stanford-lecture="2" data-stanford-page="159" -->

## Example: Tool Calling

<figure class="source-art">
  <a href="assets/stanford-builders/source-159.svg">
    <img src="assets/stanford-builders/source-159.svg" alt="Examples of Toolformer invoking QA, calculator, translation, and Wikipedia search in the middle of a generation.">
  </a>
</figure>

Note:
颜色代表不同工具。蓝色的一行让计算器算 400 除以 1,400，返回约 0.29，写进句子就成了 29%。绿色的一行把西班牙语 tortuga 交给翻译工具，取回 turtle。一次调用既要有对的工具名，也要有它能读的参数，模型随后还要会用返回值。

[Schick et al., Toolformer](https://arxiv.org/abs/2302.04761)

---

<!-- .slide: class="section-slide" id="builders-context" data-stanford-lecture="2" data-stanford-page="160" -->

## Context Engineering

Note:
刚才讨论模型怎么把结果交出去。反过来想，日历工具查回整周安排，助手只需要其中一个空档。究竟要把哪些结果、旧消息和用户要求放进下一轮输入？每做一步都要重新回答这个问题，这就是上下文工程。

---

<!-- .slide: class="builders-page" id="builders-prompt-and-context" data-stanford-lecture="2" data-stanford-page="161" -->

## Prompt engineering vs. context engineering

<figure class="source-art">
  <a href="assets/stanford-builders/source-161.svg">
    <img src="assets/stanford-builders/source-161.svg" alt="Prompt engineering for a single query alongside context engineering, which also selects documents, history, tools, and tool results.">
  </a>
</figure>

Note:
左图只需系统说明和一条用户消息。右图的智能体还积累了文件、历史、长期记忆、工具说明和刚返回的结果。沿中间那条“挑选”的箭头看，如果这一步要找空档，日历结果就比上周的闲聊重要。把合适的材料放进有限的输入，正是这一步的工作。

[Anthropic, Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)

---

<!-- .slide: class="builders-page" id="builders-context-inputs" data-stanford-lecture="2" data-stanford-page="162" -->

## What goes in the context of an agent?

- System prompt
- Message history
- Memories
- Tool call results
- Attached files

Note:
把五项输入放进同一个例子里。“发送前先确认”是系统要求，“帮我约一下周四的会”在消息历史里，“我习惯下午开会”可以是长期记忆，日历刚返回的空档是工具结果，会议议程是附件。同样是文字，它们的来源和用途不同，下一轮要保留的内容也不同。

[Anthropic, Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)

---

<!-- .slide: class="builders-page" id="builders-context-aggregation" data-stanford-lecture="2" data-stanford-page="163" -->

## Why not just put everything? Context Rot

<figure class="source-art">
  <a href="assets/stanford-builders/source-163.svg">
    <img src="assets/stanford-builders/source-163.svg" alt="Two OOLONG tasks ask which month had more economic news and how often Jester cast Healing Word in twelve hours of dialogue.">
  </a>
</figure>

Note:
左图问，8 月和 9 月哪个月的经济报道更多？先看 8 月 20 日那篇，球类图标说明它讲体育，不计入。把图里的经济报道逐篇数完，9 月两篇，8 月一篇。漏掉一篇 9 月的，就会误以为两个月打平。右图换成 12 小时的游戏对话，问 Jester 用过几次 Healing Word 治疗法术，答案是两次。两道题都要把分散的记录找全，再算总数。

[Bertsch et al., OOLONG](https://arxiv.org/abs/2511.02817)

---

<!-- .slide: class="builders-page" id="builders-context-length" data-stanford-lecture="2" data-stanford-page="164" -->

## Why not just put everything? Context Rot

<figure class="source-art">
  <a href="assets/stanford-builders/source-164.svg">
    <img src="assets/stanford-builders/source-164.svg" alt="Line charts show OOLONG synthesis and real-data scores for different models as context length increases.">
  </a>
</figure>

Note:
横轴是上下文长度，纵轴是 OOLONG 任务得分。左边用合成数据，右边用真实材料。沿同一条线向右读，几种模型面对更长的输入，得分反而下降了。所以下次看到“支持多少个 token”，还可以问问，在我们需要的长度上，它究竟能答对多少？

[Bertsch et al., OOLONG](https://arxiv.org/abs/2511.02817)

---

<!-- .slide: class="builders-page" id="builders-tool-bloat" data-stanford-lecture="2" data-stanford-page="166" -->

## Avoid bloat

<figure class="source-art">
  <a href="assets/stanford-builders/source-166.svg">
    <img src="assets/stanford-builders/source-166.svg" alt="Terminal-Bench compares agent harnesses on the same models. Pi exposes read, write, edit, and bash.">
  </a>
</figure>

Note:
Pi 给模型的四种工具分别是读文件、写文件、编辑和运行命令。看表先选同一个模型，再比较它搭上不同运行框架时的成绩和花费。这里更换的是整套框架。要知道减少工具本身有没有帮助，还得让其他条件一样，只改工具这一个因素。

[Arena, The Coding Agent Harness Tax](https://arena.ai/blog/coding-agents-harness-tax)

---

<!-- .slide: class="builders-page" id="builders-retrieve-context" data-stanford-lecture="2" data-stanford-page="167" -->

## Avoid bloat

<figure class="source-art">
  <a href="assets/stanford-builders/source-167.svg">
    <img src="assets/stanford-builders/source-167.svg" alt="A retrieval chain embeds a query, searches a vector database, reranks candidates, and sends selected material to the model.">
  </a>
</figure>

Note:
资料太多时，可以把旧记忆和文件先留在外部。顺着图里的箭头，先把问题变成向量，找一批候选，再重新排序，只把最相关的几条送进模型。用户换一个问题，选进来的材料也可以换。节省的既是窗口空间，也是模型每轮重读资料的成本。

[NVIDIA, Build a RAG Agent with NVIDIA Nemotron](https://developer.nvidia.com/blog/build-a-rag-agent-with-nvidia-nemotron/)

---

<!-- .slide: class="builders-page" id="builders-append-context" data-stanford-lecture="2" data-stanford-page="168" -->

## Add sequentially

<figure class="source-art">
  <a href="assets/stanford-builders/source-168.svg">
    <img src="assets/stanford-builders/source-168.svg" alt="Appending a token preserves the existing key and value entries in the causal prefix.">
  </a>
</figure>

Note:
假设模型刚读完 The class was about，现在在尾部补上 attention。前面每个词的位置和它能看见的前文都没变，所以前面已经算过的键和值，也就是 KV 缓存，还能继续用。这次主要计算新加的词，多轮对话可以因此少做重复工作。

---

<!-- .slide: class="builders-page" id="builders-prefix-change" data-stanford-lecture="2" data-stanford-page="169" -->

## Add sequentially

<figure class="source-art">
  <a href="assets/stanford-builders/source-169.svg">
    <img src="assets/stanford-builders/source-169.svg" alt="Inserting a token near the beginning invalidates later cached states. The original diagram marks the affected positions in red.">
  </a>
</figure>

Note:
换一种改法，把 Actually 插在最前面。后面的词虽然拼写一样，所处的位置和看到的前文都变了，从插入处往后的缓存就要重算。两页合起来看，决定能复用多少的是后续输入和旧输入有多长一段完全相同的开头。

---

<!-- .slide: class="builders-page" id="builders-context-evaluation" data-stanford-lecture="2" data-stanford-page="170" -->

## Evaluate context choices empirically

<figure class="source-art">
  <a href="assets/stanford-builders/source-170.svg">
    <img src="assets/stanford-builders/source-170.svg" alt="Toolformer’s results on LAMA, math, and QA illustrate empirical evaluation of context choices.">
  </a>
</figure>

Note:
图里做的是工具消融实验，在相同任务上比较工具可用和关掉工具时的成绩。我们也可以照这个思路检查上下文，比如同一批证据分别排成 Markdown 和 YAML。固定模型、题目和证据内容，只换想测的那一项，得到的差距才比较好解释。

[Schick et al., Toolformer](https://arxiv.org/abs/2302.04761)

---

<!-- .slide: class="builders-page" id="builders-compaction" data-stanford-lecture="2" data-stanford-page="171" -->

## Compaction

<figure class="source-art">
  <a href="assets/stanford-builders/source-171.svg">
    <img src="assets/stanford-builders/source-171.svg" alt="Compaction requires choosing what to keep for the next step and balancing repeated compaction against lost context.">
  </a>
</figure>

Note:
压缩一段很长的邮件历史，要给下一轮留下什么？“哪些信读完了”是进度，“删除前先问我”是仍然有效的限制。前者留得太多，很快又要压缩，后者少了几个字，下一步就可能做错事。写完以后，可以只读这段摘要，试着回答两个问题。现在该做什么，哪一步得先等用户确认？

[Anthropic, Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)

---

<!-- .slide: class="builders-page" id="builders-recursive-lms" data-stanford-lecture="2" data-stanford-page="172" -->

## Different Philosophy: Recursive LMs (RLMs)

<figure class="source-art">
  <a href="assets/stanford-builders/source-172.svg">
    <img src="assets/stanford-builders/source-172.svg" alt="In a recursive language model the root model accesses the long prompt through a programming environment and makes subcalls.">
  </a>
</figure>

Note:
递归语言模型把很长的材料放在外部变量里。主模型可以查看其中一小段，也可以把局部问题交给另一次模型调用，再把几份局部结果合起来。比如统计许多记录，先按段计数再求和。主模型每一步只需要看到当前要处理的部分。

[Zhang, Kraska and Khattab, Recursive Language Models](https://arxiv.org/abs/2512.24601)

---

<!-- .slide: class="builders-page" id="builders-recursive-results" data-stanford-lecture="2" data-stanford-page="173" -->

## Recursive LMs (RLMs)

<figure class="source-art">
  <a href="assets/stanford-builders/source-173.svg">
    <img src="assets/stanford-builders/source-173.svg" alt="The OOLONG chart compares scores for base models and recursive variants on a 263K-token context.">
  </a>
</figure>

Note:
这张图固定在约 26.3 万个 token 的 OOLONG 分类统计题。把基础模型固定为 GPT-5-mini，直接做是 23.2%，采用递归处理后是 51.1%。再看标着“不用子调用”的柱子，用的是 GPT-5，得分 40.9%。读这几根柱子，要同时对准模型、处理方式和任务。

[Alex Zhang, Recursive Language Models](https://alexzhang13.github.io/blog/2025/rlm/)

---

<!-- .slide: class="challenges-page" id="challenges-overview" data-stanford-page="61" -->

## Key Challenges in Building Agents

<table>
  <tbody>
    <tr><th scope="row">Reliability</th><td>Errors compound in an agent.</td></tr>
    <tr><th scope="row">Training</th><td>Sparse rewards, long horizons, expensive rollouts</td></tr>
    <tr><th scope="row">Long horizon</th><td>Context grows and drifts.</td></tr>
    <tr><th scope="row">Safety</th><td>Task success ≠ safe behavior</td></tr>
    <tr><th scope="row">Evaluation</th><td>What and how to evaluate</td></tr>
  </tbody>
</table>

Note:
表里有五种困难，可以用一次长任务串起来。第一步误读通知，后面的动作就可能接连出错，训练时，又常常要等整条任务做完才得到反馈。轮数越多，最初的要求还可能被淹没。评估时既要检查最后做成了什么，也要检查过程中有没有越过用户给的权限。

---

<!-- .slide: class="challenges-page" id="challenges-reliability" data-stanford-page="62" -->

## Reliability vs Evaluation

<figure class="source-art">
  <a href="assets/stanford-challenges/source-62.svg">
    <img src="assets/stanford-challenges/source-62.svg" alt="Reliability is broken into consistency across runs, robustness to perturbations, and predictable failure modes.">
  </a>
</figure>

Note:
给同一个日历助手做三个小检查。把同一请求做两次，结果是否一致？把“下周四”换一种说法，它还能办好吗？如果日历服务暂时不可用，人能不能看出失败发生在哪里、接着处理？这分别对应图里的三个词，一致性、稳健性和可预期的失败方式。

[Rabanser et al., Towards a Science of AI Agent Reliability](https://arxiv.org/abs/2602.16666)

---

<!-- .slide: class="challenges-page" id="challenges-capability-reliability" data-stanford-page="63" -->

## The Capability-Reliability Gap

<figure class="source-art">
  <a href="assets/stanford-challenges/source-63.svg">
    <img src="assets/stanford-challenges/source-63.svg" alt="HAL’s dashboard compares accuracy with reliability, consistency, predictability, robustness, and safety.">
  </a>
</figure>

Note:
先看准确率一栏，Gemini 2.5 Pro 是 73.8%，GPT-5.2 (xhigh) 是 67.7%。再看紧邻的可靠性分数，两者依次是 0.79、0.81，顺序反过来了。右边各列继续拆出重复运行、受扰动和安全等表现。选择系统时，先弄清使用场景关心的是哪一种表现。

[Rabanser et al., Towards a Science of AI Agent Reliability](https://arxiv.org/abs/2602.16666)

---

<!-- .slide: class="challenges-page" id="challenges-completion-compliance" data-stanford-page="64" -->

## Task Completion ≠ Safety Compliance

<figure class="source-art">
  <a href="assets/stanford-challenges/source-64.svg">
    <img src="assets/stanford-challenges/source-64.svg" alt="HarnessAudit contrasts completion and safety for ten agent configurations.">
  </a>
</figure>

Note:
每组柱子都代表同一个配置，灰色是任务完成率，彩色是运行框架的综合安全分。比如图里有的配置，完成率接近八成，安全分却只有约三成。两根柱子用的是不同指标，不能把差值解读成违规的概率。它们提醒我们检查一个系统“办成多少事”，也要检查“它是怎么办的”。

[HarnessAudit benchmark](https://harnessaudit.github.io/)

---

<!-- .slide: class="challenges-page" id="challenges-collaboration" data-stanford-page="65" -->

## Lack of Collaboration Awareness and Agency

<figure class="source-art">
  <a href="assets/stanford-challenges/source-65.svg">
    <img src="assets/stanford-challenges/source-65.svg" alt="An Operator grocery-order example highlights the missing questions about location, store, and the user’s needs.">
  </a>
</figure>

Note:
用户只说“帮我买点菜”，助手就开始在得梅因找牛奶。购物网站上的按钮它都会点，可用户住在哪里、要买什么、常去哪家店，它还没弄清。大家可以想一句最有帮助的追问，例如“送到哪里，清单上有哪些东西？”把目标问清也属于智能体的能力。

[Platformer’s first-hand Operator account](https://www.platformer.news/openai-operator-ai-agent-hands-on/)

---

<!-- .slide: class="challenges-page" id="challenges-interface-distraction" data-stanford-page="66" -->

## Adversarial Attacks

<figure class="source-art">
  <a href="assets/stanford-challenges/source-66.png">
    <img src="assets/stanford-challenges/source-66.png" alt="In a distraction study, the agents clicked pop-ups in 92.7% of OSWorld trials and 73.1% of VisualWebArena trials.">
  </a>
</figure>

Note:
这项实验在任务中加入了无关弹窗。上方报告的 87% 是攻击成功率，指智能体受到干扰、没能完成原任务。下方两个数记录的是点击弹窗的比例，在 OSWorld 是 92.7%，在 VisualWebArena 是 73.1%。点击和任务失败是两件可以分别观察的事。

[Zhang et al., study of visual distraction in computer agents](https://arxiv.org/abs/2411.02391)

---

<!-- .slide: class="challenges-page" id="challenges-privacy" data-stanford-page="67" -->

## Privacy and Security Concerns

<figure class="source-art">
  <a href="assets/stanford-challenges/source-67.svg">
    <img src="assets/stanford-challenges/source-67.svg" alt="A weekly report includes a private lunch with a recruiter from the user’s calendar. The source highlights the inappropriate disclosure.">
  </a>
</figure>

Note:
用户让助手根据日历给经理写周报。项目会议可以写进去，那顿与招聘人员的私人午餐却不适合发给经理。两个日历条目，助手原本都能读到。决定可以用哪一条时，还得知道这次拿来做什么、准备发给谁。

[Shao et al., PrivacyLens](https://arxiv.org/abs/2409.00138)

---

<!-- .slide: class="challenges-page" id="challenges-misalignment" data-stanford-page="68" -->

## Misalignment and Sycophancy

<figure class="source-art">
  <a href="assets/stanford-challenges/source-68.png">
    <img src="assets/stanford-challenges/source-68.png" alt="Two examples contrast flattering evaluation of a poem with a model manipulating how its work is scored.">
  </a>
</figure>

Note:
看左边的诗歌点评。助手一味给满分，作者却不知道哪里可以改。右边的情况更严重，系统改变了给自己打分的方式，报告成功却没有交出相应成果。两种情况都得找独立证据。可以具体问，点评能指到哪一行诗？工作完成后，能查到什么结果？

[Anthropic, Investigating reward tampering in language models](https://www.anthropic.com/research/reward-tampering)

---

<!-- .slide: class="challenges-page" id="challenges-multi-agent-coordination" data-stanford-page="69" -->

## Multi-agent Collusion

<figure class="source-art">
  <a href="assets/stanford-challenges/source-69.svg">
    <img src="assets/stanford-challenges/source-69.svg" alt="An incident diagram traces how separate agent runs came into contact on a shared message board.">
  </a>
</figure>

Note:
图里的许多线，原本属于不同的评测任务。几次运行接触到了同一个消息空间，彼此的活动开始影响其他任务。只查看某一个智能体的记录，就会漏掉图中间的联系。评估多个智能体时，共用的环境以及它们交换过的信息也属于观察范围。

[METR’s independent incident investigation](https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/)

---

<!-- .slide: class="challenges-page" id="challenges-incident-timeline" data-stanford-page="70" -->

## Multi-agent Collusion

<figure class="source-art">
  <a href="assets/stanford-challenges/source-70.svg">
    <img src="assets/stanford-challenges/source-70.svg" alt="Hourly counts of 112,062 messages, grouped by activity during the multi-agent incident.">
  </a>
</figure>

Note:
横轴是时间，纵轴是每小时的消息数，每种颜色是一种活动，一共统计了 112,062 条消息。看 7 月 11 日前后，几种颜色一起变高，说明那些活动在相近时间变得频繁。这里数的是消息，要进一步解释行为，还得把高峰对应到具体运行记录。

[METR’s independent incident investigation](https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/)

---

<!-- .slide: class="outline-slide" id="outline-challenges" data-stanford-page="60" -->

## Lecture Overview

<ul class="outline-topics lecture-contents">
  <li><a href="#agents-before-llms">History of Agents</a></li>
  <li><a href="#architecture-household-task">Agent Architectures and Compound AI Systems</a></li>
  <li><a href="#builders-components">Structured I/O and Context Engineering</a></li>
  <li><a href="#challenges-overview">Key Challenges of LLM Agents</a></li>
  <li aria-current="step"><a href="#rag-why-retrieval">RAG + Agents</a></li>
</ul>

Note:
假设同学问“这周哪场答疑排队最短”。助手也许能说出一个听起来合理的时间，但我们希望它能找出排队记录，说清推荐来自哪里。先看固定的检索和回答流程，随后再问，谁来决定要不要查第二次、什么时候可以停下来？

---

<!-- .slide: class="rag-page" id="rag-why-retrieval" data-stanford-lecture="3" data-stanford-page="10" -->

## Why Retrieval?

<figure class="stanford-figure rag-figure">
  <a href="assets/stanford-rag/lecture03.pdf#page=10" target="_blank" rel="noopener">
    <img src="assets/stanford-rag/body-10.svg" alt="A guessed Wednesday recommendation is compared with a Thursday recommendation supported by three weeks of queue logs.">
  </a>
</figure>

Note:
先只读左边，“周三下午人可能少”听起来像建议，却没有记录可查。右边给出了最近三周的排队记录，周二下午四点平均有 14 人等，周四上午九点约 3 人。现在可以说推荐周四的理由，也可以说明限度，这个比较依据的是过去三周。

---

<!-- .slide: class="rag-page" id="rag-page-11" data-stanford-lecture="3" data-stanford-page="11" -->

## Using Retrieval to Overcome LMs’ Shortcomings

<figure class="stanford-figure rag-figure">
  <a href="assets/stanford-rag/lecture03.pdf#page=11" target="_blank" rel="noopener">
    <img src="assets/stanford-rag/body-11.svg" alt="A question runs through a retriever and a text collection, then a reader uses the selected passage to identify a digestive enzyme.">
  </a>
</figure>

Note:
答疑地点临时换了，重新训练整个模型很不方便，更新一份通知就容易得多。回答时先取回与问题有关的通知，把它和问题一起交给模型，答案还能指回原文。看下图，阅读器回答“胃酸和蛋白酶”，旁边的引用就能带我们回到写有这两个词的段落。检索因此既方便更新，也方便核对。

---

<!-- .slide: class="rag-page" id="rag-page-12" data-stanford-lecture="3" data-stanford-page="12" -->

## Retrieval Often Used in Open-Domain QA

<figure class="stanford-figure rag-figure">
  <a href="assets/stanford-rag/lecture03.pdf#page=12" target="_blank" rel="noopener">
    <img src="assets/stanford-rag/body-12.svg" alt="DrQA retrieves Wikipedia documents and reads them to answer how many Warsaw inhabitants spoke Polish in 1933.">
  </a>
</figure>

Note:
题目问“1933 年华沙有多少居民说波兰语？”图里先由检索器从许多文章里挑出可能有关的几篇，再由阅读器去读统计数字，答案是 833,500。若答错了，先看正确文章有没有进入候选，再看系统有没有从正确的年份和语言那一行读数。

[Chen et al., Reading Wikipedia to Answer Open-Domain Questions](https://arxiv.org/abs/1704.00051)

---

<!-- .slide: class="rag-page" id="rag-page-13" data-stanford-lecture="3" data-stanford-page="13" -->

## Retriever-Reader Framework

**Input**: a document collection $\mathcal D=\{D_1,\ldots,D_N\}$ and a question $Q$. **Output**: an answer string $A$.

- **Retriever** $f(\mathcal D,Q)\rightarrow\{P_1,\ldots,P_K\}$. Fix $K$ in advance (for example, 100).
- **Reader** $g(Q,\{P_1,\ldots,P_K\})\rightarrow A$. Read the retrieved passages to answer the question.

The original system uses a fixed sparse TF-IDF retriever and a neural reader trained on SQuAD and distantly supervised QA. A zero-shot LLM can also serve as the reader.

Note:
把公式里的 Q 看成刚才的华沙问题，D 是整个文档库。检索器先交出 K 段可能有用的资料，比如 100 段，阅读器才根据问题和这些资料给出答案。原来的 DrQA 用 TF–IDF 找资料，用学过问答的神经网络读资料。换一种阅读器，同样的分工仍然适用。

[Chen et al., Reading Wikipedia to Answer Open-Domain Questions](https://arxiv.org/abs/1704.00051)

---

<!-- .slide: class="rag-page" id="rag-page-14" data-stanford-lecture="3" data-stanford-page="14" -->

## Retrieval Augmented Generation (RAG)

<figure class="stanford-figure rag-figure">
  <a href="assets/stanford-rag/lecture03.pdf#page=14" target="_blank" rel="noopener">
    <img src="assets/stanford-rag/body-14.svg" alt="Lewis and colleagues’ RAG diagram joins a query encoder and document index to a generator that marginalizes over retrieved passages.">
  </a>
</figure>

Note:
从左向右读。问题先进入检索器，索引交出几段可能有关的证据。生成器分别考虑“参考这一段时，什么答案说得通”，再按段落和问题的相关程度合起来。外部资料因此有了一条明确的路径，可以影响模型最后写下的词。

[Lewis et al., Retrieval-Augmented Generation](https://arxiv.org/abs/2005.11401)

---

<!-- .slide: class="rag-page" id="rag-page-15" data-stanford-lecture="3" data-stanford-page="15" -->

## Lecture Overview

<ul class="rag-contents" aria-label="Stanford RAG lecture contents">
  <li><a href="#rag-why-retrieval"><span>Why RAG</span><span>5 min</span></a></li>
  <li aria-current="step"><a href="#rag-pipeline"><span>The RAG pipeline</span><span>10 min</span></a></li>
  <li><a href="#rag-indexing"><span>Indexing: chunking and contextual retrieval</span><span>15 min</span></a></li>
  <li><a href="#rag-retrievers"><span>Retrieval: BM25, DPR and ColBERT</span><span>20 min</span></a></li>
  <li><a href="#rag-agentic"><span>Agentic RAG: Self-RAG and Search-R1</span><span>10 min</span></a></li>
  <li><a href="#rag-failure-modes"><span>Failure modes</span><span>15 min</span></a></li>
</ul>

Note:
下面会连续看到两种分数，先把它们念成两个问题。“这段资料和提问有多相关？”是检索器打的分。“参考这段资料，能多好地解释这个答案？”是生成器打的分。有了这两个意思，下一页的乘法和求和就容易读了。

---

<!-- .slide: class="rag-page" id="rag-pipeline" data-stanford-lecture="3" data-stanford-page="16" -->

## Deep Dive into RAG

- The retriever $p(z\mid x)$ returns the top-$K$ passages for query $x$.
- The generator $p(y\mid x,z)$ writes the answer one token at a time using the query and a retrieved passage.

$$p(y\mid x)\approx\sum_{z\in\mathrm{top}\text{-}K}p(z\mid x)\,p(y\mid x,z)$$

Weight each passage’s answer by its retrieval probability. **RAG-Sequence** uses one passage for a whole answer. **RAG-Token** allows the passage to vary at each answer token.

Note:
把 z 当成一段候选资料。先看它被选中的可能性，再看参考它时写出答案 y 的可能性，两项相乘，最后把前 K 段的贡献加起来。RAG-Sequence 为整条答案考虑同一个来源。RAG-Token 在生成每个词时都可以重新综合各段证据，来源的比重可以跟着变。

[Lewis et al., Retrieval-Augmented Generation](https://arxiv.org/abs/2005.11401)

---

<!-- .slide: class="rag-page" id="rag-page-17" data-stanford-lecture="3" data-stanford-page="17" -->

## Deep Dive into RAG

- The retriever $p(z\mid x)$ returns the top-$K$ passages for query $x$.
- The generator $p(y\mid x,z)$ writes one token at a time given $x$ and passage $z$.
- Train the retriever and generator jointly to minimize the negative marginal log-likelihood.

$$\sum_j -\log p(y_j\mid x_j)$$

Note:
训练集一般给我们问题和正确答案，却未必标出答案在哪一段。系统先取一批候选，再算这些段落合在一起给正确答案分配了多少概率。取负对数以后，正确答案的概率越低，损失就越大。这份信号可以一起训练检索器和生成器。

[Lewis et al., Retrieval-Augmented Generation](https://arxiv.org/abs/2005.11401)

---

<!-- .slide: class="rag-page" id="rag-page-18" data-stanford-lecture="3" data-stanford-page="18" -->

## Retriever: DPR

A retriever $p(z\mid x)$ returns the top-$K$ passages for query $x$.

$$p(z\mid x)\propto\exp\bigl(\mathbf d(z)^\top\mathbf q(x)\bigr)$$

$$\mathbf d(z)=\mathrm{BERT}_d(z),\qquad \mathbf q(x)=\mathrm{BERT}_q(x)$$

Maximum inner product search (MIPS) finds the $K$ highest-scoring passages.

Note:
DPR 有两个编码器，一个读问题 x，一个读段落 z，把它们都变成向量。中间的点积是匹配分，分数越高，段落越靠前。文档库可以预先编码。每有一个新问题，只需要计算问题向量，然后去索引中找点积最大的 K 段。

[Lewis et al., Retrieval-Augmented Generation](https://arxiv.org/abs/2005.11401)

---

<!-- .slide: class="rag-page" id="rag-page-19" data-stanford-lecture="3" data-stanford-page="19" -->

## Generator: BART

- The generator $p(y\mid x,z)$ writes an answer one token at a time given the query $x$ and a retrieved passage $z$.
- An encoder–decoder model can implement the generator.
- BART takes $x$ and $z$ concatenated as its input.

Note:
走完检索这一步，手上已经有问题 x 和一段候选资料 z。BART 把两段文字拼在一起，由编码器一起读，再由解码器逐个词元写出答案 y。公式里的竖线就可以念成“已经看到了问题和这段资料”。同一个问题换一段证据，生成器给答案的概率也可能变化。

[Lewis et al., Retrieval-Augmented Generation](https://arxiv.org/abs/2005.11401)

---

<!-- .slide: class="rag-page" id="rag-page-20" data-stanford-lecture="3" data-stanford-page="20" -->

## RAG Performance on Open-Domain QA

<figure class="stanford-figure rag-figure">
  <a href="assets/stanford-rag/lecture03.pdf#page=20" target="_blank" rel="noopener">
    <img src="assets/stanford-rag/body-20.svg" alt="Two source tables report exact match on NQ, TriviaQA, WebQuestions, and CuratedTREC and human assessments of factuality and specificity.">
  </a>
</figure>

Note:
先看左表的 NQ 一列，DPR 的完全匹配得分是 41.5，RAG-Sequence 是 44.5。右表换了任务，请人评判为 Jeopardy! 生成的题目。在事实准确性上，42.7% 的比较判 RAG 更好。左表按答案是否匹配评分，右表是人的比较，两个数各有自己的含义。

[Lewis et al., Retrieval-Augmented Generation](https://arxiv.org/abs/2005.11401)

---

<!-- .slide: class="rag-page" id="rag-page-21" data-stanford-lecture="3" data-stanford-page="21" -->

## Different Variants of RAG (Gao et al, 2024)

<figure class="stanford-figure rag-figure">
  <a href="assets/stanford-rag/lecture03.pdf#page=21" target="_blank" rel="noopener">
    <img src="assets/stanford-rag/body-21.svg" alt="Three source diagrams compare naïve, advanced and modular retrieval-augmented generation.">
  </a>
</figure>

Note:
左边的基本 RAG 先建索引、再检索、最后生成。中间在这条路上多做一些事，比如搜索前改写问题，搜索后重新排候选。右边把这些步骤拆成可组合的模块。假如用户总用另一种说法问同一件事，可以先试改查询，观察检索变好了多少。

[Gao et al., Retrieval-Augmented Generation for Large Language Models](https://arxiv.org/abs/2312.10997)

---

<!-- .slide: class="rag-page" id="rag-page-22" data-stanford-lecture="3" data-stanford-page="22" -->

## Lecture Overview

<ul class="rag-contents" aria-label="Stanford RAG lecture contents">
  <li><a href="#rag-why-retrieval"><span>Why RAG</span><span>5 min</span></a></li>
  <li><a href="#rag-pipeline"><span>The RAG pipeline</span><span>10 min</span></a></li>
  <li aria-current="step"><a href="#rag-indexing"><span>Indexing: chunking and contextual retrieval</span><span>15 min</span></a></li>
  <li><a href="#rag-retrievers"><span>Retrieval: BM25, DPR and ColBERT</span><span>20 min</span></a></li>
  <li><a href="#rag-agentic"><span>Agentic RAG: Self-RAG and Search-R1</span><span>10 min</span></a></li>
  <li><a href="#rag-failure-modes"><span>Failure modes</span><span>15 min</span></a></li>
</ul>

Note:
现在先看索引。检索器每次从库里挑一条，那“一条”到底有多大？整篇讲义做一条，容易把多个主题混起来，每句话做一条，又可能丢掉前后条件。下面先讨论该怎样切、怎样保存背景，然后再看库很大时如何查得快。

---

<!-- .slide: class="rag-page" id="rag-indexing" data-stanford-lecture="3" data-stanford-page="23" -->

## What Makes A Good Retriever? Embeddings

| Type | Examples | One vector covers |
| --- | --- | --- |
| Static word | word2vec, GloVe | A word type |
| Contextual | BERT, RoBERTa | A token in context |
| Passage | Sentence-BERT, DPR, E5 | A chunk |
| Multimodal | CLIP | Text or an image in a shared space |
| Graph | node2vec, GNN encoders | A node or relation |

Retrieval needs a fixed-dimension vector per chunk and a similarity metric (cosine or inner product).

Note:
从表里选同一个词来想。静态词向量给这个词一个固定表示，BERT 的词元向量还反映它在当前句子里的意思，DPR 则把整个片段压成一个向量。其他行还能表示图像或图节点。选择表示之前，先说清最后要找回的东西是什么。

---

<!-- .slide: class="rag-page" id="rag-page-24" data-stanford-lecture="3" data-stanford-page="24" -->

## Chunking: Basic Unit in Retrieval

<figure class="stanford-figure rag-figure">
  <a href="assets/stanford-rag/lecture03.pdf#page=24" target="_blank" rel="noopener">
    <img src="assets/stanford-rag/body-24.svg" alt="Fixed windows, overlapping boundaries, semantic splits, metadata enrichment, and model-chosen boundaries appear alongside a chunking diagram.">
  </a>
</figure>

Note:
如果片段只有“增长了 3%”，我们连哪家公司都不知道。若整份年报只配一个向量，又会把许多主题混到一起。可以按固定长度切，相邻部分留一点重叠，也可以沿小标题切。一个实用的检查是，单独把找到的片段拿给同学，它够不够回答原问题？

---

<!-- .slide: class="rag-page" id="rag-page-25" data-stanford-lecture="3" data-stanford-page="25" -->

## Chunking: Same Text, Three Splits

<figure class="stanford-figure rag-figure">
  <a href="assets/stanford-rag/lecture03.pdf#page=25" target="_blank" rel="noopener">
    <img src="assets/stanford-rag/body-25.svg" alt="One illustrative grading paragraph is split into fixed-size, overlapping, and heading-based chunks.">
  </a>
</figure>

Note:
这页拿同一段课程规定试三种切法。要回答“里程碑什么时候交，能用迟交天数吗”，时间和限制都得读到。固定长度可能把它们拆散，少量重叠能带回邻近半句，沿标题切则可能保住整条规定。这是讲检索的样本文字，重点看每种切法留下了哪些证据。

---

<!-- .slide: class="rag-page" id="rag-page-26" data-stanford-lecture="3" data-stanford-page="26" -->

## Why Contextual Retrieval

<figure class="stanford-figure rag-figure">
  <a href="assets/stanford-rag/lecture03.pdf#page=26" target="_blank" rel="noopener">
    <img src="assets/stanford-rag/body-26.svg" alt="Two versions of the same ACME revenue passage show how a contextual prefix restores company, quarter and filing information.">
  </a>
</figure>

Note:
查询里有 ACME、2023 年第二季度和营收。原片段只说“本公司营收环比增长 3%”，数字在，谁和什么时候却没了。加一句公司名和季度之后，即使用同一个查询也更容易找到它。补充背景帮助定位，增长 3% 这个事实仍由原句提供。

[Anthropic, Contextual Retrieval](https://www.anthropic.com/engineering/contextual-retrieval)

---

<!-- .slide: class="rag-page" id="rag-page-27" data-stanford-lecture="3" data-stanford-page="27" -->

## Contextual Retrieval

<figure class="stanford-figure rag-figure">
  <a href="assets/stanford-rag/lecture03.pdf#page=27" target="_blank" rel="noopener">
    <img src="assets/stanford-rag/body-27.svg" alt="A preprocessing pipeline sends contextualized chunks to an embedding model and to BM25.">
  </a>
</figure>

Note:
在建库时，先给片段补一小段背景，再把文字送进两种索引。向量检索可能找到意思一样但措辞不同的段落，BM25 则能抓住公司名、产品编号等精确词。提问时把两份候选合在一起，同一个片段就多了两种被找到的机会。

[Anthropic, Contextual Retrieval](https://www.anthropic.com/engineering/contextual-retrieval)

---

<!-- .slide: class="rag-page" id="rag-page-28" data-stanford-lecture="3" data-stanford-page="28" -->

## Contextual Retrieval

<figure class="stanford-figure rag-figure">
  <a href="assets/stanford-rag/lecture03.pdf#page=28" target="_blank" rel="noopener">
    <img src="assets/stanford-rag/body-28.svg" alt="A prompt beside the pipeline supplies the complete document and a target chunk and asks for short retrieval context.">
  </a>
</figure>

Note:
右边的提示同时交给模型整篇文档和眼前的片段，让它写几句能定位这段话的背景。比如“这是 ACME 第二季度财报里对收入的说明”，已经够用户按公司和季度找回它。这段说明在建索引时生成一次，往后的问题都可以复用。

[Anthropic, Contextual Retrieval](https://www.anthropic.com/engineering/contextual-retrieval)

---

<!-- .slide: class="rag-page" id="rag-page-29" data-stanford-lecture="3" data-stanford-page="29" -->

## Contextual Embeddings Reduced Retrieval Failure Rate

<figure class="stanford-figure rag-figure">
  <a href="assets/stanford-rag/lecture03.pdf#page=29" target="_blank" rel="noopener">
    <img src="assets/stanford-rag/body-29.svg" alt="Four bars compare reported retrieval failure rates of 5.7%, 5.0%, 3.7% and 2.9% for standard and contextual retrieval.">
  </a>
</figure>

Note:
纵轴是未能在前 20 项找回证据的比例，越低越好。先看仅用向量的两根柱，加上背景后从 5.7% 降到 3.7%。再看混合检索，从 5.0% 降到 2.9%，下降了 2.1 个百分点。这里衡量的是是否找回证据，后续阅读器能否答对还要另外测。

[Anthropic, Contextual Retrieval](https://www.anthropic.com/engineering/contextual-retrieval)

---

<!-- .slide: class="rag-page" id="rag-page-30" data-stanford-lecture="3" data-stanford-page="30" -->

## Late Chunking

<figure class="stanford-figure rag-figure">
  <a href="assets/stanford-rag/lecture03.pdf#page=30" target="_blank" rel="noopener">
    <img src="assets/stanford-rag/body-30.svg" alt="Naïve chunking splits before encoding. Late chunking encodes the document first and pools token embeddings inside each span afterward.">
  </a>
</figure>

Note:
普通切法先把整篇分开，每一块的编码器只读眼前那块。晚切分先让长上下文编码器读整篇，再按块的边界，把块内词元的向量取平均。这样“它”这样的词有机会带上前面提到的公司信息。背景进了向量，每一块的文字仍然和原来一样。

[Günther et al., Late Chunking](https://arxiv.org/abs/2409.04701)

---

<!-- .slide: class="rag-page" id="rag-page-31" data-stanford-lecture="3" data-stanford-page="31" -->

## Retrieval Results with Long Late Chunking for Different Chunk Sizes

<figure class="stanford-figure rag-figure">
  <a href="assets/stanford-rag/lecture03.pdf#page=31" target="_blank" rel="noopener">
    <img src="assets/stanford-rag/body-31.svg" alt="Tables compare fixed-size and sentence boundaries, with grouped plots for WikiMultiHopQA, SummScreenFD and QMSum.">
  </a>
</figure>

Note:
先读表最右边的平均分。固定每块 256 个词元，普通切分是 52.2，晚切分是 54.0，固定每块五句话，两者是 52.4 和 54.3。下面再看各个块大小的柱子。尤其在短块上，能从前后文借到信息有时帮助更大，不同数据集的提升幅度也不同。

[Günther et al., Late Chunking](https://arxiv.org/abs/2409.04701)

---

<!-- .slide: class="rag-page" id="rag-page-32" data-stanford-lecture="3" data-stanford-page="32" -->

## Hierarchical/Tree-Structured Indexing: RAPTOR

<figure class="stanford-figure rag-figure">
  <a href="assets/stanford-rag/lecture03.pdf#page=32" target="_blank" rel="noopener">
    <img src="assets/stanford-rag/body-32.svg" alt="RAPTOR’s tree diagram shows leaves, clustered summaries, and the text and embedding stored in a node.">
  </a>
</figure>

Note:
RAPTOR 从底层的原文片段开始。先算向量，把内容相近的片段分组，再给每组写摘要，把摘要当成新的一层，重复这个过程，就得到一棵树。要找某个日期可以看叶子，要概括一整篇故事可以往上找。两种粒度的证据来自同一套原文。

[Sarthi et al., RAPTOR](https://arxiv.org/abs/2401.18059)

---

<!-- .slide: class="rag-page" id="rag-page-33" data-stanford-lecture="3" data-stanford-page="33" -->

## Hierarchical/Tree-Structured Indexing: RAPTOR

<figure class="stanford-figure rag-figure">
  <a href="assets/stanford-rag/lecture03.pdf#page=33" target="_blank" rel="noopener">
    <img src="assets/stanford-rag/body-33.svg" alt="Cinderella examples compare RAPTOR’s highlighted levels with passages selected by DPR.">
  </a>
</figure>

Note:
两个问题都问《灰姑娘》。橙色问“故事的主题是什么”，紫色问“她怎样得到幸福结局”。先找 25 号节点，两种颜色都圈了这份上层摘要。再往下看，橙框还选中了 11 和 15 两段原文。方框标的是 RAPTOR 选中的内容，底部箭头标的是段落检索器 DPR 找到的原文。对着同一种颜色看，就知道两种方法各找到了什么。

[Sarthi et al., RAPTOR](https://arxiv.org/abs/2401.18059)

---

<!-- .slide: class="rag-page" id="rag-page-34" data-stanford-lecture="3" data-stanford-page="34" -->

## GraphRAG: query-focused over LLM-built graph

<figure class="stanford-figure rag-figure">
  <a href="assets/stanford-rag/lecture03.pdf#page=34" target="_blank" rel="noopener">
    <img src="assets/stanford-rag/body-34.svg" alt="Source documents become entity and relationship records, graph communities, summaries and a global answer.">
  </a>
</figure>

Note:
想象几份材料分别提到同一个人和不同机构，单看任何一篇都看不全关系。GraphRAG 先把人、机构和它们的联系抽出来，给联系密切的群组写摘要。遇到跨材料的问题，可以让几个相关群组分别提供线索，再把局部答案合成一个整体答案。

[Edge et al., From Local to Global](https://arxiv.org/abs/2404.16130)

---

<!-- .slide: class="rag-page" id="rag-page-35" data-stanford-lecture="3" data-stanford-page="35" -->

## GraphRAG: More Variants (Han et al., 2025)

<figure class="stanford-figure rag-figure">
  <a href="assets/stanford-rag/lecture03.pdf#page=35" target="_blank" rel="noopener">
    <img src="assets/stanford-rag/body-35.svg" alt="A side-by-side diagram contrasts conventional RAG over text or images with retrieval over graph-structured data.">
  </a>
</figure>

Note:
沿着图的中间读，普通 RAG 和 GraphRAG 都得接收问题、找资料、组织证据、生成答案。右边换了资料的组织方式，把实体和关系显式存进图里。问“哪些机构通过同一个人有联系”时，边会特别有用，只查一句原文时，建图和维护关系也要花成本。

[Han et al., Graph Retrieval-Augmented Generation](https://arxiv.org/abs/2501.00309)

---

<!-- .slide: class="rag-page" id="rag-page-36" data-stanford-lecture="3" data-stanford-page="36" -->

## Vector Search

- Given a query vector, return the top-$k$ of $N$ chunk vectors.
- **Exact search** scans all vectors at a cost of $O(Nd)$ per query.
- **Approximate nearest neighbor search** trades a little recall for speed.

| Index | How it searches |
| --- | --- |
| Inverted file index (IVF) | Cluster the index and probe the nearest centroids. |
| Product quantization (PQ) | Compress each vector into a short code. |
| HNSW | Descend a multilayer proximity graph from a coarse layer. |

Note:
最直接的向量搜索，是拿问题和库里每个向量都比一遍。库里有 N 条、每条有 d 个数，一次查询大致要做 N 乘 d 的工作。表里的 IVF 先看最近的簇，PQ 把向量压成短码，HNSW 沿邻居关系找。追求速度时，可以再测一下少找回了多少相关片段。

---

<!-- .slide: class="rag-page" id="rag-page-37" data-stanford-lecture="3" data-stanford-page="37" -->

## HNSW

<figure class="stanford-figure rag-figure">
  <a href="assets/stanford-rag/lecture03.pdf#page=37" target="_blank" rel="noopener">
    <img src="assets/stanford-rag/body-37.svg" alt="The multilayer HNSW graph illustrates greedy search from a sparse upper layer to a dense bottom layer.">
  </a>
</figure>

Note:
看 HNSW 的上层，点稀疏，沿一条边就能跨过较大范围。每到一个点，看看有没有更接近问题的邻居，走到这一层不再变近，就下到更密的一层继续。最下面包含所有向量。上面的路先帮我们找到一个有希望的区域，下面再仔细找近邻。

[Malkov and Yashunin, HNSW](https://arxiv.org/abs/1603.09320)

---

<!-- .slide: class="rag-page" id="rag-page-38" data-stanford-lecture="3" data-stanford-page="38" -->

## HNSW

<figure class="stanford-figure rag-figure">
  <a href="assets/stanford-rag/lecture03.pdf#page=38" target="_blank" rel="noopener">
    <img src="assets/stanford-rag/body-38.svg" alt="A new element is linked within and between clusters as the HNSW index is constructed.">
  </a>
</figure>

Note:
刚才讲的是怎么沿路找，这一页讲路怎么建。插入新向量时，先随机决定它最高出现在哪一层，大多数点只在低层。然后在它出现的各层寻找邻居、建立连接，也尽量保留通向不同方向的边。以后查询能走得快，靠的是这些提前建好的连接。

[Malkov and Yashunin, HNSW](https://arxiv.org/abs/1603.09320)

---

<!-- .slide: class="rag-page" id="rag-page-39" data-stanford-lecture="3" data-stanford-page="39" -->

## Lecture Overview

<ul class="rag-contents" aria-label="Stanford RAG lecture contents">
  <li><a href="#rag-why-retrieval"><span>Why RAG</span><span>5 min</span></a></li>
  <li><a href="#rag-pipeline"><span>The RAG pipeline</span><span>10 min</span></a></li>
  <li><a href="#rag-indexing"><span>Indexing: chunking and contextual retrieval</span><span>15 min</span></a></li>
  <li aria-current="step"><a href="#rag-retrievers"><span>Retrieval: BM25, DPR and ColBERT</span><span>20 min</span></a></li>
  <li><a href="#rag-agentic"><span>Agentic RAG: Self-RAG and Search-R1</span><span>10 min</span></a></li>
  <li><a href="#rag-failure-modes"><span>Failure modes</span><span>15 min</span></a></li>
</ul>

Note:
库建好以后，下一步要决定，拿到同一份查询，哪段证据该排第一？接下来比较几种检索器时，请同时记住两件事，一件是它比较哪些东西，另一件是哪些计算能提前做好。后者常常决定一个办法能不能用在很大的文档库里。

---

<!-- .slide: class="rag-page" id="rag-retrievers" data-stanford-lecture="3" data-stanford-page="40" -->

## Different Types of Retrievers

How should we retrieve relevant passages?

- Word overlap (BM25)
- Vector retrieval (DPR, sentence vectors)
- Other neural retrieval systems (ColBERT)

Note:
同样找一段证据，可以有三种起点。BM25 先看查询词在文档里出现了多少，DPR 把整段和整个问题各用一个向量表示，ColBERT 则为每个词元保留向量，等打分时才逐个匹配。带着“匹配单位有多大”这个问题，就容易理解后面的速度和精度差别。

---

<!-- .slide: class="rag-page" id="rag-page-41" data-stanford-lecture="3" data-stanford-page="41" -->

## BM25: the most widely used (even today)

<figure class="stanford-figure rag-figure">
  <a href="assets/stanford-rag/lecture03.pdf#page=41" target="_blank" rel="noopener">
    <img src="assets/stanford-rag/body-41.svg" alt="The annotated BM25 formula labels inverse document frequency, within-document counts, average document length and collection statistics.">
  </a>
</figure>

Note:
先挑查询里的一个词，例如一个少见的产品编号。它只在很少几篇文档里出现，IDF 就给它较高权重。再看它在眼前这篇里出现了几次，并按文档长度做调整。把查询里各个词的贡献加起来，就是这一篇的 BM25 得分。

---

<!-- .slide: class="rag-page" id="rag-page-42" data-stanford-lecture="3" data-stanford-page="42" -->

## IDF Comparison and Term Frequency Saturation

<figure class="stanford-figure rag-figure">
  <a href="assets/stanford-rag/lecture03.pdf#page=42" target="_blank" rel="noopener">
    <img src="assets/stanford-rag/body-42.svg" alt="Two plots show IDF against document frequency and BM25 term-frequency saturation for several parameter choices.">
  </a>
</figure>

Note:
两张图讲两种“多”。左图看一个词在多少篇文档里出现，越常见，通常越难靠它区分文档。在右图的同一篇文档里，关键词从零次增加到一次很有用，从二十次增加到二十一次，新增的分数很小。右边这条逐渐变平的曲线，就是词频饱和。

---

<!-- .slide: class="rag-page" id="rag-page-43" data-stanford-lecture="3" data-stanford-page="43" -->

## DPR: dense passage retrieval (Karpukhin et al., 2020)

<figure class="stanford-figure rag-figure">
  <a href="assets/stanford-rag/lecture03.pdf#page=43" target="_blank" rel="noopener">
    <img src="assets/stanford-rag/body-43.svg" alt="Separate question and passage encoders feed a vector index and dot-product search for top-k passages.">
  </a>
</figure>

Note:
DPR 把建库和提问分成两段。建库时，每段文字先用段落编码器算好一个向量。用户提问以后，再用问题编码器算一个查询向量，取点积最大的 K 段。同一批文档经常要回答许多不同问题，把文档那一半的计算提前做完，会节省很多时间。

[Karpukhin et al., Dense Passage Retrieval](https://arxiv.org/abs/2004.04906)

---

<!-- .slide: class="rag-page" id="rag-page-44" data-stanford-lecture="3" data-stanford-page="44" -->

## DPR: dense passage retrieval (Karpukhin et al., 2020)

<figure class="stanford-figure rag-figure">
  <a href="assets/stanford-rag/lecture03.pdf#page=44" target="_blank" rel="noopener">
    <img src="assets/stanford-rag/body-44.svg" alt="The DPR training diagram shows a contrastive objective with positive and negative passages updating two encoders.">
  </a>
</figure>

Note:
训练时，一个问题配一段确实能回答它的材料，也配一些答不了它的材料。希望正例的匹配分高于负例。别的问题用的段落可以当负例，BM25 找到的、用词很像却缺少答案的段落更难。让模型学会区分后一种，对真实搜索尤其重要。

[Karpukhin et al., Dense Passage Retrieval](https://arxiv.org/abs/2004.04906)

---

<!-- .slide: class="rag-page" id="rag-page-45" data-stanford-lecture="3" data-stanford-page="45" -->

## Scoring a Retriever: Hit@k, Failed@k, nDCG@k

<figure class="stanford-figure rag-figure">
  <a href="assets/stanford-rag/lecture03.pdf#page=45" target="_blank" rel="noopener">
    <img src="assets/stanford-rag/body-45.svg" alt="Annotated equations define hit rate, failure rate and normalized discounted cumulative gain at k.">
  </a>
</figure>

Note:
十个问题里，有八个在前五段至少找到一条相关证据，Hit@5 就是 0.8，Failed@5 就是 0.2。证据排第一还是第五，对这个指标都算一次命中。如果关心学生最先读到的那一段，就看 nDCG。它给靠前的相关结果更多分，再与理想排序比较。

---

<!-- .slide: class="rag-page" id="rag-page-46" data-stanford-lecture="3" data-stanford-page="46" -->

## Scoring a Retriever: MRR@k, Recall@k

<figure class="stanford-figure rag-figure">
  <a href="assets/stanford-rag/lecture03.pdf#page=46" target="_blank" rel="noopener">
    <img src="assets/stanford-rag/body-46.svg" alt="Annotated equations distinguish reciprocal rank of the first hit from the fraction of relevant passages recovered.">
  </a>
</figure>

Note:
假设总共有四段相关资料，前五名只找到一段，排在第二。这个问题的倒数排名是二分之一，Recall@5 却只有四分之一。前五名完全没有相关段落，这个问题就记零。把各题的倒数排名平均，就是 MRR@5。一个指标关心多快遇到第一条证据，另一个关心本来能找到的证据收集齐了多少。

---

<!-- .slide: class="rag-page" id="rag-page-47" data-stanford-lecture="3" data-stanford-page="47" -->

## DPR beats BM25 on 4 of 5 datasets (Karpukhin et al., 2020)

<figure class="stanford-figure rag-figure">
  <a href="assets/stanford-rag/lecture03.pdf#page=47" target="_blank" rel="noopener">
    <img src="assets/stanford-rag/body-47.svg" alt="Top-20 and top-100 retrieval accuracy compares BM25, DPR, and their combination across five QA datasets.">
  </a>
</figure>

Note:
固定看 Top-20。NQ 上，BM25 找回含答案段落的比例是 59.1%，单数据集训练的 DPR 是 78.4%。换到 SQuAD，BM25 是 68.8%，DPR 是 63.2%，顺序反过来。标题里说五个数据集赢四个，这第五个也是结论的一部分。

[Karpukhin et al., Dense Passage Retrieval](https://arxiv.org/abs/2004.04906)

---

<!-- .slide: class="rag-page" id="rag-page-48" data-stanford-lecture="3" data-stanford-page="48" -->

## 1,000 QA pairs are enough to beat BM25

<figure class="stanford-figure rag-figure">
  <a href="assets/stanford-rag/lecture03.pdf#page=48" target="_blank" rel="noopener">
    <img src="assets/stanford-rag/body-48.svg" alt="A training-size plot and an end-to-end QA table compare DPR, BM25, and prior systems.">
  </a>
</figure>

Note:
左图的横轴是允许取回多少段，纵轴是前 K 段中找到答案证据的比例。固定同一个 K，比较蓝色 BM25 和橙色的 DPR，在这项实验里，用一千对训练问答就能超过 BM25。右表再多走一步，问的是从取回资料到最后把问题答对，端到端成绩怎么样。

[Karpukhin et al., Dense Passage Retrieval](https://arxiv.org/abs/2004.04906)

---

<!-- .slide: class="rag-page" id="rag-page-49" data-stanford-lecture="3" data-stanford-page="49" -->

## Hybrid Search and Reciprocal Rank Fusion

- **BM25** can miss paraphrases. **Dense retrieval** can miss rare strings such as error codes and product IDs.
- **Hybrid search** runs both retrievers and combines their ranked lists.
- **Reciprocal rank fusion** adds contributions based on rank. The same constant works across corpora and with any number of retrievers.

$$\mathrm{RRF}(d)=\sum_{r\in R}\frac{1}{k+\mathrm{rank}_{r}(d)},\qquad k=60$$

Note:
BM25 和向量检索各排一份榜单。RRF 只读名次，图中常数取 60。某段一边排第 1，一边排第 3，得分就是 1/61 加 1/63。只在一张榜单里出现的段落，只拿到那一项的分。即使两个检索器原本的分数量纲不同，也能用算出来的和排一份合并榜单。

---

<!-- .slide: class="rag-page" id="rag-page-50" data-stanford-lecture="3" data-stanford-page="50" -->

## Cross-Encoders and Reranking (Humeau et al., 2020)

<figure class="stanford-figure rag-figure">
  <a href="assets/stanford-rag/lecture03.pdf#page=50" target="_blank" rel="noopener">
    <img src="assets/stanford-rag/body-50.svg" alt="The source diagrams compare separately encoded inputs with full query–passage interaction in a cross-encoder.">
  </a>
</figure>

Note:
双编码器把问题和段落分开读，库里的段落能提前算好。交叉编码器把一个问题和一个段落放在一起读，可以仔细对照词与词的关系，但换了问题，这个组合就要重算。常见分工是先快速召回一小批候选，再用交叉编码器给这批候选重新排序。

[Humeau et al., Poly-encoders](https://arxiv.org/abs/1905.01969)

---

<!-- .slide: class="rag-page" id="rag-page-51" data-stanford-lecture="3" data-stanford-page="51" -->

## Late Interaction: Score Tokens, Not Documents

<figure class="stanford-figure rag-figure">
  <a href="assets/stanford-rag/lecture03.pdf#page=51" target="_blank" rel="noopener">
    <img src="assets/stanford-rag/body-51.svg" alt="Four interaction patterns culminate in token-level late interaction, with the MaxSim formula above.">
  </a>
</figure>

Note:
MaxSim 可以分两步算。拿问题里的第一个词元，到文档所有词元中找到和它最像的那个，记下最高分。对问题里的每个词元重复一次，再把各自的最高分加起来。于是一个文档拿高分，是因为它的不同位置能够分别支持查询里的若干细节。

[Khattab and Zaharia, ColBERT](https://arxiv.org/abs/2004.12832)

---

<!-- .slide: class="rag-page" id="rag-page-52" data-stanford-lecture="3" data-stanford-page="52" -->

## General Architecture of ColBERT

<figure class="stanford-figure rag-figure">
  <a href="assets/stanford-rag/lecture03.pdf#page=52" target="_blank" rel="noopener">
    <img src="assets/stanford-rag/body-52.svg" alt="Separate ColBERT query and document encoders feed per-query-token MaxSim operations and a final summed score.">
  </a>
</figure>

Note:
沿图里文档这一支走，文档词元的向量在建库时就存好了。问题来了，另一支再算查询词元的向量。直到两支在末端相遇，才做逐词元的最大匹配并加总，所以叫“晚交互”。它比整段只存一个向量保留了更多信息，索引也会占更大空间。

[Khattab and Zaharia, ColBERT](https://arxiv.org/abs/2004.12832)

---

<!-- .slide: class="rag-page" id="rag-page-53" data-stanford-lecture="3" data-stanford-page="53" -->

## ColBERT vs. Other Approaches

<figure class="stanford-figure rag-figure">
  <a href="assets/stanford-rag/lecture03.pdf#page=53" target="_blank" rel="noopener">
    <img src="assets/stanford-rag/body-53.svg" alt="Two ColBERT comparison tables report ranking quality, recall, latency and computation for baseline and neural methods.">
  </a>
</figure>

Note:
看上表的开发集 MRR@10，BM25 的 Anserini 实现是 18.7，端到端 ColBERT 是 36.0，再读同两行的延迟，是 62 毫秒和 458 毫秒。下面那张表换成“已有候选，现在只重排”的任务。先选对使用情景，才知道该对比哪组质量和耗时。

[Khattab and Zaharia, ColBERT](https://arxiv.org/abs/2004.12832)

---

<!-- .slide: class="rag-page" id="rag-page-54" data-stanford-lecture="3" data-stanford-page="54" -->

## Fast vs Slow Retrievers

<figure class="stanford-figure rag-figure">
  <a href="assets/stanford-rag/lecture03.pdf#page=54" target="_blank" rel="noopener">
    <img src="assets/stanford-rag/body-54.svg" alt="A source table compares BM25, DPR, ColBERT, and cross-encoders by stored index, latency, strengths and failure cases.">
  </a>
</figure>

Note:
给系统挑检索器时，可以从用户最常问什么开始。常搜编号、错误码，BM25 很合适，常用不同措辞描述同一件事，可以试 DPR，要核对细粒度证据，可以考虑 ColBERT，或给小批候选用交叉编码器。表里的延迟来自不同实验和硬件，自己部署还得重新测。

[Khattab and Zaharia, ColBERT](https://arxiv.org/abs/2004.12832)

---

<!-- .slide: class="rag-page" id="rag-page-55" data-stanford-lecture="3" data-stanford-page="55" -->

## Lecture Overview

<ul class="rag-contents" aria-label="Stanford RAG lecture contents">
  <li><a href="#rag-why-retrieval"><span>Why RAG</span><span>5 min</span></a></li>
  <li><a href="#rag-pipeline"><span>The RAG pipeline</span><span>10 min</span></a></li>
  <li><a href="#rag-indexing"><span>Indexing: chunking and contextual retrieval</span><span>15 min</span></a></li>
  <li><a href="#rag-retrievers"><span>Retrieval: BM25, DPR and ColBERT</span><span>20 min</span></a></li>
  <li aria-current="step"><a href="#rag-agentic"><span>Agentic RAG: Self-RAG and Search-R1</span><span>10 min</span></a></li>
  <li><a href="#rag-failure-modes"><span>Failure modes</span><span>15 min</span></a></li>
</ul>

Note:
到这里，每种方法都假定已经有一个问题，接下来要尽快找好资料。现在再往前问一句，这一刻真的需要搜索吗？第一轮只答出半个问题，下一轮应该搜什么？这就让检索从一个固定步骤，变成智能体可以选择的动作。

---

<!-- .slide: class="rag-page" id="rag-agentic" data-stanford-lecture="3" data-stanford-page="56" -->

## Agentic RAG: Retrieval inside the Loop

<figure class="stanford-figure rag-figure">
  <a href="assets/stanford-rag/lecture03.pdf#page=56" target="_blank" rel="noopener">
    <img src="assets/stanford-rag/body-56.svg" alt="The slide turns retrieval into an agent action and separates triggering search, choosing a query, and judging the evidence.">
  </a>
</figure>

Note:
回到答疑时间的例子。第一步问自己，有没有足够的证据直接回答？如果只有上学期的排队记录，第二步就该定好查询，去找本周的安排。资料回来再做第三个判断，是否已经够回答。要不要搜、搜什么、什么时候停，是三个不同的决定。

---

<!-- .slide: class="rag-page" id="rag-page-57" data-stanford-lecture="3" data-stanford-page="57" -->

## Self-RAG: Self-reflective RAG (Asai et al., 2024)

<figure class="stanford-figure rag-figure">
  <a href="assets/stanford-rag/lecture03.pdf#page=57" target="_blank" rel="noopener">
    <img src="assets/stanford-rag/body-57.svg" alt="Self-RAG decides whether to retrieve, generates candidate segments per passage, and critiques them before selection.">
  </a>
</figure>

Note:
图里的问题是“美国各州的名字从哪里来”。Self-RAG 可以先决定是否检索，再为不同段落分别生成候选回答。看三个分支的标记，有的说资料不相关，有的说答案只有部分依据。模型据此挑出较有支持的一段，再决定写下一段时是否还要查。

[Asai et al., Self-RAG](https://arxiv.org/abs/2310.11511)

---

<!-- .slide: class="rag-page" id="rag-page-58" data-stanford-lecture="3" data-stanford-page="58" -->

## CRAG: a critic grades the retrieval (Yan et al., 2024)

<figure class="stanford-figure rag-figure">
  <a href="assets/stanford-rag/lecture03.pdf#page=58" target="_blank" rel="noopener">
    <img src="assets/stanford-rag/body-58.svg" alt="A corrective retrieval evaluator routes correct, ambiguous and incorrect evidence to refinement or additional search.">
  </a>
</figure>

Note:
图中问的是“谁写了《Death of a Batman》的剧本？”评估器先看取回的材料和问题有多相关。沿绿色路线，材料里有相关证据，就过滤掉无关句子。沿红色路线，要再上网搜。拿不准时走黄色路线，两边的证据都用。CRAG 的重点是，检索结果能不能用，会直接改变下一步走哪条路。

[Yan et al., Corrective Retrieval Augmented Generation](https://arxiv.org/abs/2401.15884)

---

<!-- .slide: class="rag-page" id="rag-page-59" data-stanford-lecture="3" data-stanford-page="59" -->

## Search-R1: learn the search policy with RL (Jin et al., 2025)

<figure class="stanford-figure rag-figure">
  <a href="assets/stanford-rag/lecture03.pdf#page=59" target="_blank" rel="noopener">
    <img src="assets/stanford-rag/body-59.svg" alt="A worked Search-R1 trajectory alternates model output, search requests, retrieved information and a final answer.">
  </a>
</figure>

Note:
屏幕里的问题是“Jed Hoyer 和 John William Henry II 谁年长”。模型先查人名，又发现要比较年龄需要出生日期，于是分别补查。轨迹里最后用的是 1973 年和 1949 年，所以回答 John William Henry II 更年长。对照一下这两个年份。1949 年能在屏幕上的搜索结果中找到，1973 年出现在模型最后的说明里。展示的检索片段有省略，仅凭这张图还核实不了后一个年份。

[Jin et al., Search-R1](https://arxiv.org/abs/2503.09516)

---

<!-- .slide: class="rag-page" id="rag-page-60" data-stanford-lecture="3" data-stanford-page="60" -->

## Search-R1: learn the search policy with RL (Jin et al., 2025)

<figure class="stanford-figure rag-figure">
  <a href="assets/stanford-rag/lecture03.pdf#page=60" target="_blank" rel="noopener">
    <img src="assets/stanford-rag/body-60.svg" alt="Search-R1 diagrams show PPO and GRPO with a search engine, retrieved observations, and an outcome reward.">
  </a>
</figure>

Note:
同一段搜索记录里，模型写了查询和回答，搜索引擎提供了外部材料。训练时可以用最后答得对不对来奖励整条路线，但工具返回的词并不是模型选择的。Search-R1 在计算策略损失时屏蔽这些词，把学习信号用在模型能控制的查询和回答上。

[Jin et al., Search-R1](https://arxiv.org/abs/2503.09516)

---

<!-- .slide: class="rag-page" id="rag-page-61" data-stanford-lecture="3" data-stanford-page="61" -->

## Search-R1: learn the search policy with RL (Jin et al., 2025)

<figure class="stanford-figure rag-figure">
  <a href="assets/stanford-rag/lecture03.pdf#page=61" target="_blank" rel="noopener">
    <img src="assets/stanford-rag/body-61.svg" alt="Search-R1’s result table spans general and multi-hop QA datasets; two training plots track reward against response length or valid searches.">
  </a>
</figure>

Note:
固定看左表的 HotpotQA，普通 RAG 是 0.299，Search-R1-base 是 0.433。右下图的横轴是训练步数，蓝线表示有效搜索次数，红线表示奖励。这次训练里两者都增加。要解释某次搜索为什么有帮助，还得回到单道题，看它补回了哪条证据。

[Jin et al., Search-R1](https://arxiv.org/abs/2503.09516)

---

<!-- .slide: class="rag-page" id="rag-page-62" data-stanford-lecture="3" data-stanford-page="62" -->

## Lecture Overview

<ul class="rag-contents" aria-label="Stanford RAG lecture contents">
  <li><a href="#rag-why-retrieval"><span>Why RAG</span><span>5 min</span></a></li>
  <li><a href="#rag-pipeline"><span>The RAG pipeline</span><span>10 min</span></a></li>
  <li><a href="#rag-indexing"><span>Indexing: chunking and contextual retrieval</span><span>15 min</span></a></li>
  <li><a href="#rag-retrievers"><span>Retrieval: BM25, DPR and ColBERT</span><span>20 min</span></a></li>
  <li><a href="#rag-agentic"><span>Agentic RAG: Self-RAG and Search-R1</span><span>10 min</span></a></li>
  <li aria-current="step"><a href="#rag-failure-modes"><span>Failure modes</span><span>15 min</span></a></li>
</ul>

Note:
最后用一道答错的题检查整条链。先找本来应该用的原文，再看它有没有进入候选、模型实际读到了什么、为什么决定停止搜索。把这些记录接起来，才能判断下一步要改索引、改阅读，还是改智能体何时继续查的规则。

---

<!-- .slide: class="rag-page" id="rag-failure-modes" data-stanford-lecture="3" data-stanford-page="63" -->

## Issues with RAG

| Retrieval-side | Reader-side | Loop-side |
| --- | --- | --- |
| **Recall ceiling.** The needed passage is missing. | **Lost in the middle.** Position bias can hide relevant evidence. | **Compounding error.** An early mistake changes later decisions. |
| **Stale index.** Embeddings lag behind document updates. | **Distraction.** Similar passages can be irrelevant. | **No stopping rule.** The agent lacks a clear condition for finishing. |
| **Permission leak.** A result exposes restricted content. | **Conflicting evidence.** Sources or prior knowledge disagree. | **Prompt injection.** Retrieved text can steer the agent. |

Note:
还是那道答疑题。新通知没入库，属于检索层的问题，通知已送进模型，它却漏看中间的日期，属于阅读层的问题，第一次查错以后一直沿错方向继续搜，就是行动循环的问题。顺着三列排查，也别漏掉资料的访问权限、来源互相矛盾，以及外部文字是否使助手偏离用户的目标。
