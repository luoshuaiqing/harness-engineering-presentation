 # Harness Engineering — 演讲口稿 (中英混合)

> 风格说明：技术术语保留英文（agent, harness, PR, lint, worktree...），叙述用中文。语气偏 conversational，不要照念。

---

## Slide 01 · From Prompt → Context → Harness（背景铺垫）

**先解释 "harness" 是什么（30 秒）**
> 大家好。在进入正题之前，先说一下 **harness** 这个词。
> 它的本意是**马具** —— 套在马身上的那套装备：缰绳、挽具、眼罩、还有给驾车人的反馈。
> 一匹马力气再大，没有 harness，要么乱跑、要么拉不动。**Harness 不是限制马，是让马的力量能被有效使用**。
> 把这个比喻搬到 AI 上：harness 就是**包裹在模型外面的那套系统** —— 让一个强大的模型能做出**可靠、有用的工作**。

**讲三个时代（这是核心 framing，要讲清楚）**

> 过去几年，跟 AI 打交道的方式经历了**三个时代**：

1. **Prompt Engineering（提示词工程）**
   - 关注点：**怎么把话说对**。
   - 模型当成一个聪明的 oracle，调一句话的措辞、加 few-shot 例子。
   - 代表场景：ChatGPT 早期，大家研究 "Let's think step by step" 这种咒语。

2. **Context Engineering（上下文工程）**
   - 关注点：**给模型看什么**。
   - 不再纠结一句话怎么写，而是决定哪些 doc / 例子 / 工具 / memory 进入 context window。
   - 代表场景：RAG、long context、tool use 出现以后，重点变成"喂什么进去"。

3. **Harness Engineering（挽具工程）—— 今天的主题**
   - 关注点：**设计 agent 行动的整个环境**。
   - Scaffolding、constraints、feedback loop、review 机制 —— 让 agent 能**自主地、安全地**做事。
   - 不是替代前两个，是**包含**前两个。

**右边 diagram 念出来**
> 三个时代是**层层递进**的关系，不是替代。
> Harness engineering 的内部，照样需要好的 prompt 和好的 context —— 但这只是其中一小块。

**一句金句过渡**
> "Prompt 是教模型说话；context 是教模型看东西；harness 是给模型一个**能做事的世界**。"

**过渡到下一页**
> 接下来这 8 页，就是 OpenAI 的一个 team 怎么把 harness engineering 真的落到一个 product 上的 case study。

---

## Slide 02 · Harness Engineering（OpenAI case study 开场）

**开场 hook（30 秒）**
> 大家好。今天分享的是 OpenAI 内部一篇文章 ——《Harness Engineering》。
> 核心一句话讲完：**人类负责掌舵，agent 负责执行**。
> 工程师最高杠杆的工作，不再是亲手写代码，而是去**设计 agent 能可靠工作的环境**。

**关键数据要强调（让听众"哇"一下）**
- 时间点：2025 年 8 月底，从一个**完全空的 repo** 开始。
- 大约 100 万行代码，**0 行是人手写的**。
- ~1500 个 PR merged，已经 ship 出 internal beta + external alpha。
- 时间成本大概是传统手写的 **1/10**。

**要传达的核心观点**
> 这不是"用了个新工具"，而是工程师**职责的根本转变**：
> 从"我来写大部分代码" → "我来 shape 这个让 agent 能跑得动的系统"。
> 也就是 harness（马具/挽具）—— 控制方向、约束力量、给反馈。

**过渡**
> 接下来我们看，这种转变第一步落到哪里 —— 环境设计。

---

## Slide 03 · Design The Environment, Not Just The Feature

**核心 message**
> 早期他们发现：进度卡住，**不是模型不够强**，而是环境 underspecified —— agent 不知道边界、不知道工具、不知道反馈。

**讲三个 takeaway**
1. **Depth-first 工作法**：把任务拆成 design / implementation / review / validation 四个 building block。每个都是 agent 能独立调用的能力。
2. 当 agent 失败的时候，团队问的不是 "model 能不能再努力一点？" —— 而是 **"我缺了哪个 capability？"** 这是 mindset shift。
3. Agent **直接用标准开发工具**：local scripts, `gh` CLI, repo 内的 skills。不是另搞一套 "AI 专用接口"。

**右边的 diagram 要点出来**
> 这就是所谓的 **harness loop** —— intent → agent plan & edit → **agent 自己 review + 调另一个 agent 来 review** → 拿 feedback 接着改，直到 reviewer agent 满意。
> 关键是 **loop**，不是 one-shot prompt。
> 注意：**人类 review 是 optional 的，不在这个主循环里**。人类的 review 在后面 Slide 07 讲 —— 主要是看 outcome，不是看每行代码。

