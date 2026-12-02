// Bilingual content for the Agentic Playbook essay
// (/articles/agentic-playbook/ and /uk/articles/agentic-playbook/).
// Ukrainian is the canonical source text; English is a first-person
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
  back: string;
  eyebrow: string;
  title: string;
  spec: {
    chapters: string;
    reading: string;
    sources: string;
    published: string;
  };
  readingUnit: string;
  sourcesUnit: (count: number) => string;
  contents: string;
  progress: string;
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
// current homes so existing bookmarks and forwarded links still land.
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

// Skill identifiers are literal names, identical in both languages.
const SKILLS = {
  research:
    '`find-skills`, `brainstorming`, `grill-me`, `writing-plans`, `planning-and-task-breakdown`, `codebase-design`',
  dev: '`using-git-worktrees`, `test-driven-development`, `dispatching-parallel-agents`, `split-to-prs`',
  verify:
    '`verification-before-completion`, `agent-browser`, `systematic-debugging`, `gh-fix-ci`',
  review:
    '`requesting-code-review`, `receiving-code-review`, `grill-me-review`, `review-security`',
  memory: '`handoff`, `planning-with-files`, `skill-creator`',
};

const MODELS = {
  strategist: 'Gemini 4 Neon',
  author: 'Claude Opus 5.5',
  daily: 'Claude Sonnet 5.5',
  reviewer: 'GPT-6.2 Sol',
};

/* -------------------------------------------------------------------------- */
/*                                   English                                  */
/* -------------------------------------------------------------------------- */

