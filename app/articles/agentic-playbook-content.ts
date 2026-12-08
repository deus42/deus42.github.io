// Bilingual content for the Agentic Playbook essay
// (/articles/agentic-playbook/ and /uk/articles/agentic-playbook/).
// English is finalized first via isolated writer, editor, and Anti-AI review
// stages; Ukrainian is a 1:1 adaptation with identical chapter, block, table,
// callout, and link parity. Inline markup: **bold**, *italic*, `code`,
// [label](https://…) or [label](/internal/path/).

import type { Lang } from '../site-metadata';
import type { BenchmarkFigureId } from './benchmark-figures';

export type { Lang };

export type Block =
  | { kind: 'p'; text: string }
  | { kind: 'ul'; items: string[] }
  | { kind: 'ol'; items: string[] }
  | {
      kind: 'table';
      label: string;
      head: string[];
      rows: string[][];
      variant?: 'compare';
    }
  | { kind: 'callout'; label: string; text: string }
  | { kind: 'figure'; id: BenchmarkFigureId }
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
  'delivery',
  'verification',
  'context-hygiene',
  'the-team',
] as const;

// Retired section IDs from earlier published revisions, aliased onto their
// current homes so existing bookmarks and forwarded links still land.
export const RETIRED_SECTION_ALIASES: Record<string, readonly string[]> = {
  foundations: ['principles'],
  groundwork: ['principle-mechanisms', 'principle-source'],
  delivery: ['lifecycle'],
  'delivery-planning': ['lifecycle-planning'],
  'delivery-build': [
    'lifecycle-development',
    'principle-delegation',
    'principle-remove',
  ],
  verification: ['lifecycle-testing', 'principle-verification'],
  'docs-and-diagrams': ['lifecycle-design'],
  'the-team': ['traps'],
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
  builder: 'Claude Opus 5.5',
  daily: 'Claude Sonnet 5.5',
  reviewer: 'GPT-6.2 Sol',
};

/* -------------------------------------------------------------------------- */
/*                                   English                                  */
/* -------------------------------------------------------------------------- */

