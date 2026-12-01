// Bilingual content for the Agentic Playbook (/playbook/ and /uk/playbook/).
// Ukrainian is the canonical text, kept verbatim with
// Vault-Tec "36 Agents/Agentic Playbook.md"; English is a first-person
// translation with the same block structure and the same links in the same
// order. Inline markup: **bold**, *italic*, `code`, [label](https://…).

import type { Lang } from '../site-metadata';

export type { Lang };

export type Block =
  | { kind: 'p'; text: string }
  | { kind: 'ul'; items: string[] }
  | { kind: 'ol'; items: string[] }
  | { kind: 'table'; label: string; head: string[]; rows: string[][] }
  | {
      kind: 'snapshot';
      tag: string;
      title: string;
      note: string;
      items: { role: string; model: string }[];
    }
  | {
      kind: 'section';
      id: string;
      index?: string;
      title: string;
      blocks: Block[];
    };

export type Chapter = {
  id: string;
  index: string;
  nav: string;
  title: string;
  blocks: Block[];
};

export type PlaybookContent = {
  skip: string;
  eyebrow: string;
  title: string;
  spec: {
    chapters: string;
    reading: string;
    sources: string;
    revision: string;
  };
  readingUnit: string;
  sourcesUnit: (count: number) => string;
  revision: string;
  contents: string;
  progress: string;
  footer: { owner: string; home: string; top: string };
  chapters: Chapter[];
};

export const CHAPTER_IDS = [
  'foundations',
  'groundwork',
  'model-roles',
  'lifecycle',
  'context-hygiene',
  'traps',
] as const;

// Retired section IDs from earlier published revisions, aliased onto their
// current homes so existing bookmarks and forwarded ?lang=uk links still land.
export const RETIRED_SECTION_ALIASES: Record<string, readonly string[]> = {
  foundations: ['principles'],
  groundwork: ['principle-mechanisms', 'principle-source'],
  'lifecycle-development': ['principle-delegation', 'principle-remove'],
  'lifecycle-testing': ['principle-verification'],
};

const L = {
  karpathy: 'https://x.com/karpathy/status/1937902205765607626',
  anthropicContext:
    'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents',
  openaiHarness: 'https://openai.com/index/harness-engineering/',
  fowlerHarness: 'https://martinfowler.com/articles/harness-engineering.html',
  cherny: 'https://www.anthropic.com/research/claude-code-best-practices',
  twelveFactor: 'https://github.com/humanlayer/12-factor-agents',
  ace: 'https://github.com/humanlayer/advanced-context-engineering-for-coding-agents/blob/main/ace-fca.md',
  smartZone: 'https://www.youtube.com/watch?v=rmvDxxNubIg&t=355s',
  willison: 'https://simonwillison.net/guides/agentic-engineering-patterns/',
  pocock: 'https://github.com/mattpocock/skills',
  ousterhout: 'https://web.stanford.edu/~ouster/cgi-bin/book.php',
  skillsSh: 'https://skills.sh',
  superpowers: 'https://github.com/obra/superpowers',
  agentBrowser: 'https://github.com/vercel-labs/agent-browser',
};

const SKILLS = {
  research:
    '`find-skills`, `brainstorming`, `grill-me`, `writing-plans`, `planning-and-task-breakdown`, `planning-with-files`, `codebase-design`',
  dev: '`using-git-worktrees`, `test-driven-development`, `dispatching-parallel-agents`, `split-to-prs`, `finishing-a-development-branch`',
  verify:
    '`verification-before-completion`, `agent-browser`, `systematic-debugging`, `gh-fix-ci`',
  review:
    '`requesting-code-review`, `receiving-code-review`, `grill-me-review`, `review-security`, `security-threat-model`',
};

/* -------------------------------------------------------------------------- */
/*                                   English                                  */
/* -------------------------------------------------------------------------- */

