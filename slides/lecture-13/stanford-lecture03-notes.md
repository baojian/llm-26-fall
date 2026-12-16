# Stanford CS329Z Lecture 3 · RAG + Agents

This reader covers all 63 pages of Diyi Yang’s Stanford lecture. The Fudan appendix uses its cover and the technical sequence from PDF pages 10–63. The headings and PDF links use the original PDF page order. From PDF page 21 onward, the number printed on some slides is one higher. Notes paraphrase the lecture, with time links marking the spoken topic. The announcements on page 2 have no distinct passage in the recording.

[Open the side-by-side reader](stanford-review.html?lecture=3#p=1) · [Original source PDF](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf) · [Local copy](assets/stanford-rag/lecture03.pdf) · [Stanford lecture video](https://www.youtube.com/watch?v=psLc-46GqY0) · [Timed English captions](https://reducer.xgoose.org/items/13925)

| Original PDF pages | Jump to the reader |
| --- | --- |
| 1–8 | [Welcome and Stanford project guidance](stanford-review.html?lecture=3#p=1) |
| 9–14 | [Why retrieval](stanford-review.html?lecture=3#p=9) |
| 15–21 | [The RAG pipeline](stanford-review.html?lecture=3#p=15) |
| 22–38 | [Indexing and chunking](stanford-review.html?lecture=3#p=22) |
| 39–54 | [Retrievers, ranking and evaluation](stanford-review.html?lecture=3#p=39) |
| 55–61 | [Agentic RAG](stanford-review.html?lecture=3#p=55) |
| 62–63 | [Failure modes](stanford-review.html?lecture=3#p=62) |

## 01 · RAG + Agents

[PDF page 1](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=1) · [0:05](https://www.youtube.com/watch?v=psLc-46GqY0&t=5s) · Spoken topic

Yang opens Stanford’s third lecture by connecting retrieval to the agent loop. Ask students to keep one distinction in view throughout the appendix: fetching evidence is an action, and the model still has to decide how to use the result.

## 02 · Announcements

[PDF page 2](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=2) · Slide only

These were administrative notices for Stanford CS329Z in fall 2026. The available recording moves from the welcome into the project overview, so this page has no separate spoken cue.

## 03 · Lecture Overview

[PDF page 3](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=3) · [0:12](https://www.youtube.com/watch?v=psLc-46GqY0&t=12s) · Spoken topic

The Stanford agenda budgets five minutes for projects and 75 minutes for the technical material. The recording begins this part with a brief overview of the project guidance.

## 04 · Pick A Topic that You’re Excited About

[PDF page 4](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=4) · [0:21](https://www.youtube.com/watch?v=psLc-46GqY0&t=21s) · Spoken topic

Yang invites students to start from an agent they want to build. Work through the questions about its task, research question, data or APIs, framework, and evidence of success before choosing an implementation.

## 05 · Pick A Topic that You’re Excited About

[PDF page 5](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=5) · [0:54](https://www.youtube.com/watch?v=psLc-46GqY0&t=54s) · Spoken topic

The Stanford project connects building with evaluation. A promising demonstration becomes a research project when the team defines its tasks and baselines, shows how success is measured, and reports recurring failures.

## 06 · Example Topics for CS329Z Course Projects

[PDF page 6](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=6) · [2:33](https://www.youtube.com/watch?v=psLc-46GqY0&t=153s) · Spoken topic

The left column gives research questions, while the right gives concrete agents someone might build. A syllabus reader, for example, becomes an experiment when its date extraction is compared against a baseline across many syllabi.

## 07 · Project Team and Key Considerations

[PDF page 7](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=7) · [4:29](https://www.youtube.com/watch?v=psLc-46GqY0&t=269s) · Spoken topic

This page describes Stanford’s team arrangements. Yang emphasizes checking data access, framework support, compute, and evaluation before committing to a topic. The Fudan course uses its own individual-project requirements.

## 08 · Recommendations for Successful Projects

[PDF page 8](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=8) · [4:50](https://www.youtube.com/watch?v=psLc-46GqY0&t=290s) · Spoken topic

Yang recommends obtaining the data early, making steady progress and asking a research question that an experiment can answer. Good figures should make what was learned clear enough for a reader to inspect.

## 09 · Lecture Overview

[PDF page 9](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=9) · [5:52](https://www.youtube.com/watch?v=psLc-46GqY0&t=352s) · Spoken topic

Yang turns from course projects to the RAG pipeline. By the end, students should be able to choose what to index, explain how search works, and locate a failure in the system.

## 10 · Why Retrieval?

[PDF page 10](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=10) · [6:40](https://www.youtube.com/watch?v=psLc-46GqY0&t=400s) · Spoken topic

The office-hours question depends on recent local evidence. A generic answer sounds plausible, but the queue log gives the assistant a reason to recommend Thursday morning. Ask students which evidence would make them change that answer.

## 11 · Using Retrieval to Overcome LMs’ Shortcomings

[PDF page 11](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=11) · [7:52](https://www.youtube.com/watch?v=psLc-46GqY0&t=472s) · Spoken topic

Retrieval lets the system bring in information at the moment it is needed. A changing fact can be updated in the document collection. A retrieved passage can also serve as a source that a reader can check.

## 12 · Retrieval Often Used in Open-Domain QA

[PDF page 12](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=12) · [8:46](https://www.youtube.com/watch?v=psLc-46GqY0&t=526s) · Spoken topic

Use the Warsaw question to trace the two jobs in open-domain QA. The retriever narrows Wikipedia to a handful of articles and the reader extracts an answer from those articles. Each component can fail independently.

[Chen et al., Reading Wikipedia to Answer Open-Domain Questions](https://arxiv.org/abs/1704.00051)

## 13 · Retriever-Reader Framework

[PDF page 13](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=13) · [9:44](https://www.youtube.com/watch?v=psLc-46GqY0&t=584s) · Spoken topic

Write down the collection, query and answer. The retriever reduces a potentially huge collection to K passages. The reader then works with the query and that smaller candidate set. A classic system can pair a sparse retriever with a trained reader.

[Chen et al., Reading Wikipedia to Answer Open-Domain Questions](https://arxiv.org/abs/1704.00051)

## 14 · Retrieval Augmented Generation (RAG)

[PDF page 14](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=14) · [11:13](https://www.youtube.com/watch?v=psLc-46GqY0&t=673s) · Spoken topic

Follow the query encoder to the index, the scored passages to the generator, and the generated answers to the marginalization step. The original RAG setup combines non-parametric document memory with a parametric generator.

[Lewis et al., Retrieval-Augmented Generation](https://arxiv.org/abs/2005.11401)

## 15 · Lecture Overview

[PDF page 15](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=15) · [12:54](https://www.youtube.com/watch?v=psLc-46GqY0&t=774s) · Spoken topic

The next part opens up the probabilistic model. Track two quantities separately: a passage’s relevance to the query and the answer’s probability given that passage.

## 16 · Deep Dive into RAG

[PDF page 16](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=16) · [13:08](https://www.youtube.com/watch?v=psLc-46GqY0&t=788s) · Spoken topic

Each candidate passage contributes to the answer in proportion to its retrieval probability. For RAG-Sequence the latent passage is shared across the sequence. RAG-Token marginalizes over the candidate passages again for each generated token.

[Lewis et al., Retrieval-Augmented Generation](https://arxiv.org/abs/2005.11401)

## 17 · Deep Dive into RAG

[PDF page 17](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=17) · [14:32](https://www.youtube.com/watch?v=psLc-46GqY0&t=872s) · Spoken topic

Training rewards the system for assigning high marginal probability to the observed answer. Both the retriever and generator can receive a training signal through the likelihood, without an explicitly supplied correct passage for every example.

[Lewis et al., Retrieval-Augmented Generation](https://arxiv.org/abs/2005.11401)

## 18 · Retriever: DPR

[PDF page 18](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=18) · [15:05](https://www.youtube.com/watch?v=psLc-46GqY0&t=905s) · Spoken topic

DPR separately encodes the question and each passage. A dot product gives the relevance score. Passage vectors can be indexed offline, leaving a question encoding and maximum inner-product search at query time.

[Lewis et al., Retrieval-Augmented Generation](https://arxiv.org/abs/2005.11401)

## 19 · Generator: BART

[PDF page 19](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=19) · [16:34](https://www.youtube.com/watch?v=psLc-46GqY0&t=994s) · Spoken topic

BART illustrates the generator side. Concatenate the question and the retrieved text for the encoder, and let the decoder generate answer tokens. A different encoder–decoder can fill the same role.

[Lewis et al., Retrieval-Augmented Generation](https://arxiv.org/abs/2005.11401)

## 20 · RAG Performance on Open-Domain QA

[PDF page 20](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=20) · [17:24](https://www.youtube.com/watch?v=psLc-46GqY0&t=1044s) · Spoken topic

The two tables measure different outcomes. Compare exact match on four open-domain QA datasets in the first table, then examine factuality and specificity in the human judgments of Jeopardy question generation.

[Lewis et al., Retrieval-Augmented Generation](https://arxiv.org/abs/2005.11401)

## 21 · Different Variants of RAG (Gao et al, 2024)

[PDF page 21](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=21) · [18:37](https://www.youtube.com/watch?v=psLc-46GqY0&t=1117s) · Spoken topic

The simplest design indexes documents, retrieves passages and generates a response. The next design adds processing before and after retrieval. The modular design treats routing, rewriting, retrieval and reranking as parts that can be composed.

[Gao et al., Retrieval-Augmented Generation for Large Language Models](https://arxiv.org/abs/2312.10997)

## 22 · Lecture Overview

[PDF page 22](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=22) · [23:33](https://www.youtube.com/watch?v=psLc-46GqY0&t=1413s) · Spoken topic

After the questions about the original RAG pipeline, Yang turns to the index. The choice of retrieval unit determines which pieces of evidence can be matched against a query.

## 23 · What Makes A Good Retriever? Embeddings

[PDF page 23](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=23) · [23:53](https://www.youtube.com/watch?v=psLc-46GqY0&t=1433s) · Spoken topic

A vector can represent a word type, a contextual token, a passage, an image or a graph node. Decide what a single index entry represents before choosing the encoder and its similarity function.

## 24 · Chunking: Basic Unit in Retrieval

[PDF page 24](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=24) · [26:23](https://www.youtube.com/watch?v=psLc-46GqY0&t=1583s) · Spoken topic

Small chunks can lose the context needed to identify a fact. Large chunks can mix several topics into one representation. Overlap and document structure offer different ways to keep related information together.

## 25 · Chunking: Same Text, Three Splits

[PDF page 25](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=25) · [28:24](https://www.youtube.com/watch?v=psLc-46GqY0&t=1704s) · Spoken topic

Follow the deadline and its exception through all three splits. A fixed boundary can separate a time from its condition. Overlap repeats some text. Splitting on the heading keeps the rule together when the document is structured appropriately.

## 26 · Why Contextual Retrieval

[PDF page 26](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=26) · [29:27](https://www.youtube.com/watch?v=psLc-46GqY0&t=1767s) · Spoken topic

The bare growth figure lacks the company and reporting quarter. The contextualized version carries those identifiers into the searchable text, so the user’s query can match them. The figures are part of the slide’s example.

[Anthropic, Contextual Retrieval](https://www.anthropic.com/engineering/contextual-retrieval)

## 27 · Contextual Retrieval

[PDF page 27](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=27) · [30:47](https://www.youtube.com/watch?v=psLc-46GqY0&t=1847s) · Spoken topic

In the indexing stage, generate a short description of each chunk in its document, prepend it, and index the enriched text. The diagram shows both an embedding index for semantic matches and a lexical index for exact terms.

[Anthropic, Contextual Retrieval](https://www.anthropic.com/engineering/contextual-retrieval)

## 28 · Contextual Retrieval

[PDF page 28](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=28) · [32:31](https://www.youtube.com/watch?v=psLc-46GqY0&t=1951s) · Spoken topic

The callout shows what information goes into the contextualization prompt: the whole document and the individual chunk. The requested output is a short, chunk-specific description. It is produced at indexing time and accompanies that chunk.

[Anthropic, Contextual Retrieval](https://www.anthropic.com/engineering/contextual-retrieval)

## 29 · Contextual Embeddings Reduced Retrieval Failure Rate

[PDF page 29](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=29) · [33:11](https://www.youtube.com/watch?v=psLc-46GqY0&t=1991s) · Spoken topic

Read the chart as a retrieval failure rate, so a lower bar is better. In this comparison, contextualizing embeddings changes the rate from 5.7% to 3.7%, and contextualizing the hybrid setup changes it from 5.0% to 2.9%.

[Anthropic, Contextual Retrieval](https://www.anthropic.com/engineering/contextual-retrieval)

## 30 · Late Chunking

[PDF page 30](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=30) · [34:19](https://www.youtube.com/watch?v=psLc-46GqY0&t=2059s) · Spoken topic

Late chunking first runs a long-context encoder over the document. Pool the contextual token vectors within each chunk afterward. Each vector can reflect the surrounding document without writing an extra textual prefix for every chunk.

[Günther et al., Late Chunking](https://arxiv.org/abs/2409.04701)

## 31 · Retrieval Results with Long Late Chunking for Different Chunk Sizes

[PDF page 31](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=31) · [35:38](https://www.youtube.com/watch?v=psLc-46GqY0&t=2138s) · Spoken topic

Compare the naïve and late rows at a fixed boundary setting, then look across chunk sizes in the charts. Yang points out that small chunks can benefit particularly from information borrowed from their neighbors.

[Günther et al., Late Chunking](https://arxiv.org/abs/2409.04701)

## 32 · Hierarchical/Tree-Structured Indexing: RAPTOR

[PDF page 32](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=32) · [36:29](https://www.youtube.com/watch?v=psLc-46GqY0&t=2189s) · Spoken topic

RAPTOR builds a tree bottom up: embed chunks, cluster related items and summarize each cluster, then repeat. A narrow factual query may match a leaf, while a broader question may benefit from a summary at a higher level.

[Sarthi et al., RAPTOR](https://arxiv.org/abs/2401.18059)

## 33 · Hierarchical/Tree-Structured Indexing: RAPTOR

[PDF page 33](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=33) · [37:56](https://www.youtube.com/watch?v=psLc-46GqY0&t=2276s) · Spoken topic

Compare the two Cinderella questions. A thematic question may need a summary, while a specific event can be grounded in individual passages. The colored outlines and arrows show the material chosen by hierarchical and flat retrieval.

[Sarthi et al., RAPTOR](https://arxiv.org/abs/2401.18059)

## 34 · GraphRAG: query-focused over LLM-built graph

[PDF page 34](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=34) · [38:44](https://www.youtube.com/watch?v=psLc-46GqY0&t=2324s) · Spoken topic

When an answer draws on facts scattered across documents, a graph can connect entities and relations. The illustrated pipeline groups them into communities, summarizes those communities, and combines partial answers for a broad query.

[Edge et al., From Local to Global](https://arxiv.org/abs/2404.16130)

## 35 · GraphRAG: More Variants (Han et al., 2025)

[PDF page 35](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=35) · [39:51](https://www.youtube.com/watch?v=psLc-46GqY0&t=2391s) · Spoken topic

Yang broadens the example from document text to other graph-shaped collections. Ask where graph construction is justified by the kind of question and by the indexing cost. A local lookup and a cross-community synthesis have different needs.

[Han et al., Graph Retrieval-Augmented Generation](https://arxiv.org/abs/2501.00309)

## 36 · Vector Search

[PDF page 36](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=36) · [45:11](https://www.youtube.com/watch?v=psLc-46GqY0&t=2711s) · Spoken topic

The next problem is retrieving top-k vectors efficiently. An exact scan compares the query with every item. Approximate indexes reduce the search space or compress representations, trading some recall for lower query cost.

## 37 · HNSW

[PDF page 37](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=37) · [46:33](https://www.youtube.com/watch?v=psLc-46GqY0&t=2793s) · Spoken topic

Read HNSW from the sparsest layer down. Long hops on upper layers reach a useful neighborhood. Denser lower layers refine the search, with every vector represented on the bottom layer.

[Malkov and Yashunin, HNSW](https://arxiv.org/abs/1603.09320)

## 38 · HNSW

[PDF page 38](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=38) · [47:48](https://www.youtube.com/watch?v=psLc-46GqY0&t=2868s) · Spoken topic

This backup page explains construction. A new vector receives a random top level, then links to a bounded set of neighbors across its layers. The extra links help the search move between regions of the graph.

[Malkov and Yashunin, HNSW](https://arxiv.org/abs/1603.09320)

## 39 · Lecture Overview

[PDF page 39](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=39) · [48:45](https://www.youtube.com/watch?v=psLc-46GqY0&t=2925s) · Spoken topic

With an index in place, the lecture turns to ranking. Keep track of what each method precomputes and which operations still depend on the live query.

## 40 · Different Types of Retrievers

[PDF page 40](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=40) · [49:01](https://www.youtube.com/watch?v=psLc-46GqY0&t=2941s) · Spoken topic

Yang groups retrievers by how they score a match. BM25 uses word overlap, a dense bi-encoder uses vectors, and a model such as ColBERT compares contextual token representations later in scoring.

## 41 · BM25: the most widely used (even today)

[PDF page 41](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=41) · [49:22](https://www.youtube.com/watch?v=psLc-46GqY0&t=2962s) · Spoken topic

Read the terms in the BM25 formula separately. IDF weights the rarity of a query term. Term frequency and document length determine how much that term contributes in this document. The formula on this source page uses the Robertson-style IDF.

## 42 · IDF Comparison and Term Frequency Saturation

[PDF page 42](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=42) · [50:56](https://www.youtube.com/watch?v=psLc-46GqY0&t=3056s) · Spoken topic

The left plot shows how the IDF contribution changes as a term appears in more documents. The right shows diminishing gains from repeated occurrences. The saturation parameter controls how quickly the curve levels off.

## 43 · DPR: dense passage retrieval (Karpukhin et al., 2020)

[PDF page 43](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=43) · [53:16](https://www.youtube.com/watch?v=psLc-46GqY0&t=3196s) · Spoken topic

A bi-encoder can precompute passage vectors. At query time, encode the question, score indexed passages by their inner products and return the best candidates. Ask which computation grows with corpus size and which is performed once per query.

[Karpukhin et al., Dense Passage Retrieval](https://arxiv.org/abs/2004.04906)

## 44 · DPR: dense passage retrieval (Karpukhin et al., 2020)

[PDF page 44](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=44) · [54:15](https://www.youtube.com/watch?v=psLc-46GqY0&t=3255s) · Spoken topic

DPR learns these embeddings by ranking a relevant passage above alternatives. Other examples in the batch provide negatives, and lexical retrieval can supply hard negatives that look relevant but fail to answer the question.

[Karpukhin et al., Dense Passage Retrieval](https://arxiv.org/abs/2004.04906)

## 45 · Scoring a Retriever: Hit@k, Failed@k, nDCG@k

[PDF page 45](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=45) · [55:50](https://www.youtube.com/watch?v=psLc-46GqY0&t=3350s) · Spoken topic

Hit@k asks whether any relevant item appears; Failed@k is its complement. nDCG also rewards the ordering of relevant items and normalizes by the best achievable order. The three quantities capture different retrieval failures.

## 46 · Scoring a Retriever: MRR@k, Recall@k

[PDF page 46](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=46) · [57:52](https://www.youtube.com/watch?v=psLc-46GqY0&t=3472s) · Spoken topic

Reciprocal rank gives more credit when the first relevant passage is near the top. Recall asks what proportion of all relevant passages were recovered. Several relevant passages can make these two measures tell different stories.

## 47 · DPR beats BM25 on 4 of 5 datasets (Karpukhin et al., 2020)

[PDF page 47](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=47) · [58:36](https://www.youtube.com/watch?v=psLc-46GqY0&t=3516s) · Spoken topic

Use the table to compare like-for-like cutoffs and datasets. The heading summarizes the original paper’s four-of-five result, and the rows distinguish single-dataset training from training on combined data. Inspect which dataset departs from the overall trend.

[Karpukhin et al., Dense Passage Retrieval](https://arxiv.org/abs/2004.04906)

## 48 · 1,000 QA pairs are enough to beat BM25

[PDF page 48](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=48) · [59:30](https://www.youtube.com/watch?v=psLc-46GqY0&t=3570s) · Spoken topic

The left figure varies the amount of training data and the number of retrieved passages. The right table compares end-to-end QA scores. The claim about 1,000 pairs refers to this experiment and its benchmarks.

[Karpukhin et al., Dense Passage Retrieval](https://arxiv.org/abs/2004.04906)

## 49 · Hybrid Search and Reciprocal Rank Fusion

[PDF page 49](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=49) · [1:00:21](https://www.youtube.com/watch?v=psLc-46GqY0&t=3621s) · Spoken topic

Sparse and dense retrieval make different errors. Run both, then combine ranks with reciprocal rank fusion. Because the inputs are ranks, a lexical score and a dense similarity score can contribute on the same footing.

## 50 · Cross-Encoders and Reranking (Humeau et al., 2020)

[PDF page 50](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=50) · [1:02:39](https://www.youtube.com/watch?v=psLc-46GqY0&t=3759s) · Spoken topic

A bi-encoder can index each passage in advance. A cross-encoder sees query and passage together, enabling full interaction but requiring a fresh computation for every pair considered. This makes it attractive for reranking a shortlist.

[Humeau et al., Poly-encoders](https://arxiv.org/abs/1905.01969)

## 51 · Late Interaction: Score Tokens, Not Documents

[PDF page 51](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=51) · [1:03:16](https://www.youtube.com/watch?v=psLc-46GqY0&t=3796s) · Spoken topic

ColBERT keeps contextual vectors for individual tokens. For each query token, find the most similar document token and add those maxima. The diagrams separate the time spent encoding from the time spent comparing a particular pair.

[Khattab and Zaharia, ColBERT](https://arxiv.org/abs/2004.12832)

## 52 · General Architecture of ColBERT

[PDF page 52](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=52) · [1:06:31](https://www.youtube.com/watch?v=psLc-46GqY0&t=3991s) · Spoken topic

Trace a query token up to its MaxSim operator and then to the sum. Document token vectors can be produced offline. Query-dependent comparisons remain at scoring time.

[Khattab and Zaharia, ColBERT](https://arxiv.org/abs/2004.12832)

## 53 · ColBERT vs. Other Approaches

[PDF page 53](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=53) · [1:06:56](https://www.youtube.com/watch?v=psLc-46GqY0&t=4016s) · Spoken topic

The source tables put quality alongside retrieval and reranking costs. Compare systems within the same evaluation setting and cutoff. A ranking improvement matters in practice only if the intended serving budget can support it.

[Khattab and Zaharia, ColBERT](https://arxiv.org/abs/2004.12832)

## 54 · Fast vs Slow Retrievers

[PDF page 54](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=54) · [1:07:26](https://www.youtube.com/watch?v=psLc-46GqY0&t=4046s) · Spoken topic

Read across each row to connect the representation stored offline with work done at query time. The latency figures come from different source studies and hardware. They illustrate the tradeoffs and are not a controlled speed ranking.

[Khattab and Zaharia, ColBERT](https://arxiv.org/abs/2004.12832)

## 55 · Lecture Overview

[PDF page 55](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=55) · [1:08:22](https://www.youtube.com/watch?v=psLc-46GqY0&t=4102s) · Spoken topic

Yang moves from retrievers as fixed pipeline stages to retrieval as an action. An agent needs a decision rule for initiating search and for deciding when the gathered evidence is enough.

## 56 · Agentic RAG: Retrieval inside the Loop

[PDF page 56](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=56) · [1:08:42](https://www.youtube.com/watch?v=psLc-46GqY0&t=4122s) · Spoken topic

Ask three questions at each turn. Should the agent retrieve at all? If it retrieves, which query should it issue? After reading the result, should it answer or continue? This links RAG directly to the action–observation loop.

## 57 · Self-RAG: Self-reflective RAG (Asai et al., 2024)

[PDF page 57](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=57) · [1:09:26](https://www.youtube.com/watch?v=psLc-46GqY0&t=4166s) · Spoken topic

Self-RAG uses learned reflection tokens to decide when to retrieve, assess relevance and support, and choose among generated segments. Follow one candidate from retrieval through critique to selection.

[Asai et al., Self-RAG](https://arxiv.org/abs/2310.11511)

## 58 · CRAG: a critic grades the retrieval (Yan et al., 2024)

[PDF page 58](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=58) · [1:10:51](https://www.youtube.com/watch?v=psLc-46GqY0&t=4251s) · Spoken topic

CRAG places a retrieval evaluator before generation. Sufficient evidence can be refined, low-confidence evidence can trigger another search, and ambiguous evidence can combine sources. The evaluator can be added independently of the generator.

[Yan et al., Corrective Retrieval Augmented Generation](https://arxiv.org/abs/2401.15884)

## 59 · Search-R1: learn the search policy with RL (Jin et al., 2025)

[PDF page 59](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=59) · [1:11:56](https://www.youtube.com/watch?v=psLc-46GqY0&t=4316s) · Spoken topic

Search-R1 treats searching as a learned decision in a multi-turn reasoning trajectory. The example interleaves reasoning, a search request and returned information. The visible trace is abbreviated, so it cannot establish exactly how every intermediate conclusion was reached.

[Jin et al., Search-R1](https://arxiv.org/abs/2503.09516)

## 60 · Search-R1: learn the search policy with RL (Jin et al., 2025)

[PDF page 60](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=60) · [1:13:05](https://www.youtube.com/watch?v=psLc-46GqY0&t=4385s) · Spoken topic

In training, model-generated tokens and search-engine observations have different roles. The system can reward the end answer while masking externally supplied tokens from the policy objective. The page shows the training setups and the interaction format.

[Jin et al., Search-R1](https://arxiv.org/abs/2503.09516)

## 61 · Search-R1: learn the search policy with RL (Jin et al., 2025)

[PDF page 61](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=61) · [1:14:09](https://www.youtube.com/watch?v=psLc-46GqY0&t=4449s) · Spoken topic

The authors compare search-trained models with prompting and supervised baselines on several QA datasets. The adjacent plots show how reward and search behavior change over training. Read the table before generalizing beyond this particular setup.

[Jin et al., Search-R1](https://arxiv.org/abs/2503.09516)

## 62 · Lecture Overview

[PDF page 62](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=62) · [1:14:40](https://www.youtube.com/watch?v=psLc-46GqY0&t=4480s) · Spoken topic

The final topic is where the system can fail. Keeping retrieval, reading and the agent loop distinct makes it easier to determine what to measure and which component should change.

## 63 · Issues with RAG

[PDF page 63](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=63) · [1:14:54](https://www.youtube.com/watch?v=psLc-46GqY0&t=4494s) · Spoken topic

Walk through one failure at each level. A missing source sets a ceiling on the retriever. A reader can overlook a passage it received. A loop can continue searching after it already has enough evidence. The same wrong final answer can arise from any of these paths.