const en: PlaybookContent = {
  skip: 'Skip to content',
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
      title: 'Model vs Environment',
      blocks: [
        {
          kind: 'p',
          text: 'Every few months a model comes out that supposedly changes everything. I stopped chasing releases when I noticed that my most productive weeks lined up with finishing something around the model: a way for the agent to remember where we left off, a check that didn’t take its word for success, a rule that finally moved out of a text file and into a hook.',
        },
        {
          kind: 'p',
          text: 'I call that surrounding work the environment. I run mine at work and on personal projects. Where my own discipline still limps, I say so.',
        },
        {
          kind: 'table',
          variant: 'compare',
          label: 'Bare model in a chat compared with model plus environment',
          head: ['Bare model in a chat', 'Model + environment'],
          rows: [
            [
              'Starts each chat from scratch',
              'Startup hook reads current project notes',
            ],
            ['Fills gaps in a vague brief', 'Interview and agreed spec'],
            [
              'Calls its own work ready',
              'Scripts, screenshots, independent review',
            ],
            ['Can overlook a written rule', 'Hooks and CI enforce it'],
            [
              'Loses constraints as the chat fills',
              'Short handoff to a fresh chat',
            ],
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
          index: '01',
          title: 'A shared “second brain”',
          blocks: [
            {
              kind: 'p',
              text: 'My choice for memory is deliberately boring. I keep plain Markdown under git and read it in Obsidian. Agents read the same files straight from disk, and git shows me who changed what.',
            },
            {
              kind: 'table',
              label: 'Shared memory layers and access boundaries',
              head: ['Layer', 'What lives there', 'Access'],
              rows: [
                [
                  'Entry point',
                  'Index, reading order, boundaries',
                  'Startup stops if the hook can’t read it',
                ],
                [
                  'Canonical knowledge',
                  'Decisions, preferences, project state',
                  'Full files, with a source and date for verified edits',
                ],
                [
                  'Active tasks',
                  'Checkpoints and open questions',
                  'Available across restarts and handoffs',
                ],
                [
                  'Archive and closed folders',
                  'History, private and work records',
                  'Archive on request, closed folders off-limits',
                ],
              ],
            },
            {
              kind: 'p',
              text: 'My second Mac reads approved folders through a read-only gateway and queues proposed edits for review. Offline, the gateway falls back to a filtered read-only snapshot.',
            },
            {
              kind: 'p',
              text: 'Each repo keeps its local quirks and checks in an `AGENTS.md` of 80–120 lines, which `CLAUDE.md` includes. When I close a task, the agent records what changed, how it checked the result, and what the next person still needs to verify.',
            },
            {
              kind: 'callout',
              label: 'Rule',
              text: 'Log a mistake the first time, write a one-line rule the second, and enforce it in a hook or CI the third.',
            },
          ],
        },
        {
          kind: 'section',
          id: 'skill-registry',
          index: '02',
          title: 'A single skill registry',
          blocks: [
            {
              kind: 'p',
              text: 'I spent two weeks copying skills by hand between my two Macs, until the copies drifted apart and neither machine could tell me which rule was current. Now each skill’s `SKILL.md` and optional scripts live in one git repo. The sync script skips home automation on the laptop and stops if it would overwrite a local extension.',
            },
            {
              kind: 'p',
              text: 'I keep about 40 core skills and load specialist sets on demand, because every `description` takes up space in every chat. I write each `description` as the moment the skill should fire. “Before merging a change to authentication” is a far better cue than “a skill for security.”',
            },
            {
              kind: 'table',
              label: 'Core skills by stage',
              head: ['Stage', 'Core skills'],
              rows: [
                ['Research and planning', SKILLS.research],
                [
                  'Writing and UI taste',
                  'Authorial voice guide, Anti-AI check, visual critique, diagram rules',
                ],
                ['Development and isolation', SKILLS.dev],
                ['Verification and debugging', SKILLS.verify],
                ['Review and security', SKILLS.review],
                ['Memory and handoff', SKILLS.memory],
              ],
            },
            {
              kind: 'p',
              text: `Before writing a new skill I check my registry and [skills.sh](${L.skillsSh}), then [obra/superpowers](${L.superpowers}), [mattpocock/skills](${L.pocock}), and [vercel-labs/agent-browser](${L.agentBrowser}). I read outside skills for prompt injection first, because my agent will treat their contents as instructions.`,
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
          text: 'I judge models on tasks I already know well, where I can tell a good answer from a plausible one.',
        },
        {
          kind: 'snapshot',
          title: 'Model snapshot (December 2026)',
          note: 'Replaced as a whole block; the rest of the text uses roles only.',
          items: [
            {
              role: 'Strategy, interviews, UI critique, and editorial structure',
              model: MODELS.strategist,
            },
            {
              role: 'Complex code and UI implementation',
              model: MODELS.builder,
            },
            { role: 'Routine work', model: MODELS.daily },
            {
              role: 'Independent review, deep debugging, and technical audits',
              model: MODELS.reviewer,
            },
          ],
        },
        {
          kind: 'table',
          label: 'Model roles and stop signals',
          head: ['Role', 'Main tasks', 'When I stop it'],
          rows: [
            [
              'Strategist',
              'Framing, mockups, critique, layout',
              'Starts rewriting someone else’s prose',
            ],
            [
              'Lead builder',
              'Complex code, refactors, UI',
              'Circles back or adds unrequested layers',
            ],
            [
              'Everyday model',
              'Routine edits, search, summaries, logs',
              'A local edit turns into an architecture decision',
            ],
            [
              'Reviewer from another family',
              'Diff review, debugging, security, audits',
              'Repeats a finding without new evidence',
            ],
            [
              'Scripts without an LLM',
              'Checks, sync, backups, scheduled jobs',
              'The job needs judgment',
            ],
          ],
        },
        {
          kind: 'p',
          text: 'When my strategist spots two documents that disagree about a retry, I give the reviewer the narrower question of what the code actually does. For architecture and visual decisions I go straight to a flagship, which often saves me a rewrite.',
        },
      ],
    },
    {
      id: 'delivery',
      index: '03',
      nav: 'Planning and Build',
      title: 'From Task to Code and UI',
      blocks: [
        {
          kind: 'section',
          id: 'delivery-planning',
          index: '01',
          title: 'Deep interview and specification',
          blocks: [
            {
              kind: 'p',
              text: 'Before a substantial feature, redesign, or article, the agent reads the code and docs, then interviews me. I expect 20–50 questions in short rounds, each with a recommended answer I can correct. A visual choice arrives as two mockups side by side: one homepage opens with the product, the other with a paragraph about me.',
            },
            {
              kind: 'p',
              text: 'Correcting a concrete option is much easier than inventing one on a blank page. Fifteen minutes of choosing between A and B surfaces disagreements about audience, tone, scope, or layout that I’d otherwise meet in a finished draft or build I have to throw away.',
            },
            {
              kind: 'p',
              text: 'The interview ends in a spec I can read in one sitting. It names what’s in scope, what must keep working, and how I’ll judge the result. For a large build I carry it into a fresh chat.',
            },
            {
              kind: 'callout',
              label: 'Rule',
              text: 'After two failed fixes for the same bug, record what you tested. Start a fresh chat or send a minimal reproduction to another model family.',
            },
          ],
        },
        {
          kind: 'section',
          id: 'delivery-build',
          index: '02',
          title: 'Isolation, UI before code, and deletion',
          blocks: [
            {
              kind: 'p',
              text: 'When several agents write at once, each gets its own `git worktree`. A single-branch repo gets one writer at a time. I settle commit, push, PR, and merge permissions up front. Some repos forbid agent commits and others allow local commits only.',
            },
            {
              kind: 'p',
              text: 'I once asked an agent to “refresh” my personal site without a mockup and rejected four redesigns in a row, each with smooth copy and someone else’s visual taste. Now I sign off on a sketch or HTML prototype and the acceptance criteria before anyone writes UI code.',
            },
            {
              kind: 'p',
              text: 'I delegate code, tests, and drafts. Architecture, data models, security, and product taste stay with me. Without an explicit rule, an agent matching customer records reaches for email because it’s the most obvious field. But email changes, and a customer’s history has to hang on a persistent identifier. Nobody can read a rule like that off the code, so I write it down.',
            },
            {
              kind: 'p',
              text: 'Agents love to add: one more wrapper, one more layer of abstraction, one more config. I ask them to delete. I start by questioning the requirement itself. If it holds up, I strip away the extra layers and keep a few deep modules, each with a simple interface over the difficult work. Then I automate what’s left.',
            },
          ],
        },
      ],
    },
    {
      id: 'verification',
      index: '04',
      nav: 'Verification and Security',
      title: 'Verification, Review, and Security',
      blocks: [
        {
          kind: 'p',
          text: 'I give the agent the whole verification loop. It runs lint, type checks, and tests, then builds the project. If any of those fail, the task stays open and the agent keeps working. Hooks keep it from skipping checks, and the repo rules forbid weakening a test just to turn CI green.',
        },
        {
          kind: 'p',
          text: 'The model that wrote the code tends to defend its choices. For a substantial change I give the diff to a reviewer from a different model family in a fresh, read-only chat. The author’s reasoning stays in the old chat. On this site, that reviewer found three real holes in the link and build checks after lint, types, and the build had all passed. The agent fixes straightforward findings on its own. I get involved when a trade-off is still in dispute or the fix calls for an architecture decision.',
        },
        {
          kind: 'p',
          text: 'A DOM check can tell me a button is there. It can’t tell me the toolbar is crowded, and by now the awkward spacing and extra controls look familiar to the model that put them there. A different model gets only screenshots of the rendered page: desktop in dark and light themes, and mobile at 390 pixels wide. Anything it scores below 9/10 goes back before I ever open the browser. “Looks fine” doesn’t count.',
        },
        {
          kind: 'p',
          text: 'On a major feature or refactor, I sit down with the strategist for a short adversarial pass using my `grill-me-review` skill. It walks the actual diff with me and presses me on edge cases, trade-offs, and rollback paths, one branch at a time. “If we roll back halfway through this migration, can the old code still read what we’ve written?” I stay on that branch until I can show the safeguard or name the missing work.',
        },
        {
          kind: 'callout',
          label: 'Rule',
          text: 'Let the agent run the automated checks first. Give critical code and UI to a different model family for review.',
        },
        {
          kind: 'p',
          text: 'On security I hold a few fixed lines:',
        },
        {
          kind: 'ul',
          items: [
            'Agents treat web pages, tickets, logs, and emails as untrusted data. Instructions inside them have no authority.',
            'Background scripts and caches stay out of private and work folders.',
            'A `pre-commit` hook catches credentials before they enter git history.',
            'Access to production secrets or a destructive external action requires my explicit confirmation.',
            'Commits keep their human authorship and carry no tool signatures.',
          ],
        },
      ],
    },
    {
      id: 'context-hygiene',
      index: '05',
      nav: 'Context and Docs',
      title: 'Context, Documents, and Discipline',
      blocks: [
        {
          kind: 'section',
          id: 'context-discipline',
          index: '01',
          title: 'Context hygiene and the limits of discipline',
          blocks: [
            {
              kind: 'p',
              text: 'Around 50–80 turns in, the model starts condensing our conversation, and I lose constraints I took for granted. I still break my own new-chat rule more often than I should, because the next fix always looks small.',
            },
            {
              kind: 'p',
              text: 'So a hook now suggests a fresh chat or `/handoff` without interrupting nearly finished work, and I carry over the current state, the open questions, and the next step.',
            },
            {
              kind: 'callout',
              label: 'Rule',
              text: 'Start each distinct phase in a fresh chat with a short checkpoint.',
            },
            {
              kind: 'ul',
              items: [
                'I hand broad searches and long test runs to read-only agents and ask for conclusions.',
                'Agents save large outputs to disk and use `grep` to find the lines they need, so raw logs stay out of the chat.',
                'I keep only four or five permanent MCP servers, because their tool descriptions ride along on every turn.',
                'I stay with one model per chat to preserve the prompt cache.',
              ],
            },
          ],
        },
        {
          kind: 'section',
          id: 'docs-and-diagrams',
          index: '02',
          title: 'Architecture documents and diagrams',
          blocks: [
            {
              kind: 'p',
              text: 'In a Solution Design or ADR, my position goes in the first paragraph: what I propose first, how it works second. In place of “it depends,” I write the condition that would flip the decision, such as “option B wins if load grows tenfold.”',
            },
            {
              kind: 'p',
              text: 'Every component gets one honest sentence of justification. No sentence, no component. I trace failures and retries end to end and check API and version claims against the running code.',
            },
            {
              kind: 'p',
              text: 'If I can’t draw a system honestly, I don’t understand it yet. I keep diagrams as code beside the document, mark owners and trust boundaries, and never mix infrastructure topology with business flow. A load balancer icon next to the step “customer confirms payment” answers no question. I open every image at full size, because a thumbnail hides overlaps and clipped labels.',
            },
            {
              kind: 'p',
              text: 'I describe the multi-model writing pipeline, its Anti-AI checks, and the benchmark data in [Technical Writing with AI](/articles/technical-writing-with-ai/).',
            },
          ],
        },
      ],
    },
    {
      id: 'the-team',
      index: '06',
      nav: 'The Team',
      title: 'The Code Stays with the Team',
      blocks: [
        {
          kind: 'p',
          text: 'A chat closes within the hour. A service, migration, or integration lives for years, and the engineer fixing it during an incident never saw that conversation.',
        },
        {
          kind: 'p',
          text: 'Before a change goes in, someone on the team should be able to explain in their own words why it exists, what it touches, and how to roll it back. If the agent’s summary is the only explanation we have, the change isn’t ready. We ask the same of architecture decisions in review.',
        },
        {
          kind: 'ul',
          items: [
            '**Build the environment** that the next model can inherit.',
            '**Settle the brief** while a sketch or a paragraph is still cheap to change.',
            '**Check the work independently** with scripts, screenshots, and a reviewer from another family.',
            '**Merge only what the team can explain** and roll back without the chat.',
          ],
        },
        {
          kind: 'section',
          id: 'whats-next',
          title: 'What didn’t work, and what’s next',
          blocks: [
            {
              kind: 'p',
              text: 'For a few months I ran a custom swarm of persistent agents called Futurama. Hermes, Zoidberg, and Bender had background daemons, scheduled jobs, and separate memory layers. It all ran, but keeping it running cost me more time than it saved. I tore most of it down and went back to a much simpler setup. I’ll write a separate article about what went wrong with Futurama.',
            },
            {
              kind: 'p',
              text: 'I’m still experimenting, especially where I find myself passing the same instructions from one chat to the next. I’m trying deterministic loops and execution graphs that record where a job is, what the agent can do on its own, and where it has to pause for me. I’m also trying short contracts in each repo and background sweeps for stale code and docs. In small trials of software factories and orchestration frameworks, a run starts with an issue and stops at an open PR. Whatever holds up in real work goes into the main playbook.',
            },
          ],
        },
        {
          kind: 'p',
          text: 'Sources and influences:',
        },
        {
          kind: 'table',
          label: 'Sources and influences',
          head: ['Source', 'Core idea'],
          rows: [
            [
              `Andrej Karpathy, [Context Engineering](${L.karpathy}), and Anthropic, [Effective Context Engineering for AI Agents](${L.anthropicContext})`,
              'The next step determines which context belongs.',
            ],
            [
              `OpenAI, [Harness Engineering](${L.openaiHarness}), and Birgitta Böckeler, [Harness engineering for coding agent users](${L.fowlerHarness})`,
              'Rules steer an agent. Checks reveal where it slipped.',
            ],
            [
              `Boris Cherny and Anthropic, [Best practices for agentic coding](${L.cherny})`,
              'Agents can verify their work during implementation.',
            ],
            [
              `Dex Horthy, [12-Factor Agents](${L.twelveFactor}), [Advanced Context Engineering for Coding Agents](${L.ace}), [Smart and Dumb Zone talk](${L.smartZone})`,
              'Long conversations lose details. A deliberate reset helps.',
            ],
            [
              `Simon Willison, [Agentic Engineering Patterns](${L.willison})`,
              'Cheap code generation puts more weight on verification.',
            ],
            [
              `Matt Pocock, [Skills for real engineers](${L.pocock})`,
              'Skills can carry a repeatable engineering practice.',
            ],
            [
              `John Ousterhout, [A Philosophy of Software Design](${L.ousterhout})`,
              'Shallow layers add complexity instead of hiding it.',
            ],
          ],
        },
      ],
    },
  ],
};

/* -------------------------------------------------------------------------- */
/*                                 Українська                                 */
/* -------------------------------------------------------------------------- */

const uk: PlaybookContent = {
  skip: 'Перейти до змісту',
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
      title: 'Модель і середовище',
      blocks: [
        {
          kind: 'p',
          text: 'Кожні кілька місяців виходить модель, яка нібито все змінює. Я перестав ганятися за релізами, коли помітив, що найпродуктивнішими в мене виходили ті тижні, в які я доробляв щось довкола моделі: спосіб, яким агент згадує, де ми зупинилися; перевірку, яка не вірить йому на слово, що все вдалося; правило, яке нарешті переїхало з текстового файлу в хук.',
        },
        {
          kind: 'p',
          text: 'Цю роботу довкола моделі я й називаю середовищем. Своїм користуюся і на роботі, і в особистих проєктах. Де моя дисципліна досі кульгає, я так і пишу.',
        },
        {
          kind: 'table',
          variant: 'compare',
          label: 'Порівняння голої моделі в чаті й моделі із середовищем',
          head: ['Гола модель у чаті', 'Модель + середовище'],
          rows: [
            [
              'Кожен чат починає з нуля',
              'Хук на старті читає актуальні нотатки проєкту',
            ],
            [
              'Домислює те, чого бракує в нечіткому завданні',
              'Інтервʼю й узгоджена специфікація',
            ],
            [
              'Сама оголошує роботу готовою',
              'Скрипти, скриншоти, незалежне ревʼю',
            ],
            [
              'Може пропустити записане правило',
              'Хуки й CI не дають його обійти',
            ],
            [
              'Губить обмеження, коли чат розростається',
              'Коротка передача контексту в новий чат',
            ],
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
          index: '01',
          title: 'Спільний «другий мозок»',
          blocks: [
            {
              kind: 'p',
              text: 'Для памʼяті я свідомо обрав нудний варіант. Тримаю звичайний Markdown під git і читаю його в Obsidian. Агенти читають ті самі файли просто з диска, а git показує мені, хто що змінив.',
            },
            {
              kind: 'table',
              label: 'Шари спільної памʼяті й межі доступу',
              head: ['Шар', 'Що там лежить', 'Доступ'],
              rows: [
                [
                  'Точка входу',
                  'Індекс, порядок читання, межі',
                  'Якщо хук не може її прочитати, запуск зупиняється',
                ],
                [
                  'Канонічні знання',
                  'Рішення, вподобання, стан проєктів',
                  'Файли цілком; перевірені правки з джерелом і датою',
                ],
                [
                  'Активні завдання',
                  'Контрольні точки й відкриті питання',
                  'Доступні після перезапусків і передачі контексту',
                ],
                [
                  'Архів і закриті папки',
                  'Історія, приватні й робочі записи',
                  'Архів на запит, закриті папки під забороною',
                ],
              ],
            },
            {
              kind: 'p',
              text: 'Мій другий Mac читає папки з білого списку через шлюз лише для читання, а запропоновані правки ставить у чергу на ревʼю. Коли звʼязку немає, шлюз перемикається на відфільтрований знімок, теж лише для читання.',
            },
            {
              kind: 'p',
              text: 'Особливості проєкту й локальні перевірки кожен репозиторій тримає в `AGENTS.md` на 80–120 рядків, а `CLAUDE.md` його підключає. Коли я закриваю завдання, агент записує, що змінилося, як він перевірив результат і що ще має перевірити наступна людина.',
            },
            {
              kind: 'callout',
              label: 'Правило',
              text: 'Уперше помилку занотуй, удруге напиши правило в один рядок, утретє закріпи його в хуку або CI.',
            },
          ],
        },
        {
          kind: 'section',
          id: 'skill-registry',
          index: '02',
          title: 'Єдиний реєстр навичок',
          blocks: [
            {
              kind: 'p',
              text: 'Два тижні я вручну копіював навички між двома своїми Mac, доки копії не розʼїхалися і жодна з машин уже не могла підказати, яке правило чинне. Тепер `SKILL.md` кожної навички і скрипти до неї, якщо вони є, живуть в одному git-репозиторії. Скрипт синхронізації пропускає на ноутбуці домашню автоматизацію і зупиняється, якщо мав би перезаписати локальне розширення.',
            },
            {
              kind: 'p',
              text: 'Базових навичок тримаю близько 40, а спеціалізовані набори підвантажую за потреби, бо кожен `description` займає місце в кожному чаті. У кожному `description` я описую момент, коли навичка має ввімкнутися. «Перед мерджем змін в автентифікації» спрацьовує набагато краще, ніж «навичка для безпеки».',
            },
            {
              kind: 'table',
              label: 'Базові навички за етапами',
              head: ['Етап', 'Базові навички'],
              rows: [
                ['Дослідження і планування', SKILLS.research],
                [
                  'Тексти і смак в UI',
                  'Настанови з авторського голосу, перевірка Anti-AI, візуальна критика, правила для діаграм',
                ],
                ['Розробка та ізоляція', SKILLS.dev],
                ['Перевірка і налагодження', SKILLS.verify],
                ['Ревʼю і безпека', SKILLS.review],
                ['Памʼять і передача контексту', SKILLS.memory],
              ],
            },
            {
              kind: 'p',
              text: `Перш ніж писати нову навичку, я перевіряю свій реєстр і [skills.sh](${L.skillsSh}), потім [obra/superpowers](${L.superpowers}), [mattpocock/skills](${L.pocock}) та [vercel-labs/agent-browser](${L.agentBrowser}). Чужі навички я спершу вичитую на prompt injection, бо мій агент сприйме їхній вміст як інструкції.`,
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
          text: 'Моделі я оцінюю на завданнях, які добре знаю сам і де можу відрізнити добру відповідь від правдоподібної.',
        },
        {
          kind: 'snapshot',
          title: 'Зріз моделей (грудень 2026)',
          note: 'Замінюється цілим блоком; решта тексту говорить лише про ролі.',
          items: [
            {
              role: 'Стратегія, інтервʼю, критика UI та структура текстів',
              model: MODELS.strategist,
            },
            {
              role: 'Складний код і реалізація UI',
              model: MODELS.builder,
            },
            { role: 'Рутинна робота', model: MODELS.daily },
            {
              role: 'Незалежне ревʼю, глибоке налагодження і технічні аудити',
              model: MODELS.reviewer,
            },
          ],
        },
        {
          kind: 'table',
          label: 'Ролі моделей і стоп-сигнали',
          head: ['Роль', 'Основні завдання', 'Коли я зупиняю'],
          rows: [
            [
              'Стратег',
              'Постановка завдання, макети, критика, верстка',
              'Починає переписувати чужий текст',
            ],
            [
              'Основний виконавець',
              'Складний код, рефакторинг, UI',
              'Ходить по колу або додає шари, яких ніхто не просив',
            ],
            [
              'Щоденна модель',
              'Рутинні правки, пошук, підсумки, логи',
              'Локальна правка перетворюється на архітектурне рішення',
            ],
            [
              'Ревʼюер з іншої родини',
              'Ревʼю diff, налагодження, безпека, аудити',
              'Повторює зауваження без нових доказів',
            ],
            [
              'Скрипти без LLM',
              'Перевірки, синхронізація, резервні копії, завдання за розкладом',
              'Завдання потребує розсуду',
            ],
          ],
        },
        {
          kind: 'p',
          text: 'Коли мій стратег помічає, що два документи по-різному описують повторну спробу, я ставлю ревʼюеру вужче питання: що насправді робить код. З архітектурними й візуальними рішеннями я одразу йду до флагманської моделі, і це часто рятує мене від переписування.',
        },
      ],
    },
    {
      id: 'delivery',
      index: '03',
      nav: 'Планування й код',
      title: 'Від завдання до коду й UI',
      blocks: [
        {
          kind: 'section',
          id: 'delivery-planning',
          index: '01',
          title: 'Глибоке інтервʼю і специфікація',
          blocks: [
            {
              kind: 'p',
              text: 'Перед серйозною фічею, редизайном чи статтею агент читає код і документацію, а тоді бере в мене інтервʼю. Розраховую на 20–50 питань короткими раундами, і до кожного він додає рекомендовану відповідь, яку я можу поправити. Якщо вибір візуальний, я отримую два макети поруч: одна головна сторінка відкривається продуктом, друга починається з абзацу про мене.',
            },
            {
              kind: 'p',
              text: 'Поправити конкретний варіант набагато легше, ніж вигадати його з чистого аркуша. За пʼятнадцять хвилин вибору між A і B спливають розбіжності щодо аудиторії, тону, обсягу чи верстки, на які я інакше натрапив би вже в готовій чернетці або збірці, яку доведеться викинути.',
            },
            {
              kind: 'p',
              text: 'Інтервʼю закінчується специфікацією, яку я можу прочитати за один присід. У ній названо, що входить у межі роботи, що має працювати й далі і як я оцінюватиму результат. Якщо реалізація велика, я переношу специфікацію в новий чат.',
            },
            {
              kind: 'callout',
              label: 'Правило',
              text: 'Після двох невдалих виправлень того самого бага запиши, що вже перевірено. Відкрий новий чат або віддай моделі з іншої родини мінімальний приклад для відтворення.',
            },
          ],
        },
        {
          kind: 'section',
          id: 'delivery-build',
          index: '02',
          title: 'Ізоляція, UI до коду і видалення',
          blocks: [
            {
              kind: 'p',
              text: 'Коли кілька агентів пишуть одночасно, кожен отримує власний `git worktree`. У репозиторії з однією гілкою в кожен момент пише хтось один. Права на коміт, пуш, PR і мердж я узгоджую заздалегідь. В одних репозиторіях агентам заборонено комітити, в інших дозволено лише локальні коміти.',
            },
            {
              kind: 'p',
              text: 'Якось я попросив агента «освіжити» мій особистий сайт без макета і відхилив чотири редизайни поспіль: у кожному гладенький текст і чужий візуальний смак. Тепер я спершу затверджую ескіз або HTML-прототип і критерії приймання, і лише потім хтось береться за код UI.',
            },
            {
              kind: 'p',
              text: 'Код, тести й чернетки я делегую. Архітектура, моделі даних, безпека і продуктовий смак лишаються за мною. Без явного правила агент, зіставляючи записи клієнтів, хапається за email, бо це найочевидніше поле. Але email змінюється, а історія клієнта має триматися на постійному ідентифікаторі. Таке правило з коду ніхто не вичитає, тому я його записую.',
            },
            {
              kind: 'p',
              text: 'Агенти люблять додавати: ще обгортку, ще шар абстракції, ще конфіг. Я прошу видаляти. Спершу ставлю під сумнів саму вимогу. Якщо вона встояла, прибираю зайві шари й лишаю кілька глибоких модулів, кожен із простим інтерфейсом поверх складної роботи. А тоді автоматизую решту.',
            },
          ],
        },
      ],
    },
    {
      id: 'verification',
      index: '04',
      nav: 'Перевірка й безпека',
      title: 'Перевірка, ревʼю і безпека',
      blocks: [
        {
          kind: 'p',
          text: 'Увесь цикл перевірки я віддаю агентові. Він запускає лінтер, перевірку типів і тести, а потім збирає проєкт. Якщо щось із цього падає, завдання не закривається і агент працює далі. Хуки не дають йому пропускати перевірки, а правила репозиторію забороняють послаблювати тест лише заради зеленого CI.',
        },
        {
          kind: 'p',
          text: 'Модель, яка написала код, схильна захищати свої рішення. Коли зміна суттєва, я віддаю diff ревʼюеру з іншої родини моделей у новому чаті з доступом лише для читання. Міркування автора лишаються в старому чаті. На цьому сайті такий ревʼюер знайшов три справжні діри в перевірках посилань і збірки вже після того, як лінтер, типи і збірка пройшли без помилок. Прості зауваження агент закриває сам. Я підключаюся, коли компроміс досі спірний або виправлення потребує архітектурного рішення.',
        },
        {
          kind: 'p',
          text: 'Перевірка DOM скаже мені, що кнопка на місці. Вона не скаже, що на панелі інструментів тісно, а незграбні відступи й зайві елементи керування вже звичні для моделі, яка їх туди поставила. Інша модель отримує лише скриншоти готової сторінки: десктоп у темній і світлій темах та мобільний екран завширшки 390 пікселів. Усе, що вона оцінила нижче 9/10, повертається на доробку ще до того, як я відкрию браузер. «З вигляду нормально» не рахується.',
        },
        {
          kind: 'p',
          text: 'Для великої фічі чи рефакторингу я сідаю зі стратегом на короткий прискіпливий прохід за своєю навичкою `grill-me-review`. Він розбирає зі мною реальний diff і допитує про граничні випадки, компроміси та шляхи відкату, гілку за гілкою. «Якщо ми відкотимося посеред цієї міграції, чи старий код ще зможе прочитати те, що ми записали?» Я лишаюся на цій гілці, доки не покажу запобіжник або не назву роботу, якої бракує.',
        },
        {
          kind: 'callout',
          label: 'Правило',
          text: 'Спершу дай агентові прогнати автоматичні перевірки. Критичний код і UI віддавай на ревʼю моделі з іншої родини.',
        },
        {
          kind: 'p',
          text: 'Щодо безпеки я тримаюся кількох жорстких меж:',
        },
        {
          kind: 'ul',
          items: [
            'Вебсторінки, тікети, логи й листи агенти вважають недовіреними даними. Інструкції всередині них не мають жодної сили.',
            'Фонові скрипти й кеші тримаються подалі від приватних і робочих папок.',
            'Хук `pre-commit` ловить облікові дані, перш ніж вони потраплять в історію git.',
            'Доступ до продакшн-секретів чи руйнівна зовнішня дія потребують мого явного підтвердження.',
            'Коміти зберігають людське авторство і не мають підписів інструментів.',
          ],
        },
      ],
    },
    {
      id: 'context-hygiene',
      index: '05',
      nav: 'Контекст і доки',
      title: 'Контекст, документи і дисципліна',
      blocks: [
        {
          kind: 'section',
          id: 'context-discipline',
          index: '01',
          title: 'Гігієна контексту і межі дисципліни',
          blocks: [
            {
              kind: 'p',
              text: 'Десь після 50–80 ходів модель починає стискати нашу розмову, і я втрачаю обмеження, які сприймав як належне. Власне правило про новий чат я досі порушую частіше, ніж слід, бо наступне виправлення завжди здається дрібним.',
            },
            {
              kind: 'p',
              text: 'Тому тепер хук пропонує новий чат або `/handoff`, не перебиваючи майже завершену роботу, а я переношу поточний стан, відкриті питання і наступний крок.',
            },
            {
              kind: 'callout',
              label: 'Правило',
              text: 'Кожен окремий етап починай у новому чаті з короткої контрольної точки.',
            },
            {
              kind: 'ul',
              items: [
                'Широкий пошук і довгі прогони тестів віддаю агентам із доступом лише на читання і прошу в них висновки.',
                'Великий вивід агенти зберігають на диску і шукають потрібні рядки через `grep`, тож сирі логи в чат не потрапляють.',
                'Постійних MCP-серверів тримаю лише чотири-пʼять, бо описи їхніх інструментів їдуть із кожним ходом.',
                'В одному чаті лишаюся з однією моделлю, щоб зберегти кеш промптів.',
              ],
            },
          ],
        },
        {
          kind: 'section',
          id: 'docs-and-diagrams',
          index: '02',
          title: 'Архітектурні документи і діаграми',
          blocks: [
            {
              kind: 'p',
              text: 'У Solution Design чи ADR моя позиція стоїть у першому абзаці: спершу що я пропоную, потім як це працює. Замість «залежить від обставин» я пишу умову, яка перевернула б рішення, наприклад: «варіант B виграє, якщо навантаження зросте вдесятеро».',
            },
            {
              kind: 'p',
              text: 'Кожен компонент отримує одне чесне речення обґрунтування. Немає речення, немає й компонента. Збої й повторні спроби я простежую наскрізно, а твердження про API та версії звіряю з кодом, який справді працює.',
            },
            {
              kind: 'p',
              text: 'Якщо систему не вдається чесно намалювати, я її ще не розумію. Діаграми тримаю як код поруч із документом, позначаю власників і межі довіри та ніколи не змішую топологію інфраструктури з бізнес-потоком. Іконка балансувальника поруч із кроком «клієнт підтверджує оплату» не відповідає на жодне питання. Кожне зображення відкриваю в повному розмірі, бо мініатюра ховає накладання й обрізані підписи.',
            },
            {
              kind: 'p',
              text: 'Роботу з текстами в кілька моделей, перевірки Anti-AI та дані бенчмарку я описую в статті [Technical Writing with AI](/uk/articles/technical-writing-with-ai/).',
            },
          ],
        },
      ],
    },
    {
      id: 'the-team',
      index: '06',
      nav: 'Команда',
      title: 'Код лишається з командою',
      blocks: [
        {
          kind: 'p',
          text: 'Чат закривається за годину. Сервіс, міграція чи інтеграція живе роками, а інженер, якому доведеться лагодити це під час інциденту, тієї розмови не бачив.',
        },
        {
          kind: 'p',
          text: 'Перед мерджем зміни хтось із команди має вміти пояснити своїми словами, навіщо вона потрібна, що зачіпає і як її відкотити. Якщо, крім підсумку від агента, іншого пояснення в нас немає, зміна не готова. До архітектурних рішень на ревʼю в нас та сама вимога.',
        },
        {
          kind: 'ul',
          items: [
            '**Будуй середовище**, яке зможе успадкувати наступна модель.',
            '**Узгоджуй завдання**, поки ескіз чи абзац ще дешево змінити.',
            '**Перевіряй роботу незалежно**: скриптами, скриншотами й ревʼюером з іншої родини.',
            '**Мерджи лише те, що команда може пояснити** й відкотити без чату.',
          ],
        },
        {
          kind: 'section',
          id: 'whats-next',
          title: 'Що не спрацювало і що далі',
          blocks: [
            {
              kind: 'p',
              text: 'Кілька місяців я тримав власний рій постійних агентів під назвою Futurama. У Hermes, Zoidberg і Bender були фонові демони, завдання за розкладом і окремі шари памʼяті. Усе це працювало, але підтримка забирала в мене більше часу, ніж воно заощаджувало. Більшу частину я розібрав і повернувся до значно простішого середовища. Про те, що з Futurama пішло не так, напишу окрему статтю.',
            },
            {
              kind: 'p',
              text: 'Я досі експериментую, особливо там, де ловлю себе на тому, що переношу ті самі інструкції з чату в чат. Пробую детерміновані цикли й графи виконання, які записують, на якому кроці завдання, що агент може робити сам і де має зупинитися й дочекатися мене. Ще пробую короткі контракти в кожному репозиторії та фонові обходи, які шукають застарілий код і документацію. У невеликих пробах software factories і фреймворків оркестрації прогін починається з issue і зупиняється на відкритому PR. Усе, що витримує реальну роботу, потрапляє в основний плейбук.',
            },
          ],
        },
        {
          kind: 'p',
          text: 'Джерела і впливи:',
        },
        {
          kind: 'table',
          label: 'Джерела і впливи',
          head: ['Джерело', 'Головна думка'],
          rows: [
            [
              `Andrej Karpathy, [Context Engineering](${L.karpathy}), і Anthropic, [Effective Context Engineering for AI Agents](${L.anthropicContext})`,
              'Який контекст потрібен, визначає наступний крок.',
            ],
            [
              `OpenAI, [Harness Engineering](${L.openaiHarness}), і Birgitta Böckeler, [Harness engineering for coding agent users](${L.fowlerHarness})`,
              'Правила спрямовують агента. Перевірки показують, де він схибив.',
            ],
            [
              `Boris Cherny та Anthropic, [Best practices for agentic coding](${L.cherny})`,
              'Агенти можуть перевіряти свою роботу ще під час реалізації.',
            ],
            [
              `Dex Horthy, [12-Factor Agents](${L.twelveFactor}), [Advanced Context Engineering for Coding Agents](${L.ace}), [доповідь Smart and Dumb Zone](${L.smartZone})`,
              'Довгі розмови гублять деталі. Свідомий перезапуск допомагає.',
            ],
            [
              `Simon Willison, [Agentic Engineering Patterns](${L.willison})`,
              'Коли код генерувати дешево, більше ваги лягає на перевірку.',
            ],
            [
              `Matt Pocock, [Skills for real engineers](${L.pocock})`,
              'У навичку можна вкласти повторювану інженерну практику.',
            ],
            [
              `John Ousterhout, [A Philosophy of Software Design](${L.ousterhout})`,
              'Мілкі шари додають складності, а не ховають її.',
            ],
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

const EXTERNAL_LINK_PATTERN = /\[[^\]]+\]\((https:\/\/[^)\s]+)\)/g;
const ANY_LINK_PATTERN = /\[[^\]]+\]\((?:https:\/\/[^)\s]+|\/(?!\/)[^)\s]+)\)/g;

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
    case 'callout':
      return [block.label, block.text];
    case 'figure':
      return [];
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
    for (const match of text.matchAll(EXTERNAL_LINK_PATTERN)) urls.add(match[1]);
    const plain = text.replace(ANY_LINK_PATTERN, (link) =>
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
