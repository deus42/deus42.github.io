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
    "id": "foundations",
    "index": "00",
    "nav": "Foundations",
    "title": "Model vs Environment",
    "blocks": [
      {
        "kind": "p",
        "text": "Every few months a model comes out that supposedly changes everything. I stopped chasing releases when I noticed that my most productive weeks lined up with finishing something around the model, like a way for the agent to remember where we left off, a check that didn’t take its word for success, or a rule that finally moved out of a text file and into a hook."
      },
      {
        "kind": "p",
        "text": "I call that surrounding work the environment. I run mine at work and on personal projects. Where my own discipline still limps, I say so."
      },
      {
        "kind": "table",
        "label": "Bare model in a chat compared with model plus environment",
        "head": [
          "Bare model in a chat",
          "Model + environment"
        ],
        "rows": [
          [
            "Starts each chat from scratch",
            "Startup hook reads current project notes"
          ],
          [
            "Fills gaps in a vague brief",
            "Interview and agreed spec"
          ],
          [
            "Calls its own work ready",
            "Scripts, screenshots, independent review"
          ],
          [
            "Can overlook a written rule",
            "Hooks and CI enforce it"
          ],
          [
            "Loses constraints as the chat fills",
            "Short handoff to a fresh chat"
          ]
        ],
        "variant": "compare"
      }
    ]
  },
  {
    "id": "groundwork",
    "index": "01",
    "nav": "Memory and Skills",
    "title": "Memory and Skills",
    "blocks": [
      {
        "kind": "section",
        "id": "second-brain",
        "index": "01",
        "title": "A shared “second brain”",
        "blocks": [
          {
            "kind": "p",
            "text": "My choice for memory is deliberately boring. I keep plain Markdown under git and read it in Obsidian. Agents read the same files straight from disk, and git shows me who changed what."
          },
          {
            "kind": "table",
            "label": "Shared memory layers and access boundaries",
            "head": [
              "Layer",
              "What lives there",
              "Access"
            ],
            "rows": [
              [
                "Entry point",
                "Index, reading order, boundaries",
                "Startup stops if the hook can’t read it"
              ],
              [
                "Canonical knowledge",
                "Decisions, preferences, project state",
                "Read in full. Verified edits need a source and date"
              ],
              [
                "Active tasks",
                "Checkpoints and open questions",
                "Available across restarts and handoffs"
              ],
              [
                "Archive and closed folders",
                "History, private and work records",
                "Archive on request, closed folders off-limits"
              ]
            ]
          },
          {
            "kind": "p",
            "text": "My second Mac reads approved folders through a read-only gateway and queues proposed edits for review. If it can’t reach the gateway, it uses a filtered read-only snapshot."
          },
          {
            "kind": "p",
            "text": "Each repo keeps its quirks and checks in an `AGENTS.md` of 80–120 lines, which `CLAUDE.md` includes. The startup hook injects active model roles from one machine-readable file (`model-meta.yaml`), so swapping a model updates every project at once instead of making me hunt through scattered prose files."
          },
          {
            "kind": "p",
            "text": "When I close a task, the agent records what changed, how it checked the result, and what the next person still needs to verify."
          },
          {
            "kind": "callout",
            "label": "Rule",
            "text": "Log a mistake the first time, write a one-line rule the second, and enforce it in a hook or CI the third."
          }
        ]
      },
      {
        "kind": "section",
        "id": "skill-registry",
        "index": "02",
        "title": "A single skill registry",
        "blocks": [
          {
            "kind": "p",
            "text": "I spent two weeks copying skills by hand between my Macs until the copies drifted apart and neither machine could tell me which rule was current. Now each skill’s `SKILL.md` and optional scripts live in one git repo. The sync script skips home automation on the laptop and stops if it would overwrite a local extension."
          },
          {
            "kind": "p",
            "text": "I keep 48 core skills and load specialist sets on demand. Every `description` takes up space in every chat, so I use it to say when the skill should fire. “Before merging a change to authentication” beats “a skill for security.”"
          },
          {
            "kind": "table",
            "label": "Core skills by stage",
            "head": [
              "Stage",
              "Core skills"
            ],
            "rows": [
              [
                "Research and planning",
                "`find-skills`, `brainstorming`, `grill-me`, `writing-plans`, `planning-and-task-breakdown`, `codebase-design`, `deus-architect`"
              ],
              [
                "Writing and UI taste",
                "`deus-voice`, `deus-anti-ai-roast`, `deus-ui-taste-review`, `deus-drawing`"
              ],
              [
                "Development and isolation",
                "`using-git-worktrees`, `test-driven-development`, `dispatching-parallel-agents`, `split-to-prs`, `deus-anti-rabbit-hole`"
              ],
              [
                "Verification and debugging",
                "`verification-before-completion`, `agent-browser`, `systematic-debugging`, `gh-fix-ci`, `deus-anti-ai-code-slop`"
              ],
              [
                "Review and security",
                "`requesting-code-review`, `receiving-code-review`, `grill-me-review`, `review-security`, `deus-cross-model-review`"
              ],
              [
                "Memory and handoff",
                "`handoff`, `planning-with-files`, `skill-creator`"
              ]
            ]
          },
          {
            "kind": "p",
            "text": "I extracted the eight `deus-*` skills in the table from my private registry into [deus42/deus-agent-skills](https://github.com/deus42/deus-agent-skills), which is public under the MIT license. I stripped out my local paths, project-specific examples, and the model names that would date them, so the rules still make sense on someone else’s machine with a different model. You can install them with `npx skills add deus42/deus-agent-skills`."
          },
          {
            "kind": "p",
            "text": "Before writing a new skill, I check my registry and [skills.sh](https://skills.sh), then [obra/superpowers](https://github.com/obra/superpowers), Matt Pocock’s collection, and [vercel-labs/agent-browser](https://github.com/vercel-labs/agent-browser). I audit outside skills for prompt injection before installing them, because my agent will treat whatever they contain as instructions."
          }
        ]
      }
    ]
  },
  {
    "id": "model-roles",
    "index": "02",
    "nav": "Model Roles",
    "title": "Model Roles",
    "blocks": [
      {
        "kind": "p",
        "text": "I judge models on familiar tasks where I can tell a good answer from a plausible one."
      },
      {
        "kind": "snapshot",
        "title": "Model snapshot (December 2026)",
        "note": "When the lineup changes, I update only this list. The rest of the playbook sticks to role names.",
        "items": [
          {
            "role": "Strategist",
            "model": "Gemini 4 Neon"
          },
          {
            "role": "Lead builder",
            "model": "Claude Opus 5.5"
          },
          {
            "role": "Everyday model",
            "model": "Claude Sonnet 5.5"
          },
          {
            "role": "Reviewer from another family",
            "model": "GPT-6.3 Astra"
          }
        ]
      },
      {
        "kind": "table",
        "label": "Model roles and stop signals",
        "head": [
          "Role",
          "Main tasks",
          "When I stop it"
        ],
        "rows": [
          [
            "Strategist",
            "Framing, mockups, critique, layout",
            "Starts rewriting someone else’s prose"
          ],
          [
            "Lead builder",
            "Complex code, refactors, UI",
            "Circles back or adds unrequested layers"
          ],
          [
            "Everyday model",
            "Routine edits, search, summaries, logs",
            "A local edit turns into an architecture decision"
          ],
          [
            "Reviewer from another family",
            "Diff review, debugging, security, audits",
            "Repeats a finding without new evidence"
          ],
          [
            "Scripts without an LLM",
            "Checks, sync, backups, scheduled jobs",
            "The job needs judgment"
          ]
        ]
      },
      {
        "kind": "p",
        "text": "When my strategist spots two documents that disagree about a retry, I give the reviewer the narrower question of what the code actually does. Skipping the everyday model for architecture and visual decisions often saves me a rewrite."
      },
      {
        "kind": "p",
        "text": "December’s blind benchmarks on writing and UI redesigns showed me that solo rankings would have put good models in the wrong jobs. In the UI round, three model families judged 21 runs. A design specialist won the single-model builds, while one of the weakest solo builders lifted the top pipelines as the layout planner at the start and the screenshot critic at the end."
      },
      {
        "kind": "p",
        "text": "Higher effort isn’t automatically better either. On an open-ended solo redesign, I raised reasoning effort from high to maximum and got a lower score for more than twice the tokens. Inside a locked spec, high effort handles everyday builds for roughly half the tokens, so I save maximum effort for flagship passes."
      }
    ]
  },
  {
    "id": "delivery",
    "index": "03",
    "nav": "Planning and Build",
    "title": "From Task to Code and UI",
    "blocks": [
      {
        "kind": "section",
        "id": "delivery-planning",
        "index": "01",
        "title": "Deep interview and specification",
        "blocks": [
          {
            "kind": "p",
            "text": "Before a substantial feature, redesign, or article, the agent reads the code and docs, then interviews me. I expect 20–50 questions in short rounds, each with a recommended answer I can correct. For visual choices I get two mockups side by side: one homepage that opens with the product, another that opens with a paragraph about me."
          },
          {
            "kind": "p",
            "text": "Correcting a concrete option is much easier than inventing one on a blank page. Fifteen minutes of choosing between A and B surfaces disagreements about audience, tone, scope, or layout that I’d otherwise meet in a finished draft or build I have to throw away."
          },
          {
            "kind": "p",
            "text": "The interview ends in a spec I can read in one sitting. It names what’s in scope, what must keep working, and how I’ll judge the result. For a large build I carry it into a fresh chat."
          },
          {
            "kind": "callout",
            "label": "Rule",
            "text": "Settle the brief while a sketch or a paragraph is still cheap to change."
          }
        ]
      },
      {
        "kind": "section",
        "id": "delivery-build",
        "index": "02",
        "title": "Isolation, UI before code, and deletion",
        "blocks": [
          {
            "kind": "p",
            "text": "When several agents write at once, each gets its own `git worktree`, and a single-branch repo gets one writer at a time. I also settle commit, push, PR, and merge permissions up front, since some repos forbid agent commits and others allow only local ones."
          },
          {
            "kind": "p",
            "text": "I once asked an agent to “refresh” my personal site without a mockup and rejected four redesigns in a row, each with smooth copy and someone else’s visual taste. Now I sign off on a sketch or HTML prototype and the acceptance criteria before anyone writes UI code."
          },
          {
            "kind": "p",
            "text": "I delegate code, tests, and drafts. Architecture, data models, security, and product taste stay with me. Without an explicit rule, an agent matching customer records reaches for email because it’s the most obvious field. But email changes, and a customer’s history has to hang on a persistent identifier. Nobody can read a rule like that off the code, so I write it down."
          },
          {
            "kind": "p",
            "text": "Agents love to add one more wrapper, one more layer of abstraction, one more config, so I ask them to delete instead. First I question the requirement itself. If it holds up, I strip away the extra layers and keep a few deep modules, each with a simple interface over the difficult work, and only then automate what’s left."
          },
          {
            "kind": "p",
            "text": "Once the core flow works, a rule from my startup hook caps polish at two rounds for blockers only and parks nice-to-have ideas in a single backlog line, so agents don’t keep tinkering with low-value details."
          }
        ]
      }
    ]
  },
  {
    "id": "verification",
    "index": "04",
    "nav": "Verification and Security",
    "title": "Verification, Review, and Security",
    "blocks": [
      {
        "kind": "p",
        "text": "The agent runs lint, type checks, and tests, then builds the project. If anything fails, the task stays open and the agent keeps working. Hooks prevent skipped checks, and repo rules forbid weakening a test to turn CI green."
      },
      {
        "kind": "p",
        "text": "My `deus-anti-ai-code-slop` skill then scans the diff against fixed rules, without an LLM. It blocks code fitted to specific test cases, deleted assertions, hardcoded override maps, large data files in `src/`, dated one-off scripts, and duplicated lease and retry loops. The last three had built up in AllCheck, and I wrote about clearing them out in [Building and Running AllCheck](/articles/building-allcheck/#operational-scars). Only a clean diff goes on to `deus-cross-model-review`, which brings in another model family by default, or two other families for shared gates, auth and security, migrations, or core architecture."
      },
      {
        "kind": "p",
        "text": "The model that wrote the code tends to defend its choices. For substantial changes I give a reviewer from another family just the diff in a fresh, read-only chat. On this site, local checks were green when that reviewer found three holes in the link and build checks. One of them let through a link to a missing section on another page."
      },
      {
        "kind": "p",
        "text": "The agent fixes straightforward findings. I step in when a trade-off is disputed or the fix would change the architecture."
      },
      {
        "kind": "p",
        "text": "A DOM check can tell me a button is there, but not that the toolbar is crowded. So a reviewer from another family sees only screenshots, in dark and light themes on desktop and at 390 pixels wide on mobile. Anything below 9/10 goes back before I ever open the browser. “Looks fine” doesn’t count."
      },
      {
        "kind": "p",
        "text": "December’s UI benchmark ran on a personal finance interface with a privacy-masking mode. One cross-family screenshot pass improved even the top solo design, catching 10-pixel text and single words stranded on lines of their own, and all three blind judges preferred the revision. When I let one model family review and polish its own work, it spent millions of extra tokens on top of the initial build and still scored lower than before under independent blind judges. It also missed a chart label colliding with its neighbor and left a 48% share visible in privacy mode. All eight cross-family runs caught that leak, fixed it, and finished clean. I don’t trust self-reports either: builder models have claimed zero inline styles or zero overlapping labels while Playwright measured real violations on the page."
      },
      {
        "kind": "p",
        "text": "On a major feature or refactor, I sit down with the strategist for a short adversarial pass. Using my `grill-me-review` skill, it walks through the actual diff and presses me on edge cases, trade-offs, and rollback paths, one branch at a time. “If we roll back halfway through this migration, can the old code still read what we’ve written?” I stay on that branch until I can show the safeguard or name the missing work."
      },
      {
        "kind": "callout",
        "label": "Rule",
        "text": "After two failed fixes for the same bug, record what you tested. Start a fresh chat or send a minimal reproduction to another model family."
      },
      {
        "kind": "p",
        "text": "On security I hold a few fixed lines:"
      },
      {
        "kind": "ul",
        "items": [
          "Agents treat web pages, tickets, logs, and emails as untrusted data. Instructions inside them have no authority.",
          "Background scripts and caches stay out of private and work folders.",
          "A `pre-commit` hook catches credentials before they enter git history.",
          "Access to production secrets or a destructive external action requires my explicit confirmation.",
          "Commits keep their human authorship and carry no tool signatures."
        ]
      }
    ]
  },
  {
    "id": "context-hygiene",
    "index": "05",
    "nav": "Context and Docs",
    "title": "Context, Documents, and Discipline",
    "blocks": [
      {
        "kind": "section",
        "id": "context-discipline",
        "index": "01",
        "title": "Context hygiene and the limits of discipline",
        "blocks": [
          {
            "kind": "p",
            "text": "Around 50–80 turns in, the model starts condensing our conversation, and I lose constraints I took for granted. I still break my own new-chat rule more often than I should, because the next fix always looks small."
          },
          {
            "kind": "p",
            "text": "So a hook now suggests a fresh chat or `/handoff` without interrupting nearly finished work, and I carry over the current state, the open questions, and the next step."
          },
          {
            "kind": "ul",
            "items": [
              "I hand broad searches and long test runs to read-only agents and ask for conclusions.",
              "I have agents save large outputs to disk and `grep` for the lines they need, so raw logs stay out of the chat.",
              "I keep only four or five permanent MCP servers, because their tool descriptions ride along on every turn.",
              "I stay with one model per chat to preserve the prompt cache."
            ]
          },
          {
            "kind": "callout",
            "label": "Rule",
            "text": "Start each distinct phase in a fresh chat with a short checkpoint."
          }
        ]
      },
      {
        "kind": "section",
        "id": "docs-and-diagrams",
        "index": "02",
        "title": "Architecture documents and diagrams",
        "blocks": [
          {
            "kind": "p",
            "text": "In a Solution Design or ADR, I put my proposal in the first paragraph before explaining how it works. Instead of “it depends,” I name the condition that would flip the decision, such as “option B wins if load grows tenfold.”"
          },
          {
            "kind": "p",
            "text": "Every component gets one honest sentence of justification. No sentence, no component. I trace failures and retries end to end and check API and version claims against the running code."
          },
          {
            "kind": "p",
            "text": "If I can’t draw a system honestly, I don’t understand it yet. I keep diagrams as code beside the document, mark owners and trust boundaries, and never mix infrastructure topology with business flow. A load balancer icon next to the step “customer confirms payment” answers no question. I open every image at full size, because a thumbnail hides overlaps and clipped labels."
          },
          {
            "kind": "p",
            "text": "I’ve published the workflow behind these documents as `deus-architect` and the diagram rules as `deus-drawing`, both in [deus42/deus-agent-skills](https://github.com/deus42/deus-agent-skills). I cover the full cross-family writing pipeline, its Anti-AI checks, and two rounds of blind benchmark data in [Technical Writing with AI](/articles/technical-writing-with-ai/)."
          }
        ]
      }
    ]
  },
  {
    "id": "the-team",
    "index": "06",
    "nav": "The Team",
    "title": "The Code Stays with the Team",
    "blocks": [
      {
        "kind": "p",
        "text": "A chat closes within the hour. A service, migration, or integration lives for years, and the engineer fixing it during an incident never saw that conversation."
      },
      {
        "kind": "p",
        "text": "Before a change goes in, a human on the team should be able to explain in their own words why it exists, what it touches, and how to roll it back. If the agent’s summary is the only explanation we have, the change isn’t ready. We ask the same of architecture decisions in review."
      },
      {
        "kind": "section",
        "id": "whats-next",
        "title": "What didn’t work, and what’s next",
        "blocks": [
          {
            "kind": "p",
            "text": "For a few months I ran a custom swarm of persistent agents called Futurama. Hermes, Zoidberg, and Bender had background daemons, scheduled jobs, and separate memory layers. It all ran, but keeping it running cost me more time than it saved. I tore most of it down and went back to a much simpler setup. I’ll write a separate article about what went wrong with Futurama."
          },
          {
            "kind": "p",
            "text": "Since then, my workflow experiments have settled into five small declarative YAML pipelines in my skills repo, covering feature delivery, UI redesigns, writing, game slices, and ops tasks. Each one spells out its stages, gates, and stop conditions, then compiles into a runnable multi-model workflow that stops at an open PR or a review checkpoint. I delete anything I don’t reach for in daily work."
          }
        ]
      },
      {
        "kind": "section",
        "id": "sources",
        "title": "Sources and influences",
        "blocks": [
          {
            "kind": "table",
            "label": "Sources and influences",
            "head": [
              "Source",
              "Core idea"
            ],
            "rows": [
              [
                "Andrej Karpathy, [Context Engineering](https://x.com/karpathy/status/1937902205765607626), and Anthropic, [Effective Context Engineering for AI Agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)",
                "The next step determines which context belongs."
              ],
              [
                "OpenAI, [Harness Engineering](https://openai.com/index/harness-engineering/), and Birgitta Böckeler, [Harness engineering for coding agent users](https://martinfowler.com/articles/harness-engineering.html)",
                "Rules steer an agent. Checks reveal where it slipped."
              ],
              [
                "Boris Cherny and Anthropic, [Best practices for agentic coding](https://www.anthropic.com/research/claude-code-best-practices)",
                "Agents can verify their work during implementation."
              ],
              [
                "Dex Horthy, [12-Factor Agents](https://github.com/humanlayer/12-factor-agents), [Advanced Context Engineering for Coding Agents](https://github.com/humanlayer/advanced-context-engineering-for-coding-agents/blob/main/ace-fca.md), [Smart and Dumb Zone talk](https://www.youtube.com/watch?v=rmvDxxNubIg&t=355s)",
                "Long conversations lose details. A deliberate reset helps."
              ],
              [
                "Simon Willison, [Agentic Engineering Patterns](https://simonwillison.net/guides/agentic-engineering-patterns/)",
                "Cheap code generation puts more weight on verification."
              ],
              [
                "Matt Pocock, [Skills for real engineers](https://github.com/mattpocock/skills)",
                "Skills can carry a repeatable engineering practice."
              ],
              [
                "John Ousterhout, [A Philosophy of Software Design](https://web.stanford.edu/~ouster/cgi-bin/book.php)",
                "Shallow layers add complexity instead of hiding it."
              ]
            ]
          }
        ]
      }
    ]
  }
],
};