const en: PlaybookContent = {
  skip: 'Skip to content',
  back: 'Articles',
  eyebrow: 'Essay · Agentic Engineering',
  title: 'Agentic Playbook',
  spec: {
    chapters: 'Chapters',
    reading: 'Reading Time',
    sources: 'Sources',
    published: 'Published',
  },
  readingUnit: 'min',
  sourcesUnit: (count) => `${count} references`,
  contents: 'Contents',
  progress: 'Read',
  chapters: [
    {
      id: 'foundations',
      index: '00',
      nav: 'Foundations',
      title: 'Foundations',
      blocks: [
        {
          kind: 'p',
          text: 'Every few months a model comes out that supposedly changes everything. I stopped chasing releases when I noticed that my most productive weeks with agents never lined up with new models. They lined up with the weeks when I finished something around the model: memory the agent reads at startup, a check that doesn’t take its word for it, a rule that finally moved out of a text file and into a hook.',
        },
        {
          kind: 'p',
          text: 'So to me an agent is a model plus the environment around it. The model arrives ready-made; the environment I build myself, and it decides whether a strong model becomes a useful agent or just writes code faster that I’ll have to untangle later. Everything here has survived real tasks, personal and work alike. Where my own discipline still limps, I say so.',
        },
        {
          kind: 'p',
          text: 'Most of these ideas aren’t mine. The biggest influences on me:',
        },
        {
          kind: 'ul',
          items: [
            `Andrej Karpathy — [Context Engineering](${L.karpathy}) and Anthropic — [Effective Context Engineering for AI Agents](${L.anthropicContext}): the window holds only what the next step needs.`,
            `OpenAI — [Harness Engineering](${L.openaiHarness}) and Birgitta Böckeler — [Harness engineering for coding agent users](${L.fowlerHarness}): the environment is made of guides and sensors.`,
            `Boris Cherny and Anthropic — [Best practices for agentic coding](${L.cherny}): an agent works better when it has a way to check itself.`,
            `Dex Horthy — [12-Factor Agents](${L.twelveFactor}), [Advanced Context Engineering for Coding Agents](${L.ace}) and [his talk on the Smart and Dumb Zone](${L.smartZone}): context degrades as a conversation grows, so it has to be compressed deliberately.`,
            `Simon Willison — [Agentic Engineering Patterns](${L.willison}): when code is cheap, the value moves into verification.`,
            `Matt Pocock — [Skills for real engineers](${L.pocock}): engineering processes packaged as skills.`,
            `John Ousterhout — [A Philosophy of Software Design](${L.ousterhout}): deep modules behind a simple interface.`,
          ],
        },
      ],
    },
    {
      id: 'groundwork',
      index: '01',
      nav: 'Memory and Skills',
      title: 'Memory and Skills',
      blocks: [
        {
          kind: 'section',
          id: 'second-brain',
          title: 'A shared “second brain”',
          blocks: [
            {
              kind: 'p',
              text: 'Every agent session starts with amnesia, so I give the agent a memory it reads the same way I do. The choice is deliberately boring: not a vector database and not some tool’s hidden memory, but plain Markdown files under git. I read them in Obsidian, the agent reads them straight from disk, and git shows who changed what.',
            },
            {
              kind: 'p',
              text: 'All the value is in separating the layers. At the top sits the entry point: a short index and the rules — what to read first and where not to go. Below it is canonical knowledge: decisions, preferences, and the current state of every project, which change only through a verified edit with a source and a date. Next comes the desk of active tasks: checkpoints and open questions that survive a restart. At the bottom are the archive and the closed folders with personal and work data: the agent goes into the archive only when it needs to, and into the closed folders never.',
            },
            {
              kind: 'p',
              text: 'At session start a hook loads the index, the rules, and the state of the current project on its own. If the knowledge base can’t be read, the agent doesn’t guess from stale memory; it stops and says so plainly. Local search only suggests where to look; the agent draws its conclusions from the primary source, read in full.',
            },
            {
              kind: 'p',
              text: 'The second laptop keeps no copy of its own that could quietly go stale. It reads the live knowledge base through a read-only gateway with a strict allowlist of folders, and files proposed changes into a queue for my review. Offline, the gateway falls back to a filtered snapshot, also read-only.',
            },
            {
              kind: 'p',
              text: 'In every repository the entry point is a thin `AGENTS.md` of 80–120 lines: how to run the checks and what is unusual about the project. Tools with a file of their own, such as `CLAUDE.md`, simply include `AGENTS.md` instead of keeping a second copy of the rules. At the end of a task the agent writes into the knowledge base what was done, how it was verified, and what is still unverified. Recurring rules I move out of text and into mechanisms: a mistake the first time is a note in the log, the second time a one-line rule, the third time a check in a hook or CI.',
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
              text: 'A skill is a packaged, repeatable process: a name, a description, and instructions in `SKILL.md`, with scripts when needed. At first I copied skills and rules between two Macs by hand, and within two weeks parity broke: each machine had several versions of the same rule, with no way to tell which one was current. Since then I keep one canonical git repository of skills, and one script lays them out across every tool and machine. Each machine has its own profile — the laptop has no use for home automation — and if a write would overwrite a local extension, the script stops.',
            },
            {
              kind: 'p',
              text: 'The agent sees only a skill’s name and one-line description, and reads the full instructions when a task fits. I keep the core to about 40 skills, because every description takes up room in every session; domain sets switch on only where they’re needed. I write the `description` field as a trigger condition, not an advertisement: “use before merging changes that touch authentication” fires on time; “a skill for security” fires at random.',
            },
            {
              kind: 'p',
              text: 'The baseline set that covers the daily loop:',
            },
            {
              kind: 'table',
              label: 'Core skills by stage',
              head: ['Stage', 'Core skills'],
              rows: [
                ['Research and planning', SKILLS.research],
                ['Writing and diagrams', 'An authorial voice skill, diagram rules'],
                ['Development and isolation', SKILLS.dev],
                ['Verification and debugging', SKILLS.verify],
                ['Review and security', SKILLS.review],
                ['Memory and context handoff', SKILLS.memory],
              ],
            },
            {
              kind: 'p',
              text: `Before building a process from scratch, I look for an existing one: in my own registry, on [skills.sh](${L.skillsSh}) and in vetted repositories — [obra/superpowers](${L.superpowers}), [mattpocock/skills](${L.pocock}), [vercel-labs/agent-browser](${L.agentBrowser}). I read someone else’s skill with my own eyes first: it becomes an instruction for the agent and can carry an injection.`,
            },
          ],
        },
      ],
    },
    {
      id: 'model-roles',
      index: '02',
      nav: 'Model Roles',
      title: 'Model Roles',
      blocks: [
        {
          kind: 'p',
          text: 'Flagship models change every few months, so in the text I talk only about roles and keep the model names in one block. I pick a model for a role on my own tasks, not on benchmarks.',
        },
        {
          kind: 'snapshot',
          title: 'Today’s model snapshot',
          note: 'Replaced as a whole block; the rest of the text is tied only to roles.',
          items: [
            {
              role: 'Strategy, architecture, and surgical editing',
              model: MODELS.strategist,
            },
            {
              role: 'Flagship drafts, complex code, and UI',
              model: MODELS.author,
            },
            { role: 'Everyday default for routine work', model: MODELS.daily },
            {
              role: 'Independent review and deep debugging',
              model: MODELS.reviewer,
            },
          ],
        },
        {
          kind: 'table',
          label: 'Model roles',
          head: ['Role', 'Main tasks', 'When I stop it'],
          rows: [
            [
              'Strategist',
              'Framing the problem, options, design critique',
              'Rewrites someone else’s text from scratch',
            ],
            [
              'Lead author',
              'Flagship texts, complex code, UI',
              'Goes in circles or adds layers nobody asked for',
            ],
            [
              'Everyday model',
              'Routine edits, search, summaries, logs',
              'The task turned out to be architectural',
            ],
            [
              'Reviewer from another family',
              'Diff review, debugging, security',
              'Repeats itself without new evidence',
            ],
            [
              'Scripts without an LLM',
              'Checks, sync, backups',
              'The script needed to “decide”',
            ],
          ],
        },
        {
          kind: 'p',
          text: 'The strongest pair is the strategist and the reviewer. The strategist reads wide and notices where dozens of conversations and documents contradict each other. The reviewer takes one contradiction and proves or disproves it in concrete code.',
        },
        {
          kind: 'p',
          text: 'To be honest about routing: I try to keep routine edits on a cheaper model, but complex architecture or questions of taste I often open on a flagship model straight away, instead of dutifully starting at the bottom tier. There, redoing the work costs more time than I save on tokens.',
        },
      ],
    },
    {
      id: 'lifecycle',
      index: '03',
      nav: 'How Work Runs',
      title: 'How Work Runs',
      blocks: [
        {
          kind: 'section',
          id: 'lifecycle-planning',
          index: '01',
          title: 'Planning without rituals',
          blocks: [
            {
              kind: 'p',
              text: 'An agent writes code fast, so a fuzzy task turns into a thousand unnecessary lines within an hour. First it reads the code and the documents itself and closes everything that can be found out without me: it finds the facts, I make the decisions. Then it asks focused questions, one decision branch at a time, each with a recommended answer, so I correct instead of inventing from scratch.',
            },
            {
              kind: 'p',
              text: 'The result is a living one-page plan: what we change, what we deliberately leave alone, which invariants must not break, and how we’ll verify it. If the plan needs two pages, it’s two tasks. I run a large implementation in a clean session, where the approved plan replaces the tail of an hour-long discussion.',
            },
            {
              kind: 'p',
              text: 'The rule that saves me most often is the pivot rule. After two failed attempts to fix the same bug, I don’t ask for a third patch: the conversation has already collected false hypotheses and keeps pulling the same way. I write down in a checkpoint what was checked and what didn’t work, then start a new session or hand a minimal reproduction to a reviewer from another family.',
            },
          ],
        },
        {
          kind: 'section',
          id: 'lifecycle-development',
          index: '02',
          title: 'Development, UI, and isolation',
          blocks: [
            {
              kind: 'p',
              text: 'Two agents in one directory produce conflicting edits and a diff nobody can explain. So every author gets its own `git worktree`, and in single-branch repositories only one agent writes at a time.',
            },
            {
              kind: 'p',
              text: 'I agree on the interface before the code. When I asked an agent to “refresh” my personal site without a mockup, I got four rejected redesigns in a row: smooth copy and someone else’s visual taste. Since then a visual mockup and acceptance criteria are agreed before the first line of UI, and a sketch or a quick HTML prototype is enough.',
            },
            {
              kind: 'p',
              text: 'I delegate drafts of code, tests, and documentation without worry, but keep architecture, data invariants, security, and product taste to myself. Without an explicit instruction, an agent will match customer records by email, because it’s the most obvious field. But email changes, so a customer’s history has to hang on a persistent identifier. You can’t derive an invariant like that from the code; it has to be written down.',
            },
            {
              kind: 'p',
              text: 'Agents love to add: one more wrapper, one more layer of abstraction, one more config. I ask them to delete. First I question the requirement itself, then remove the extra layers, simplify, and only then automate. A few deep modules, as Ousterhout puts it, almost always beat a dozen thin wrappers.',
            },
            {
              kind: 'p',
              text: 'Completion permissions — commit, push, pull request, merge — I give in the first message. If I name none, the repository’s rules apply: in strict repos the agent doesn’t commit at all; in the rest it makes at most a local commit without a push.',
            },
          ],
        },
        {
          kind: 'section',
          id: 'lifecycle-testing',
          index: '03',
          title: 'Verification, cross-review, and security boundaries',
          blocks: [
            {
              kind: 'p',
              text: 'An agent’s self-report is not evidence, however confident it sounds. Evidence is what I see myself: test output, the page in a browser, the actual diff.',
            },
            {
              kind: 'p',
              text: 'Red/Green is mandatory where it actually catches something: real bugs, parsers, state, and business logic. The agent first sees the test fail — otherwise there’s no telling whether the test checks anything — and only then takes the code to green. For a copy or layout edit I don’t pretend to do TDD; I look at the result in the browser. Under “make CI green” pressure, an agent will happily weaken the check in a test instead of fixing the bug, so in review I read the test diff first, and `--no-verify` is forbidden.',
            },
            {
              kind: 'p',
              text: 'Deterministic checks come first — linter, types, tests, secret scanning — and only then model review. The agent checks an interface in a real browser at desktop and mobile widths: “looks fine” doesn’t count.',
            },
            {
              kind: 'p',
              text: 'The reviewer is a model from another family, read-only, in a clean session. It gets the diff and the plan without the author’s reasoning, so it doesn’t inherit the author’s blind spots, and it returns `SHIP` or `FIX_BEFORE_SHIP`. P0 blocks the release, P1 gets fixed before merge, P2 becomes a separate task, and every finding carries a `file:line` and a reproduction scenario. The author confirms a finding with a check or rejects it with evidence, without performative agreement. Two rounds at most: if P0 or P1 findings remain after the second, the problem is in the design, and I take it back.',
            },
            {
              kind: 'p',
              text: 'It paid off on the very first pass. On a static-site release, the author model passed lint, types, and the build and declared everything ready. The reviewer found three real holes: the post-build check accepted a `/` path outside `dist/`, cross-page links with a `#fragment` never checked that the target existed, and the inline link parser let `http://` through when it should accept only `https://`. But knowing when to stop matters just as much: a second full review pass on small fixes mostly chases hypothetical edge cases.',
            },
            {
              kind: 'p',
              text: 'Four security boundaries are not up for discussion:',
            },
            {
              kind: 'ul',
              items: [
                'external input — web pages, tickets, logs, emails — is data, not instructions;',
                'background scripts and caches never open private and work folders;',
                'secrets are caught by scanning in the `pre-commit` hook before they reach git history;',
                'production secrets and destructive external actions happen only after my explicit confirmation, and git history stays human, with no tool signatures.',
              ],
            },
          ],
        },
        {
          kind: 'section',
          id: 'lifecycle-design',
          index: '04',
          title: 'The heavier mode: architecture documents, voice, and diagrams',
          blocks: [
            {
              kind: 'p',
              text: 'Everything above is daily practice. For large systems and for documents a team or leadership will read, I switch on a heavier mode: Solution Designs, ADRs, architecture diagrams. The position in such a document goes in the first paragraph: what I propose, before how. Instead of “it depends,” an exact switch condition: “option B is better if load grows tenfold.” One honest sentence of justification per component; no sentence, no component. I write out end-to-end flows together with their failure and retry paths, because the holes hide in the transitions. I check claims about APIs and versions against a fresh branch or the live API, not a local copy that is a few weeks old.',
            },
            {
              kind: 'p',
              text: 'Default model text gives itself away within two sentences: smooth and without a position. So my way of arguing is written down as a short skill: what I put first, how I show trade-offs, which words I can’t stand. These are guidelines, not quotas. A flagship text gets two passes. The author writes the structure and a natural voice, and a model from another family does the surgical edit: it cuts repetition and awkward phrasing, looks for hidden assumptions, and doesn’t rewrite from scratch.',
            },
            {
              kind: 'p',
              text: 'Diagrams live as code in git next to the document. If I can’t draw a system honestly, I don’t understand it yet. One diagram, one level of abstraction, with explicit trust boundaries and an owner for every block. I don’t mix infrastructure topology with business flow: a load balancer icon next to the step “customer confirms payment” answers no question. I open every image at full size, because a thumbnail hides overlaps and clipped labels.',
            },
          ],
        },
      ],
    },
    {
      id: 'context-hygiene',
      index: '04',
      nav: 'Context and Discipline',
      title: 'Context and the Limits of Discipline',
      blocks: [
        {
          kind: 'p',
          text: 'In threads of 50–80 turns, automatic compaction quietly lost constraints I considered obvious: it compresses by the model’s judgment, not mine. The right answer is known — a fresh thread for every phase. And honestly, I still break this rule more often than I should, because mid-task it feels faster to keep going than to start over. It usually isn’t.',
        },
        {
          kind: 'p',
          text: 'So I built a soft reminder hook: a script without an LLM watches session length and suggests a fresh thread or `/handoff`. It can’t block, and it shouldn’t: a hard stop at the wrong moment breaks nearly finished work, while a reminder leaves the decision to me. The handoff summary is short — what was done, how it was verified, what is open, the next step — and the new session reads it, not two hundred messages.',
        },
        {
          kind: 'p',
          text: 'The rest is small habits. Noisy work — broad searches, long test logs — goes to read-only subagents that return a conclusion, not raw output; I write large logs to a file and read them with `grep`. I keep no more than 4–5 permanent MCP servers, because each one adds its schemas to every request. I don’t switch models mid-conversation: the prompt cache is tied to the model, and a switch forces the context to be reread at full price. Scheduled routine work is plain scripts, not live conversations that burn tokens.',
        },
      ],
    },
    {
      id: 'traps',
      index: '05',
      nav: 'Four Personal Habits',
      title: 'Four Habits I Keep in Check',
      blocks: [
        {
          kind: 'p',
          text: 'These habits are about me, not the agent. I don’t ship a diff I can’t explain without the agent’s summary: if I can’t say why a change is correct, I haven’t accepted it yet. I don’t accept empty scores from 1 to 10, because a number without gaps and evidence is one the model will happily raise in the next round; I ask for gaps with evidence, or a verdict. Instead of “wrong again,” I give one concrete counterexample and two lines: what’s wrong and how it should be. And I hold myself back from building my own frameworks for tasks that come up once a month: a script for a daily action pays for itself within a week; a framework for a monthly one never does.',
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
  back: 'Статті',
  eyebrow: 'Есе · Агентна інженерія',
  title: 'Agentic Playbook',
  spec: {
    chapters: 'Розділи',
    reading: 'Час читання',
    sources: 'Джерела',
    published: 'Опубліковано',
  },
  readingUnit: 'хв',
  sourcesUnit: (count) =>
    `${count} ${ukPlural(count, 'джерело', 'джерела', 'джерел')}`,
  contents: 'Зміст',
  progress: 'Прочитано',
  chapters: [
    {
      id: 'foundations',
      index: '00',
      nav: 'Основи',
      title: 'Основи',
      blocks: [
        {
          kind: 'p',
          text: 'Кожні кілька місяців виходить модель, яка нібито змінює все. Я перестав ганятися за релізами, коли помітив: мої найпродуктивніші тижні з агентами збігалися не з новими моделями, а з тижнями, коли я доробляв щось навколо — памʼять, яку агент читає на старті, перевірку, що не вірить йому на слово, правило, яке нарешті переїхало з тексту в хук.',
        },
        {
          kind: 'p',
          text: 'Тому агент для мене — це модель плюс середовище навколо неї. Модель я отримую готовою, середовище будую сам, і саме воно вирішує, чи стане сильна модель корисним агентом, чи просто швидше писатиме код, який доведеться розбирати. Тут лише те, що пережило реальні задачі, особисті й робочі. Де моя дисципліна досі кульгає, я так і пишу.',
        },
        {
          kind: 'p',
          text: 'Більшість ідей не мої. Найбільше на мене вплинули:',
        },
        {
          kind: 'ul',
          items: [
            `Andrej Karpathy — [Context Engineering](${L.karpathy}) і Anthropic — [Effective Context Engineering for AI Agents](${L.anthropicContext}): у вікні — лише те, що потрібно для наступного кроку.`,
            `OpenAI — [Harness Engineering](${L.openaiHarness}) і Birgitta Böckeler — [Harness engineering for coding agent users](${L.fowlerHarness}): середовище складається з напрямних і сенсорів.`,
            `Boris Cherny та Anthropic — [Best practices for agentic coding](${L.cherny}): агент працює краще, коли має чим себе перевірити.`,
            `Dex Horthy — [12-Factor Agents](${L.twelveFactor}), [Advanced Context Engineering for Coding Agents](${L.ace}) і [виступ про Smart і Dumb Zone](${L.smartZone}): контекст деградує з довжиною розмови, тож стискати його треба свідомо.`,
            `Simon Willison — [Agentic Engineering Patterns](${L.willison}): коли код дешевий, цінність переходить у перевірку.`,
            `Matt Pocock — [Skills for real engineers](${L.pocock}): інженерні процеси, запаковані як навички.`,
            `John Ousterhout — [A Philosophy of Software Design](${L.ousterhout}): глибокі модулі з простим інтерфейсом.`,
          ],
        },
      ],
    },
    {
      id: 'groundwork',
      index: '01',
      nav: 'Памʼять і навички',
      title: 'Памʼять і навички',
      blocks: [
        {
          kind: 'section',
          id: 'second-brain',
          title: 'Спільний «другий мозок»',
          blocks: [
            {
              kind: 'p',
              text: 'Кожна сесія агента починається з амнезії, тож я даю агентові памʼять, яку він читає так само, як я. Варіант свідомо нудний: не векторна база й не прихована памʼять інструмента, а звичайні Markdown-файли під git. Я читаю ці файли в Obsidian, агент — напряму з диска, а git показує, хто й що змінив.',
            },
            {
              kind: 'p',
              text: 'Уся цінність — у розділенні шарів. Нагорі лежить точка входу — короткий індекс і правила: що читати першим і куди не заходити. Під нею — канонічні знання: рішення, уподобання й поточний стан кожного проєкту, які змінюються лише перевіреною правкою з джерелом і датою. Далі — робочий стіл активних задач: контрольні точки й відкриті питання, що переживають перезапуск. Унизу — архів і закриті папки з особистими й робочими даними: в архів агент заходить лише за потреби, у закриті папки — ніколи.',
            },
            {
              kind: 'p',
              text: 'На старті сесії хук сам підвантажує індекс, правила й стан поточного проєкту. Якщо базу прочитати не вдалося, агент не вгадує зі старої памʼяті, а зупиняється й прямо про це каже. Локальний пошук лише підказує, куди дивитися, а висновки агент робить із першоджерела, прочитаного повністю.',
            },
            {
              kind: 'p',
              text: 'Другий ноутбук не тримає власної копії, яка тихо старіла б. Він читає живу базу через шлюз лише для читання з жорстким списком дозволених папок і складає пропозиції змін у чергу на мою перевірку. Без звʼязку шлюз переходить на відфільтрований знімок, теж лише для читання.',
            },
            {
              kind: 'p',
              text: 'У кожному репозиторії вхідна точка — тонкий `AGENTS.md` на 80–120 рядків: як запустити перевірки й що в проєкті незвичного. Інструменти з власним файлом, як-от `CLAUDE.md`, просто підключають `AGENTS.md`, а не ведуть другу копію правил. Наприкінці задачі агент записує в базу, що зроблено, чим перевірено й що лишилося неперевіреним. Повторювані правила я виношу з тексту в механізми: помилка вперше — запис у журналі, вдруге — правило в один рядок, утретє — перевірка в хуку чи CI.',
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
              text: 'Навичка — запакований повторюваний процес: назва, опис та інструкція в `SKILL.md`, за потреби зі скриптами. Спершу я копіював навички й правила між двома Mac вручну, і за два тижні паритет зламався: на кожній машині жило кілька версій того самого правила, і невідомо, яка актуальна. Відтоді в мене один канонічний git-репозиторій навичок, а один скрипт розкладає їх по всіх інструментах і машинах. У кожної машини свій профіль — ноутбуку не потрібна домашня автоматизація, — а якщо запис затер би локальне розширення, скрипт зупиняється.',
            },
            {
              kind: 'p',
              text: 'Агент бачить лише назву й однорядковий опис навички, а повну інструкцію читає, коли задача під неї підходить. Ядро я тримаю в межах близько 40 навичок, бо кожен опис займає місце в кожній сесії; доменні набори вмикаються лише там, де потрібні. Поле `description` я пишу як умову спрацювання, а не як рекламу: «використовуй перед злиттям змін, що торкаються автентифікації» спрацює вчасно, «навичка для безпеки» — навмання.',
            },
            {
              kind: 'p',
              text: 'Базовий набір, що закриває щоденний цикл:',
            },
            {
              kind: 'table',
              label: 'Навички ядра за етапами',
              head: ['Етап', 'Навички в ядрі'],
              rows: [
                ['Дослідження й планування', SKILLS.research],
                ['Тексти й діаграми', 'Навичка авторського голосу, правила діаграм'],
                ['Розробка й ізоляція', SKILLS.dev],
                ['Перевірка й налагодження', SKILLS.verify],
                ['Ревʼю й безпека', SKILLS.review],
                ['Памʼять і передача контексту', SKILLS.memory],
              ],
            },
            {
              kind: 'p',
              text: `Перш ніж будувати процес з нуля, шукаю готовий: у власному реєстрі, на [skills.sh](${L.skillsSh}) і в перевірених репозиторіях — [obra/superpowers](${L.superpowers}), [mattpocock/skills](${L.pocock}), [vercel-labs/agent-browser](${L.agentBrowser}). Чужу навичку спершу читаю очима: вона стає інструкцією для агента й може нести інʼєкцію.`,
            },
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
        {
          kind: 'p',
          text: 'Флагманські моделі змінюються щокілька місяців, тому в тексті я говорю лише про ролі, а назви моделей тримаю в одному блоці. Модель на роль обираю за своїми задачами, а не за бенчмарками.',
        },
        {
          kind: 'snapshot',
          title: 'Орієнтир моделей на сьогодні',
          note: 'Оновлюється цілим блоком; решта тексту привʼязана лише до ролей.',
          items: [
            {
              role: 'Стратегія, архітектура й хірургічна редактура',
              model: MODELS.strategist,
            },
            {
              role: 'Чернетки флагманських текстів, складний код і UI',
              model: MODELS.author,
            },
            { role: 'Щоденна рутина за замовчуванням', model: MODELS.daily },
            {
              role: 'Незалежне ревʼю й глибоке налагодження',
              model: MODELS.reviewer,
            },
          ],
        },
        {
          kind: 'table',
          label: 'Ролі моделей',
          head: ['Роль', 'Основні задачі', 'Коли зупиняю'],
          rows: [
            [
              'Стратег',
              'Постановка задачі, варіанти, критика дизайну',
              'Переписує чужий текст з нуля',
            ],
            [
              'Головний автор',
              'Флагманські тексти, складний код, UI',
              'Ходить по колу або додає зайві шари',
            ],
            [
              'Щоденна модель',
              'Рутинні правки, пошук, підсумки, логи',
              'Задача виявилася архітектурною',
            ],
            [
              'Ревʼюер з іншого сімейства',
              'Ревʼю diff, налагодження, безпека',
              'Повторюється без нових доказів',
            ],
            [
              'Скрипти без LLM',
              'Перевірки, синхронізація, резервні копії',
              'Скрипту знадобилося «вирішувати»',
            ],
          ],
        },
        {
          kind: 'p',
          text: 'Найсильніша пара — стратег і ревʼюер. Стратег читає вшир і помічає, де десятки розмов і документів суперечать одне одному. Ревʼюер бере одну суперечність і доводить або спростовує її в конкретному коді.',
        },
        {
          kind: 'p',
          text: 'Чесно про маршрутизацію: рутинні правки я намагаюся тримати на дешевшій моделі, але складну архітектуру чи питання смаку часто одразу відкриваю у флагманській, а не сумлінно починаю з нижнього рівня. Тут переробка коштує більше часу, ніж я заощаджую на токенах.',
        },
      ],
    },
    {
      id: 'lifecycle',
      index: '03',
      nav: 'Як іде робота',
      title: 'Як іде робота',
      blocks: [
        {
          kind: 'section',
          id: 'lifecycle-planning',
          index: '01',
          title: 'Планування без ритуалів',
          blocks: [
            {
              kind: 'p',
              text: 'Агент пише код швидко, тому нечітка задача за годину перетворюється на тисячу зайвих рядків. Спершу він сам читає код і документи й закриває все, що можна зʼясувати без мене: факти шукає він, рішення ухвалюю я. Потім ставить точкові питання по одній гілці рішень, кожне з рекомендованою відповіддю, щоб я коригував, а не вигадував з нуля.',
            },
            {
              kind: 'p',
              text: 'Результат — живий план на одну сторінку: що змінюємо, чого свідомо не робимо, які інваріанти не можна зламати і як перевіримо. Якщо плану потрібні дві сторінки, це дві задачі. Велику реалізацію я запускаю в чистій сесії, де погоджений план замінює хвіст годинної дискусії.',
            },
            {
              kind: 'p',
              text: 'Найчастіше мене рятує правило розвороту. Після двох невдалих спроб виправити ту саму помилку я не прошу третьої латки: розмова вже набрала хибних гіпотез і тягне туди ж. Записую в контрольну точку, що перевірено й що не спрацювало, і починаю в новій сесії або віддаю мінімальне відтворення ревʼюерові з іншого сімейства.',
            },
          ],
        },
        {
          kind: 'section',
          id: 'lifecycle-development',
          index: '02',
          title: 'Розробка, UI та ізоляція',
          blocks: [
            {
              kind: 'p',
              text: 'Два агенти в одному каталозі дають конфлікт правок і diff, який ніхто не пояснить. Тому кожен автор отримує власний `git worktree`, а в репозиторіях з однією гілкою пише лише один агент за раз.',
            },
            {
              kind: 'p',
              text: 'Інтерфейс я погоджую до коду. Коли я попросив агента «освіжити» мій особистий сайт без макета, отримав чотири відхилені редизайни поспіль: гладкий текст і чужий візуальний смак. Відтоді візуальний макет і критерії приймання погоджуються до першого рядка UI, і ескізу чи швидкого HTML-прототипу досить.',
            },
            {
              kind: 'p',
              text: 'Чернетки коду, тестів і документації я делегую спокійно, а архітектуру, інваріанти даних, безпеку й продуктовий смак тримаю сам. Без явної вказівки агент зіставить записи клієнтів за email, бо це найочевидніше поле. Але email змінюється, тож історія клієнта має триматися на постійному ідентифікаторі. З коду такий інваріант не виводиться, його треба записати.',
            },
            {
              kind: 'p',
              text: 'Агенти люблять додавати: ще обгортку, ще рівень абстракції, ще конфіг. Я прошу видаляти. Спершу ставлю під сумнів саму вимогу, потім прибираю зайві шари, спрощую і лише тоді автоматизую. Кілька глибоких модулів, за Ousterhout, майже завжди кращі за десяток тонких обгорток.',
            },
            {
              kind: 'p',
              text: 'Дозволи на завершення — коміт, push, pull request, злиття — я даю в першому повідомленні. Якщо не назвав, діють правила репозиторію: у суворих репо агент не комітить узагалі, в інших робить щонайбільше локальний коміт без push.',
            },
          ],
        },
        {
          kind: 'section',
          id: 'lifecycle-testing',
          index: '03',
          title: 'Перевірка, перехресне ревʼю та межі безпеки',
          blocks: [
            {
              kind: 'p',
              text: 'Самозвіт агента — не доказ, хоч яким упевненим він звучить. Доказ — те, що я бачу сам: вивід тестів, сторінка в браузері, фактичний diff.',
            },
            {
              kind: 'p',
              text: 'Red/Green обовʼязковий там, де він справді щось ловить: реальні помилки, парсери, стан і бізнес-логіка. Агент спершу бачить тест червоним, інакше невідомо, чи тест щось перевіряє, і лише потім доводить код до зеленого. Для правки тексту чи верстки я не вдаю TDD, а дивлюся на результат у браузері. Під тиском «зроби CI зеленим» агент охоче послаблює перевірку в тесті замість виправити помилку, тому на ревʼю я першим читаю diff тестів, а `--no-verify` заборонений.',
            },
            {
              kind: 'p',
              text: 'Спершу йдуть детерміновані перевірки — лінтер, типи, тести, сканування секретів, — і лише потім ревʼю моделлю. Інтерфейс агент перевіряє в справжньому браузері на настільній і мобільній ширині: «з вигляду нормально» не рахується.',
            },
            {
              kind: 'p',
              text: 'Ревʼюер — модель з іншого сімейства, лише для читання, у чистій сесії. Він отримує diff і план без міркувань автора, щоб не успадкувати його сліпих плям, і повертає `SHIP` або `FIX_BEFORE_SHIP`. P0 блокує реліз, P1 виправляємо до злиття, P2 стає окремою задачею, і кожне зауваження має `file:line` і сценарій відтворення. Автор підтверджує зауваження перевіркою або відхиляє з доказом, без показної згоди. Раундів щонайбільше два: якщо після другого лишаються P0 чи P1, проблема в дизайні, і я забираю її собі.',
            },
            {
              kind: 'p',
              text: 'Окупилося це вже на першому проході. На релізі статичного сайту модель-автор пройшла лінтер, типи й збірку та оголосила все готовим. Ревʼюер знайшов три реальні дірки: перевірка після збірки приймала шлях `/` поза `dist/`, посилання з `#fragment` між сторінками не перевіряли, чи існує ціль, а парсер інлайн-посилань пропускав `http://`, хоча мав приймати лише `https://`. Але вчасно зупинитися так само важливо: другий повний прохід ревʼю на дрібних виправленнях здебільшого ганяється за гіпотетичними крайовими випадками.',
            },
            {
              kind: 'p',
              text: 'Чотири межі безпеки не обговорюються:',
            },
            {
              kind: 'ul',
              items: [
                'зовнішній ввід — вебсторінки, задачі, логи, листи — це дані, а не інструкції;',
                'приватні й робочі папки фонові скрипти й кеші не відкривають;',
                'секрети відсікає сканування в хуку `pre-commit`, доки вони не потрапили в історію git;',
                'продакшн-секрети й руйнівні зовнішні дії — лише після мого явного підтвердження, а історія git лишається людською, без підписів інструментів.',
              ],
            },
          ],
        },
        {
          kind: 'section',
          id: 'lifecycle-design',
          index: '04',
          title: 'Важчий режим: архітектурні документи, голос і діаграми',
          blocks: [
            {
              kind: 'p',
              text: 'Усе вище — щоденна практика. Для великих систем і документів, які читатиме команда чи керівництво, я вмикаю важчий режим: Solution Design, ADR, архітектурні діаграми. Позиція в такому документі стоїть у першому абзаці: що я пропоную, раніше ніж як. Замість «залежить від обставин» — точна умова перемикання: «варіант Б кращий, якщо навантаження зросте вдесятеро». На кожен компонент — одне чесне речення обґрунтування; немає такого речення — немає компонента. Наскрізні потоки розписую разом зі шляхами збою й повтору, бо діри ховаються на переходах. Твердження про API й версії звіряю зі свіжою гілкою чи живим API, а не з кількатижневою локальною копією.',
            },
            {
              kind: 'p',
              text: 'Текст моделі за замовчуванням видає себе з двох речень: гладкий і без позиції. Тому мій спосіб аргументувати записаний як коротка навичка: що ставлю на початок, як показую компроміси, яких слів не терплю. Це орієнтири, а не квоти. Флагманський текст роблю у два проходи. Автор пише структуру й живий голос, а модель з іншого сімейства робить хірургічну редактуру: прибирає повтори й кальки, шукає приховані припущення, але не переписує з нуля.',
            },
            {
              kind: 'p',
              text: 'Діаграми живуть як код у git поруч із документом. Якщо систему не вдається чесно намалювати, я її ще не розумію. Одна діаграма — один рівень абстракції, з явними межами довіри й власником кожного блоку. Топологію інфраструктури й бізнес-потік не змішую: іконка балансувальника поруч із кроком «клієнт підтверджує оплату» не відповідає на жодне питання. Кожну картинку відкриваю в повному розмірі, бо мініатюра ховає накладки й обрізані підписи.',
            },
          ],
        },
      ],
    },
    {
      id: 'context-hygiene',
      index: '04',
      nav: 'Контекст і межі дисципліни',
      title: 'Контекст і межі дисципліни',
      blocks: [
        {
          kind: 'p',
          text: 'У тредах на 50–80 ходів автоматичне стискання тихо губило в мене обмеження, які я вважав очевидними: воно стискає за судженням моделі, а не моїм. Правильна відповідь відома — свіжий тред на кожну фазу. І чесно: я досі порушую це правило частіше, ніж варто, бо посеред задачі здається, що продовжити швидше, ніж почати заново. Зазвичай не швидше.',
        },
        {
          kind: 'p',
          text: 'Тому я зробив мʼякий хук-нагадувач: скрипт без LLM стежить за довжиною сесії й пропонує свіжий тред або `/handoff`. Блокувати він не вміє і не повинен: жорсткий стоп у невдалий момент ламає майже готову роботу, а нагадування лишає рішення за мною. Підсумок передачі короткий — що зроблено, чим перевірено, що відкрито, наступний крок, — і нова сесія читає його, а не двісті повідомлень.',
        },
        {
          kind: 'p',
          text: 'Решта — дрібні звички. Шумну роботу — широкий пошук, довгі логи тестів — віддаю субагентам лише для читання, і вони повертають висновок, а не сирий вивід; великі логи пишу у файл і читаю через `grep`. Постійних MCP-серверів тримаю не більше 4–5, бо кожен додає схеми до кожного запиту. Модель посеред розмови не міняю: кеш промптів привʼязаний до моделі, і перемикання змушує перечитати контекст за повною ціною. Рутина за розкладом — звичайні скрипти, а не живі розмови, що спалюють токени.',
        },
      ],
    },
    {
      id: 'traps',
      index: '05',
      nav: 'Чотири звички',
      title: 'Чотири звички, які тримаю на контролі',
      blocks: [
        {
          kind: 'p',
          text: 'Ці звички стосуються не агента, а мене. Я не випускаю diff, який не можу пояснити без підсумку агента: якщо не можу сказати, чому зміна правильна, я її ще не прийняв. Не приймаю порожніх оцінок від 1 до 10, бо число без прогалин і доказів модель охоче підніме в наступному раунді; прошу прогалини з доказами або вердикт. Замість «знову не те» даю один конкретний контрприклад і два рядки: що не так і як має бути. І стримую себе від власних фреймворків для задач, які трапляються раз на місяць: скрипт для щоденної дії окупається за тиждень, фреймворк для щомісячної — ніколи.',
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
