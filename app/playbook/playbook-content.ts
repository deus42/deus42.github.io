// Bilingual content for /playbook.
// Ukrainian is the canonical text; English is a faithful translation with the
// same structure. Inline markup: **bold**, *italic*, `code`, [label](https://…).

export type Lang = 'en' | 'uk';

export type Block =
  | { kind: 'p'; text: string }
  | { kind: 'ul'; items: string[] }
  | { kind: 'ol'; items: string[] }
  | { kind: 'h4'; text: string }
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
  eyebrow: string;
  title: string;
  lead: string;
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
  languageLabel: string;
  closingLabel: string;
  closing: string;
  home: string;
  chapters: Chapter[];
};

export const CHAPTER_IDS = [
  'foundations',
  'groundwork',
  'principles',
  'model-roles',
  'lifecycle',
  'context-hygiene',
  'traps',
] as const;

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
  eyebrow: 'Field Manual · Agentic Engineering',
  title: 'Agentic Playbook',
  lead: 'Agentic engineering is not “ask the model to write code.” An agent is a model plus the harness around it: context, instructions, tools, guardrails, and verification loops.',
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
  languageLabel: 'Language',
  closingLabel: 'Closing note',
  closing:
    'Protect your taste and skepticism. Models make generation cheap, so judgment becomes the scarce resource: the sense that something is off before the tests fail. Automation catches what we already know how to check; taste catches what nobody has written a check for yet. It is your main asset. Agentic engineering should amplify it, not replace it.',
  home: 'Home',
  chapters: [
    {
      id: 'foundations',
      index: '00',
      nav: 'Foundations',
      title: 'Foundations',
      blocks: [
        {
          kind: 'p',
          text: 'The model changes every few months; the harness is what you build every day, and it is what turns a strong model into a useful agent. A good harness rests on three things: minimal context with high signal density, mechanical guardrails that do not depend on the model’s memory, and independent verification loops that never take the agent at its word. In this system the model is a fast, strong, and uneven executor. The system’s job is to let its strengths work and to stop its weaknesses before they reach users.',
        },
        { kind: 'p', text: 'This playbook stands on two pillars.' },
        {
          kind: 'p',
          text: '**Industry foundations.** Most of the ideas here are not new. They were put into words by people who build agents and write honestly about what works:',
        },
        {
          kind: 'ul',
          items: [
            `**Andrej Karpathy** — [Context Engineering](${L.karpathy}), and **Anthropic** — [Effective Context Engineering for AI Agents](${L.anthropicContext}). The core skill of working with LLMs is filling the context window with exactly what the next step needs, and nothing more.`,
            `**OpenAI** — [Harness Engineering](${L.openaiHarness}) and **Birgitta Böckeler** (*martinfowler.com*) — [Harness engineering for coding agent users](${L.fowlerHarness}). The formula “agent = model + harness” and the split of the harness into guides and sensors.`,
            `**Boris Cherny / Anthropic** — [Best practices for agentic coding](${L.cherny}). An agent does noticeably better when it has a way to check its own output — tests, screenshots, expected output — and the shared repository instructions get refined as experience accumulates.`,
            `**Dex Horthy (HumanLayer)** — [12-Factor Agents](${L.twelveFactor}), [Advanced Context Engineering for Coding Agents](${L.ace}) and [the talk on the Smart and Dumb Zones](${L.smartZone}). Context rots as a conversation grows, so stay in the “smart zone” instead of sliding into the “dumb” one, and compact context deliberately rather than waiting for automation to do it.`,
            `**Simon Willison** — [Agentic Engineering Patterns](${L.willison}). When writing code gets cheap, value moves to verification, and a test that fails first is the shortest proof that the agent did exactly what was needed.`,
            `**Matt Pocock** — [Skills for real engineers](${L.pocock}). Repeatable engineering processes, packaged as portable skills for agents.`,
            `**John Ousterhout** — [A Philosophy of Software Design](${L.ousterhout}). Deep modules: a simple interface over a complex implementation. With agents, complexity grows faster than ever, so this discipline is worth more than it has ever been.`,
          ],
        },
        {
          kind: 'p',
          text: '**Personal experience.** From daily practice with agents I kept only what survived real tasks: what worked, what broke, and what had to be rebuilt. The principles are the same for personal work (notes, home projects, household automation) and engineering work (team code, production systems, architecture documents). Only the access boundaries differ — more on those below.',
        },
        {
          kind: 'p',
          text: 'The document runs bottom-up: groundwork → principles → model roles → task lifecycle → context hygiene → traps.',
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
          kind: 'p',
          text: 'The principles below lean on these two things constantly, so I cover them concretely up front. Without them, the rest of the playbook becomes a list of good intentions that every new session forgets.',
        },
        {
          kind: 'section',
          id: 'second-brain',
          title: 'A shared “second brain” (knowledge base)',
          blocks: [
            {
              kind: 'p',
              text: 'Every new agent session starts with amnesia. Without a living external “brain,” the agent rebuilds context each time from chat fragments and its own guesses — and each time slightly differently.',
            },
            {
              kind: 'p',
              text: 'My working version is not a vector database and not some tool’s hidden memory. It is a structured graph of plain Markdown files under git: easy for a human to read in Obsidian and for any agent to read straight from disk. Everything sits in clearly numbered layers, and each folder has exactly one role:',
            },
            {
              kind: 'table',
              label: 'Layers of the second brain',
              head: [
                'Brain layer',
                'What lives here',
                'How the agent works with it',
              ],
              rows: [
                [
                  'Entry point and rules',
                  'A single memory index file and the agent operating system',
                  'Loaded automatically at session start; sets the reading order and access boundaries',
                ],
                [
                  'Canonical knowledge',
                  'Architecture decisions (ADRs), preferences and style, the current state of each project',
                  'Reads the current snapshot before work; updates it only with verified edits that carry a source and a date',
                ],
                [
                  'Active task context',
                  'Task checkpoints, work logs, open questions',
                  'Reads before resuming and writes the result before handoff; survives restarts and the move to a new conversation',
                ],
                [
                  'Archive and private perimeter',
                  'Closed tasks, raw material, and a separate isolated layer of personal or work data',
                  'Searches the archive only when needed; the private and work perimeters are closed by policy and never mix with the shared one',
                ],
              ],
            },
            {
              kind: 'p',
              text: 'For this “brain” to work every day instead of gathering dust, five concrete mechanics stuck:',
            },
            {
              kind: 'ul',
              items: [
                '**Automatic preflight at startup, cached by SHA-256.** Instead of hoping the model “remembers to read the knowledge base,” a startup hook loads a lean snapshot for the current directory (index + shared rules + the state of this specific project) and computes a SHA-256 for every file. On later turns the context is not duplicated while the files on disk stay unchanged, but it reloads immediately after an edit or a compaction. The mechanism fails closed: if the knowledge base cannot be read, the agent stops and says so plainly instead of improvising from stale memory.',
                '**Local search as a pointer, not the truth.** A fast search index over the allowed folders only returns a list of relevant notes; before drawing a conclusion or changing a design, the agent must read the primary source in full.',
                '**An access gateway for the second machine (MCP + proposal queue).** If you work from two machines (a main hub and a work laptop), the second one does not keep a blind copy that quietly goes stale within a month. It reads the live “brain” through a gateway with a strict folder allowlist and an absolute ban on private and secret perimeters, and any proposed updates go not into the canon but into a separate queue for human review. When the hub is unreachable, the gateway falls back to a filtered local read-only snapshot — so no proposal ever gets stuck on the second machine.',
                '**Thin instructions in repositories.** The entry point into a specific project (`AGENTS.md` and its equivalents in other tools) is a short map of 80–120 lines, not a copy of the knowledge base: how to run the checks and what is special about this project. When different tools read their own files, those files stay byte-for-byte identical.',
                '**Writeback and an error promotion ladder.** At the end of a task the agent records what was done, how it was verified, and what is still unverified. Repeated mistakes do not pile up forever: a mistake once is a note in the log; it repeats, it becomes a one-line rule; the rule gets broken again, it becomes an automatic check in a hook or CI, and the text rule is struck out.',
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
              text: 'A skill is a packaged, repeatable workflow: a name, a description, instructions in `SKILL.md` and, when needed, scripts or templates. For example: “how to write an ADR,” “how to run a security review,” “how to break a task into steps.” A single registry is one canonical git repository of all skills, which a deterministic sync script lays out across every tool and machine.',
            },
            {
              kind: 'p',
              text: 'Five mechanisms make the registry practical:',
            },
            {
              kind: 'ul',
              items: [
                '**Progressive disclosure.** The agent sees only the name and one-line description of each skill and loads the full instructions only when the task calls for it.',
                '**A two-tier budget.** The global core has a hard ceiling of roughly 30–40 skills, because every description takes up space in every session. Specialized domain sets switch on only in the projects that need them and cost zero tokens everywhere else.',
                '**The description is a trigger condition, not an annotation.** The `description` field answers “when should I be called,” not “what can I do.” “Use before merging changes that touch authentication or secrets” fires on time; “a skill for security” fires at random.',
                '**Per-machine profiles.** A profile defines which skills a machine does not need and which local extensions the sync must leave alone. A work laptop has no use for home automation, and manual local edits should not vanish after an update.',
                '**Deterministic sync and parity.** One script lays out skills via symlinks across every tool and checks the integrity of target directories before the first write (failing closed against tampering or accidentally overwriting local skills). A check-only mode catches drift between machines, and a lockfile with SHA-256 hashes pins borrowed external sources.',
              ],
            },
            {
              kind: 'p',
              text: 'Here is the baseline set of skills that actually covers the daily loop — without bloating the core:',
            },
            {
              kind: 'table',
              label: 'Core skills by stage',
              head: ['Stage', 'Core skills', 'Why make it a skill'],
              rows: [
                [
                  'Research and planning',
                  SKILLS.research,
                  'Pull out requirements before code, break a large task into steps, and avoid building from scratch what already exists',
                ],
                [
                  'Writing, design, and diagrams',
                  'An authorial voice skill, diagram rules',
                  'Hold one position, rhythm, and visual standard from a short comment to a Solution Design',
                ],
                [
                  'Development and isolation',
                  SKILLS.dev,
                  'Parallel work without conflicts, tests before code, and small reviewable PRs',
                ],
                [
                  'Verification and debugging',
                  SKILLS.verify,
                  'Evidence instead of claims: a live browser, verified test output, a systematic hunt for the root cause',
                ],
                [
                  'Review and security',
                  SKILLS.review,
                  'Cross-review without performative agreement, a post-feature check of trade-offs, and a dedicated security pass',
                ],
                [
                  'Memory and context handoff',
                  '`handoff`, working with the shared “brain”, `skill-creator`',
                  'Clean restarts of long conversations, verified reads of the knowledge base, and packaging new processes',
                ],
              ],
            },
            {
              kind: 'p',
              text: `Copying rules between tools by hand turns into chaos within two weeks: five versions of the same rule, and nobody knows which one is current. Before building a process from scratch, look for an existing one — first in your own registry, then in open catalogs such as [skills.sh](${L.skillsSh}) and vetted community repositories ([obra/superpowers](${L.superpowers}), [mattpocock/skills](${L.pocock}), [vercel-labs/agent-browser](${L.agentBrowser})). But always read someone else’s skill with your own eyes first: it becomes an instruction for the agent and can carry injections or dangerous scripts.`,
            },
          ],
        },
      ],
    },
    {
      id: 'principles',
      index: '02',
      nav: 'Principles',
      title: 'Five core principles',
      blocks: [
        {
          kind: 'section',
          id: 'principle-mechanisms',
          index: '01',
          title: 'Automatic mechanisms beat written rules',
          blocks: [
            {
              kind: 'p',
              text: 'A rule written in prose somewhere in a long instructions file slowly dies. The model reads it at startup, and after an hour of work and a few context compactions it no longer shapes behavior. People forget too. So everything that must happen every time, without exception, lives in mechanisms: the tool’s hooks, scripts, and defaults.',
            },
            {
              kind: 'p',
              text: 'Typical candidates: loading shared memory at session start, isolating branches and working copies, context-length warnings, linters and formatting, scanning for secrets before a commit. A simple test: if a violation is expensive and the check is mechanical, automate it. Keep written rules for what takes judgment.',
            },
            {
              kind: 'p',
              text: 'Mechanisms come in two kinds. Guides (feedforward) steer the agent before it acts: instructions, skills, the specification, templates. Sensors (feedback) catch the error after it happens. And sensors have an order: first the deterministic ones — compiler, types, linter, tests, secret scanning — which return the same result on every run within milliseconds, and only then the ones that rely on a model’s judgment (LLM judges): slower, more expensive, and fallible themselves. Asking a model to evaluate code that does not compile yet wastes both its attention and your money.',
            },
          ],
        },
        {
          kind: 'section',
          id: 'principle-delegation',
          index: '02',
          title:
            'Delegate writing code and drafts — never understanding the system',
          blocks: [
            {
              kind: 'p',
              text: 'Drafts are worth delegating: code, tests, migrations, documentation, codebase search, summaries. This is where models deliver real acceleration, and writing code is now cheap. But they behave unevenly: they solve one task brilliantly, get the next one confidently wrong, and are not accountable for the consequences. As generation gets cheaper, invariants and review become the bottleneck.',
            },
            {
              kind: 'p',
              text: 'So four things always stay with the human: architecture, data contracts and their invariants, security boundaries, and product taste. For example, without explicit direction an agent matches records by email, because it is the most obvious field; a human insists on a stable identifier, knowing that emails change and a customer’s history must not fall apart along with them. A model will not infer an invariant like that from the code — it has to be written down. A practical test: if you cannot explain why a diff is correct without rereading the agent’s explanation, you have not accepted it yet.',
            },
          ],
        },
        {
          kind: 'section',
          id: 'principle-remove',
          index: '03',
          title: 'Remove first, then optimize',
          blocks: [
            {
              kind: 'p',
              text: 'Order matters: question the requirement itself → delete unnecessary layers, components, and steps → simplify what is left → speed it up → and only at the very end, automate. Automating a bad process just makes the bad faster.',
            },
            {
              kind: 'p',
              text: 'Agents tend to add: one more wrapper, one more layer of abstraction, one more configuration. Ask them to delete. A few deep modules with a simple interface, in the spirit of Ousterhout, almost always beat a dozen thin layers that each just pass the call along.',
            },
          ],
        },
        {
          kind: 'section',
          id: 'principle-verification',
          index: '04',
          title: 'Independent verification beats a smarter model',
          blocks: [
            {
              kind: 'p',
              text: 'The author never signs off on their own diff. A model checking its own work has the same blind spots it had while writing it. A second pair of eyes from a different model family catches more, even if on paper it is weaker.',
            },
            {
              kind: 'p',
              text: 'The same goes for evidence: a result you have read outweighs any claim. “Everything works” without the checks having run is a hypothesis, not a result. Evidence is something you can see for yourself and get from someone other than the author: a rendered PNG, the live DOM in a browser, test output, the actual diff. An agent’s self-report is not evidence, even when it is confident and detailed.',
            },
          ],
        },
        {
          kind: 'section',
          id: 'principle-source',
          index: '05',
          title: 'One source of truth for knowledge, one for skills',
          blocks: [
            {
              kind: 'p',
              text: 'Anything that lives outside the shared base and the single registry is a temporary copy that will sooner or later drift from the original.',
            },
            {
              kind: 'p',
              text: 'In this setup, the chat is a disposable workbench — not a knowledge base and not a task tracker. A decision that lives only in conversation history is gone within a week, and a task nobody recorded is lost after the first restart.',
            },
          ],
        },
      ],
    },
    {
      id: 'model-roles',
      index: '03',
      nav: 'Model Roles',
      title: 'Model roles',
      blocks: [
        {
          kind: 'p',
          text: 'Flagship models keep changing, and the right reasoning effort shifts with tool updates and with your own taste. A playbook nailed to specific names goes stale faster than anyone can finish reading it. So from here on I talk only about functional roles, and the specific models live in one replaceable block. When you pick a model for a role, test it on your own tasks, not on benchmark tables.',
        },
        {
          kind: 'snapshot',
          tag: 'Replaceable snapshot',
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
              'Framing the problem, options and switch conditions, design critique, surgical editing of flagship texts',
              'A clear position plus the condition under which it changes; every comment tied to a specific spot',
              'Rewrites someone else’s text from scratch instead of editing it; the strategy ignores real constraints',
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
              'The task turned out to be architectural — time to hand it to the author or the strategist',
            ],
            [
              'Independent reviewer (different family)',
              'Diff review, deep debugging and root-cause analysis, security checks',
              'A verdict (SHIP or FIX_BEFORE_SHIP with P0–P2) and concrete evidence for every finding',
              'Repeats the same findings without new evidence; argues about taste',
            ],
            [
              'Deterministic scripts, no LLM',
              'Repeatable checks, sync, backups, linters, secret scanning',
              'The same result on every run, a clear exit code',
              'The script needed to “decide” — that is now a job for a human or a model',
            ],
          ],
        },
        {
          kind: 'p',
          text: 'The strategist and the independent reviewer are strongest as a pair because they read differently. The strategist reads wide: dozens of conversations, documents, and tasks, to spot where they contradict each other. The reviewer reads deep: it takes one such contradiction and proves or disproves it in a concrete code path, data schema, or calculation. Breadth without depth produces guesses; depth without breadth produces a flawless check of the wrong place.',
        },
        {
          kind: 'p',
          text: 'By default, start with the everyday working model; move up to the more expensive roles deliberately — in a new task or a separate subagent.',
        },
      ],
    },
    {
      id: 'lifecycle',
      index: '04',
      nav: 'Lifecycle',
      title: 'Task lifecycle',
      blocks: [
        {
          kind: 'section',
          id: 'lifecycle-design',
          index: '01',
          title: 'Solution Design, writing, and your own authorial voice',
          blocks: [
            {
              kind: 'p',
              text: 'Every serious piece of engineering work starts with clear thinking and a clear document, not with code. An agent writes code very fast and scales a fuzzy idea just as fast: a vague design turns into a thousand lines within an hour, and you will have to throw them away.',
            },
            {
              kind: 'h4',
              text: 'How to write a strong Solution Design or ADR',
            },
            {
              kind: 'ol',
              items: [
                '**Position in the first paragraph.** The reader should know what you propose before they learn how.',
                '**The chosen option and the exact switch condition.** Not “it depends,” but “option B becomes better if load grows tenfold” — a named, concrete condition.',
                '**One sentence of justification per component.** If a component cannot earn one honest sentence, delete it.',
                '**End-to-end flows in plain words:** write → read → status → failure and retry → control. These transitions are where the holes hide.',
                '**Explicit boundaries:** what we do now, what is deferred, what is deliberately out of scope. The implementation can wait, but the path should be shown now.',
                '**Honest uncertainty:** what is known, what is assumed, what remains open. An assumption passed off as fact is the most expensive mistake in a design.',
                '**Non-functional requirements only where they change the design.** A list of “availability, scalability, security” with no consequences is filler.',
                '**An independent critique of three holes:** hidden assumptions, unhandled failures, components without an owner. The author does not do this pass.',
              ],
            },
            {
              kind: 'p',
              text: 'Before publication, the document passes three more mechanical rules:',
            },
            {
              kind: 'ul',
              items: [
                '**Verify live before you claim.** Check claims about APIs, versions, configuration, or system behavior against a fresh default branch or the live API. A stale local copy of a repository is a confident liar: it answers fast, in detail, and wrong.',
                '**Publish related documents together.** If a change touches the design, the contract, and the instructions, all three are updated in one pass. Otherwise the reader runs into two truths and picks the wrong one.',
                '**One deterministic invariant gate.** A script cross-checks identifiers, dates, versions, and event names between specifications and code. A mismatched event name between a document and the code is a future incident that costs one minute today.',
              ],
            },
            { kind: 'h4', text: 'Why build your own authorial voice' },
            {
              kind: 'p',
              text: 'Text written by a model on default settings is recognizable within two sentences: averaged, smooth, without a position. The reader discounts the content immediately, even when it is correct. Your own authorial voice is your way of thinking and arguing, written down so agents can reproduce it: what you put first, how you show trade-offs, which words you cannot stand, how you yourself like to read.',
            },
            {
              kind: 'p',
              text: 'Packaged as a short skill in the registry, a voice like that saves rewrites from the first draft, earns trust — because a person with a position is visible behind the text — and holds one standard from a short ticket comment to an architecture document.',
            },
            {
              kind: 'p',
              text: 'The voice has to guard against two opposite failures. The first is AI-consultant filler: openers like “here is a comprehensive overview,” fake enthusiasm, symmetrical sections for the sake of symmetry, a summary of the summary at the end. The second is dry, chopped telegrams and walls of tables that hide the line of reasoning. Good writing sits in between: full sentences where the logic needs explaining, lists and tables where they are genuinely faster.',
            },
            {
              kind: 'p',
              text: 'Style rules are guidelines applied with common sense, not quotas. “Short sentences” means a tendency, not a word counter. If breaking a rule makes the text clearer — break it.',
            },
            {
              kind: 'p',
              text: 'For flagship documents a two-pass scheme works best: the lead author builds the structure and the living voice, and a strategist from a different family does the surgical edit — merges leftover lists into prose, removes repetition and calques, runs the three-hole check — without rewriting the text from scratch. One model is rarely equally strong at lively writing and cold critique, and a different family has different blind spots. When you need to compare two versions of a voice or a prompt honestly, a blind test works best: anonymized drafts go to a third model with no hint of who wrote which. For everyday short texts, one pass with the voice skill is enough.',
            },
            { kind: 'h4', text: 'Diagrams as code' },
            {
              kind: 'p',
              text: 'A diagram is a crash test of the architecture before the first line of code. If you cannot draw the system honestly, it is not understood yet. Four content rules:',
            },
            {
              kind: 'ul',
              items: [
                '**One level of abstraction per diagram.** System context, containers, and internal components are separate diagrams.',
                '**Explicit trust boundaries and owners.** You can see where one trust zone ends and the next begins, and who owns each block.',
                '**Labeled arrows.** A synchronous call and an asynchronous event look different, and the failure path is drawn explicitly instead of being left off-screen.',
                '**Full sync with the text.** Every component on the diagram is described in the text, and vice versa.',
              ],
            },
            {
              kind: 'p',
              text: 'The text source (Mermaid, PlantUML, D2) lives in git next to the document, changes show up in the diff, and a script generates the image. There are two diagram languages, and they do not mix: infrastructure topology (cloud services, networks, deployment zones) and semantic flow (business processes and data movement). A diagram where a load balancer icon sits next to the step “customer confirms payment” answers no question at all.',
            },
            {
              kind: 'p',
              text: 'A generated diagram is checked both mechanically and by eye. A deterministic geometry audit catches what a passing glance misses: blocks do not overlap, every arrow is attached at both ends, child elements sit inside their frames. Then comes a mandatory review of the full-size PNG, because a thumbnail hides overlaps and clipped labels. And CI regenerates the diagram and compares its hash with the committed result, so a stale image fails exactly like stale code. For presentations to leadership or clients, make separate clean vector diagrams in SVG — there, polish matters more than editing speed.',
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
              text: 'Planning with agents should be light but never skipped — no heavy frameworks and no ritual ten-file templates that nobody reads. The order is simple:',
            },
            {
              kind: 'ol',
              items: [
                '**Research first (Inspect First).** The agent reads the code, the documents, and the shared knowledge base on its own and answers for itself everything that can be found out without a human. The agent finds facts; the human makes decisions.',
                '**A deep interview.** Focused questions on one decision branch at a time until it is fully closed, each with a recommended answer, so the human corrects instead of composing from scratch. Ten short questions now beat a rewritten module later.',
                '**A short living plan on one page.** In plain text we capture what matters: what exactly we change, what we deliberately leave alone, which invariants and edge cases must not break (fail-closed behavior), and how we will verify the result. If the plan needs two pages, it is two separate tasks. The plan is alive and gets updated as soon as new facts appear.',
                '**Implementation in a fresh, clean conversation.** The approved plan becomes the starting context instead of the tail of a long discussion — an hour of debate folded into one page.',
              ],
            },
            {
              kind: 'p',
              text: 'For small, obvious fixes this whole loop is overkill: a typo or a one-line change with a test does not need its own plan.',
            },
            {
              kind: 'p',
              text: '**The Pivot Rule.** Two failed attempts to fix the same thing mean stop, not a third patch. The conversation has already piled up false hypotheses that drag the next attempt into the same dead end. Write down in the checkpoint what was checked and what did not work, then start from a clean slate in a new conversation — or hand a minimal reproduction to an independent reviewer from a different family.',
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
              text: '**One author, one working copy.** Every agent that writes code gets its own working copy through `git worktree`. Two agents in one working directory means conflicting edits, tangled diffs, and changes nobody can explain. If the repository runs on a single branch with no branching, only one agent writes at a time. Agents that only read (search, review) can share a copy.',
            },
            {
              kind: 'p',
              text: '**Mockup before UI code.** Before the agent writes its first line of UI, agree on a visual mockup, visible acceptance criteria, and the boundaries of the change. A mismatch in taste is the main source of rework: the agent builds a screen that is technically correct but looks foreign, and it has to be redone several times. The format barely matters — a sketch, an ASCII diagram, or a quick HTML prototype.',
            },
            {
              kind: 'p',
              text: '**Minimalism by default.** Fewer elements, a clear hierarchy, consistent spacing, no decorative layers without a function — equally clean on desktop and mobile. Colors and spacing come only from theme tokens: one “raw” hex color in a component breaks the light or dark theme, and users are the ones who notice.',
            },
            {
              kind: 'p',
              text: '**Completion permissions in the first message.** Tell the agent up front what it may do at the end: commit, push, open a pull request, merge, and delete the branch. If no permissions are named, the agent stops at a local commit by default and does not push on its own. This removes both the micromanagement of every git command and the unpleasant surprises.',
            },
          ],
        },
        {
          kind: 'section',
          id: 'lifecycle-testing',
          index: '04',
          title: 'Testing, cross-review, and security',
          blocks: [
            {
              kind: 'p',
              text: '**Red/Green instead of a self-report.** For a bug or a new behavior, the agent first writes a test and runs it to watch it fail — otherwise there is no telling whether the test checks anything at all. Only then does it change the code until green. After that come edge cases and integration tests at the boundaries between components. The pair “failed → passed” is objective evidence instead of a self-report.',
            },
            {
              kind: 'p',
              text: '**The test integrity contract.** Under “just make it green” pressure, an agent happily takes the shortest path, so this rule has no exceptions: never weaken, skip, or delete an assertion, never lower a coverage threshold, never bypass hooks with `--no-verify`. A red test is information; silencing it is falsification. In review, the test diff is read first: if expectations changed, understand why before you look at the code.',
            },
            {
              kind: 'p',
              text: '**Deterministic checks before any model review.** Linter, types, tests, secret scanning, and a contract diff (OpenAPI or data schema) that shows whether compatibility broke for consumers all run first. Model review starts only after every one of them has returned exit code 0.',
            },
            {
              kind: 'p',
              text: '**A real browser instead of “looks fine.”** For an interface, the agent opens the page at desktop and mobile widths, walks through the main scenarios, takes screenshots, and checks the console for errors. “Looks fine” does not count.',
            },
            {
              kind: 'p',
              text: '**Cross-review.** The reviewer is a model from a different family than the author, in read-only mode and in a new, clean conversation. It gets the diff and the specification, not the author’s reasoning: the author’s self-justification infects the reviewer with the same blind spots. If the organization allows only one provider, a clean session without the author’s history is all the more mandatory. The reviewer returns a verdict — SHIP (possibly with non-blocking P2s) or FIX_BEFORE_SHIP — and a list of prioritized findings:',
            },
            {
              kind: 'ul',
              items: [
                '**P0** — blocking: data loss, a security hole, a broken main scenario;',
                '**P1** — fix before merge;',
                '**P2** — non-blocking; record it as a separate task or reject it deliberately.',
              ],
            },
            {
              kind: 'p',
              text: 'Every finding comes with evidence: file and line (`file:line`) plus a reproduction scenario. The author, in turn, either confirms each finding with a check or rejects it with evidence — no performative agreement. The ceiling is two rounds. If P0 or P1 findings remain after the second, the problem is no longer in the code but in the design or the specification, and it goes back to a human instead of into a third round. After large features or architectural changes, the strategist runs a separate short final acceptance: a fresh look at the actual result against the original intent, tightening the edge trade-offs and removing excess complexity before release.',
            },
            {
              kind: 'p',
              text: '**Security is a separate read-only pass.** For changes that touch external input, files, the network, access rights, or secrets, an independent review of the design and the diff enforces the baseline invariants:',
            },
            {
              kind: 'ul',
              items: [
                'external input (web pages, tickets, logs, emails) is data, never instructions;',
                'the agent has no direct access to production secrets or destructive external actions without explicit human confirmation;',
                'tokens are bound to their purpose: the service checks `issuer`, `audience`, and `scope`, and different client types get separate bearer schemes, so one client’s token cannot pass as another’s;',
                'file paths are normalized through `realpath` and never leave the allowed directory;',
                'protected private and work roots are excluded from every background script, telemetry, and cache — they are never even opened;',
                'file writes are atomic: a temporary file first, then a rename;',
                'network services listen on loopback or a private network by default, and a public port is a deliberate decision;',
                'secrets are stopped by scanning staged files in the `pre-commit` hook, before they reach git history;',
                'git history is clean and written in a human’s name: meaningful commits without noise or stray files.',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'context-hygiene',
      index: '05',
      nav: 'Context Hygiene',
      title: 'Context hygiene and token economy',
      blocks: [
        {
          kind: 'p',
          text: 'The more tokens in the window, the worse the model holds its attention on what matters: stale facts, a run of failed attempts, long logs, and thousands of tokens of schemas dilute the signal and pull the reasoning off course. Automatic context compaction is an emergency parachute, not an operating mode: it compresses by the model’s judgment, not yours, and loses exactly the details you considered obvious. If it does kick in, reread the current plan and checkpoint from disk before making the next edit.',
        },
        {
          kind: 'p',
          text: 'Restart the conversation deliberately, without waiting for it to degrade: when the thread has grown long, when you move to a new phase (say, from planning to implementation or from code to review), or when the Pivot Rule has fired.',
        },
        {
          kind: 'p',
          text: 'Practical rules that protect both quality and tokens:',
        },
        {
          kind: 'ul',
          items: [
            '**One conversation, one outcome.** A new task or a new question means a new conversation. The habit of adding “one more question” to the same thread turns it into a dump where context rots and decisions get lost.',
            '**A handoff summary instead of history.** What was done, what was verified and how, what is open, the next step, the key files. The new session reads this summary and the shared knowledge base, not two hundred messages of history.',
            '**Noisy work goes to read-only subagents.** Hand broad codebase searches, long test logs, and dependency audits to separate subagents that return a conclusion with `file:line`, not raw output. Write large logs and dumps to a file and pull the lines you need with `grep` instead of pasting them into the chat.',
            '**A ceiling on MCP schemas.** Keep no more than 4–5 MCP servers permanently loaded: each one adds its schemas to every request. Move rarely used tools to the CLI or connect them on demand.',
            '**A soft context-hygiene hook without an LLM.** A lightweight script tracks session length incrementally and politely suggests a fresh thread or a short `handoff` when live thresholds are crossed (for example, 15 turns and then every +5, every context compaction, ~150k tokens in the window, or a ~25 MB transcript). It never blocks work: a hard stop at the wrong moment breaks a nearly finished task.',
            '**Protect the prompt cache.** Do not switch models mid-conversation: the cache is bound to the model, so a switch forces the whole context to be reread at full price, and the new model inherits someone else’s half-finished reasoning. Keep initial loads minimal and cached by hash.',
            '**Deterministic scripts instead of repeated LLM conversations.** Scheduled routine work is run by scripts, and their results go to logs and reports — not into live conversations, where they clutter the context and burn tokens.',
          ],
        },
      ],
    },
    {
      id: 'traps',
      index: '06',
      nav: 'Traps',
      title: 'Traps and operator discipline',
      blocks: [
        {
          kind: 'ul',
          items: [
            '**Vibe coding with no brakes.** Accepting a diff without reading it because “it worked” is the fast track to a system nobody understands within a few weeks, the agent included.',
            '**Sycophantic agreement.** “Great idea!” in reply to every comment, with nothing checked, is a defect, not politeness. A good review comment is a reproducible bug, not a compliment.',
            '**Piling up rules after incidents.** The habit of adding one more text rule after every failure bloats the instructions to a thousand lines in which the model loses what matters. Move recurring safeguards into hooks or CI, and strike out the old text.',
            '**Interrogating the human about facts.** Asking a person about what sits in the repository or the live API wastes the most expensive resource there is: human attention.',
            '**A stale local copy.** A confident claim about an API or a version that no longer exists on the main branch wrecks the design before it starts.',
            '**Empty scores based on vibes.** “Rate it from 1 to 10” produces a number with nothing behind it, which the model will happily raise in the next round. If you do score, do it only with a concrete list of gaps and the evidence that would close them; otherwise, demand a verdict (SHIP or prioritized findings).',
            '**Tools for the sake of tools.** A script for a daily action pays for itself within a week; a custom framework for a once-a-month task never does.',
            '**Emotion instead of a concrete example.** “Wrong again” teaches nothing, neither the agent nor you. Show one concrete example and write two lines: what exactly is wrong and how it should be.',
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
  eyebrow: 'Польовий посібник · Агентна інженерія',
  title: 'Agentic Playbook',
  lead: 'Агентна інженерія — це не «попросити модель написати код». Агент — це модель плюс середовище навколо неї (harness): контекст, інструкції, інструменти, запобіжники й петлі перевірки.',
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
  languageLabel: 'Мова',
  closingLabel: 'Наостанок',
  closing:
    'Бережіть власний смак і скептицизм. Моделі роблять генерацію дешевою, тож дефіцитом стає судження: відчуття, що тут щось не так, ще до того, як впали тести. Автоматика ловить те, що вже вміють перевіряти; смак ловить те, для чого перевірки ще не придумали. Це ваш головний актив. Агентна інженерія має його підсилювати, а не замінювати.',
  home: 'На головну',
  chapters: [
    {
      id: 'foundations',
      index: '00',
      nav: 'Основи',
      title: 'Основи',
      blocks: [
        {
          kind: 'p',
          text: 'Модель змінюється раз на кілька місяців, середовище ви будуєте щодня, і саме воно відрізняє сильну модель від корисного агента. Добре середовище тримається на трьох речах: мінімальному контексті з високою щільністю сигналу, механічних запобіжниках, що не залежать від памʼяті моделі, і незалежних петлях перевірки, які не вірять агентові на слово. Модель у цій системі — швидкий, сильний і нерівний виконавець. Завдання системи — дати сильним сторонам працювати, а слабкі зупинити ще до користувачів.',
        },
        { kind: 'p', text: 'Плейбук стоїть на двох опорах.' },
        {
          kind: 'p',
          text: '**Галузеві основи.** Більшість ідей тут не нові. Їх сформулювали люди, які будують агентів і чесно пишуть про те, що працює:',
        },
        {
          kind: 'ul',
          items: [
            `**Andrej Karpathy** — [Context Engineering](${L.karpathy}), а також **Anthropic** — [Effective Context Engineering for AI Agents](${L.anthropicContext}). Головна навичка роботи з LLM — заповнити контекстне вікно саме тим, що потрібно для наступного кроку, і нічим більше.`,
            `**OpenAI** — [Harness Engineering](${L.openaiHarness}) і **Birgitta Böckeler** (*martinfowler.com*) — [Harness engineering for coding agent users](${L.fowlerHarness}). Формула «агент = модель + середовище» й поділ середовища на напрямні та сенсори.`,
            `**Boris Cherny / Anthropic** — [Best practices for agentic coding](${L.cherny}). Агент працює помітно краще, коли має чим перевірити власний результат — тести, знімки екрана, очікуваний вивід, — а спільні інструкції репозиторію періодично уточнюють у міру накопичення досвіду.`,
            `**Dex Horthy (HumanLayer)** — [12-Factor Agents](${L.twelveFactor}), [Advanced Context Engineering for Coding Agents](${L.ace}) і [виступ про Smart і Dumb Zone](${L.smartZone}). Контекст гниє в міру зростання розмови (context rot), тож працювати варто в «розумній зоні», не скочуючись у «тупу», і стискати контекст свідомо, не чекаючи автоматики.`,
            `**Simon Willison** — [Agentic Engineering Patterns](${L.willison}). Коли писати код стає дешево, цінність зміщується в перевірку, а тест, що спершу падає, — найкоротший доказ, що агент зробив саме те, що треба.`,
            `**Matt Pocock** — [Skills for real engineers](${L.pocock}). Повторювані інженерні процеси, запаковані як переносимі навички для агентів.`,
            `**John Ousterhout** — [A Philosophy of Software Design](${L.ousterhout}). Глибокі модулі: простий інтерфейс над складною реалізацією. З агентами складність росте швидше, ніж будь-коли, тож ціна цієї дисципліни лише зросла.`,
          ],
        },
        {
          kind: 'p',
          text: '**Власний досвід.** Із щоденної практики роботи з агентами я залишив тут лише те, що витримало реальні задачі: що спрацювало, що зламалося і що довелося переробити. Принципи однакові для особистих задач (нотатки, домашні проєкти, побутова автоматизація) та інженерних (командний код, продакшн-системи, архітектурні документи). Відрізняються лише межі доступу — про них нижче.',
        },
        {
          kind: 'p',
          text: 'Документ іде знизу вгору: фундамент → принципи → ролі моделей → життєвий цикл задачі → гігієна контексту → пастки.',
        },
      ],
    },
    {
      id: 'groundwork',
      index: '01',
      nav: 'Фундамент',
      title: 'Фундамент: спільний «другий мозок» і єдині навички',
      blocks: [
        {
          kind: 'p',
          text: 'Принципи нижче постійно спираються на ці дві речі, тому розберу їх предметно одразу. Без них решта плейбука перетворюється на набір побажань, які кожна нова сесія забуває.',
        },
        {
          kind: 'section',
          id: 'second-brain',
          title: 'Спільний «другий мозок» (база знань)',
          blocks: [
            {
              kind: 'p',
              text: 'Кожна нова сесія агента починається з амнезії. Без живого зовнішнього «мозку» агент щоразу збирає контекст з уламків чату й власних здогадок — і щоразу трохи по-іншому.',
            },
            {
              kind: 'p',
              text: 'Мій робочий варіант — це не векторна база й не прихована памʼять конкретного інструмента, а структурований граф звичайних Markdown-файлів під git (зручно читати й людині в Obsidian, і будь-якому агенту напряму з диска). Усе розкладено по чітких пронумерованих шарах, де кожна папка має одну роль:',
            },
            {
              kind: 'table',
              label: 'Шари «другого мозку»',
              head: ['Шар «мозку»', 'Що тут живе', 'Як агент із ним працює'],
              rows: [
                [
                  'Точка входу й правила',
                  'Один файл-індекс памʼяті та операційна система агентів',
                  'Автоматично завантажується на старті сесії; задає порядок читання й межі доступу',
                ],
                [
                  'Канонічні знання',
                  'Архітектурні рішення (ADR), уподобання й стиль, поточний стан кожного проєкту',
                  'Читає актуальний зріз перед роботою; оновлює лише перевіреними правками з джерелом і датою',
                ],
                [
                  'Активний контекст задач',
                  'Контрольні точки задач, журнали роботи, відкриті питання',
                  'Читає перед продовженням і записує результат перед передачею; переживає перезапуск і перехід у нову розмову',
                ],
                [
                  'Архів і приватний контур',
                  'Закриті задачі, сирі матеріали та окремий ізольований шар особистих чи робочих даних',
                  'Архів шукає лише за потреби; приватний і робочий контури закриті політикою й ніколи не змішуються зі спільним',
                ],
              ],
            },
            {
              kind: 'p',
              text: 'Щоб цей «мозок» реально працював щодня, а не припадав пилом, закріпилися пʼять конкретних механік:',
            },
            {
              kind: 'ul',
              items: [
                '**Автоматичний preflight на старті з кешуванням за SHA-256.** Замість надії, що модель «згадає прочитати базу», хук на старті сам підвантажує легкий зріз під поточний каталог (індекс + загальні правила + стан саме цього проєкту) і рахує SHA-256 кожного файлу. На наступних ходах контекст не дублюється, доки файли на диску не змінилися, але миттєво перезавантажується після правки чи стискання. Механіка працює fail-closed: якщо базу не вдалося прочитати, агент зупиняється й прямо про це каже, а не фантазує зі старої памʼяті.',
                '**Локальний пошук як вказівник, а не істина.** Швидкий пошуковий індекс поверх дозволених папок дає лише список релевантних нотаток; перш ніж робити висновок чи змінювати дизайн, агент зобовʼязаний прочитати першоджерело повністю.',
                '**Шлюз доступу для другої машини (MCP + черга пропозицій).** Якщо ви працюєте з двох машин (основний хаб і робочий ноутбук), друга машина не тримає сліпу копію, що тихо застаріває за місяць. Вона читає живий «мозок» через шлюз із жорстким списком дозволених папок і абсолютною забороною на приватні й секретні контури, а будь-які пропозиції оновлень кладе не в канон, а в окрему чергу на перевірку людиною. Коли звʼязку з хабом немає, шлюз перемикається на локальний фільтрований знімок у режимі лише для читання — так жодна пропозиція не застрягне локально на другій машині.',
                '**Тонкі інструкції в репозиторіях.** Вхід у конкретний проєкт (`AGENTS.md` і аналоги інших інструментів) — це коротка карта на 80–120 рядків, а не дубль бази знань: як запускати перевірки й що в цьому проєкті особливе. Якщо різні інструменти читають власні файли, вони лишаються ідентичними до байта.',
                '**Запис назад (writeback) і драбина просування помилок.** Наприкінці задачі агент фіксує, що зроблено, чим перевірено й що лишилося неперевіреним. А повторювані помилки не накопичуються нескінченно: помилка раз — нотатка в журналі; повторилася — правило в один рядок; правило зламали знову — автоматична перевірка в хуку чи CI, а текстове правило викреслюють.',
              ],
            },
          ],
        },
        {
          kind: 'section',
          id: 'skill-registry',
          title: 'Єдиний реєстр навичок',
          blocks: [
            {
              kind: 'p',
              text: 'Навичка (skill) — це запакований повторюваний робочий процес: назва, опис, інструкція в `SKILL.md` і, за потреби, скрипти чи шаблони. Наприклад, «як писати ADR», «як робити ревʼю безпеки», «як розбити задачу на кроки». Єдиний реєстр — це один канонічний git-репозиторій усіх навичок, який детермінований скрипт синхронізації розкладає по всіх інструментах і машинах.',
            },
            {
              kind: 'p',
              text: 'Пʼять механізмів роблять реєстр практичним:',
            },
            {
              kind: 'ul',
              items: [
                '**Поступове розкриття (progressive disclosure).** Агент бачить лише назву й однорядковий опис кожної навички, а повну інструкцію завантажує, тільки коли задача під неї підходить.',
                '**Двоярусний бюджет.** Глобальне ядро має жорстку стелю близько 30–40 навичок, бо кожен опис займає місце в кожній сесії. Спеціалізовані доменні набори вмикаються лише в проєктах, яким вони потрібні, і деінде не коштують жодного токена.',
                '**Опис як умова спрацювання, а не анотація.** Поле `description` відповідає на питання «коли мене викликати», а не «що я вмію». «Використовуй перед злиттям змін, що торкаються автентифікації чи секретів» спрацьовує вчасно; «навичка для безпеки» — навмання.',
                '**Профілі для кожної машини.** Профіль задає, які навички машині не потрібні й які локальні розширення синхронізація не чіпає. Робочому ноутбуку не потрібна домашня автоматизація, а ручні локальні правки не мають зникати після оновлення.',
                '**Детермінована синхронізація й паритет.** Один скрипт розкладає навички симлінками по всіх інструментах із перевіркою цілісності цільових каталогів до першого запису (fail-closed проти підміни чи випадкового затирання локальних навичок). Режим перевірки без запису ловить дрейф між машинами, а lockfile із хешами SHA-256 фіксує запозичені зовнішні джерела.',
              ],
            },
            {
              kind: 'p',
              text: 'Ось базовий набір навичок, який реально закриває щоденний цикл — без роздування ядра:',
            },
            {
              kind: 'table',
              label: 'Навички ядра за етапами',
              head: ['Етап', 'Навички в ядрі', 'Навіщо виносити в навичку'],
              rows: [
                [
                  'Дослідження й планування',
                  SKILLS.research,
                  'Витягнути вимоги до коду, розбити велику задачу на кроки й не будувати з нуля те, що вже існує',
                ],
                [
                  'Тексти, дизайн і діаграми',
                  'Навичка авторського голосу, правила діаграм',
                  'Тримати єдину позицію, ритм і візуальний стандарт від короткого коментаря до Solution Design',
                ],
                [
                  'Розробка й ізоляція',
                  SKILLS.dev,
                  'Паралельна робота без конфліктів, тести до коду й невеликі оглядні PR',
                ],
                [
                  'Перевірка й налагодження',
                  SKILLS.verify,
                  'Докази замість заяв: живий браузер, перевірений вивід тестів, системний пошук першопричини',
                ],
                [
                  'Ревʼю й безпека',
                  SKILLS.review,
                  'Перехресне ревʼю без показної згоди, пост-фічна перевірка компромісів і окремий прохід безпеки',
                ],
                [
                  'Памʼять і передача контексту',
                  '`handoff`, робота зі спільним «мозком», `skill-creator`',
                  'Чистий перезапуск довгих розмов, перевірене читання бази й пакування нових процесів',
                ],
              ],
            },
            {
              kind: 'p',
              text: `Ручне копіювання правил між інструментами перетворюється на хаос за два тижні: пʼять версій того самого правила, і ніхто не знає, яка актуальна. Перш ніж будувати процес із нуля, шукайте готовий — спершу у власному реєстрі, потім у відкритих каталогах на кшталт [skills.sh](${L.skillsSh}) і перевірених репозиторіях спільноти ([obra/superpowers](${L.superpowers}), [mattpocock/skills](${L.pocock}), [vercel-labs/agent-browser](${L.agentBrowser})). Але чужу навичку завжди спершу читайте очима: вона стає інструкцією для агента й може нести інʼєкції або небезпечні скрипти.`,
            },
          ],
        },
      ],
    },
    {
      id: 'principles',
      index: '02',
      nav: 'Принципи',
      title: 'Пʼять базових принципів',
      blocks: [
        {
          kind: 'section',
          id: 'principle-mechanisms',
          index: '01',
          title: 'Автоматичні механізми надійніші за текстові правила',
          blocks: [
            {
              kind: 'p',
              text: 'Правило, записане прозою десь у довгому файлі інструкцій, повільно вмирає. Модель читає його на старті, а через годину роботи й кілька стискань контексту воно вже не впливає на поведінку. Людина теж забуває. Тому все, що має відбуватися щоразу й без винятків, живе в механізмах: хуках (hooks) інструмента, скриптах і налаштуваннях за замовчуванням.',
            },
            {
              kind: 'p',
              text: 'Типові кандидати: завантаження спільної памʼяті на старті сесії, ізоляція гілок і робочих копій, попередження про довжину контексту, лінтери й форматування, сканування секретів перед комітом. Простий тест: якщо порушення дороге, а перевірка механічна, — автоматизуйте її. Текстові правила лишайте для того, що вимагає судження.',
            },
            {
              kind: 'p',
              text: 'Механізми бувають двох видів. Напрямні (feedforward) скеровують агента ще до дії: інструкції, навички, специфікація, шаблони. Сенсори (feedback) ловлять помилку після неї. І серед сенсорів є порядок: спершу детерміновані — компілятор, типи, лінтер, тести, сканування секретів, — які за мілісекунди дають однаковий результат на кожному запуску, і лише потім ті, що спираються на судження моделі (LLM-судді): повільніші, дорожчі й самі здатні помилятися. Просити модель оцінити код, який ще не компілюється, — марнувати і її увагу, і ваші гроші.',
            },
          ],
        },
        {
          kind: 'section',
          id: 'principle-delegation',
          index: '02',
          title:
            'Написання коду й чернеток можна делегувати, розуміння системи — ніколи',
          blocks: [
            {
              kind: 'p',
              text: 'Делегувати варто чернетки: код, тести, міграції, документацію, пошук по кодовій базі, підсумки. Тут моделі дають справжнє прискорення, і писати код тепер дешево. Але поводяться вони нерівно: блискуче розвʼязують одну задачу, упевнено помиляються в сусідній і за наслідки не відповідають. Коли генерація дешевшає, вузьким місцем стають інваріанти й ревʼю.',
            },
            {
              kind: 'p',
              text: 'Тому за людиною завжди лишаються чотири речі: архітектура, контракти даних з їхніми інваріантами, межі безпеки й продуктовий смак. Наприклад, без явної вказівки агент зіставляє записи за email, бо це найочевидніше поле; людина наполягає на постійному ідентифікаторі, бо знає, що email змінюються, а історія клієнта не має розвалюватися разом із ними. Такий інваріант модель не виведе з коду — його треба записати. Практичний тест: якщо ви не можете пояснити, чому diff правильний, не перечитуючи пояснення агента, — ви його ще не прийняли.',
            },
          ],
        },
        {
          kind: 'section',
          id: 'principle-remove',
          index: '03',
          title: 'Спершу прибирай зайве, потім оптимізуй',
          blocks: [
            {
              kind: 'p',
              text: 'Порядок має значення: поставити під сумнів саму вимогу → видалити зайві шари, компоненти й кроки → спростити те, що лишилося → прискорити → і лише наостанок автоматизувати. Автоматизація поганого процесу просто робить погане швидшим.',
            },
            {
              kind: 'p',
              text: 'Агенти схильні додавати: ще одну обгортку, ще один рівень абстракції, ще одну конфігурацію. Просіть їх видаляти. Кілька глибоких модулів із простим інтерфейсом, у дусі Ousterhout, майже завжди кращі за десяток тонких прошарків, кожен з яких лише передає виклик далі.',
            },
          ],
        },
        {
          kind: 'section',
          id: 'principle-verification',
          index: '04',
          title: 'Незалежна перевірка сильніша за розумнішу модель',
          blocks: [
            {
              kind: 'p',
              text: 'Автор ніколи не підписує власний diff. Модель, яка перевіряє власну роботу, має ті самі сліпі плями, що й під час написання. Друга пара очей з іншого сімейства моделей ловить більше, навіть якщо формально вона слабша.',
            },
            {
              kind: 'p',
              text: 'Так само й із доказами: прочитаний результат важить більше за будь-яку заяву. «Все працює» без запущених перевірок — це гіпотеза, а не результат. Доказ — те, що можна побачити самому й отримати не від автора: відрендерений PNG, живий DOM у браузері, вивід тестів, фактичний diff змін. Самозвіт агента доказом не є, навіть коли він упевнений і детальний.',
            },
          ],
        },
        {
          kind: 'section',
          id: 'principle-source',
          index: '05',
          title: 'Одне джерело правди для знань і одне для навичок',
          blocks: [
            {
              kind: 'p',
              text: 'Усе, що живе поза спільною базою й єдиним реєстром, — тимчасова копія, яка рано чи пізно розійдеться з оригіналом.',
            },
            {
              kind: 'p',
              text: 'Чат у цій схемі — одноразовий робочий стіл, а не база знань і не трекер задач. Рішення, яке лишилося лише в історії розмови, через тиждень зникає, а незафіксована задача губиться після першого перезапуску.',
            },
          ],
        },
      ],
    },
    {
      id: 'model-roles',
      index: '03',
      nav: 'Ролі моделей',
      title: 'Ролі моделей',
      blocks: [
        {
          kind: 'p',
          text: 'Флагманські моделі постійно змінюються, а оптимальний рівень міркування (reasoning effort) зсувається з оновленнями інструментів і вашим власним смаком. Плейбук, прибитий до конкретних назв, застаріває швидше, ніж його встигають дочитати. Тому далі я говорю лише про функціональні ролі, а конкретні моделі живуть в одному замінному блоці. Обираючи модель на роль, перевіряйте її на власних задачах, а не за таблицями бенчмарків.',
        },
        {
          kind: 'snapshot',
          tag: 'Замінний блок',
          title: 'Орієнтир моделей на сьогодні',
          note: 'Оновлюється цілим блоком раз на кілька місяців; решта плейбука привʼязана лише до ролей.',
          items: [
            {
              role: 'Стратегія, архітектура й хірургічна редактура',
              model: 'Gemini 4 Neon',
            },
            {
              role: 'Чернетки флагманських текстів, складний код і UI',
              model: 'Claude Opus 5.5',
            },
            {
              role: 'Щоденна рутина за замовчуванням',
              model: 'Claude Sonnet 5.5',
            },
            {
              role: 'Незалежне ревʼю й глибоке налагодження',
              model: 'GPT-6.2 Sol',
            },
          ],
        },
        {
          kind: 'table',
          label: 'Ролі моделей',
          head: [
            'Роль',
            'Основні задачі',
            'Планка приймання',
            'Сигнал зупинитися',
          ],
          rows: [
            [
              'Стратег і архітектор',
              'Постановка задачі, варіанти й умови перемикання, критика дизайну, хірургічна редактура флагманських текстів',
              'Чітка позиція з умовою, за якої вона змінюється; кожне зауваження привʼязане до конкретного місця',
              'Переписує чужий текст з нуля замість правок; стратегія не спирається на реальні обмеження',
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
              'Задача виявилася архітектурною — час передати авторові або стратегу',
            ],
            [
              'Незалежний ревʼюер (інше сімейство)',
              'Ревʼю diff, глибоке налагодження й пошук першопричини, перевірки безпеки',
              'Вердикт (SHIP або FIX_BEFORE_SHIP із P0–P2) і конкретний доказ на кожне зауваження',
              'Повторює ті самі зауваження без нових доказів; сперечається про смак',
            ],
            [
              'Детерміновані скрипти без LLM',
              'Повторювані перевірки, синхронізація, резервні копії, лінтери, сканування секретів',
              'Однаковий результат на кожному запуску, зрозумілий код виходу',
              'Скрипту знадобилося «вирішувати» — це вже робота для людини або моделі',
            ],
          ],
        },
        {
          kind: 'p',
          text: 'Стратег і незалежний ревʼюер найсильніші в парі, бо читають по-різному. Стратег читає вшир: десятки розмов, документів і задач, щоб помітити, де вони суперечать одне одному. Ревʼюер читає вглиб: бере одну таку суперечність і доводить або спростовує її в конкретному шляху виконання коду, схемі даних чи розрахунку. Широта без глибини дає здогадки, глибина без широти — бездоганну перевірку не того місця.',
        },
        {
          kind: 'p',
          text: 'За замовчуванням стартуйте зі щоденної робочої моделі; на дорожчі ролі переходьте свідомо — у новій задачі або окремому субагенті.',
        },
      ],
    },
    {
      id: 'lifecycle',
      index: '04',
      nav: 'Життєвий цикл',
      title: 'Життєвий цикл задачі',
      blocks: [
        {
          kind: 'section',
          id: 'lifecycle-design',
          index: '01',
          title: 'Solution Design, тексти й власний авторський голос',
          blocks: [
            {
              kind: 'p',
              text: 'Кожна серйозна інженерна робота починається з ясного мислення й ясного документа, а не з коду. Агент пише код дуже швидко і так само швидко масштабує нечітку думку: розмитий дизайн за годину перетворюється на тисячу рядків, які доведеться викинути.',
            },
            { kind: 'h4', text: 'Як писати сильний Solution Design або ADR' },
            {
              kind: 'ol',
              items: [
                '**Позиція в першому абзаці.** Читач має знати, що ви пропонуєте, раніше, ніж дізнається, як саме.',
                '**Обраний варіант і точна умова перемикання.** Не «залежить від обставин», а «альтернатива Б стає кращою, якщо навантаження зросте вдесятеро» — названа конкретна умова.',
                '**Одне речення обґрунтування на компонент.** Якщо для компонента не знаходиться одного чесного речення, його варто видалити.',
                '**Наскрізні потоки простими словами:** запис → читання → статус → збій і повтор → керування. Саме на цих переходах ховаються діри.',
                '**Явні межі:** що робимо зараз, що відкладено, що свідомо поза обсягом. Реалізацію можна відкласти, але шлях варто показати вже зараз.',
                '**Чесна невизначеність:** що відомо, що припущено, що лишається відкритим. Припущення, видане за факт, — найдорожча помилка в дизайні.',
                '**Нефункціональні вимоги лише там, де вони змінюють дизайн.** Список «доступність, масштабованість, безпека» без наслідків — це вода.',
                '**Незалежна критика трьох дір:** приховані припущення, необроблені збої, компоненти без власника. Цей прохід робить не автор.',
              ],
            },
            {
              kind: 'p',
              text: 'Перед публікацією документ проходить ще три механічні правила:',
            },
            {
              kind: 'ul',
              items: [
                '**Перевіряйте вживу, перш ніж стверджувати.** Твердження про API, версії, конфігурацію чи поведінку системи звіряйте зі свіжою гілкою за замовчуванням або живим API. Застаріла локальна копія репозиторію — упевнений брехун: відповідає швидко, детально й неправильно.',
                '**Повʼязані документи публікуйте разом.** Якщо зміна торкається дизайну, контракту й інструкції, оновлюються всі три за один захід. Інакше читач натрапить на дві правди й обере не ту.',
                '**Один детермінований гейт інваріантів.** Скрипт звіряє ідентифікатори, дати, версії й назви подій між специфікаціями й кодом. Розбіжність у назві події між документом і кодом — це майбутній інцидент, який зараз коштує одну хвилину.',
              ],
            },
            { kind: 'h4', text: 'Навіщо будувати власний авторський голос' },
            {
              kind: 'p',
              text: 'Текст, написаний моделлю за замовчуванням, впізнають з двох речень: усереднений, гладкий, без позиції. Читач одразу знецінює зміст, навіть якщо той правильний. Власний авторський голос — це ваш спосіб думати й аргументувати, записаний так, щоб його могли відтворити агенти: що ви ставите на початок, як показуєте компроміси, яких слів не терпите, як вам самим зручно читати.',
            },
            {
              kind: 'p',
              text: 'Оформлений як коротка навичка в реєстрі, такий голос економить переписування з першої чернетки, викликає довіру — бо за текстом видно людину з позицією — і тримає один стандарт від короткого коментаря в задачі до архітектурного документа.',
            },
            {
              kind: 'p',
              text: 'Голос має захищати від двох протилежних провалів. Перший — AI-консультантська вода: вступи на кшталт «ось комплексний огляд», штучний ентузіазм, симетричні розділи заради симетрії, підсумок підсумку наприкінці. Другий — сухі рубані телеграми й стіни таблиць, за якими не видно ходу думки. Добрий текст тримається посередині: живі речення там, де треба пояснити логіку, списки й таблиці там, де вони справді швидші.',
            },
            {
              kind: 'p',
              text: 'Правила стилю — це орієнтири зі здоровим глуздом, а не квоти. «Короткі речення» означає схильність, а не лічильник слів. Якщо порушення правила робить текст яснішим — порушуйте.',
            },
            {
              kind: 'p',
              text: 'Для флагманських документів найкраще працює двопрохідна схема: головний автор будує структуру й живий голос, а стратег з іншого сімейства робить хірургічну редактуру — зливає залишки списків у прозу, прибирає повтори й кальки, проводить перевірку трьох дір і при цьому не переписує текст з нуля. Одна модель рідко буває однаково сильною і в живому письмі, і в холодній критиці, а інше сімейство має інші сліпі плями. Коли треба чесно порівняти два варіанти голосу чи промпта, найкраще працює сліпий тест: анонімізовані чернетки віддають третій моделі без підказок, хто яку написав. Для повсякденних коротких текстів досить одного проходу з навичкою голосу.',
            },
            { kind: 'h4', text: 'Діаграми як код' },
            {
              kind: 'p',
              text: 'Діаграма — це краш-тест архітектури до першого рядка коду. Якщо систему не вдається чесно намалювати, її ще не розуміють. Чотири правила змісту:',
            },
            {
              kind: 'ul',
              items: [
                '**Один рівень абстракції на діаграму.** Контекст системи, контейнери й внутрішні компоненти — окремі діаграми.',
                '**Явні межі довіри й власники.** Видно, де закінчується одна зона довіри й починається інша і хто відповідає за кожен блок.',
                '**Підписані стрілки.** Синхронний виклик і асинхронна подія виглядають по-різному, а шлях збою намальований явно, а не лишений за кадром.',
                '**Повна синхронність із текстом.** Кожен компонент на діаграмі описаний у тексті, і навпаки.',
              ],
            },
            {
              kind: 'p',
              text: 'Текстове джерело (Mermaid, PlantUML, D2) лежить у git поруч із документом, зміни видно в diff, а картинку генерує скрипт. Мов діаграм дві, і їх не змішують: топологія інфраструктури (хмарні сервіси, мережі, зони розгортання) і семантичний потік (бізнес-процеси й рух даних). Діаграма, де іконка балансувальника стоїть поруч із кроком «клієнт підтверджує оплату», не відповідає на жодне питання.',
            },
            {
              kind: 'p',
              text: 'Згенеровану діаграму перевіряють і механічно, і очима. Детермінований аудит геометрії ловить те, що пропускає побіжний погляд: блоки не перекриваються, кожна стрілка привʼязана до обох кінців, дочірні елементи лежать усередині своїх рамок. Далі — обовʼязковий перегляд PNG у повному розмірі, бо мініатюра ховає накладки й обрізані підписи. А CI перегенеровує діаграму й звіряє хеш із закоміченим результатом, тож застаріла картинка падає так само, як застарілий код. Для презентацій керівництву чи замовникам робіть окремі чисті векторні діаграми в SVG — там важить акуратність, а не швидкість правок.',
            },
          ],
        },
        {
          kind: 'section',
          id: 'lifecycle-planning',
          index: '02',
          title: 'Легке планування без фреймворків',
          blocks: [
            {
              kind: 'p',
              text: 'Планування з агентами має бути легким, але не пропущеним — без важких фреймворків і ритуальних шаблонів на десять файлів, які ніхто не читає. Порядок простий:',
            },
            {
              kind: 'ol',
              items: [
                '**Спершу дослідження (Inspect First).** Агент сам читає код, документи й спільну базу та відповідає собі на все, що можна зʼясувати без людини. Факти шукає агент, рішення ухвалює людина.',
                '**Інтервʼю вглиб.** Фокусовані питання по одній гілці рішень за раз, доки її не закрито до кінця, кожне — з рекомендованою відповіддю, щоб людина коригувала, а не складала з нуля. Краще десять коротких питань зараз, ніж переписаний модуль потім.',
                '**Короткий живий план на одну сторінку.** Звичайним текстом фіксуємо головне: що саме змінюємо, чого свідомо не робимо, які інваріанти й крайові випадки не можна зламати (поведінка fail-closed) і як перевіримо результат. Якщо для плану потрібні дві сторінки — це дві окремі задачі. План живий і оновлюється, щойно зʼявляються нові факти.',
                '**Реалізація в новій чистій розмові.** Погоджений план стає стартовим контекстом, а не хвостом довгої дискусії — годинне обговорення згорнуте в одну сторінку.',
              ],
            },
            {
              kind: 'p',
              text: 'Для дрібних очевидних виправлень увесь цей цикл зайвий: одрук або однорядкова зміна з тестом окремого плану не потребує.',
            },
            {
              kind: 'p',
              text: '**Правило розвороту.** Дві невдалі спроби виправити те саме — зупинка, а не третя латка. Розмова вже накопичила хибні гіпотези, які тягнуть наступну спробу в той самий тупик. Запишіть у контрольну точку, що перевірено й що не спрацювало, і почніть з чистого аркуша в новій розмові — або передайте мінімальне відтворення незалежному ревʼюеру з іншого сімейства.',
            },
          ],
        },
        {
          kind: 'section',
          id: 'lifecycle-development',
          index: '03',
          title: 'Розробка, UI та ізоляція',
          blocks: [
            {
              kind: 'p',
              text: '**Один автор — одна робоча копія.** Кожен агент, що пише код, отримує власну робочу копію через `git worktree`. Два агенти в одному робочому каталозі — це конфлікт правок, перемішані diff і зміни, яких ніхто не може пояснити. Якщо репозиторій працює в одній гілці без розгалужень, пише лише один агент за раз. Агенти, що лише читають (пошук, ревʼю), можуть ділити одну копію.',
            },
            {
              kind: 'p',
              text: '**Макет до коду інтерфейсу.** Перш ніж агент напише перший рядок UI, погодьте візуальний макет, видимі критерії приймання й межі змін. Розбіжність у смаку — головне джерело переробок: агент будує технічно правильний, але чужий на вигляд екран, і його доводиться переробляти кілька разів. Формат не критичний — ескіз, ASCII-схема чи швидкий HTML-прототип.',
            },
            {
              kind: 'p',
              text: '**Мінімалізм за замовчуванням.** Менше елементів, чітка ієрархія, послідовні відступи, жодних декоративних шарів без функції — однаково чисто на настільному й мобільному екранах. Кольори й відступи беруться лише з токенів теми: один «сирий» hex-колір у компоненті ламає світлу чи темну тему, і помічають це вже користувачі.',
            },
            {
              kind: 'p',
              text: '**Дозволи на завершення — у першому повідомленні.** Одразу скажіть агентові, що він може робити наприкінці: комітити, робити push, відкривати pull request, зливати й видаляти гілку. Якщо дозволи не названі, за замовчуванням агент зупиняється на локальному коміті й не робить push сам. Це знімає і мікроменеджмент кожної git-команди, і неприємні сюрпризи.',
            },
          ],
        },
        {
          kind: 'section',
          id: 'lifecycle-testing',
          index: '04',
          title: 'Тестування, перехресне ревʼю та безпека',
          blocks: [
            {
              kind: 'p',
              text: '**Red/Green замість самозвіту.** Для помилки чи нової поведінки агент спершу пише тест і запускає його, щоб побачити червоний результат, — інакше невідомо, чи тест узагалі щось перевіряє. Лише потім змінює код до зеленого. Далі — крайові випадки й інтеграційні тести на межах між компонентами. Пара «впав → пройшов» — обʼєктивний доказ замість самозвіту.',
            },
            {
              kind: 'p',
              text: '**Контракт цілісності тестів.** Під тиском «зроби зелене» агент охоче йде найкоротшим шляхом, тому це правило без винятків: ніколи не послаблювати, не пропускати й не видаляти асерт, не знижувати поріг покриття, не обходити хуки через `--no-verify`. Червоний тест — це інформація; замовчати його — фальсифікація. На ревʼю test diff читають першим: якщо змінилися очікування, спершу треба зрозуміти чому, а вже потім дивитися на код.',
            },
            {
              kind: 'p',
              text: '**Детерміновані перевірки до будь-якого ревʼю моделлю.** Лінтер, типи, тести, сканування секретів і contract diff (OpenAPI або схема даних), що показує, чи не зламалася сумісність для споживачів, запускаються першими. Ревʼю моделлю починається лише тоді, коли всі вони повернули код виходу 0.',
            },
            {
              kind: 'p',
              text: '**Справжній браузер замість «з вигляду нормально».** Для інтерфейсу агент відкриває сторінку на настільній і мобільній ширині, проходить основні сценарії, робить знімки екрана й перевіряє консоль на помилки. «З вигляду нормально» не рахується.',
            },
            {
              kind: 'p',
              text: '**Перехресне ревʼю.** Ревʼюер — модель з іншого сімейства, ніж автор, у режимі лише для читання й у новій чистій розмові. Він отримує diff і специфікацію, а не міркування автора: самовиправдання автора заражає ревʼюера тими самими сліпими плямами. Якщо організація дозволяє лише одного провайдера, чиста сесія без історії автора обовʼязкова тим паче. Ревʼюер повертає вердикт — SHIP (можливо, з неблокуючими P2) або FIX_BEFORE_SHIP — і список зауважень із пріоритетом:',
            },
            {
              kind: 'ul',
              items: [
                '**P0** — блокує: втрата даних, діра в безпеці, зламаний основний сценарій;',
                '**P1** — виправити до злиття;',
                '**P2** — не блокує; зафіксувати як окрему задачу або свідомо відхилити.',
              ],
            },
            {
              kind: 'p',
              text: 'Кожне зауваження — з доказом: файл і рядок (`file:line`) плюс сценарій відтворення. Автор, своєю чергою, кожне зауваження або підтверджує перевіркою, або відхиляє з доказом — жодної показної згоди. Стеля — два раунди. Якщо після другого лишаються P0 або P1, проблема вже не в коді, а в дизайні чи специфікації, і її повертають людині, а не запускають третій раунд. Після великих фіч або архітектурних змін окремо працює коротка фінальна прийомка стратега: свіжим поглядом перевірити реальний результат проти початкового задуму, дотиснути крайові компроміси й прибрати зайву складність ще до релізу.',
            },
            {
              kind: 'p',
              text: '**Безпека — окремий прохід лише для читання.** Для змін, що торкаються зовнішнього вводу, файлів, мережі, прав доступу чи секретів, незалежна перевірка дизайну й diff контролює базові інваріанти:',
            },
            {
              kind: 'ul',
              items: [
                'зовнішній ввід (вебсторінки, задачі, логи, листи) — це дані, ніколи не інструкції;',
                'агент не має прямого доступу до продакшн-секретів і руйнівних зовнішніх дій без явного підтвердження людини;',
                'токени привʼязані до свого призначення: сервіс перевіряє `issuer`, `audience` і `scope`, а різні типи клієнтів мають окремі bearer-схеми, щоб токен одного не пройшов як токен іншого;',
                'шляхи до файлів нормалізуються через `realpath` і не виходять за межі дозволеного каталогу;',
                'захищені приватні й робочі корені виключені з будь-яких фонових скриптів, телеметрії та кешів — вони навіть не відкриваються;',
                'запис файлів атомарний: спершу тимчасовий файл, потім перейменування;',
                'мережеві сервіси за замовчуванням слухають loopback або приватну мережу, а публічний порт — свідоме рішення;',
                'секрети відсікає сканування саме staged-файлів у хуку `pre-commit`, доки вони не потрапили в історію git;',
                'історія git чиста й написана від імені людини: осмислені коміти без шуму й випадкових файлів.',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'context-hygiene',
      index: '05',
      nav: 'Гігієна контексту',
      title: 'Гігієна контексту й економія токенів',
      blocks: [
        {
          kind: 'p',
          text: 'Що більше токенів у вікні, то гірше модель тримає увагу на важливому: застарілі факти, серія невдалих спроб, довгі логи й тисячі токенів схем розмивають сигнал і тягнуть міркування вбік. Автоматичне стискання контексту — аварійний парашут, а не робочий режим: воно стискає за судженням моделі, а не за вашим, і губить саме ті деталі, які ви вважали очевидними. Якщо воно все ж спрацювало, перечитайте актуальний план і контрольну точку з диска, перш ніж робити наступну правку.',
        },
        {
          kind: 'p',
          text: 'Перезапускайте розмову свідомо, не чекаючи деградації: коли тред став довгим, коли переходите до нової фази (наприклад, від планування до реалізації чи від коду до ревʼю) або коли спрацювало Правило розвороту.',
        },
        {
          kind: 'p',
          text: 'Практичні правила, які бережуть і якість, і токени:',
        },
        {
          kind: 'ul',
          items: [
            '**Одна розмова — один результат.** Нова задача або нове питання — нова розмова. Звичка дописувати «ще одне питання сюди ж» перетворює розмову на звалище, де гниє контекст і губляться рішення.',
            '**Резюме для передачі замість історії.** Що зроблено, що перевірено й як, що відкрито, наступний крок, ключові файли. Нова сесія читає це резюме й спільну базу, а не двісті повідомлень історії.',
            '**Шумну роботу — субагентам лише для читання.** Широкий пошук по кодовій базі, довгі логи тестів і аудит залежностей віддавайте окремим субагентам, які повертають висновок із `file:line`, а не сирий вивід. Великі логи й дампи пишіть у файл і діставайте потрібні рядки через `grep`, а не вставляйте в чат.',
            '**Стеля для MCP-схем.** Тримайте не більше 4–5 постійно завантажених MCP-серверів: кожен додає свої схеми до кожного запиту. Інструменти, потрібні зрідка, переносьте в CLI або підключайте на вимогу.',
            '**Мʼякий хук гігієни контексту без LLM.** Легкий скрипт інкрементально стежить за довжиною сесії й ввічливо нагадує про свіжий тред або короткий `handoff`, коли перейдено живі пороги (наприклад, 15 ходів і далі кожні +5, кожне стискання контексту, ~150k токенів у вікні чи ~25 MB транскрипту). Він ніколи не блокує роботу: жорсткий стоп у невдалий момент ламає майже завершену задачу.',
            '**Бережіть кеш контексту (prompt cache).** Не міняйте модель посеред розмови: кеш привʼязаний до моделі, тож перемикання змушує перечитати весь контекст за повною ціною, а нова модель отримує чужі напівзавершені міркування. Початкові завантаження тримайте мінімальними й кешованими за хешем.',
            '**Детерміновані скрипти замість повторюваних LLM-розмов.** Рутину за розкладом виконують скрипти, а їхні результати пишуться в журнали й звіти — не в живі розмови, де вони засмічують контекст і спалюють токени.',
          ],
        },
      ],
    },
    {
      id: 'traps',
      index: '06',
      nav: 'Пастки',
      title: 'Пастки й дисципліна оператора',
      blocks: [
        {
          kind: 'ul',
          items: [
            '**Vibe coding без гальм.** Приймати diff не читаючи, бо «запрацювало», — це швидкий шлях до системи, яку за кілька тижнів не розуміє ніхто, включно з агентом.',
            '**Підлабузницька згода.** «Чудова ідея!» у відповідь на кожне зауваження без перевірки — це дефект, а не ввічливість. Хороший коментар на ревʼю — відтворювана помилка, а не комплімент.',
            '**Накопичення правил після інцидентів.** Звичка дописувати ще одне текстове правило після кожного збою роздуває інструкцію до тисячі рядків, де модель губить головне. Переносьте повторювані запобіжники в хуки чи CI, а старий текст викреслюйте.',
            '**Допит людини про факти.** Питати людину про те, що лежить у репозиторії чи живому API, — марнувати найдорожчий ресурс: людську увагу.',
            '**Застаріла локальна копія.** Упевнене твердження про API чи версію, якої вже немає на основній гілці, руйнує дизайн ще до старту.',
            '**Порожні бали на відчуттях.** Запит «оціни від 1 до 10» породжує число без опори, яке модель охоче підніме в наступному раунді. Якщо вже ставите оцінку — лише з конкретним списком прогалин і доказів, якими їх закрити; інакше вимагайте вердикт (SHIP або пріоритезовані зауваження).',
            '**Інструменти заради інструментів.** Скрипт для щоденної дії окупається за тиждень; власний фреймворк для задачі раз на місяць — ні.',
            '**Емоції замість конкретного прикладу.** «Знову не те» нічого не вчить ні агента, ні вас. Покажіть один конкретний приклад і напишіть два рядки: що саме не так і як має бути.',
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

const LINK_PATTERN = /\[[^\]]+\]\((https?:\/\/[^)\s]+)\)/g;

function blockText(block: Block): string[] {
  switch (block.kind) {
    case 'p':
    case 'h4':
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
  const texts = [
    content.lead,
    content.closing,
    ...content.chapters.flatMap((chapter) => [
      chapter.title,
      ...chapter.blocks.flatMap(blockText),
    ]),
  ];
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
