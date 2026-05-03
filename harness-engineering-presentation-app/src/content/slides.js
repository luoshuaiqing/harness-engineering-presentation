export const slides = [
  {
    id: 'evolution',
    label: '01',
    eyebrow: 'Background',
    title: 'From Prompt → Context → Harness',
    lead:
      'A "harness" is the gear that lets a powerful animal pull a load safely — straps, reins, blinders, and feedback for the driver. Applied to AI, it is the surrounding system that lets a capable model do useful, reliable work. The discipline has evolved through three eras.',
    bullets: [
      'Prompt Engineering — craft the right words. Treat the model as a clever oracle and tune the single message you send it.',
      'Context Engineering — curate the right inputs. Decide what docs, examples, tools, and memory enter the window so the model can reason.',
      'Harness Engineering — design the whole environment. Build the scaffolding, constraints, feedback loops, and review mechanisms that let agents act autonomously and safely.',
    ],
    diagram: {
      title: 'Three eras of AI engineering',
      steps: [
        'Prompt Engineering — shape the message',
        'Context Engineering — shape what the model sees',
        'Harness Engineering — shape the system the agent acts inside',
        'Each era subsumes the previous one, not replaces it',
      ],
    },
    note:
      'Open by defining harness literally (the gear on a working horse) and metaphorically (the system around the model). Then walk through the three eras to show this is a progression of leverage, not a fad. By the end of this slide the audience should understand that harness engineering is what makes agent autonomy possible — and that the rest of the talk is a concrete case study.',
  },
  {
    id: 'intro',
    label: '02',
    eyebrow: 'OpenAI Engineering',
    title: 'Harness Engineering',
    lead:
      'Humans steer. Agents execute. The article argues that the highest leverage engineering work shifts from hand-writing code to designing environments, constraints, and feedback loops that let agents do reliable work.',
    bullets: [
      'Started from an empty repository in late August 2025.',
      'Built roughly a million lines of code with 0 manually written code.',
      'Shipped an internal beta with daily users and external alpha testers.',
    ],
    stats: [
      ['Time', 'about 1/10th of the hand-coded estimate'],
      ['Scale', '~1M lines across product, tests, tooling, docs, and infra'],
      ['Throughput', '~1,500 pull requests merged'],
    ],
    note:
      'Explain why harness engineering is not just tooling. It is a change in the engineer’s job: from writing most code directly to shaping the system that agents can successfully operate inside.',
  },
  {
    id: 'environment',
    label: '03',
    eyebrow: 'Engineer Role Shift',
    title: 'Design The Environment, Not Just The Feature',
    lead:
      'Early progress was limited less by model capability than by an underspecified environment. The team had to make missing capabilities legible and enforceable so the agent could keep moving.',
    bullets: [
      'Engineers worked depth-first: decompose work into design, implementation, review, and validation building blocks.',
      'When something failed, the question became “what capability is missing?” instead of “can the model try harder?”',
      'Agents used standard dev tools directly: local scripts, gh, and repository-embedded skills.',
    ],
    diagram: {
      title: 'Harness loop',
      steps: [
        'Intent from engineer',
        'Agent plans and edits',
        'Local review and extra agent reviews',
        'Feedback loop until reviewers are satisfied',
      ],
    },
    note:
      'Stress that reliable output came from system design. The article explicitly frames this as scaffolding, leverage, and feedback loops rather than hero prompting.',
  },
  {
    id: 'legibility',
    label: '04',
    eyebrow: 'Application Legibility',
    title: 'Make The Running App Inspectable By The Agent',
    lead:
      'As code throughput increased, human QA became the bottleneck. The team responded by making UI state, logs, metrics, and traces directly visible to the agent in isolated worktrees.',
    bullets: [
      'Each worktree could boot its own app instance for validation.',
      'Chrome DevTools Protocol let the agent inspect DOM snapshots, navigate, and validate UI behavior.',
      'A local observability stack exposed logs via LogQL and metrics via PromQL.',
    ],
    stats: [
      ['Validation', 'reproduce bugs, apply fixes, rerun journeys'],
      ['Isolation', 'ephemeral logs and metrics per worktree'],
      ['Autonomy', 'single runs often worked for 6+ hours'],
    ],
    note:
      'Connect this slide to an engineering lesson: if a signal matters for correctness, put it where the agent can read and validate it instead of asking a human to be the glue.',
  },
  {
    id: 'repo',
    label: '05',
    eyebrow: 'Context Strategy',
    title: 'Repo As System Of Record',
    lead:
      'The article rejects the giant AGENTS.md pattern. Instead, a short map file points into a structured docs tree where product, architecture, plans, references, and quality rules live as versioned artifacts.',
    bullets: [
      'Short AGENTS.md acts as a table of contents, not an encyclopedia.',
      'Docs are structured, indexed, cross-linked, and validated in CI.',
      'Execution plans and technical debt are versioned alongside code.',
    ],
    diagram: {
      title: 'Progressive disclosure',
      steps: [
        'Start with a small stable entry point',
        'Follow pointers into the exact domain docs',
        'Read only what the task requires',
        'Keep doc freshness mechanically enforced',
      ],
    },
    note:
      'Frame the repository as the machine-readable memory of the team. Anything trapped in docs tools, chat, or human memory is effectively invisible to the agent.',
  },
  {
    id: 'architecture',
    label: '06',
    eyebrow: 'Constraints',
    title: 'Enforce Architecture And Taste',
    lead:
      'Documentation was not enough to keep an entirely agent-generated codebase coherent. The team encoded invariants into custom linters and structural tests so speed would not create architectural drift.',
    bullets: [
      'Business domains followed strict layer ordering: Types → Config → Repo → Service → Runtime → UI.',
      'Cross-cutting concerns entered through explicit provider boundaries.',
      'Custom lints enforced structured logging, naming, file size limits, and platform reliability requirements.',
    ],
    stats: [
      ['Principle', 'enforce invariants, not implementation details'],
      ['Benefit', 'agent freedom inside hard boundaries'],
      ['Feedback', 'lint errors carried remediation guidance back into context'],
    ],
    note:
      'This is the most transferable idea in the article. Agent speed is only useful when the architecture is mechanically defended.',
  },
  {
    id: 'throughput',
    label: '07',
    eyebrow: 'Operating Model',
    title: 'Higher Throughput Changes Merge Philosophy',
    lead:
      'When agent throughput exceeds human attention, the economics of review and gating change. The repository favors short-lived pull requests, minimal blocking merge gates, and cheap follow-up correction.',
    bullets: [
      'Humans may review pull requests, but agent-to-agent review handles most of the load.',
      'Flaky tests are often retried or fixed in follow-up instead of blocking indefinitely.',
      'Everything is agent-generated: product code, tests, CI, docs, internal tooling, review responses, and dashboards.',
    ],
    stats: [
      ['Average throughput', '3.5 PRs per engineer per day'],
      ['Team growth', 'throughput increased as the team grew to seven engineers'],
      ['Abstraction shift', 'humans prioritize, specify acceptance criteria, and validate outcomes'],
    ],
    note:
      'Clarify that this is not a blanket argument against rigor. It is a throughput-aware argument for where to spend scarce human attention.',
  },
  {
    id: 'autonomy',
    label: '08',
    eyebrow: 'Autonomy',
    title: 'End-To-End Feature Loops Become Possible',
    lead:
      'Once testing, validation, review, and recovery were encoded into the system, the repository crossed a threshold where a single prompt could drive an end-to-end feature loop.',
    bullets: [
      'Validate the codebase, reproduce the bug, and record the failure.',
      'Implement the fix, drive the app to validate, and record the resolution.',
      'Open the PR, respond to review feedback, remediate build failures, and merge unless judgment is required.',
    ],
    diagram: {
      title: 'Autonomous change path',
      steps: [
        'Diagnose',
        'Capture evidence',
        'Implement',
        'Validate',
        'Open PR',
        'Resolve feedback',
        'Merge or escalate',
      ],
    },
    note:
      'Point out the caveat in the article: this level of autonomy depends on heavy investment in repository structure and tooling, and should not be assumed to generalize automatically.',
  },
  {
    id: 'cleanup',
    label: '09',
    eyebrow: 'Entropy',
    title: 'Continuous Cleanup',
    lead:
      'Full autonomy introduces drift because agents replicate existing patterns, including uneven ones. The team replaced manual Friday cleanup with recurring background tasks that enforce “golden principles” and open small refactoring PRs.',
    bullets: [
      'The team initially spent about 20% of the week cleaning up AI slop.',
      'Background Codex tasks scan for deviations, update quality grades, and open targeted cleanup PRs.',
      'Technical debt is treated like a high-interest loan: pay it continuously in small increments.',
    ],
    stats: [
      ['Before', 'manual cleanup every Friday'],
      ['After', 'background garbage collection style refactors'],
      ['Outcome', 'human taste captured once, enforced continuously'],
    ],
    note:
      'Close on the article’s final point: the discipline did not disappear. It moved into scaffolding, control systems, and the maintenance loops that keep future agent runs coherent.',
  },
]