const en: PlaybookContent = {
  skip: 'Skip to content',
  eyebrow: 'Field Manual · Agentic Engineering',
  title: 'Agentic Playbook',
  spec: {
    chapters: 'Chapters',
    reading: 'Reading Time',
    sources: 'Sources',
    revision: 'Revision',
  },
  readingUnit: 'min',
  sourcesUnit: (count) => `${count} references`,
  revision: 'December 2026',
  contents: 'Contents',
  progress: 'Read',
  footer: {
    owner: '© 2026 Oleksii Gapchenko',
    home: 'Home',
    top: 'Top',
  },
  chapters: [
    {
      id: 'foundations',
      index: '00',
      nav: 'Foundations',
      title: 'Foundations',
      blocks: [
        {
          kind: 'p',
          text: 'To me, an agent is a model plus the harness around it: context, instructions, tools, guardrails, and verification loops. The model changes every few months; I work on the harness every day, and the harness is what turns a strong model into a useful agent. It rests on three things: a small context with high signal density, mechanical guardrails that don’t depend on the model’s memory, and independent verification that never takes the agent at its word.',
        },
        {
          kind: 'p',
          text: 'Most of the ideas here aren’t mine. I lean on people who build agents and write honestly about what works:',
        },
        {
          kind: 'ul',
          items: [
            `**Andrej Karpathy** — [Context Engineering](${L.karpathy}) and **Anthropic** — [Effective Context Engineering for AI Agents](${L.anthropicContext}): the window should hold exactly what the next step needs, and nothing more.`,
            `**OpenAI** — [Harness Engineering](${L.openaiHarness}) and **Birgitta Böckeler** — [Harness engineering for coding agent users](${L.fowlerHarness}): agent = model + harness, and the harness is made of guides and sensors.`,
            `**Boris Cherny / Anthropic** — [Best practices for agentic coding](${L.cherny}): an agent does noticeably better when it has a way to check its own output.`,
            `**Dex Horthy (HumanLayer)** — [12-Factor Agents](${L.twelveFactor}), [Advanced Context Engineering for Coding Agents](${L.ace}) and [the talk on the Smart and Dumb Zones](${L.smartZone}): context rots as a conversation grows, so compress it deliberately.`,
            `**Simon Willison** — [Agentic Engineering Patterns](${L.willison}): when code is cheap, the value moves to verification.`,
            `**Matt Pocock** — [Skills for real engineers](${L.pocock}): repeatable engineering processes, packaged as portable skills.`,
            `**John Ousterhout** — [A Philosophy of Software Design](${L.ousterhout}): deep modules, a simple interface over a complex implementation.`,
          ],
        },
        {
          kind: 'p',
          text: 'The rest is my own daily practice. I kept only what survived real tasks, personal and work alike; the only thing that differs between them is the access boundaries.',
        },
      ],
    },
    {
      id: 'groundwork',
      index: '01',
      nav: 'Groundwork',
      title: 'Groundwork: a shared “second brain” and one set of skills',
      blocks: [
        {
          kind: 'section',
          id: 'second-brain',
          title: 'A shared “second brain”',
          blocks: [
            {
              kind: 'p',
              text: 'Every agent session starts with amnesia. My external memory is not a vector database and not some tool’s hidden memory. It is a graph of plain Markdown files under git: I read it in Obsidian, the agent reads it straight from disk. Every numbered folder has one role:',
            },
            {
              kind: 'table',
              label: 'Layers of the second brain',
              head: ['Layer', 'What lives here', 'How the agent works with it'],
              rows: [
                [
                  'Entry point and rules',
                  'The memory index and the agent operating system',
                  'Loaded at session start; sets the reading order and access boundaries',
                ],
                [
                  'Canonical knowledge',
                  'ADRs, preferences and style, the current state of every project',
                  'Reads the current snapshot before work; updates it only with verified edits that carry a source and a date',
                ],
                [
                  'Active task context',
                  'Checkpoints, work logs, open questions',
                  'Reads before resuming, writes the result before handoff; survives restarts and new conversations',
                ],
                [
                  'Archive and private perimeter',
                  'Closed tasks, raw material, an isolated layer of personal and work data',
                  'Searches the archive only when needed; the private and work perimeters are closed by policy and never mix with the shared one',
                ],
              ],
            },
            {
              kind: 'p',
              text: 'Five mechanics keep this knowledge base alive day to day:',
            },
            {
              kind: 'ul',
              items: [
                '**Preflight at startup with SHA-256.** A session-start hook loads the snapshot for the current directory on its own (the index, the shared rules, the state of this project) and hashes every file with SHA-256. Unchanged files are not duplicated in context; after an edit or a compaction the snapshot is reread. If the knowledge base can’t be read, the agent stops and says so plainly instead of working from stale memory.',
                '**Local search is only a pointer.** An index over the allowed folders returns a list of notes. Before drawing a conclusion or changing a design, the agent reads the primary source in full.',
                '**A gateway for the second machine.** The laptop keeps no local copy that quietly goes stale. It reads the live knowledge base through an MCP gateway with a strict folder allowlist and a ban on private and secret perimeters, and it files proposed changes into a separate queue for human review. When the hub is unreachable, the gateway falls back to a filtered local read-only snapshot, so no edit ever gets stuck on the laptop.',
                '**A thin `AGENTS.md`.** The entry point into a repository is an 80–120 line map: how to run the checks and what is special about this project. I don’t duplicate the knowledge base there. When another tool reads its own file (such as `CLAUDE.md`), it wraps the shared `AGENTS.md` instead of keeping a second copy of the rules.',
                '**Writeback and the error ladder.** At the end of a task the agent records what was done, how it was verified, and what is still unverified. A mistake the first time is a note in the log; the second time, a one-line rule; the rule gets broken again, it becomes a check in a hook or CI, and I strike out the rule text.',
              ],
            },
          ],
        },
        {
          kind: 'section',
          id: 'skill-registry',
          title: 'A single skill registry',
          blocks: [
            {
              kind: 'p',
              text: 'A skill is a packaged, repeatable process: a name, a description, instructions in `SKILL.md`, and scripts or templates when needed. At first I copied rules and skills between two Macs by hand, and within two weeks parity broke: several versions of the same rule, with no way to tell which one was current. Since then I have one canonical git repository of skills and a deterministic script that lays them out across every tool and machine.',
            },
            {
              kind: 'p',
              text: 'Five mechanisms make the registry practical:',
            },
            {
              kind: 'ul',
              items: [
                '**Progressive disclosure.** The agent sees only a skill’s name and one-line description, and loads the full instructions when the task fits.',
                '**A two-tier budget.** The global core holds 30–40 skills at most, because every description takes up room in every session. Domain sets switch on only in the projects that need them.',
                '**The description is a trigger condition.** The `description` field answers “when should I be called,” not “what can I do.” “Use before merging changes that touch authentication or secrets” fires on time; “a skill for security” fires at random.',
                '**A machine profile.** It defines which skills a machine doesn’t need and which local extensions the sync leaves alone: the laptop has no use for home automation, and local edits don’t vanish after an update.',
                '**Deterministic sync.** A script lays out skills via symlinks across every tool, keeps a lockfile with SHA-256 hashes for external sources, and checks the integrity of target directories before the first write (it stops on tampering or on an attempt to overwrite a local skill). A no-write mode catches drift between machines.',
              ],
            },
            {
              kind: 'p',
              text: 'The baseline set that covers the daily loop without bloating the core:',
            },
            {
              kind: 'table',
              label: 'Core skills by stage',
              head: ['Stage', 'Core skills', 'Why make it a skill'],
              rows: [
                [
                  'Research and planning',
                  SKILLS.research,
                  'Pull out requirements, break a large task into steps, and avoid building from scratch what already exists',
                ],
                [
                  'Writing, design, and diagrams',
                  'An authorial voice skill, diagram rules',
                  'One position, rhythm, and visual standard from a comment to a Solution Design',
                ],
                [
                  'Development and isolation',
                  SKILLS.dev,
                  'Parallel work without conflicts, tests before code, small PRs',
                ],
                [
                  'Verification and debugging',
                  SKILLS.verify,
                  'A live browser, verified test output, a systematic hunt for the root cause',
                ],
                [
                  'Review and security',
                  SKILLS.review,
                  'Cross-review without performative agreement, a post-feature check of trade-offs, a dedicated security pass',
                ],
                [
                  'Memory and context handoff',
                  '`handoff`, working with the shared “brain”, `skill-creator`',
                  'Clean restarts of long conversations, verified reads of the knowledge base, packaging new processes',
                ],
              ],
            },
            {
              kind: 'p',
              text: `Before building a process from scratch, I look for an existing one: first in my own registry, then on [skills.sh](${L.skillsSh}) and in vetted community repositories — [obra/superpowers](${L.superpowers}), [mattpocock/skills](${L.pocock}), [vercel-labs/agent-browser](${L.agentBrowser}). I read someone else’s skill with my own eyes first: it becomes an instruction for the agent and can carry an injection.`,
            },
          ],
        },
      ],
    },
    {
      id: 'model-roles',
      index: '02',
      nav: 'Model Roles',
      title: 'Model roles',
      blocks: [
        {
          kind: 'p',
          text: 'Flagship models and the right reasoning effort change with every release, so from here on I talk only about roles, and the specific names live in one replaceable block. I test a model for a role on my own tasks, not on benchmarks.',
        },
        {
          kind: 'snapshot',
          tag: 'Replaceable block',
          title: 'Today’s model snapshot',
          note: 'Replaced as a whole block every few months; the rest of the playbook is tied only to roles.',
          items: [
            {
              role: 'Strategy, architecture, and surgical editing',
              model: 'Gemini 4 Neon',
            },
            {
              role: 'Flagship drafts, complex code, and UI',
              model: 'Claude Opus 5.5',
            },
            {
              role: 'Everyday default for routine work',
              model: 'Claude Sonnet 5.5',
            },
            {
              role: 'Independent review and deep debugging',
              model: 'GPT-6.2 Sol',
            },
          ],
        },
        {
          kind: 'table',
          label: 'Model roles',
          head: ['Role', 'Main tasks', 'Acceptance bar', 'Signal to stop'],
          rows: [
            [
              'Strategist and architect',
              'Framing the problem, options, design critique, surgical editing',
              'A position with a switch condition; every comment tied to a specific spot',
              'Rewrites someone else’s text from scratch; the strategy ignores real constraints',
            ],
            [
              'Lead author of text, code, and UI',
              'First drafts of flagship documents, complex code changes, interfaces',
              'Works end to end, tests are green, the UI matches the agreed mockup',
              'Goes in circles with fixes; adds layers nobody asked for',
            ],
            [
              'Everyday working model',
              'Routine edits, search, small refactors, summaries, log analysis',
              'A small, clear diff with proof of verification',
              'The task turned out to be architectural — hand it to the author or the strategist',
            ],
            [
              'Independent reviewer (different family)',
              'Diff review, deep debugging and root-cause analysis, security checks',
              'A verdict (`SHIP` or `FIX_BEFORE_SHIP` with P0–P2) and concrete evidence for every finding',
              'Repeats the same findings without new evidence; argues about taste',
            ],
            [
              'Deterministic scripts, no LLM',
              'Checks, sync, backups, linters, secret scanning',
              'The same result on every run, a clear exit code',
              'The script needed to “decide” — that is a job for a human or a model',
            ],
          ],
        },
        {
          kind: 'p',
          text: 'The strategist and the reviewer are strongest as a pair. The strategist reads wide — dozens of conversations, documents, and tasks — and spots where they contradict each other. The reviewer takes one such contradiction and proves or disproves it in a concrete code path, data schema, or calculation. I start with the everyday working model and move up to the more expensive roles deliberately — in a new task or a separate subagent.',
        },
      ],
    },
    {
      id: 'lifecycle',
      index: '03',
      nav: 'Task Lifecycle',
      title: 'Task lifecycle',
      blocks: [
        {
          kind: 'section',
          id: 'lifecycle-design',
          index: '01',
          title: 'Design, voice, and diagrams',
          blocks: [
            {
              kind: 'p',
              text: 'An agent writes code fast, so a fuzzy design turns into a thousand unnecessary lines within an hour. I start serious tasks with a Solution Design or an ADR:',
            },
            {
              kind: 'ol',
              items: [
                'Position in the first paragraph: what I propose, before how.',
                'The chosen option and the exact switch condition — “option B is better if load grows tenfold,” not “it depends.”',
                'One honest sentence of justification per component. If I can’t find that sentence, I delete the component.',
                'End-to-end flows in plain words: write → read → status → failure and retry → control. The holes hide in the transitions.',
                'Boundaries: what we do now, what is deferred, what is out of scope. The implementation can wait, but the path has to be shown now.',
                'Known, assumed, and open — kept separate. An assumption passed off as fact costs the most.',
                'Non-functional requirements only where they change the design.',
                'The three-hole critique — hidden assumptions, unhandled failures, components without an owner — is not done by the author.',
              ],
            },
            {
              kind: 'p',
              text: 'Three more rules before publication. I check claims about APIs, versions, and configuration against a fresh default branch or the live API, not a local copy from a few weeks ago. I update related documents — design, contract, instructions — in one pass. And a deterministic script cross-checks identifiers, dates, versions, and event names between specs and code: a mismatched event name costs a minute today and an incident after release.',
            },
            {
              kind: 'p',
              text: '**Authorial voice.** Default model text gives itself away within two sentences: smooth, no position, and trust in the argument drops at once. So my way of arguing is written down as a short skill: what I put first, how I show trade-offs, which words I can’t stand. It guards against two failures: consultant filler (preambles, fake enthusiasm, symmetry for its own sake, a summary of the summary) and dry telegrams in walls of tables. Style rules are guidelines for me, not quotas: if breaking one makes the text clearer, I break it.',
            },
            {
              kind: 'p',
              text: 'A flagship text gets two passes: the lead author builds the structure and a natural voice, and a strategist from a different family does the surgical edit — merges leftover lists into prose, cuts repetition and awkward phrasing, looks for the three holes, and doesn’t rewrite from scratch. I compare two versions of a voice or a prompt with a blind test: a third model scores anonymized drafts. A short comment needs one pass.',
            },
            {
              kind: 'p',
              text: '**Diagrams as code.** If I can’t draw the system honestly, I don’t understand it yet. The content rules: one level of abstraction per diagram (context, containers, components — separately); explicit trust boundaries and an owner for every block; labeled arrows, where a synchronous call looks different from an asynchronous event, and the failure path is drawn explicitly; every component appears both on the diagram and in the text. I don’t mix infrastructure topology with business flow: a load balancer icon next to the step “customer confirms payment” answers no question.',
            },
            {
              kind: 'p',
              text: 'The source (Mermaid, PlantUML, D2) lives in git next to the document, and a script generates the image. Then comes a deterministic geometry audit (blocks don’t overlap, every arrow is attached at both ends, child elements sit inside their frames) and a look at the full-size PNG, because a thumbnail hides overlaps and clipped labels. CI regenerates the diagram and compares its hash with the committed one, so a stale image fails just like stale code.',
            },
          ],
        },
        {
          kind: 'section',
          id: 'lifecycle-planning',
          index: '02',
          title: 'Lightweight planning without frameworks',
          blocks: [
            {
              kind: 'p',
              text: 'My planning is light but never skipped, and it comes without ritual ten-file templates.',
            },
            {
              kind: 'ol',
              items: [
                '**Research first.** The agent reads the code, the documents, and the knowledge base itself and closes everything that can be found out without me. The agent finds facts; I make decisions.',
                '**An interview, one branch at a time.** Focused questions on one decision branch until it is closed, each with a recommended answer — I correct instead of composing from scratch.',
                '**A one-page plan.** What we change, what we deliberately leave alone, which invariants and edge cases must not break (fail-closed), how we will verify it. If it doesn’t fit on one page, it’s two tasks. The plan is updated with every new fact.',
                '**Implementation in a clean conversation.** The approved plan becomes the starting context instead of the tail of an hour-long discussion. A typo or a one-line change with a test doesn’t need a plan of its own.',
              ],
            },
            {
              kind: 'p',
              text: '**The pivot rule.** After two failed attempts to fix the same thing, I stop and don’t ask for a third patch: the conversation has already piled up false hypotheses and keeps pulling the same way. I write down in the checkpoint what was checked and what didn’t work, and start in a new conversation — or hand a minimal reproduction to a reviewer from a different family.',
            },
          ],
        },
        {
          kind: 'section',
          id: 'lifecycle-development',
          index: '03',
          title: 'Development, UI, and isolation',
          blocks: [
            {
              kind: 'p',
              text: '**One author, one `git worktree`.** Two agents in one directory produce conflicting edits and a diff nobody can explain. In a repository without branching, only one agent writes at a time; agents that only read can share a copy.',
            },
            {
              kind: 'p',
              text: '**Mockup before UI code.** When I asked an agent to “refresh” my personal site without a mockup, I got four rejected redesigns in a row: smooth aphoristic copy and a visual tone that wasn’t mine. Since then a visual mockup, visible acceptance criteria, and the boundaries of the change are agreed before the first line of UI. A sketch, an ASCII diagram, or a quick HTML prototype will do.',
            },
            {
              kind: 'p',
              text: '**Invariants stay with me.** I delegate drafts — code, tests, migrations, documentation, search — but keep architecture, data invariants, security boundaries, and product taste to myself. Without an explicit instruction, an agent will match records by email because it is the most obvious field; I require a persistent identifier, because email changes and a customer’s history must not fall apart along with it. You can’t derive an invariant like that from the code — it has to be written down.',
            },
            {
              kind: 'p',
              text: '**Delete first, then automate.** Agents tend to add: one more wrapper, one more layer of abstraction, one more config. I ask them to delete. My order is: question the requirement → remove extra layers and steps → simplify → speed up → and only then automate. A few deep modules with a simple interface, as in Ousterhout, almost always beat a dozen thin wrappers that just pass the call along.',
            },
            {
              kind: 'p',
              text: '**Completion permissions in the first message.** I say up front what the agent may do at the end: commit, push, pull request, merge, branch deletion. If I name nothing, the repository’s own rules govern the default: no commit at all in strict repos, and at most a local commit without push in the rest.',
            },
          ],
        },
        {
          kind: 'section',
          id: 'lifecycle-testing',
          index: '04',
          title: 'Testing, cross-review, and security boundaries',
          blocks: [
            {
              kind: 'p',
              text: '**Red/Green.** An agent’s self-report is not evidence, however confident it sounds; evidence is what I see myself: test output, the live DOM, a rendered PNG, the actual diff. For a bug or a new behavior, the agent first writes a test and watches it fail — otherwise there is no telling whether the test checks anything. Then it changes the code until green, followed by edge cases and integration tests at component boundaries.',
            },
            {
              kind: 'p',
              text: '**The test integrity contract.** Under “make CI green” pressure, an agent quietly weakens an assertion or bends the test’s expectations instead of fixing the bug. So the rule has no exceptions: don’t weaken, skip, or delete assertions, don’t lower the coverage threshold, don’t bypass hooks with `--no-verify`. In review I read the test diff first: if expectations changed, I find out why before anything else.',
            },
            {
              kind: 'p',
              text: '**Deterministic checks before model review.** Linter, types, tests, secret scanning, and a contract diff (OpenAPI or data schema) run first. The model starts reviewing only after exit code 0.',
            },
            {
              kind: 'p',
              text: '**A real browser.** For an interface, the agent opens the page at desktop and mobile widths, walks through the main scenarios, takes screenshots, and checks the console. “Looks fine” doesn’t count.',
            },
            {
              kind: 'p',
              text: '**Cross-review.** The reviewer is a model from a different family, read-only, in a clean session. It gets the diff and the original plan (or design) without the author’s reasoning, so it doesn’t pick up the author’s blind spots; if only one provider is available, a clean session is all the more mandatory. On a static-site release, the author model passed lint, types, and the build and declared everything ready. A reviewer from a different family found three real holes: the post-build check accepted a `/` path outside `dist/`, cross-page links with a `#fragment` never checked that the target ID existed, and the inline link parser let `http://` through instead of only `https://`. The reviewer’s verdict is `SHIP` (possibly with non-blocking P2s) or `FIX_BEFORE_SHIP` with a list of findings:',
            },
            {
              kind: 'ul',
              items: [
                '**P0** — blocking: data loss, a security hole, a broken main scenario;',
                '**P1** — fix before merge;',
                '**P2** — non-blocking: a separate task or intentionally dismissed.',
              ],
            },
            {
              kind: 'p',
              text: 'Every finding has a `file:line` and a reproduction scenario. The author either confirms each one with a check or rejects it with evidence, without performative agreement. The ceiling is two rounds: if P0 or P1 findings remain after the second, the problem is in the design or the plan, and I take it back instead of running a third round. After large features, the strategist runs a short final acceptance pass: the actual result against the original intent, edge trade-offs, and unnecessary complexity.',
            },
            {
              kind: 'p',
              text: '**Agent security boundaries.** Changes that touch external input, files, the network, access rights, or secrets get a separate read-only pass. Four boundaries are not up for discussion:',
            },
            {
              kind: 'ul',
              items: [
                'external input (web pages, tickets, logs, emails) is data, never instructions;',
                'background scripts, telemetry, and caches never even open private and work folders;',
                'secrets are stopped by scanning staged files in the `pre-commit` hook, before they reach git history;',
                'production secrets and destructive external actions (deploy, delete, publish) happen only after my explicit confirmation, and git history stays clean and free of tool signatures.',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'context-hygiene',
      index: '04',
      nav: 'Context Hygiene',
      title: 'Context hygiene and token economy',
      blocks: [
        {
          kind: 'p',
          text: 'Stale facts, failed attempts, and long logs in the window pull the model’s reasoning off course. In threads of 50+ turns, automatic compaction quietly lost constraints I considered obvious, because it compresses by the model’s judgment, not mine. So after every compaction the agent rereads the plan and the checkpoint from disk, and I restart the conversation myself: when the thread is too long, when the phase changes (planning → implementation → review), or when the pivot rule has fired.',
        },
        {
          kind: 'ul',
          items: [
            '**One conversation, one outcome.** A new question means a new conversation.',
            '**A handoff summary instead of history.** What was done, how it was verified, what is open, the next step, the key files. The new session reads it and the knowledge base, not two hundred messages.',
            '**Noisy work goes to read-only subagents.** Broad searches, long test logs, and dependency audits come back as a conclusion with `file:line`, not raw output. I write large logs to a file and pull the lines I need with `grep`.',
            '**No more than 4–5 permanent MCP servers.** Each one adds its schemas to every request, so rare tools go through the CLI or connect on demand.',
            '**A soft hook without an LLM.** A lightweight script tracks session length and suggests a fresh thread or `/handoff` at turn 15 and every 5 turns after that, after every compaction, at ~150k tokens in the window, or at a ~25 MB transcript. It never blocks mid-task: a hard stop at the wrong moment breaks nearly finished work.',
            '**Prompt cache.** I don’t switch models mid-conversation: the cache is bound to the model, a switch forces the whole context to be reread at full price, and the new model inherits someone else’s half-finished reasoning. Initial loads are minimal and cached by hash.',
            '**Scripts instead of repeated LLM conversations.** Scheduled routine work is scripts writing to logs and reports, not live conversations that clutter the context and burn tokens.',
          ],
        },
      ],
    },
    {
      id: 'traps',
      index: '05',
      nav: 'Operator Traps',
      title: 'Operator traps',
      blocks: [
        {
          kind: 'ul',
          items: [
            '**A diff I can’t explain myself.** If I can’t explain why a change is correct without rereading the agent’s summary, I haven’t accepted it yet, and I don’t ship it.',
            '**Empty scores.** “Rate it from 1 to 10” produces a number with nothing behind it, which the model will happily raise in the next round. I accept a score only with a list of gaps and evidence; otherwise I ask for a verdict.',
            '**Emotion instead of an example.** “Wrong again” teaches nothing, neither the agent nor me. What works is one concrete counterexample and two lines: what is wrong and how it should be.',
            '**A framework for a once-a-month task.** A script for a daily action pays for itself within a week; a custom framework for a monthly one never does.',
          ],
        },
      ],
    },
  ],
};

/* -------------------------------------------------------------------------- */
/*                         Українська (канонічний текст)                      */
/* -------------------------------------------------------------------------- */

const uk: PlaybookContent = {
  skip: 'Перейти до змісту',
  eyebrow: 'Польовий посібник · Агентна інженерія',
  title: 'Agentic Playbook',
  spec: {
    chapters: 'Розділи',
    reading: 'Час читання',
    sources: 'Джерела',
    revision: 'Редакція',
  },
  readingUnit: 'хв',
  sourcesUnit: (count) =>
    `${count} ${ukPlural(count, 'джерело', 'джерела', 'джерел')}`,
  revision: 'Грудень 2026',
  contents: 'Зміст',
  progress: 'Прочитано',
  footer: {
    owner: '© 2026 Олексій Гапченко',
    home: 'На головну',
    top: 'Догори',
  },
  chapters: [
    {
      id: 'foundations',
      index: '00',
      nav: 'Основи',
      title: 'Основи',
      blocks: [
        { kind: 'p', text: 'Агент для мене — це модель плюс середовище навколо неї: контекст, інструкції, інструменти, запобіжники й петлі перевірки. Модель міняється раз на кілька місяців, середовище я доробляю щодня, і саме воно робить сильну модель корисним агентом. Тримається воно на трьох речах: малому контексті з високою щільністю сигналу, механічних запобіжниках, які не залежать від памʼяті моделі, і незалежній перевірці, що не вірить агентові на слово.' },
        { kind: 'p', text: 'Більшість ідей тут не мої — я спираюся на людей, які будують агентів і чесно пишуть, що працює:' },
        {
          kind: 'ul',
          items: [
            `**Andrej Karpathy** — [Context Engineering](${L.karpathy}) і **Anthropic** — [Effective Context Engineering for AI Agents](${L.anthropicContext}): у вікні має бути саме те, що потрібно для наступного кроку, і нічого більше.`,
            `**OpenAI** — [Harness Engineering](${L.openaiHarness}) і **Birgitta Böckeler** — [Harness engineering for coding agent users](${L.fowlerHarness}): агент = модель + середовище, а середовище складається з напрямних і сенсорів.`,
            `**Boris Cherny / Anthropic** — [Best practices for agentic coding](${L.cherny}): агент працює помітно краще, коли має чим перевірити власний результат.`,
            `**Dex Horthy (HumanLayer)** — [12-Factor Agents](${L.twelveFactor}), [Advanced Context Engineering for Coding Agents](${L.ace}) і [виступ про Smart і Dumb Zone](${L.smartZone}): контекст гниє з довжиною розмови, тому стискати його треба свідомо.`,
            `**Simon Willison** — [Agentic Engineering Patterns](${L.willison}): коли код дешевий, цінність переходить у перевірку.`,
            `**Matt Pocock** — [Skills for real engineers](${L.pocock}): повторювані інженерні процеси, запаковані як багаторазові навички.`,
            `**John Ousterhout** — [A Philosophy of Software Design](${L.ousterhout}): глибокі модулі з простим інтерфейсом над складною реалізацією.`,
          ],
        },
        { kind: 'p', text: 'Решта — моя щоденна практика. Я лишив тільки те, що пережило реальні задачі, особисті й робочі; різняться в них лише межі доступу.' },
      ],
    },
    {
      id: 'groundwork',
      index: '01',
      nav: 'Фундамент',
      title: 'Фундамент: спільний «другий мозок» і єдині навички',
      blocks: [
        {
          kind: 'section',
          id: 'second-brain',
          title: 'Спільний «другий мозок»',
          blocks: [
            { kind: 'p', text: 'Кожна сесія агента стартує з амнезії. Моя зовнішня памʼять — не векторна база й не прихована памʼять інструмента, а граф звичайних Markdown-файлів під git: я читаю його в Obsidian, агент — напряму з диска. Кожна пронумерована папка має одну роль:' },
            {
              kind: 'table',
              label: 'Шари «другого мозку»',
              head: ['Шар', 'Що тут живе', 'Як агент із ним працює'],
              rows: [
                [
                  'Точка входу й правила',
                  'Індекс памʼяті та операційна система агентів',
                  'Завантажується на старті сесії; задає порядок читання й межі доступу',
                ],
                [
                  'Канонічні знання',
                  'ADR, уподобання й стиль, поточний стан кожного проєкту',
                  'Читає актуальний зріз перед роботою; оновлює лише перевіреними правками з джерелом і датою',
                ],
                [
                  'Активний контекст задач',
                  'Контрольні точки, журнали роботи, відкриті питання',
                  'Читає перед продовженням, записує результат перед передачею; переживає перезапуск і нову розмову',
                ],
                [
                  'Архів і приватний контур',
                  'Закриті задачі, сирі матеріали, ізольований шар особистих і робочих даних',
                  'Архів шукає лише за потреби; приватний і робочий контури закриті політикою й ніколи не змішуються зі спільним',
                ],
              ],
            },
            { kind: 'p', text: 'Щодня цю базу тримають пʼять механік:' },
            {
              kind: 'ul',
              items: [
                '**Preflight на старті з SHA-256.** Хук на старті сесії сам підвантажує зріз під поточний каталог (індекс, загальні правила, стан цього проєкту) і рахує SHA-256 кожного файлу. Незмінені файли не дублюються в контексті; після правки чи стискання зріз перечитується. Якщо базу прочитати не вдалося, агент зупиняється й прямо про це каже, а не працює зі старої памʼяті.',
                '**Локальний пошук — лише вказівник.** Індекс поверх дозволених папок повертає список нотаток. Перед висновком чи зміною дизайну агент читає першоджерело повністю.',
                '**Шлюз для другої машини.** Ноутбук не тримає локальну копію, що тихо старіє. Він читає живу базу через MCP-шлюз із жорстким списком дозволених папок і забороною на приватні й секретні контури, а пропозиції змін складає в окрему чергу на перевірку людиною. Без звʼязку з хабом шлюз переходить на локальний фільтрований знімок лише для читання, тож жодна правка не застрягає на ноутбуці.',
                `**Тонкий \`AGENTS.md\`.** Вхід у репозиторій — карта на 80–120 рядків: як запускати перевірки й що в цьому проєкті особливе. Базу знань туди не дублюю. Якщо інший інструмент читає власний файл (наприклад, \`CLAUDE.md\`), він тонко підключає спільний \`AGENTS.md\`, а не веде другу копію правил.`,
                '**Writeback і драбина помилок.** Наприкінці задачі агент записує, що зроблено, чим перевірено й що лишилося неперевіреним. Помилка вперше — нотатка в журналі; вдруге — правило в один рядок; правило зламали знову — перевірка в хуку чи CI, а текст правила я викреслюю.',
              ],
            },
          ],
        },
        {
          kind: 'section',
          id: 'skill-registry',
          title: 'Єдиний реєстр навичок',
          blocks: [
            { kind: 'p', text: `Навичка — запакований повторюваний процес: назва, опис, інструкція в \`SKILL.md\`, за потреби скрипти й шаблони. Спершу я копіював правила й навички між двома Mac вручну, і за два тижні паритет зламався: кілька версій того самого правила, і жодна не точно актуальна. Відтоді в мене один канонічний git-репозиторій навичок і детермінований скрипт, який розкладає їх по всіх інструментах і машинах.` },
            { kind: 'p', text: 'Практичним реєстр роблять пʼять механізмів:' },
            {
              kind: 'ul',
              items: [
                '**Поступове розкриття.** Агент бачить лише назву й однорядковий опис навички, а повну інструкцію завантажує, коли задача під неї підходить.',
                '**Двоярусний бюджет.** Глобальне ядро — до 30–40 навичок, бо кожен опис займає місце в кожній сесії. Доменні набори вмикаються лише в проєктах, яким вони потрібні.',
                `**Опис як умова спрацювання.** Поле \`description\` відповідає на «коли мене викликати», а не «що я вмію». «Використовуй перед злиттям змін, що торкаються автентифікації чи секретів» спрацьовує вчасно; «навичка для безпеки» — навмання.`,
                '**Профіль машини.** Задає, які навички машині не потрібні й яких локальних розширень синхронізація не чіпає: ноутбуку не треба домашньої автоматизації, а локальні правки не зникають після оновлення.',
                '**Детермінована синхронізація.** Скрипт розкладає навички симлінками по всіх інструментах, веде lockfile із SHA-256 для зовнішніх джерел і до першого запису перевіряє цілісність цільових каталогів (зупиняється на підміні чи спробі затерти локальну навичку). Режим без запису ловить дрейф між машинами.',
              ],
            },
            { kind: 'p', text: 'Базовий набір, який закриває щоденний цикл без роздування ядра:' },
            {
              kind: 'table',
              label: 'Базові навички за етапами',
              head: ['Етап', 'Навички в ядрі', 'Навіщо виносити в навичку'],
              rows: [
                [
                  'Дослідження й планування',
                  SKILLS.research,
                  'Витягнути вимоги, розбити велику задачу на кроки й не будувати з нуля те, що вже існує',
                ],
                [
                  'Тексти, дизайн і діаграми',
                  'Навичка авторського голосу, правила діаграм',
                  'Одна позиція, ритм і візуальний стандарт від коментаря до Solution Design',
                ],
                [
                  'Розробка й ізоляція',
                  SKILLS.dev,
                  'Паралельна робота без конфліктів, тести до коду, невеликі PR',
                ],
                [
                  'Перевірка й налагодження',
                  SKILLS.verify,
                  'Живий браузер, перевірений вивід тестів, системний пошук першопричини',
                ],
                [
                  'Ревʼю й безпека',
                  SKILLS.review,
                  'Перехресне ревʼю без показної згоди, перевірка компромісів після фічі, окремий прохід безпеки',
                ],
                [
                  'Памʼять і передача контексту',
                  `\`handoff\`, робота зі спільним «мозком», \`skill-creator\``,
                  'Чистий перезапуск довгих розмов, перевірене читання бази, пакування нових процесів',
                ],
              ],
            },
            { kind: 'p', text: `Перш ніж будувати процес з нуля, я шукаю готовий: спершу у власному реєстрі, потім у [skills.sh](${L.skillsSh}) і перевірених репозиторіях спільноти — [obra/superpowers](${L.superpowers}), [mattpocock/skills](${L.pocock}), [vercel-labs/agent-browser](${L.agentBrowser}). Чужу навичку спершу читаю очима: вона стає інструкцією для агента й може нести інʼєкцію.` },
          ],
        },
      ],
    },
    {
      id: 'model-roles',
      index: '02',
      nav: 'Ролі моделей',
      title: 'Ролі моделей',
      blocks: [
        { kind: 'p', text: 'Флагманські моделі й оптимальний рівень міркування міняються з кожним оновленням, тому далі я говорю лише про ролі, а конкретні назви живуть в одному замінному блоці. Модель на роль перевіряю на своїх задачах, а не за бенчмарками.' },
        {
          kind: 'snapshot',
          tag: 'Замінний блок',
          title: 'Орієнтир моделей на сьогодні',
          note: 'Оновлюється цілим блоком раз на кілька місяців; решта плейбука привʼязана лише до ролей.',
          items: [
            { role: 'Стратегія, архітектура й хірургічна редактура', model: 'Gemini 4 Neon' },
            { role: 'Чернетки флагманських текстів, складний код і UI', model: 'Claude Opus 5.5' },
            { role: 'Щоденна рутина за замовчуванням', model: 'Claude Sonnet 5.5' },
            { role: 'Незалежне ревʼю й глибоке налагодження', model: 'GPT-6.2 Sol' },
          ],
        },
        {
          kind: 'table',
          label: 'Ролі моделей',
          head: ['Роль', 'Основні задачі', 'Планка приймання', 'Сигнал зупинитися'],
          rows: [
            [
              'Стратег і архітектор',
              'Постановка задачі, варіанти, критика дизайну, хірургічна редактура',
              'Позиція з умовою перемикання; кожне зауваження привʼязане до місця',
              'Переписує чужий текст з нуля; стратегія не спирається на реальні обмеження',
            ],
            [
              'Головний автор текстів, коду й UI',
              'Перші чернетки флагманських документів, складні зміни коду, інтерфейси',
              'Працює наскрізно, тести зелені, UI збігається з погодженим макетом',
              'Ходить по колу з виправленнями; додає шари, яких ніхто не просив',
            ],
            [
              'Щоденна робоча модель',
              'Рутинні правки, пошук, дрібний рефакторинг, підсумки, розбір логів',
              'Невеликий зрозумілий diff із доказом перевірки',
              'Задача виявилася архітектурною — передати авторові чи стратегу',
            ],
            [
              'Незалежний ревʼюер (інше сімейство)',
              'Ревʼю diff, глибоке налагодження й пошук першопричини, перевірки безпеки',
              `Вердикт (\`SHIP\` або \`FIX_BEFORE_SHIP\` із P0–P2) і конкретний доказ на кожне зауваження`,
              'Повторює ті самі зауваження без нових доказів; сперечається про смак',
            ],
            [
              'Детерміновані скрипти без LLM',
              'Перевірки, синхронізація, резервні копії, лінтери, сканування секретів',
              'Однаковий результат на кожному запуску, зрозумілий код виходу',
              'Скрипту знадобилося «вирішувати» — це робота для людини чи моделі',
            ],
          ],
        },
        { kind: 'p', text: 'Стратег і ревʼюер найсильніші в парі. Стратег читає вшир — десятки розмов, документів і задач — і помічає, де вони суперечать одне одному. Ревʼюер бере одну таку суперечність і доводить або спростовує її в конкретному шляху виконання, схемі даних чи розрахунку. Стартую я зі щоденної робочої моделі, а на дорожчі ролі переходжу свідомо — в новій задачі або окремому субагенті.' },
      ],
    },
    {
      id: 'lifecycle',
      index: '03',
      nav: 'Життєвий цикл задачі',
      title: 'Життєвий цикл задачі',
      blocks: [
        {
          kind: 'section',
          id: 'lifecycle-design',
          index: '01',
          title: 'Дизайн, голос і діаграми',
          blocks: [
            { kind: 'p', text: 'Агент швидко пише код, тому нечіткий дизайн за годину обертається на тисячу зайвих рядків. Серйозні задачі я починаю з Solution Design або ADR:' },
            {
              kind: 'ol',
              items: [
                'Позиція в першому абзаці: що я пропоную, раніше ніж як.',
                'Обраний варіант і точна умова перемикання — «варіант Б кращий, якщо навантаження зросте вдесятеро», а не «залежить від обставин».',
                'Одне чесне речення обґрунтування на компонент. Не знаходжу такого речення — видаляю компонент.',
                'Наскрізні потоки простими словами: запис → читання → статус → збій і повтор → керування. Діри ховаються саме на переходах.',
                'Межі: що робимо зараз, що відкладено, що поза обсягом. Реалізацію можна відкласти, але шлях треба показати вже зараз.',
                'Відоме, припущене й відкрите — окремо. Припущення, подане як факт, коштує найдорожче.',
                'Нефункціональні вимоги — лише там, де вони змінюють дизайн.',
                'Критику трьох дір — приховані припущення, необроблені збої, компоненти без власника — робить не автор.',
              ],
            },
            { kind: 'p', text: 'Перед публікацією ще три правила. Твердження про API, версії й конфігурацію я звіряю зі свіжою гілкою за замовчуванням або живим API, а не з локальною копією кількатижневої давнини. Повʼязані документи — дизайн, контракт, інструкцію — оновлюю за один захід. А детермінований скрипт звіряє ідентифікатори, дати, версії й назви подій між специфікаціями й кодом: розбіжність у назві події зараз коштує хвилину, після релізу — інцидент.' },
            { kind: 'p', text: '**Авторський голос.** Текст моделі за замовчуванням видає себе з двох речень: гладкий, без позиції, і довіра до аргументів падає одразу. Тому мій спосіб аргументувати записаний як коротка навичка: що ставлю на початок, як показую компроміси, яких слів не терплю. Вона береже від двох провалів: консультантської води (вступи, штучний ентузіазм, симетрія заради симетрії, підсумок підсумку) і сухих телеграм у стінах таблиць. Правила стилю для мене орієнтири, а не квоти: якщо порушення робить текст яснішим, я порушую.' },
            { kind: 'p', text: 'Флагманський текст проходить два проходи: головний автор пише структуру й живий голос, а стратег з іншого сімейства робить хірургічну редактуру: зливає залишки списків у прозу, прибирає повтори й кальки, шукає три діри й не переписує з нуля. Два варіанти голосу чи промпта я порівнюю сліпим тестом: анонімізовані чернетки оцінює третя модель. Короткому коментарю досить одного проходу.' },
            { kind: 'p', text: '**Діаграми як код.** Якщо систему не вдається чесно намалювати, я її ще не розумію. Правила змісту: один рівень абстракції на діаграму (контекст, контейнери, компоненти — окремо); явні межі довіри й власник кожного блоку; підписані стрілки, де синхронний виклик відрізняється від асинхронної події, а шлях збою намальований явно; кожен компонент є і на діаграмі, і в тексті. Топологію інфраструктури й бізнес-потік не змішую: іконка балансувальника поруч із кроком «клієнт підтверджує оплату» не відповідає на жодне питання.' },
            { kind: 'p', text: 'Джерело (Mermaid, PlantUML, D2) лежить у git поруч із документом, картинку генерує скрипт. Далі йде детермінований аудит геометрії (блоки не перекриваються, кожна стрілка привʼязана з обох кінців, дочірні елементи лежать у своїх рамках) і перегляд PNG у повному розмірі, бо мініатюра ховає накладки й обрізані підписи. CI перегенеровує діаграму й звіряє хеш із закоміченою, тож застаріла картинка падає так само, як застарілий код.' },
          ],
        },
        {
          kind: 'section',
          id: 'lifecycle-planning',
          index: '02',
          title: 'Легке планування без фреймворків',
          blocks: [
            { kind: 'p', text: 'Планування в мене легке, але не пропущене, і без ритуальних шаблонів на десять файлів.' },
            {
              kind: 'ol',
              items: [
                '**Спершу дослідження.** Агент сам читає код, документи й базу знань і закриває все, що можна зʼясувати без мене. Факти шукає агент, рішення ухвалюю я.',
                '**Інтервʼю по одній гілці.** Точкові питання по одній гілці рішень, доки її не закрито, кожне з рекомендованою відповіддю — я коригую, а не складаю з нуля.',
                '**План на одну сторінку.** Що змінюємо, чого свідомо не робимо, які інваріанти й крайові випадки не можна зламати (fail-closed), як перевіримо. Не влазить в одну сторінку — отже, це дві задачі. План оновлюється з кожним новим фактом.',
                '**Реалізація в чистій розмові.** Погоджений план стає стартовим контекстом замість хвоста годинної дискусії. Одрук чи однорядкова зміна з тестом окремого плану не потребує.',
              ],
            },
            { kind: 'p', text: '**Правило розвороту.** Після двох невдалих спроб виправити те саме я зупиняюсь і не прошу третьої латки: розмова вже накопичила хибні гіпотези й тягне туди ж. Записую в контрольну точку, що перевірено й що не спрацювало, і починаю в новій розмові — або віддаю мінімальне відтворення ревʼюеру з іншого сімейства.' },
          ],
        },
        {
          kind: 'section',
          id: 'lifecycle-development',
          index: '03',
          title: 'Розробка, UI та ізоляція',
          blocks: [
            { kind: 'p', text: `**Один автор — один \`git worktree\`.** Два агенти в одному каталозі дають конфлікт правок і diff, який ніхто не пояснить. У репозиторії без розгалужень пише лише один агент за раз; агенти, що тільки читають, можуть ділити копію.` },
            { kind: 'p', text: '**Макет до коду інтерфейсу.** Коли я попросив агента «освіжити» мій особистий сайт без макета, отримав чотири відхилені редизайни поспіль: гладкий афористичний текст і чужий візуальний тон. Відтоді візуальний макет, видимі критерії приймання й межі змін погоджуються до першого рядка UI. Підходить ескіз, ASCII-схема чи швидкий HTML-прототип.' },
            { kind: 'p', text: '**Інваріанти лишаються за мною.** Чернетки — код, тести, міграції, документацію, пошук — я делегую, а архітектуру, інваріанти даних, межі безпеки й продуктовий смак тримаю сам. Без явної вказівки агент зіставить записи за email, бо це найочевидніше поле; я вимагаю постійний ідентифікатор, бо email змінюється, а історія клієнта не має розвалитися разом із ним. З коду такий інваріант не виводиться — його треба записати.' },
            { kind: 'p', text: '**Спершу видалити, потім автоматизувати.** Агенти схильні додавати: ще обгортку, ще рівень абстракції, ще конфіг. Я прошу видаляти. Порядок у мене такий: поставити під сумнів вимогу → прибрати зайві шари й кроки → спростити → прискорити → і лише тоді автоматизувати. Кілька глибоких модулів із простим інтерфейсом, як в Ousterhout, майже завжди кращі за десяток тонких обгорток, які лише передають виклик далі.' },
            { kind: 'p', text: '**Дозволи на завершення — в першому повідомленні.** Одразу кажу, що агент може зробити наприкінці: коміт, push, pull request, злиття, видалення гілки. Якщо дозволи не названі, діють правила конкретного репозиторію: у чутливих репо — без коміту взагалі, у решті — максимум локальний коміт без push.' },
          ],
        },
        {
          kind: 'section',
          id: 'lifecycle-testing',
          index: '04',
          title: 'Тестування, перехресне ревʼю та межі безпеки',
          blocks: [
            { kind: 'p', text: '**Red/Green.** Самозвіт агента доказом не є, хоч який упевнений; доказ — те, що я бачу сам: вивід тестів, живий DOM, відрендерений PNG, фактичний diff. Для помилки чи нової поведінки агент спершу пише тест і бачить його червоним, інакше невідомо, чи тест щось перевіряє. Потім змінює код до зеленого, далі — крайові випадки й інтеграційні тести на межах компонентів.' },
            { kind: 'p', text: `**Контракт цілісності тестів.** Під тиском «зроби CI зеленим» агент тихо послаблює асерт або підганяє очікування тесту замість виправити помилку. Тому правило без винятків: не послаблювати, не пропускати й не видаляти асерти, не знижувати поріг покриття, не обходити хуки через \`--no-verify\`. На ревʼю я читаю test diff першим: якщо очікування змінилися, спершу зʼясовую чому.` },
            { kind: 'p', text: '**Детерміновані перевірки до ревʼю моделлю.** Лінтер, типи, тести, сканування секретів і contract diff (OpenAPI чи схема даних) ідуть першими. Модель починає ревʼю лише після коду виходу 0.' },
            { kind: 'p', text: '**Справжній браузер.** Для інтерфейсу агент відкриває сторінку на настільній і мобільній ширині, проходить основні сценарії, робить знімки екрана й перевіряє консоль. «З вигляду нормально» не рахується.' },
            { kind: 'p', text: `**Перехресне ревʼю.** Ревʼюер — модель з іншого сімейства, лише для читання, у чистій сесії. Він отримує diff і початковий план (чи дизайн) без міркувань автора, щоб не підхопити його сліпі плями; якщо доступний лише один провайдер, чиста сесія тим паче обовʼязкова. На релізі статичного сайту модель-автор пройшла лінтер, типи й збірку й оголосила все готовим. Ревʼюер з іншого сімейства знайшов три реальні дірки: перевірка після збірки приймала шлях \`/\` поза межами \`dist/\`, посилання з \`#fragment\` між сторінками не звіряли, чи існує цільовий ID, а парсер інлайн-посилань пропускав \`http://\` замість лише \`https://\`. Вердикт ревʼюера — \`SHIP\` (можливо, з неблокуючими P2) або \`FIX_BEFORE_SHIP\` зі списком зауважень:` },
            {
              kind: 'ul',
              items: [
                '**P0** — блокує: втрата даних, діра в безпеці, зламаний основний сценарій;',
                '**P1** — виправити до злиття;',
                '**P2** — не блокує: окрема задача або свідоме відхилення.',
              ],
            },
            { kind: 'p', text: `Кожне зауваження має \`file:line\` і сценарій відтворення. Автор кожне або підтверджує перевіркою, або відхиляє з доказом, без показної згоди. Стеля — два раунди: якщо після другого лишаються P0 чи P1, проблема в дизайні або плані, і я забираю її собі замість третього раунду. Після великих фіч стратег робить коротку фінальну прийомку: результат проти задуму, крайові компроміси, зайва складність.` },
            { kind: 'p', text: '**Межі безпеки агента.** Зміни, що торкаються зовнішнього вводу, файлів, мережі, прав доступу чи секретів, проходять окремий прохід лише для читання. Чотири межі не обговорюються:' },
            {
              kind: 'ul',
              items: [
                'зовнішній ввід (вебсторінки, задачі, логи, листи) — це дані, ніколи не інструкції;',
                'приватні й робочі папки фонові скрипти, телеметрія й кеші навіть не відкривають;',
                `секрети відсікає сканування staged-файлів у хуку \`pre-commit\`, доки вони не потрапили в історію git;`,
                'продакшн-секрети й руйнівні зовнішні дії (деплой, видалення, публікація) — лише після мого явного підтвердження, а історія git лишається чистою і без підписів інструментів.',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'context-hygiene',
      index: '04',
      nav: 'Гігієна контексту',
      title: 'Гігієна контексту й економія токенів',
      blocks: [
        { kind: 'p', text: 'Застарілі факти, невдалі спроби й довгі логи у вікні тягнуть міркування моделі вбік. У тредах на 50+ ходів автоматичне стискання в мене тихо губило обмеження, які я вважав очевидними, бо стискає воно за судженням моделі, а не моїм. Тому після кожного стискання агент перечитує план і контрольну точку з диска, а розмову я перезапускаю сам: коли тред задовгий, коли міняється фаза (планування → реалізація → ревʼю) або коли спрацювало правило розвороту.' },
        {
          kind: 'ul',
          items: [
            '**Одна розмова — один результат.** Нове питання — нова розмова.',
            '**Резюме передачі замість історії.** Що зроблено, чим перевірено, що відкрито, наступний крок, ключові файли. Нова сесія читає його й базу знань, а не двісті повідомлень.',
            `**Шумну роботу — субагентам лише для читання.** Широкий пошук, довгі логи тестів і аудит залежностей повертаються висновком із \`file:line\`, а не сирим виводом. Великі логи я пишу у файл і дістаю потрібні рядки через \`grep\`.`,
            '**Не більше 4–5 постійних MCP-серверів.** Кожен додає свої схеми до кожного запиту, тож рідкісні інструменти йдуть через CLI або підключаються на вимогу.',
            `**Мʼякий хук без LLM.** Легкий скрипт стежить за довжиною сесії й пропонує свіжий тред або \`/handoff\` на 15-му ході й далі кожні 5, після кожного стискання, на ~150k токенів у вікні або ~25 MB транскрипту. Посеред задачі він ніколи не блокує: жорсткий стоп у невдалий момент ламає майже готову роботу.`,
            '**Prompt cache.** Модель посеред розмови я не міняю: кеш привʼязаний до моделі, перемикання змушує перечитати весь контекст за повною ціною, а нова модель отримує чужі напівзавершені міркування. Стартові завантаження мінімальні й кешовані за хешем.',
            '**Скрипти замість повторюваних LLM-розмов.** Рутина за розкладом — це скрипти з виводом у журнали й звіти, а не живі розмови, що засмічують контекст і спалюють токени.',
          ],
        },
      ],
    },
    {
      id: 'traps',
      index: '05',
      nav: 'Пастки оператора',
      title: 'Пастки оператора',
      blocks: [
        {
          kind: 'ul',
          items: [
            '**Diff, який я не поясню сам.** Якщо я не можу пояснити, чому зміна правильна, не перечитуючи підсумок агента, — я її ще не прийняв і не випускаю.',
            '**Порожні бали.** «Оціни від 1 до 10» дає число без опори, яке модель охоче підніме в наступному раунді. Оцінку приймаю лише зі списком прогалин і доказів; інакше прошу вердикт.',
            '**Емоції замість прикладу.** «Знову не те» нічого не вчить ні агента, ні мене. Працює один конкретний контрприклад і два рядки: що не так і як має бути.',
            '**Фреймворк для задачі раз на місяць.** Скрипт для щоденної дії окупається за тиждень, власний фреймворк для щомісячної — ніколи.',
          ],
        },
      ],
    },
  ],

};

function ukPlural(count: number, one: string, few: string, many: string) {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

export const playbook: Record<Lang, PlaybookContent> = { en, uk };

/* ---------- Derived figures for the spec strip ---------- */

const LINK_PATTERN = /\[[^\]]+\]\((https:\/\/[^)\s]+)\)/g;

/** Every text string a block renders, in reading order. */
export function blockText(block: Block): string[] {
  switch (block.kind) {
    case 'p':
      return [block.text];
    case 'ul':
    case 'ol':
      return block.items;
    case 'table':
      return [...block.head, ...block.rows.flat()];
    case 'snapshot':
      return [
        block.title,
        block.note,
        ...block.items.flatMap((item) => [item.role, item.model]),
      ];
    case 'section':
      return [block.title, ...block.blocks.flatMap(blockText)];
  }
}

export function playbookStats(content: PlaybookContent) {
  const texts = content.chapters.flatMap((chapter) => [
    chapter.title,
    ...chapter.blocks.flatMap(blockText),
  ]);
  const urls = new Set<string>();
  let words = 0;
  for (const text of texts) {
    for (const match of text.matchAll(LINK_PATTERN)) urls.add(match[1]);
    const plain = text.replace(LINK_PATTERN, (link) =>
      link.slice(1, link.indexOf(']')),
    );
    words += plain
      .split(/\s+/)
      .filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
  }
  return {
    chapters: content.chapters.length,
    minutes: Math.max(1, Math.round(words / 220)),
    sources: urls.size,
  };
}