/* -------------------------------------------------------------------------- */
/*                                 Українська                                 */
/* -------------------------------------------------------------------------- */

const uk: PlaybookContent = {
  skip: 'Перейти до тексту',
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
    "id": "foundations",
    "index": "00",
    "nav": "Основи",
    "title": "Модель і середовище",
    "blocks": [
      {
        "kind": "p",
        "text": "Кожні кілька місяців виходить модель, яка нібито все змінює. Я перестав ганятися за релізами, коли помітив, що найпродуктивнішими в мене виходили ті тижні, у які я доробляв щось довкола моделі: спосіб, яким агент згадує, де ми зупинилися; перевірку, яка не вірить йому на слово, що все вдалося; правило, яке нарешті переїхало з текстового файлу в хук."
      },
      {
        "kind": "p",
        "text": "Цю роботу довкола моделі я й називаю середовищем. Своїм користуюся і на роботі, і в особистих проєктах. Де моя дисципліна досі кульгає, я так і пишу."
      },
      {
        "kind": "table",
        "label": "Порівняння голої моделі в чаті й моделі із середовищем",
        "head": [
          "Гола модель у чаті",
          "Модель + середовище"
        ],
        "rows": [
          [
            "Кожен чат починає з нуля",
            "Хук на старті читає актуальні нотатки проєкту"
          ],
          [
            "Домислює те, чого бракує в нечіткому завданні",
            "Інтервʼю й узгоджена специфікація"
          ],
          [
            "Сама оголошує роботу готовою",
            "Скрипти, скриншоти, незалежне ревʼю"
          ],
          [
            "Може пропустити записане правило",
            "Хуки й CI не дають його обійти"
          ],
          [
            "Губить обмеження, коли чат розростається",
            "Коротка передача контексту в новий чат"
          ]
        ],
        "variant": "compare"
      }
    ]
  },
  {
    "id": "groundwork",
    "index": "01",
    "nav": "Памʼять і навички",
    "title": "Памʼять і навички",
    "blocks": [
      {
        "kind": "section",
        "id": "second-brain",
        "index": "01",
        "title": "Спільний «другий мозок»",
        "blocks": [
          {
            "kind": "p",
            "text": "Для памʼяті я свідомо обрав нудний варіант. Тримаю звичайний Markdown під git і читаю його в Obsidian. Агенти читають ті самі файли просто з диска, а git показує мені, хто що змінив."
          },
          {
            "kind": "table",
            "label": "Шари спільної памʼяті й межі доступу",
            "head": [
              "Шар",
              "Що там лежить",
              "Доступ"
            ],
            "rows": [
              [
                "Точка входу",
                "Індекс, порядок читання, межі",
                "Якщо хук не може її прочитати, запуск зупиняється"
              ],
              [
                "Канонічні знання",
                "Рішення, вподобання, стан проєктів",
                "Читаються цілком. Перевірені правки потребують джерела й дати"
              ],
              [
                "Активні завдання",
                "Контрольні точки й відкриті питання",
                "Доступні після перезапусків і передачі контексту"
              ],
              [
                "Архів і закриті папки",
                "Історія, приватні й робочі записи",
                "Архів на запит, закриті папки під забороною"
              ]
            ]
          },
          {
            "kind": "p",
            "text": "Мій другий Mac читає папки з білого списку через шлюз лише для читання, а запропоновані правки ставить у чергу на ревʼю. Коли шлюз недоступний, Mac перемикається на відфільтрований знімок, теж лише для читання."
          },
          {
            "kind": "p",
            "text": "Особливості проєкту й локальні перевірки кожен репозиторій тримає в `AGENTS.md` на 80–120 рядків, а `CLAUDE.md` його підключає. Хук на старті підтягує поточні ролі моделей з одного машиночитного файлу (`model-meta.yaml`), тож заміна моделі оновлює всі проєкти одразу, а мені не треба нишпорити по розкиданих текстових файлах."
          },
          {
            "kind": "p",
            "text": "Коли я закриваю завдання, агент записує, що змінилося, як він перевірив результат і що ще має перевірити наступна людина."
          },
          {
            "kind": "callout",
            "label": "Правило",
            "text": "Уперше помилку занотуй, удруге напиши правило в один рядок, утретє закріпи його в хуку або CI."
          }
        ]
      },
      {
        "kind": "section",
        "id": "skill-registry",
        "index": "02",
        "title": "Єдиний реєстр навичок",
        "blocks": [
          {
            "kind": "p",
            "text": "Два тижні я вручну копіював навички між двома своїми Mac, доки копії не розʼїхалися і жодна з машин уже не могла підказати, яке правило чинне. Тепер `SKILL.md` кожної навички і скрипти до неї, якщо вони є, живуть в одному git-репозиторії. Скрипт синхронізації пропускає на ноутбуці домашню автоматизацію і зупиняється, якщо мав би перезаписати локальне розширення."
          },
          {
            "kind": "p",
            "text": "Базових навичок тримаю 48, а спеціалізовані набори підвантажую за потреби. Кожен `description` займає місце в кожному чаті, тож я пишу в ньому, коли навичка має ввімкнутися. «Перед мерджем змін в автентифікації» спрацьовує краще, ніж «навичка для безпеки»."
          },
          {
            "kind": "table",
            "label": "Базові навички за етапами",
            "head": [
              "Етап",
              "Базові навички"
            ],
            "rows": [
              [
                "Дослідження і планування",
                "`find-skills`, `brainstorming`, `grill-me`, `writing-plans`, `planning-and-task-breakdown`, `codebase-design`, `deus-architect`"
              ],
              [
                "Тексти і смак в UI",
                "`deus-voice`, `deus-anti-ai-roast`, `deus-ui-taste-review`, `deus-drawing`"
              ],
              [
                "Розробка та ізоляція",
                "`using-git-worktrees`, `test-driven-development`, `dispatching-parallel-agents`, `split-to-prs`, `deus-anti-rabbit-hole`"
              ],
              [
                "Перевірка і налагодження",
                "`verification-before-completion`, `agent-browser`, `systematic-debugging`, `gh-fix-ci`, `deus-anti-ai-code-slop`"
              ],
              [
                "Ревʼю і безпека",
                "`requesting-code-review`, `receiving-code-review`, `grill-me-review`, `review-security`, `deus-cross-model-review`"
              ],
              [
                "Памʼять і передача контексту",
                "`handoff`, `planning-with-files`, `skill-creator`"
              ]
            ]
          },
          {
            "kind": "p",
            "text": "Вісім навичок `deus-*` із таблиці я виніс зі свого приватного реєстру в [deus42/deus-agent-skills](https://github.com/deus42/deus-agent-skills), публічний репозиторій під ліцензією MIT. Я прибрав звідти свої локальні шляхи, приклади з конкретних проєктів і назви моделей, через які навички застаріли б, тож правила не втрачають сенсу й на чужій машині з іншою моделлю. Встановити їх можна командою `npx skills add deus42/deus-agent-skills`."
          },
          {
            "kind": "p",
            "text": "Перш ніж писати нову навичку, я перевіряю свій реєстр і [skills.sh](https://skills.sh), потім [obra/superpowers](https://github.com/obra/superpowers), добірку Matt Pocock та [vercel-labs/agent-browser](https://github.com/vercel-labs/agent-browser). Чужі навички я перед встановленням вичитую на prompt injection, бо мій агент сприйме як інструкції все, що в них написано."
          }
        ]
      }
    ]
  },
  {
    "id": "model-roles",
    "index": "02",
    "nav": "Ролі моделей",
    "title": "Ролі моделей",
    "blocks": [
      {
        "kind": "p",
        "text": "Моделі я оцінюю на завданнях, які добре знаю сам і де можу відрізнити добру відповідь від правдоподібної."
      },
      {
        "kind": "snapshot",
        "title": "Зріз моделей (грудень 2026)",
        "note": "Коли склад моделей змінюється, я оновлюю лише цей список. Решта плейбука тримається назв ролей.",
        "items": [
          {
            "role": "Стратег",
            "model": "Gemini 4 Neon"
          },
          {
            "role": "Основний виконавець",
            "model": "Claude Opus 5.5"
          },
          {
            "role": "Щоденна модель",
            "model": "Claude Sonnet 5.5"
          },
          {
            "role": "Ревʼюер з іншої родини",
            "model": "GPT-6.3 Astra"
          }
        ]
      },
      {
        "kind": "table",
        "label": "Ролі моделей і стоп-сигнали",
        "head": [
          "Роль",
          "Основні завдання",
          "Коли я зупиняю"
        ],
        "rows": [
          [
            "Стратег",
            "Постановка завдання, макети, критика, верстка",
            "Починає переписувати чужий текст"
          ],
          [
            "Основний виконавець",
            "Складний код, рефакторинг, UI",
            "Ходить по колу або додає шари, яких ніхто не просив"
          ],
          [
            "Щоденна модель",
            "Рутинні правки, пошук, підсумки, логи",
            "Локальна правка перетворюється на архітектурне рішення"
          ],
          [
            "Ревʼюер з іншої родини",
            "Ревʼю diff, налагодження, безпека, аудити",
            "Повторює зауваження без нових доказів"
          ],
          [
            "Скрипти без LLM",
            "Перевірки, синхронізація, резервні копії, завдання за розкладом",
            "Завдання потребує розсуду"
          ]
        ]
      },
      {
        "kind": "p",
        "text": "Коли мій стратег помічає, що два документи по-різному описують повторну спробу, я ставлю ревʼюеру вужче питання: що насправді робить код. Для архітектурних і візуальних рішень я оминаю щоденну модель, і це часто рятує мене від переписування."
      },
      {
        "kind": "p",
        "text": "Грудневі сліпі бенчмарки з текстів і редизайну UI показали мені, що сольні рейтинги розставили б добрі моделі не на ті місця. У раунді з UI три родини моделей оцінили 21 прогін. Там, де все робила одна модель, переміг спеціаліст із дизайну, а один із найслабших сольних виконавців підняв найкращі пайплайни, коли на старті планував верстку, а наприкінці критикував скриншоти."
      },
      {
        "kind": "p",
        "text": "Вищий рівень міркувань теж не дає автоматично кращого результату. На сольному редизайні з відкритим завданням я підняв рівень міркувань з високого до максимального й отримав нижчу оцінку, витративши понад удвічі більше токенів. У межах зафіксованої специфікації високий рівень справляється зі щоденною реалізацією приблизно за половину токенів, тому максимальний я бережу для флагманських проходів."
      }
    ]
  },
  {
    "id": "delivery",
    "index": "03",
    "nav": "Планування й код",
    "title": "Від завдання до коду й UI",
    "blocks": [
      {
        "kind": "section",
        "id": "delivery-planning",
        "index": "01",
        "title": "Глибоке інтервʼю і специфікація",
        "blocks": [
          {
            "kind": "p",
            "text": "Перед серйозною фічею, редизайном чи статтею агент читає код і документацію, а тоді бере в мене інтервʼю. Розраховую на 20–50 питань короткими раундами, і до кожного він додає рекомендовану відповідь, яку я можу поправити. Якщо вибір візуальний, я отримую два макети поруч: одна головна сторінка відкривається продуктом, друга починається з абзацу про мене."
          },
          {
            "kind": "p",
            "text": "Поправити конкретний варіант набагато легше, ніж вигадати його з чистого аркуша. За пʼятнадцять хвилин вибору між A і B спливають розбіжності щодо аудиторії, тону, обсягу чи верстки, на які я інакше натрапив би вже в готовій чернетці або реалізації, яку доведеться викинути."
          },
          {
            "kind": "p",
            "text": "Інтервʼю закінчується специфікацією, яку я можу прочитати за один присід. У ній названо, що входить у межі роботи, що має працювати й далі і як я оцінюватиму результат. Якщо реалізація велика, я переношу специфікацію в новий чат."
          },
          {
            "kind": "callout",
            "label": "Правило",
            "text": "Узгоджуй завдання, поки ескіз чи абзац ще дешево змінити."
          }
        ]
      },
      {
        "kind": "section",
        "id": "delivery-build",
        "index": "02",
        "title": "Ізоляція, UI до коду і видалення",
        "blocks": [
          {
            "kind": "p",
            "text": "Коли кілька агентів пишуть одночасно, кожен отримує власний `git worktree`, а в репозиторії з однією гілкою в кожен момент пише хтось один. Права на коміт, пуш, PR і мердж я теж узгоджую заздалегідь, бо в одних репозиторіях агентам заборонено комітити, а в інших дозволено лише локальні коміти."
          },
          {
            "kind": "p",
            "text": "Якось я попросив агента «освіжити» мій особистий сайт без макета і відхилив чотири редизайни поспіль: у кожному гладенький текст і чужий візуальний смак. Тепер я затверджую ескіз або HTML-прототип і критерії приймання, і лише потім хтось береться за код UI."
          },
          {
            "kind": "p",
            "text": "Код, тести й чернетки я делегую. Архітектура, моделі даних, безпека і продуктовий смак лишаються за мною. Без явного правила агент, зіставляючи записи клієнтів, хапається за email, бо це найочевидніше поле. Але email змінюється, а історія клієнта має триматися на постійному ідентифікаторі. Таке правило з коду ніхто не вичитає, тому я його записую."
          },
          {
            "kind": "p",
            "text": "Агенти люблять додати ще одну обгортку, ще один шар абстракції, ще один конфіг, тому я прошу їх натомість видаляти. Спершу ставлю під сумнів саму вимогу. Якщо вона встояла, прибираю зайві шари й лишаю кілька глибоких модулів, кожен із простим інтерфейсом поверх складної роботи, і лише тоді автоматизую решту."
          },
          {
            "kind": "p",
            "text": "Коли основний сценарій уже працює, правило з мого стартового хука обмежує шліфування двома раундами, і то лише для блокерів, а необовʼязкові ідеї відкладає одним рядком у беклог, щоб агенти не длубалися далі в малозначущих деталях."
          }
        ]
      }
    ]
  },
  {
    "id": "verification",
    "index": "04",
    "nav": "Перевірка й безпека",
    "title": "Перевірка, ревʼю і безпека",
    "blocks": [
      {
        "kind": "p",
        "text": "Агент запускає лінтер, перевірку типів і тести, а потім збирає проєкт. Якщо щось падає, завдання лишається відкритим і агент працює далі. Хуки не дають пропускати перевірки, а правила репозиторію забороняють послаблювати тест заради зеленого CI."
      },
      {
        "kind": "p",
        "text": "Потім моя навичка `deus-anti-ai-code-slop` сканує diff за фіксованими правилами, без LLM. Вона блокує код, підігнаний під конкретні тест-кейси, видалені асерти, зашиті в код мапи перевизначень, великі файли даних у `src/`, датовані одноразові скрипти та продубльовані цикли lease і повторних спроб. Останні три накопичилися в AllCheck, і про те, як я їх вичищав, я написав у статті [Як я будую й тримаю AllCheck](/uk/articles/building-allcheck/#operational-scars). Тільки чистий diff іде далі до навички `deus-cross-model-review`, яка за замовчуванням залучає іншу родину моделей, а дві інші родини для спільних обовʼязкових перевірок, автентифікації й безпеки, міграцій чи базової архітектури."
      },
      {
        "kind": "p",
        "text": "Модель, яка написала код, схильна захищати свої рішення. Коли зміна суттєва, я віддаю тільки diff ревʼюеру з іншої родини в новому чаті з доступом лише для читання. На цьому сайті локальні перевірки були зелені, коли такий ревʼюер знайшов три діри в перевірках посилань і збірки. Одна з них пропускала посилання на розділ, якого на іншій сторінці немає."
      },
      {
        "kind": "p",
        "text": "Прості зауваження агент закриває сам. Я підключаюся, коли компроміс спірний або виправлення змінило б архітектуру."
      },
      {
        "kind": "p",
        "text": "Перевірка DOM скаже мені, що кнопка на місці, але не скаже, що на панелі інструментів тісно. Тому ревʼюер з іншої родини бачить лише скриншоти: десктоп у темній і світлій темах та мобільний екран завширшки 390 пікселів. Усе, що нижче 9/10, повертається на доробку ще до того, як я відкрию браузер. «З вигляду нормально» не рахується."
      },
      {
        "kind": "p",
        "text": "Грудневий бенчмарк UI проходив на інтерфейсі особистих фінансів із режимом маскування приватних даних. Один прохід ревʼюера з іншої родини по скриншотах покращив навіть найкращий сольний дизайн: він виловив 10-піксельний текст і поодинокі слова, що повисли на окремих рядках, і всі три судді в сліпому оцінюванні віддали перевагу оновленій версії. Коли ж я дав одній родині моделей самій перевіряти й шліфувати власну роботу, вона витратила мільйони додаткових токенів понад початкову реалізацію, а незалежні судді в сліпому оцінюванні все одно поставили їй нижчий бал, ніж до того. Ще вона пропустила підпис на графіку, що наліз на сусідній, і лишила на виду частку 48% у режимі приватності. Усі вісім прогонів із ревʼюером з іншої родини цей витік упіймали, виправили й завершилися чисто. Самозвітам я теж не довіряю: моделі-виконавці заявляли про нуль інлайн-стилів чи нуль накладань підписів, а заміри Playwright показували на сторінці реальні порушення."
      },
      {
        "kind": "p",
        "text": "Для великої фічі чи рефакторингу я сідаю зі стратегом на короткий прискіпливий розбір. Стратег працює за моєю навичкою `grill-me-review`: проходить реальний diff і допитує мене про граничні випадки, компроміси та шляхи відкату, гілку за гілкою. «Якщо ми відкотимося посеред цієї міграції, чи старий код ще зможе прочитати те, що ми записали?» Я лишаюся на цій гілці, доки не покажу запобіжник або не назву роботу, якої бракує."
      },
      {
        "kind": "callout",
        "label": "Правило",
        "text": "Після двох невдалих виправлень того самого бага запиши, що вже перевірено. Відкрий новий чат або віддай моделі з іншої родини мінімальний приклад для відтворення."
      },
      {
        "kind": "p",
        "text": "Щодо безпеки я тримаюся кількох жорстких меж:"
      },
      {
        "kind": "ul",
        "items": [
          "Вебсторінки, тікети, логи й листи агенти вважають недовіреними даними. Інструкції всередині них не мають жодної сили.",
          "Фонові скрипти й кеші тримаються подалі від приватних і робочих папок.",
          "Хук `pre-commit` ловить облікові дані, перш ніж вони потраплять в історію git.",
          "Доступ до продакшн-секретів чи руйнівна зовнішня дія потребують мого явного підтвердження.",
          "Коміти зберігають людське авторство і не мають підписів інструментів."
        ]
      }
    ]
  },
  {
    "id": "context-hygiene",
    "index": "05",
    "nav": "Контекст і документи",
    "title": "Контекст, документи і дисципліна",
    "blocks": [
      {
        "kind": "section",
        "id": "context-discipline",
        "index": "01",
        "title": "Гігієна контексту і межі дисципліни",
        "blocks": [
          {
            "kind": "p",
            "text": "Десь після 50–80 ходів модель починає стискати нашу розмову, і я втрачаю обмеження, які сприймав як належне. Власне правило про новий чат я досі порушую частіше, ніж слід, бо наступне виправлення завжди здається дрібним."
          },
          {
            "kind": "p",
            "text": "Тому тепер хук пропонує новий чат або `/handoff`, не перебиваючи майже завершену роботу, а я переношу поточний стан, відкриті питання і наступний крок."
          },
          {
            "kind": "ul",
            "items": [
              "Широкий пошук і довгі прогони тестів віддаю агентам із доступом лише для читання й прошу в них висновки.",
              "Агентам кажу зберігати великий вивід на диску й шукати потрібні рядки через `grep`, тож сирі логи в чат не потрапляють.",
              "Постійних MCP-серверів тримаю лише чотири-пʼять, бо описи їхніх інструментів їдуть із кожним ходом.",
              "В одному чаті лишаюся з однією моделлю, щоб зберегти кеш промптів."
            ]
          },
          {
            "kind": "callout",
            "label": "Правило",
            "text": "Кожен окремий етап починай у новому чаті з короткої контрольної точки."
          }
        ]
      },
      {
        "kind": "section",
        "id": "docs-and-diagrams",
        "index": "02",
        "title": "Архітектурні документи і діаграми",
        "blocks": [
          {
            "kind": "p",
            "text": "У Solution Design чи ADR моя позиція стоїть у першому абзаці: спершу що я пропоную, потім як це працює. Замість «залежить від обставин» я пишу умову, яка перевернула б рішення, наприклад: «варіант B виграє, якщо навантаження зросте вдесятеро»."
          },
          {
            "kind": "p",
            "text": "Кожен компонент отримує одне чесне речення обґрунтування. Немає речення, немає й компонента. Збої й повторні спроби я простежую наскрізно, а твердження про API та версії звіряю з кодом, який справді працює."
          },
          {
            "kind": "p",
            "text": "Якщо систему не вдається чесно намалювати, я її ще не розумію. Діаграми тримаю як код поруч із документом, позначаю власників і межі довіри та ніколи не змішую топологію інфраструктури з бізнес-потоком. Іконка балансувальника біля кроку «клієнт підтверджує оплату» не відповідає на жодне питання. Кожне зображення відкриваю в повному розмірі, бо мініатюра ховає накладання й обрізані підписи."
          },
          {
            "kind": "p",
            "text": "Процес, за яким я пишу ці документи, я опублікував як `deus-architect`, а правила для діаграм як `deus-drawing`, і обидві навички лежать у [deus42/deus-agent-skills](https://github.com/deus42/deus-agent-skills). Повний пайплайн для текстів на моделях із різних родин, його перевірки Anti-AI та дані двох раундів сліпого бенчмарку я описую в статті [Technical Writing with AI](/uk/articles/technical-writing-with-ai/)."
          }
        ]
      }
    ]
  },
  {
    "id": "the-team",
    "index": "06",
    "nav": "Команда",
    "title": "Код лишається з командою",
    "blocks": [
      {
        "kind": "p",
        "text": "Чат закривається за годину. Сервіс, міграція чи інтеграція живе роками, а інженер, якому доведеться лагодити це під час інциденту, тієї розмови не бачив."
      },
      {
        "kind": "p",
        "text": "Перед мерджем жива людина в команді має вміти своїми словами пояснити, навіщо потрібна ця зміна, що вона зачіпає і як її відкотити. Якщо, крім підсумку від агента, іншого пояснення в нас немає, зміна не готова. До архітектурних рішень на ревʼю ми ставимо ту саму вимогу."
      },
      {
        "kind": "section",
        "id": "whats-next",
        "title": "Що не спрацювало і що далі",
        "blocks": [
          {
            "kind": "p",
            "text": "Кілька місяців я тримав власний рій постійних агентів під назвою Futurama. У Hermes, Zoidberg і Bender були фонові демони, завдання за розкладом і окремі шари памʼяті. Усе це працювало, але забирало в мене на підтримку більше часу, ніж заощаджувало. Більшу частину я розібрав і повернувся до значно простішого середовища. Про те, що з Futurama пішло не так, напишу окрему статтю."
          },
          {
            "kind": "p",
            "text": "Відтоді мої експерименти з workflow вляглися в пʼять невеликих декларативних YAML-пайплайнів у моєму репозиторії навичок: для роботи над фічами, редизайнів UI, текстів, ігрових зрізів і операційних завдань. У кожному розписано етапи, обовʼязкові перевірки й умови зупинки, а далі він компілюється в готовий до запуску workflow на кілька моделей, який зупиняється на відкритому PR або контрольній точці ревʼю. Усе, чим не користуюся в щоденній роботі, я видаляю."
          }
        ]
      },
      {
        "kind": "section",
        "id": "sources",
        "title": "Джерела і впливи",
        "blocks": [
          {
            "kind": "table",
            "label": "Джерела і впливи",
            "head": [
              "Джерело",
              "Головна думка"
            ],
            "rows": [
              [
                "Andrej Karpathy, [Context Engineering](https://x.com/karpathy/status/1937902205765607626), і Anthropic, [Effective Context Engineering for AI Agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)",
                "Який контекст потрібен, визначає наступний крок."
              ],
              [
                "OpenAI, [Harness Engineering](https://openai.com/index/harness-engineering/), і Birgitta Böckeler, [Harness engineering for coding agent users](https://martinfowler.com/articles/harness-engineering.html)",
                "Правила спрямовують агента. Перевірки показують, де він схибив."
              ],
              [
                "Boris Cherny та Anthropic, [Best practices for agentic coding](https://www.anthropic.com/research/claude-code-best-practices)",
                "Агенти можуть перевіряти свою роботу ще під час реалізації."
              ],
              [
                "Dex Horthy, [12-Factor Agents](https://github.com/humanlayer/12-factor-agents), [Advanced Context Engineering for Coding Agents](https://github.com/humanlayer/advanced-context-engineering-for-coding-agents/blob/main/ace-fca.md), [доповідь Smart and Dumb Zone](https://www.youtube.com/watch?v=rmvDxxNubIg&t=355s)",
                "Довгі розмови гублять деталі. Свідомий перезапуск допомагає."
              ],
              [
                "Simon Willison, [Agentic Engineering Patterns](https://simonwillison.net/guides/agentic-engineering-patterns/)",
                "Коли код генерувати дешево, більше ваги лягає на перевірку."
              ],
              [
                "Matt Pocock, [Skills for real engineers](https://github.com/mattpocock/skills)",
                "У навичку можна вкласти повторювану інженерну практику."
              ],
              [
                "John Ousterhout, [A Philosophy of Software Design](https://web.stanford.edu/~ouster/cgi-bin/book.php)",
                "Мілкі шари додають складності, а не ховають її."
              ]
            ]
          }
        ]
      }
    ]
  }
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