**过渡**
> 但是 agent 跑起来之后，怎么验证它做对了？这就引出下一页 —— 让 app 本身对 agent **可观测**。

---

## Slide 04 · Make The Running App Inspectable By The Agent

**痛点切入**
> 代码产出量上来之后，**人类 QA 变成瓶颈**。一个工程师 review 不过来 7 个 agent 的输出。
> 解法：**别让人当胶水**，让 agent 自己看到 UI、log、metrics、trace。

**三个具体做法（每个都展开 10-15 秒）**
- **Worktree 隔离**：每个 worktree 能跑自己的 app instance，互不污染。
- **Chrome DevTools Protocol (CDP)**：agent 能拿 DOM snapshot、能 navigate、能验证 UI 行为 —— 跟一个 QA 在浏览器里点是一样的。
- **本地 observability stack**：log 通过 **LogQL** 查询，metrics 通过 **PromQL** 查询。Agent 写 query 跟人写 Grafana query 一样。

**右边数据卡要 highlight**
> 注意这个数字 —— **single run 经常能跑 6 小时以上**。
> 这是因为 agent 自己能 reproduce bug、apply fix、rerun journey，**不需要人工介入**。

**一句金句**
> "如果一个信号对正确性重要，就把它放到 agent 能读到、能验证的地方 —— 不要让人当 glue。"

**过渡**
> 那 agent 的"知识"从哪来？下一页讲 context strategy。

---

## Slide 05 · Repo As System Of Record

**反直觉点 —— 先讲清楚**
> 文章**明确反对**那种巨大的 `AGENTS.md` 文件 —— 把所有规则都塞一个文件里那种做法。
> 他们的方法相反：**短的入口 + 结构化文档树**。

**类比帮助理解**
> 想象 `AGENTS.md` 是一本书的**目录**，不是百科全书。
> 真正的内容分布在 product / architecture / plans / references / quality 这几个目录里 —— **versioned, indexed, cross-linked, CI 验证**。

**右边 diagram —— progressive disclosure（渐进披露）**
> 4 步：
> 1. Agent 从一个**小的、稳定的入口**开始
> 2. 顺着 pointer 跳到对应 domain doc
> 3. **只读这个任务需要的部分**（节省 context window）
> 4. 文档新鲜度由 CI 机械保证

**核心观点**
> Repo 是这个团队的 **machine-readable memory**。
> 任何只活在 Notion、Slack、人脑里的知识 —— **对 agent 来说等于不存在**。

**过渡**
> 文档解决了"知道什么"。但要让一个**全 agent 生成的代码库**保持架构一致，光文档还不够。

---

## Slide 06 · Enforce Architecture And Taste（最重要的一页）

**先 set up 重要性**
> 这一页我个人觉得是**全文最值得借鉴的一点**。
> Agent 速度快没用 —— 如果架构守不住，速度只会加速混乱。

**三个具体手段**

1. **严格的 layer ordering**：Types → Config → Repo → Service → Runtime → UI。**单向依赖**。

   > **听众解释**：每个 business domain（业务模块）内部分成 6 层，**只能从左往右调用，不能反过来**。
   > - **Types** 定义数据结构（最底层，纯定义、零依赖）
   > - **Config** 读配置
   > - **Repo** 跟数据库 / 存储打交道（repository 层）
   > - **Service** 业务逻辑
   > - **Runtime** 跑起来的环境胶水（启动、注入依赖）
   > - **UI** 最上层界面
   >
   > 比如 Service 可以调用 Repo，但 **Repo 永远不能反过来调 Service**。这叫"单向依赖"。
   > **为什么重要**：Agent 写代码图方便会乱 import，几周下来就成一团乱麻。强制单向以后，**再快也乱不到哪去**。

2. **Cross-cutting concerns** 必须走显式的 provider boundary，不能到处散。

   > **听众解释**：**Cross-cutting concerns** 是指那些"哪儿都要用一点"的东西 —— 比如 **logging、auth、metrics、feature flag、数据库连接**。
   > 这种东西最容易出问题 —— 因为它**到处都要用**，agent 写代码时很容易就地 `import` 一个、随手 `new` 一个。
   > 解法：**强制走 provider** —— 一个统一的入口（boundary），所有人/所有 agent 都从这一个地方拿。
   >
   > **类比**：办公室里发文具不能每个人自己买，必须**统一去前台领** —— 这样数量、品牌、成本可控。
   > 如果不这么做，三个月后你会发现代码里有 5 套 logger、3 套 auth check、每个写法还都不一样。

**关键洞察 —— 必须讲**
> 不是 enforce **实现细节**，是 enforce **invariants（不变量）**。
> 这给了 agent **在硬边界内的自由** —— 想怎么写都行，但越界 lint 就报错。
> 而且 lint error 本身就携带 **remediation guidance** —— agent 看了 error 就知道怎么改。这是 feedback loop 的一部分。

**一句金句**
> "Agent 的速度，只有在架构被机械化捍卫的前提下，才是有用的。"

**过渡**
> 架构守住了，下一个问题 —— review 和 merge 怎么办？这么多 PR 谁来看？

---

## Slide 07 · Higher Throughput Changes Merge Philosophy

**核心 reframe**
> 当 agent 产出**超过人类注意力带宽**时，review 的经济学就变了。
> 必须重新想：人类的稀缺注意力，应该花在哪里？

**他们的选择**
- **短命 PR** + **最小化 blocking gate**
- **Agent-to-agent review** 处理大部分 load —— 人不是不 review，是不在每个 PR 上 review
- Flaky test？**重试或 follow-up PR 修**，不要 indefinite block

**右边数字要强调**
- **每个工程师每天 3.5 个 PR** —— 这个数字在传统团队是不可想象的
- 团队从 1 人长到 7 人，throughput **持续上升**（没有出现 communication overhead 拖慢的现象）
- 人类的角色：**prioritize / 写 acceptance criteria / 验证 outcome**

**重要 caveat —— 一定要讲**
> 这**不是说要放弃严谨**。是 throughput-aware 地决定 —— 把人类有限的注意力花在**最值得花的地方**。

**过渡**
> 当所有这些东西到位以后，会发生一件神奇的事情。

---

## Slide 08 · End-To-End Feature Loops Become Possible

**戏剧性开场**
> 当 testing / validation / review / recovery 都被编码进系统之后，repo 跨过了一个**临界点** ——
> **一句 prompt，可以驱动一个完整的 feature loop**。

**右边 diagram 念出来 —— 7 步**
> Diagnose → Capture evidence → Implement → Validate → Open PR → Resolve feedback → Merge or escalate
>
> 这 7 步**全部 agent 自己跑**，除非碰到需要人类 judgment 的地方才 escalate。

**展开三个 bullet**
- 验证 codebase、reproduce bug、记录 failure
- 实现 fix、驱动 app 验证、记录 resolution
- 开 PR、回应 review、修 build failure、merge

**关键 caveat —— 文章原文也强调**
> 这种 autonomy **依赖于前面所有页的投入** —— repo 结构、文档、lint、observability、harness。
> **不要假设直接套到自己 repo 上就能跑**。先打地基。

**过渡**
> 但是 ——（停顿）—— 全自动也带来一个新问题。

---

## Slide 09 · Continuous Cleanup（收尾）

**新问题**
> Agent 会**复制现有 pattern** —— 包括不好的 pattern。
> 这就是 entropy / drift —— **AI slop**（AI 垃圾代码）会慢慢堆积。

**讲一个有意思的数据**
> 团队**最初每周花大约 20% 的时间清理 AI slop**。
> 后来他们的 solution —— 把清理本身**也交给 agent**。

**新模式**
- 后台 Codex task **持续扫描** deviation
- 自动更新 quality grade
- **开小的、targeted 的 cleanup PR**

**一句类比 —— 帮记忆**
> 把 technical debt 当成**高利率贷款** —— 不要等到周五一次还，**每天小额持续还**。

**收尾金句（全场最后一句话）**
> "纪律没有消失。它**搬家了** —— 从写代码本身，搬到了 scaffolding、control system、和让未来 agent run 保持 coherent 的 maintenance loop 里。"
>
> 这就是 Harness Engineering 的本质。
> 谢谢。

---

## 整体节奏建议

- Slide 01, 02, 06, 09 是**重点页** —— 各花 2-3 分钟
- Slide 03, 05, 07 中等 —— 各 1.5-2 分钟
- Slide 04, 08 偏 demo 性质 —— 1-1.5 分钟
- 全程目标 **18-22 分钟** + Q&A（多了一页背景铺垫）

## 可能被问到的问题（提前准备）

1. **"那我们团队能不能直接上？"** —— 答：先看你的 repo 是否有第 5、6 页的基础（结构化 doc + custom lint）。没有就先打地基。
2. **"100 万行 0 人写，code review 真的够吗？"** —— 答：人类 review **acceptance criteria 和 outcome**，agent-to-agent review 看代码细节。这是 review 模型的转变，不是放弃 review。
3. **"成本呢？"** —— 文章没给具体数字，但提到时间是 hand-coded estimate 的 1/10。可以反问：你的工程师时间值多少钱。
4. **"Agent 出错怎么 debug？"** —— 第 4 页的 observability stack 就是为这个建的。Log + metrics + trace 都在 worktree 里 agent 能直接读。
