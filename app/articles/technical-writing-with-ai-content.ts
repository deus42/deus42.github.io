// Bilingual content for Article 02, Technical Writing with AI
// (/articles/technical-writing-with-ai/ and /uk/articles/technical-writing-with-ai/).
// English is finalized first via isolated writer, editor, and Anti-AI review
// stages (GPT-6.3 Astra -> Claude Opus 5.5 -> Gemini 4 Neon, xhigh); Ukrainian
// is a 1:1 adaptation (Claude Fable 5.2 -> Claude Opus 5.5 parity gate) with
// identical chapter, block, table, callout, figure, and numeric parity. Figures
// render from ./benchmark-figures at their { kind: 'figure' } slots.

import type { Lang, PlaybookContent } from './agentic-playbook-content';

export const WRITING_CHAPTER_IDS = [
  'why-docs-get-closed',
  'the-process',
  'roles-and-genres',
  'blind-spots',
  'testing-on-confluence',
  'tokens-and-routes',
  'summary',
] as const;

export const WRITING_THIRD_SPEC: Record<
  Lang,
  { label: string; value: string }
> = {
  en: { label: 'Format', value: 'Methodology · Benchmark' },
  uk: { label: 'Формат', value: 'Методологія · Бенчмарк' },
};

const en: PlaybookContent = {
  "skip": "Skip to content",
  "title": "Technical Writing with AI",
  "spec": {
    "chapters": "Chapters",
    "reading": "Reading Time",
    "sources": WRITING_THIRD_SPEC.en.label,
    "published": "Published"
  },
  "readingUnit": "min",
  "sourcesUnit": () => WRITING_THIRD_SPEC.en.value,
  "contents": "Contents",
  "progress": "Read",
  "chapters": [
    {
      "id": "why-docs-get-closed",
      "index": "00",
      "nav": "The problem",
      "title": "Why some docs get read and others get closed",
      "blocks": [
        {
          "kind": "p",
          "text": "AI made it easy to turn notes into a Confluence page or an RFC. Teams publish far more documentation now, yet it often takes longer to see what a proposed change means."
        },
        {
          "kind": "p",
          "text": "I’ve seen developers, PMs, and BAs open a page, scan equally weighted paragraphs, and close it within seconds because someone shared a raw draft as if it were ready for review."
        },
        {
          "kind": "table",
          "variant": "compare",
          "label": "Raw AI text compared with a readable document",
          "head": [
            "Raw AI text",
            "Readable document"
          ],
          "rows": [
            [
              "Long runs of uniform paragraphs",
              "Short paragraphs, with lists, tables, and charts where they help"
            ],
            [
              "Filler, grand claims, stock transitions, and literal translations",
              "Plain, direct language without sales copy"
            ],
            [
              "No useful headings or anchors, with the decision buried in the body",
              "A clear hierarchy, with the issue and decision on the first screen"
            ],
            [
              "The same point repeated across sections",
              "Each fact appears in one place"
            ],
            [
              "Confirmed facts mixed with assumptions",
              "Measured facts and assumptions labeled separately"
            ],
            [
              "Confident prose that hides technical gaps",
              "Technical claims verified by another model family"
            ]
          ]
        },
        {
          "kind": "p",
          "text": "I use a repeatable process that starts before the first draft, while the page’s purpose is still easy to change."
        }
      ]
    },
    {
      "id": "the-process",
      "index": "01",
      "nav": "The process",
      "title": "The process: interview, spec, and model roles",
      "blocks": [
        {
          "kind": "p",
          "text": "A single chat asks one model to develop the content, organize it, and challenge its own choices. By review time, it already treats its assumptions as settled."
        },
        {
          "kind": "ol",
          "items": [
            "**Deep interview.** Work through 20 to 50 structured questions in rounds, from content and audience down to details. I use Gemini 4 Neon here because it’s easy to think aloud with and compare visual A/B mockups.",
            "**Specification.** Record format, tone, structure, tables, and boundaries in a spec you can review in one sitting, since a five-bullet outline leaves decisions open. Send the approved spec to fresh, separate chats.",
            "**Writer model.** Drafts to the approved spec.",
            "**Editor model.** Shapes the reading order with headings, tables, and visual anchors, and cuts repetition.",
            "**Reviewer model.** Runs an Anti-AI Roast to remove stock phrasing and literal translations while preserving voice, or a rigor audit to check technical claims."
          ]
        },
        {
          "kind": "callout",
          "label": "Rule",
          "text": "Start drafting once a short spec fixes the audience, tone, structure, and level of detail."
        },
        {
          "kind": "p",
          "text": "I skipped the interview for my first two drafts of this article and got an overly literary essay and a dry report crowded with numbers. A 30-question interview with A/B mockups settled the spec. This update ran through GPT-6.3 Astra → Claude Opus 5.5 → Gemini 4 Neon, after which Claude Fable 5.2 adapted it into Ukrainian and Opus checked parity."
        },
        {
          "kind": "p",
          "text": "I left model names out of the skills I shared in [deus42/deus-agent-skills](https://github.com/deus42/deus-agent-skills), so I can change that lineup without rewriting the rules. The repo includes my writing guide (`deus-voice`), the reviewer’s Anti-AI Roast checklist with its Ukrainian word list (`deus-anti-ai-roast`), and the architecture workflow with its Confluence validator (`deus-architect`)."
        }
      ]
    },
    {
      "id": "roles-and-genres",
      "index": "02",
      "nav": "Model roles",
      "title": "How I tested model roles",
      "blocks": [
        {
          "kind": "p",
          "text": "On December 2–3, 2026, I ran 85 isolated chats across six OpenAI, Anthropic, and Google models at high and xhigh, testing bilingual site copy, an English technical essay, and Confluence specs with Mermaid diagrams. Neon alone scored the solo roles, while all three families judged the pipelines. On December 13, I ran 101 more with GPT-6.3 Astra, Claude Opus 5.5, and Gemini 4 Neon, and all three scored every set blind. A cryptographic shuffle gave each file a different position for each judge, automated checks screened for identity leaks and Mermaid 10+ syntax errors, and I verified token counts against local logs. The table shows three-judge means at medium / high / xhigh."
        },
        {
          "kind": "table",
          "label": "Solo role blind 3-family means across medium, high, and xhigh reasoning",
          "head": [
            "Model",
            "Writer",
            "Editor",
            "Anti-AI Roast"
          ],
          "rows": [
            [
              "GPT-6.3 Astra",
              "8.43 / 8.92 / 8.20",
              "8.66 / 8.78 / 8.68",
              "7.86 / 8.22 / 8.70"
            ],
            [
              "Claude Opus 5.5",
              "7.53 / 7.74 / 8.05",
              "7.45 / 7.65 / 7.82",
              "7.86 / 8.34 / 8.29"
            ],
            [
              "Gemini 4 Neon",
              "7.49 / 8.01 / 8.02",
              "7.53 / 7.73 / 7.89",
              "7.60 / 7.85 / 8.21"
            ]
          ]
        },
        {
          "kind": "ul",
          "items": [
            "In the first test, GPT-6.2 Sol and GPT-6.2 Astra led on drafts (9.09–9.10) but fell to 6.13–7.36 on editing and Anti-AI review, flagging lines like my own *Де моя дисципліна досі кульгає* (“where my discipline still limps”) as “staged humility.” GPT-6.3 Astra won all three roles, even with each model’s own family excluded from judging, on roughly a fifth of 6.2 Astra’s solo tokens. It peaked at high for drafts and edits and at xhigh for review.",
            "In the first test, Opus scored far lower on Anti-AI review at high than at xhigh. In the December 13 run, Opus 5.5 at high matched xhigh with over 40% fewer fresh (uncached) tokens and three-quarters fewer output tokens. Both Opus and Neon fell sharply at medium.",
            "On the bilingual draft, Astra at xhigh trailed Astra at high. All three judges caught it softening “a human on the team” into *Хтось із команди* (“someone on the team”), and Opus and Neon also noted it chopped the opening into short, clipped sentences.",
            "Self-review and single-family chains still trailed the best cross-family pipelines: Fable reviewing its own edit in the first test, and Astra doing all three jobs (Astra³) in the second."
          ]
        },
        {
          "kind": "figure",
          "id": "fig-01-inversion"
        },
        {
          "kind": "p",
          "text": "My new default, Astra → Opus → Neon at xhigh, won the English essay and effectively tied for first on bilingual copy. On the Confluence high-level solution design (HLS) and architecture decision record (ADR), it placed second overall but led on layout and Solution Architect voice, and both Opus and Neon ranked it first. The previous default, Astra → Neon → Opus, slipped there: it ran past the 1,500-word limit, and the Astra and Neon judges independently caught an SLA gap. Its calculation stopped at the database commit, leaving a downstream warehouse able to accept a delayed retry after the deadline without rechecking merchant status."
        },
        {
          "kind": "p",
          "text": "Opus → Neon → Astra climbed from seventh on both prose tests to first on Confluence, leading on distributed-systems rigor and Mermaid. I’d seen the same reversal with Opus → Neon → Sol in the first test. On the prose tests, the two chains that handed Astra someone else’s draft to finish, Opus → Neon → Astra and Neon → Opus → Astra, took the bottom two places. Astra turns another model’s warm prose into terse instructions, which hurts an essay and helps a spec."
        }
      ]
    },
    {
      "id": "blind-spots",
      "index": "03",
      "nav": "Blind spots",
      "title": "Blind spots and self-bias",
      "blocks": [
        {
          "kind": "figure",
          "id": "fig-02-judge-bias"
        },
        {
          "kind": "p",
          "text": "Even on anonymous files, each family scored its own solo work well above the other judges’ average. Full pipelines showed the same bias. Astra ranked its own Astra³ chain first in every genre, while Opus and Neon placed it fourth to seventh out of eight. On the Confluence spec, Neon spotted an orphaned Redis node in Astra³’s Mermaid diagram, and Opus found no calculation showing that source lag, approval lifetime, and clock skew fit within the 60-second suspension SLA."
        },
        {
          "kind": "p",
          "text": "In the first test, order notifications went from an outbox table through a background relay into EventBridge and SQS. Opus wrote the spec, Neon edited it, and a fresh Opus chat reviewed the frozen draft. It missed three issues that Sol, from another family, found and fixed:"
        },
        {
          "kind": "ul",
          "items": [
            "Acknowledging an SQS message while another worker held the processing lock could silently lose the event if that worker crashed.",
            "Rollback could leave outbox rows stranded when the relay lagged.",
            "The prose treated EventBridge accepting an event as guaranteed delivery to SQS."
          ]
        },
        {
          "kind": "p",
          "text": "In blind judging, Opus still ranked its own pipeline first, while Neon and Sol both ranked it last."
        },
        {
          "kind": "callout",
          "label": "Rule",
          "text": "Assign final review of a critical document to a model separate from its writer and editor, even in a fresh chat. Use three distinct model families for serious specs."
        },
        {
          "kind": "p",
          "text": "On the first-test Ukrainian pipelines, the three judges rated Fable ahead of Neon as editor. When I use Neon on Ukrainian, I give it a word list, because without one it quietly changed *мердж* to *злиття* and *ревʼю* to *огляд*."
        },
        {
          "kind": "p",
          "text": "On the Agentic Playbook, I let Neon, the coordinator, treat a chapter revision and a new subsection as “quick edits” after review. Roughly a quarter of the article went in without a separate writer or a cross-family check. I now limit the coordinator to typos or one or two factual sentences. Anything larger goes back through the full pipeline."
        }
      ]
    },
    {
      "id": "testing-on-confluence",
      "index": "04",
      "nav": "Confluence test",
      "title": "Testing on Confluence",
      "blocks": [
        {
          "kind": "p",
          "text": "Right after the first benchmark, I tested the process on 16 live Confluence pages, with GPT-6.2 Sol as the read-only auditor (now GPT-6.3 Astra at xhigh). For existing pages, I moved the technical audit up front. Running Sol last meant its corrections reopened sections Neon had laid out and dried out prose Opus had edited."
        },
        {
          "kind": "ul",
          "items": [
            "**Group 1.** Flagship designs, ADRs, API contracts, and migrations went through Sol’s read-only audit, then Neon and Opus.",
            "**Group 2.** Registers, roadmaps, matrices, and open questions went through Neon and Opus."
          ]
        },
        {
          "kind": "figure",
          "id": "fig-03-field-lift"
        },
        {
          "kind": "ul",
          "items": [
            "**Sol (read-only audit)** found 50 system defects, including a cache TTL shorter than the fallback window, silently dropped out-of-order cancellation events, consent flags cached past revocation, row locks leaving active order fulfillment unprotected, `iat` token checks bypassed by silent refresh where `auth_time` was needed, a missing queue drain before cutover, and claims about nonexistent DB tables, disproved against live source code.",
            "**Neon (layout and integration)** folded in those fixes, cut one analysis from 27 tables to 6, and regrouped a large register by platform.",
            "**Opus (voice and hygiene)** improved readability without drying out the prose, catching broken formatting markers, anchors inside headings, and stray AI model names in version notes."
          ]
        },
        {
          "kind": "p",
          "text": "Every page cleared the quality bar, with gains across all five axes, including voice (the five axis rows show the snapshot before the last page’s final fix, while the top row shows the final average). Because Neon judged both before and after and also edited every page, the after-scores likely run high given the self-bias described in section 03. The code-verified defects remain the independent evidence."
        }
      ]
    },
    {
      "id": "tokens-and-routes",
      "index": "05",
      "nav": "Tokens and models",
      "title": "Token usage and which models to use",
      "blocks": [
        {
          "kind": "figure",
          "id": "fig-04-token-audit"
        },
        {
          "kind": "p",
          "text": "Over half the tokens went to one long-lived coordinator chat replaying earlier batches of pages. Rewriting the pages took under a third, and the read-only audit that caught the system defects used about 2%."
        },
        {
          "kind": "ul",
          "items": [
            "Start a fresh coordinator chat every one or two batches, at about a third of the context window.",
            "Give workers a short, explicit list of files to read.",
            "Cap fixes after judging at one or two rounds."
          ]
        },
        {
          "kind": "p",
          "text": "The 101 runs on December 13 used 33.3 million tokens, about 7 million of them fresh. Astra needed the fewest: 1.12 million fresh tokens, against 2.31 million for Opus and 3.54 million for Neon. Moving Astra → Neon → Opus from xhigh to high cut fresh tokens by about a fifth and output by nearly half. Its three-genre average dipped slightly, and on Confluence high actually edged out xhigh. Astra³ used about a third of the fresh tokens of Astra → Opus → Neon. I’d use it for fast internal drafts, not as a replacement for a cross-family check."
        },
        {
          "kind": "callout",
          "label": "Rule",
          "text": "For one text published in two languages, finalize English first. Then adapt it into Ukrainian and check 1:1 parity."
        },
        {
          "kind": "p",
          "text": "Unless marked otherwise, every step below runs at xhigh."
        },
        {
          "kind": "table",
          "label": "Recommended model pipelines by assignment (2026-12-13 benchmark)",
          "head": [
            "Assignment",
            "First choice",
            "Second choice / Budget"
          ],
          "rows": [
            [
              "English essay or public copy",
              "Astra → Opus → Neon",
              "Astra → Neon → Opus at xhigh, or at high for 22% fewer fresh tokens"
            ],
            [
              "One text published in English and Ukrainian",
              "Astra → Opus → Neon for English, then Fable adapts it into Ukrainian and Opus checks parity",
              "If you skip Fable and run one pass across both languages: Astra → Neon (Ukrainian word list) → Opus, or Astra → Opus → Neon"
            ],
            [
              "Standalone Ukrainian copy",
              "Astra → Neon (Ukrainian word list) → Opus or Astra → Opus → Neon",
              "Astra → Fable → Opus"
            ],
            [
              "New English Confluence HLS or ADR",
              "Opus → Neon → Astra for rigor and Mermaid",
              "Astra → Opus → Neon for layout and Solution Architect voice"
            ],
            [
              "Refactoring existing Confluence docs",
              "Group 1: Astra (read-only audit) → Neon → Opus",
              "Group 2 (registers, roadmaps, matrices): Neon → Opus"
            ],
            [
              "Fast single-pass draft, edit, or audit",
              "Astra at high for drafts and edits, xhigh for Anti-AI",
              "Opus at high for Anti-AI (43% fewer fresh tokens than Opus at xhigh) or Astra³ for internal draft loops"
            ]
          ]
        }
      ]
    },
    {
      "id": "summary",
      "index": "06",
      "nav": "Summary",
      "title": "Summary",
      "blocks": [
        {
          "kind": "ul",
          "items": [
            "**Decide before drafting.** Settle who will read the page, what they need to decide, and how much detail they need.",
            "**Separate the roles.** Even when one model wins every solo test, have a different family check the work in a fresh chat.",
            "**Match the order and effort to the document.** I use high for a quick draft and finish public copy with a voice check. On existing specs, I want technical objections before anyone rearranges the page.",
            "**Keep context short.** Give the next coordinator the approved spec, the files it needs, and the decisions still open."
          ]
        },
        {
          "kind": "p",
          "text": "You don’t need the full pipeline for a quick status update or a routine ticket comment. Use it on documents a team has to review, agree on, and build from, where the decision belongs on the first screen and hidden gaps turn into rework."
        }
      ]
    }
  ]
};

const uk: PlaybookContent = {
  "skip": "Перейти до тексту",
  "title": "Technical Writing with AI",
  "spec": {
    "chapters": "Розділи",
    "reading": "Час читання",
    "sources": WRITING_THIRD_SPEC.uk.label,
    "published": "Опубліковано"
  },
  "readingUnit": "хв",
  "sourcesUnit": () => WRITING_THIRD_SPEC.uk.value,
  "contents": "Зміст",
  "progress": "Прочитано",
  "chapters": [
    {
      "id": "why-docs-get-closed",
      "index": "00",
      "nav": "Проблема",
      "title": "Чому одні документи читають, а інші закривають",
      "blocks": [
        {
          "kind": "p",
          "text": "З AI стало легко перетворити нотатки на сторінку в Confluence чи RFC. Команди тепер публікують значно більше документації, але часто доводиться довше розбиратися, що означає запропонована зміна."
        },
        {
          "kind": "p",
          "text": "Я бачив, як розробники, PM і BA відкривають сторінку, пробігають очима одноманітні абзаци й за кілька секунд закривають її, бо хтось поділився сирою чернеткою так, ніби вона готова до ревʼю."
        },
        {
          "kind": "table",
          "variant": "compare",
          "label": "Порівняння сирого AI-тексту й читабельного документа",
          "head": [
            "Сирий AI-текст",
            "Читабельний документ"
          ],
          "rows": [
            [
              "Довгі блоки однакових абзаців",
              "Короткі абзаци, а там, де це допомагає, списки, таблиці й графіки"
            ],
            [
              "Вода, гучні заяви, шаблонні переходи й кальки",
              "Проста пряма мова без рекламних зворотів"
            ],
            [
              "Немає корисних заголовків і якорів, а рішення загублене в тексті",
              "Чітка ієрархія, а проблема й рішення на першому екрані"
            ],
            [
              "Та сама думка повторюється в різних розділах",
              "Кожен факт має одне місце"
            ],
            [
              "Підтверджені факти змішані з припущеннями",
              "Виміряні факти й припущення позначені окремо"
            ],
            [
              "Упевнений тон, за яким ховаються технічні прогалини",
              "Технічні твердження перевірені моделлю з іншої родини"
            ]
          ]
        },
        {
          "kind": "p",
          "text": "Я працюю за повторюваним процесом, який починається до першої чернетки, поки призначення сторінки ще легко змінити."
        }
      ]
    },
    {
      "id": "the-process",
      "index": "01",
      "nav": "Процес",
      "title": "Процес: інтервʼю, специфікація й ролі моделей",
      "blocks": [
        {
          "kind": "p",
          "text": "В одному чаті одна модель має і напрацювати зміст, і впорядкувати його, і поставити під сумнів власні рішення. Коли доходить до ревʼю, вона вже сприймає свої припущення як вирішене питання."
        },
        {
          "kind": "ol",
          "items": [
            "**Глибоке інтервʼю.** Пройдіть від 20 до 50 структурованих питань у кілька раундів, від змісту й аудиторії до деталей. Тут я беру Gemini 4 Neon, бо з ним легко думати вголос і порівнювати візуальні A/B-макети.",
            "**Специфікація.** Зафіксуйте формат, тон, структуру, таблиці й межі в специфікації, яку можна переглянути за один раз, бо план із пʼяти пунктів лишає рішення відкритими. Затверджену специфікацію передайте в нові окремі чати.",
            "**Модель-автор.** Пише чернетку за затвердженою специфікацією.",
            "**Модель-редактор.** Вибудовує порядок читання заголовками, таблицями й візуальними якорями та прибирає повтори.",
            "**Модель-ревʼюер.** Проводить Anti-AI Roast, щоб прибрати шаблонні фрази й кальки та зберегти голос, або аудит строгості, щоб перевірити технічні твердження."
          ]
        },
        {
          "kind": "callout",
          "label": "Правило",
          "text": "Беріться за чернетку після того, як коротка специфікація зафіксує аудиторію, тон, структуру й рівень деталізації."
        },
        {
          "kind": "p",
          "text": "Для перших двох чернеток цієї статті я пропустив інтервʼю й отримав надто літературне есе та сухий звіт, перевантажений цифрами. Специфікація склалася після інтервʼю на 30 питань з A/B-макетами. Це оновлення пройшло через GPT-6.3 Astra → Claude Opus 5.5 → Gemini 4 Neon, після чого Claude Fable 5.2 адаптував його українською, а Opus перевірив паритет."
        },
        {
          "kind": "p",
          "text": "У навичках, якими я поділився в [deus42/deus-agent-skills](https://github.com/deus42/deus-agent-skills), я обійшовся без назв моделей, тож можу змінити цей склад, не переписуючи правил. У репозиторії є мої настанови з письма (`deus-voice`), чекліст ревʼюера для Anti-AI Roast зі списком українських слів (`deus-anti-ai-roast`) і архітектурний процес із валідатором для Confluence (`deus-architect`)."
        }
      ]
    },
    {
      "id": "roles-and-genres",
      "index": "02",
      "nav": "Ролі моделей",
      "title": "Як я тестував ролі моделей",
      "blocks": [
        {
          "kind": "p",
          "text": "2–3 грудня 2026 року я запустив 85 ізольованих чатів із шістьма моделями OpenAI, Anthropic і Google на рівнях high і xhigh, перевіряючи двомовні тексти для сайту, англійське технічне есе та специфікації Confluence з діаграмами Mermaid. Сольні ролі оцінював лише Neon, а ланцюжки судили всі три родини. 13 грудня я запустив ще 101 чат із GPT-6.3 Astra, Claude Opus 5.5 і Gemini 4 Neon, і всі три наосліп оцінювали кожен набір. Криптографічне перемішування ставило кожен файл на іншу позицію для кожного судді, автоматичні перевірки шукали сліди, які видають модель, і синтаксичні помилки Mermaid 10+, а кількість токенів я звірив із локальними логами. У таблиці наведено середні оцінки трьох суддів на medium / high / xhigh."
        },
        {
          "kind": "table",
          "label": "Сольні сліпі середні трьох родин за ролями на рівнях medium, high і xhigh",
          "head": [
            "Модель",
            "Автор",
            "Редактор",
            "Anti-AI Roast"
          ],
          "rows": [
            [
              "GPT-6.3 Astra",
              "8.43 / 8.92 / 8.20",
              "8.66 / 8.78 / 8.68",
              "7.86 / 8.22 / 8.70"
            ],
            [
              "Claude Opus 5.5",
              "7.53 / 7.74 / 8.05",
              "7.45 / 7.65 / 7.82",
              "7.86 / 8.34 / 8.29"
            ],
            [
              "Gemini 4 Neon",
              "7.49 / 8.01 / 8.02",
              "7.53 / 7.73 / 7.89",
              "7.60 / 7.85 / 8.21"
            ]
          ]
        },
        {
          "kind": "ul",
          "items": [
            "У першому тесті GPT-6.2 Sol і GPT-6.2 Astra лідирували в чернетках (9.09–9.10), але в редагуванні й Anti-AI ревʼю впали до 6.13–7.36 і позначали як «показну скромність» рядки на кшталт мого власного *Де моя дисципліна досі кульгає*. GPT-6.3 Astra виграв усі три ролі, навіть якщо для кожної моделі не рахувати оцінок її власної родини, і витратив приблизно пʼяту частину сольних токенів 6.2 Astra. Пік у чернетках і редагуванні припав на high, а в ревʼю на xhigh.",
            "У першому тесті Opus на high отримав за Anti-AI ревʼю значно нижчу оцінку, ніж на xhigh. У запуску 13 грудня Opus 5.5 на high зрівнявся з xhigh, витративши більш ніж на 40% менше свіжих (некешованих) токенів і на три чверті менше вихідних. На medium і Opus, і Neon різко просіли.",
            "На двомовній чернетці Astra на xhigh поступився Astra на high. Усі три судді помітили, як він помʼякшив «a human on the team» до *Хтось із команди*, а Opus і Neon також зауважили, що він порубав вступ на короткі уривчасті речення.",
            "Самоперевірка й ланцюжки однієї родини все одно відставали від найкращих ланцюжків із різних родин: у першому тесті це Fable, який перевіряв власну редактуру, а в другому Astra в усіх трьох ролях (Astra³)."
          ]
        },
        {
          "kind": "figure",
          "id": "fig-01-inversion"
        },
        {
          "kind": "p",
          "text": "Мій новий ланцюжок за замовчуванням, Astra → Opus → Neon на xhigh, виграв англійське есе й фактично поділив перше місце на двомовному тексті. На HLS (high-level solution design) і ADR (architecture decision record) для Confluence він посів друге місце загалом, але лідирував за версткою й голосом Solution Architect, а Opus і Neon обидва поставили його першим. Попередній ланцюжок за замовчуванням, Astra → Neon → Opus, там просів: він вийшов за ліміт у 1500 слів, а судді Astra й Neon незалежно один від одного помітили прогалину в SLA. Його розрахунок закінчувався на коміті в базі даних, тож склад далі за потоком міг прийняти запізнілу повторну спробу після дедлайну, не перевіривши статус мерчанта ще раз."
        },
        {
          "kind": "p",
          "text": "Opus → Neon → Astra піднявся із сьомого місця в обох прозових тестах до першого на Confluence і лідирував за строгістю в розподілених системах і за Mermaid. Такий самий розворот я бачив у першому тесті з Opus → Neon → Sol. У прозових тестах два ланцюжки, які віддавали Astra чужу чернетку на завершення, Opus → Neon → Astra і Neon → Opus → Astra, посіли два останні місця. Astra перетворює теплу прозу іншої моделі на стислі інструкції: це шкодить есе, а специфікації допомагає."
        }
      ]
    },
    {
      "id": "blind-spots",
      "index": "03",
      "nav": "Сліпі зони",
      "title": "Сліпі зони й упередженість на свою користь",
      "blocks": [
        {
          "kind": "figure",
          "id": "fig-02-judge-bias"
        },
        {
          "kind": "p",
          "text": "Навіть на анонімних файлах кожна родина оцінювала власну сольну роботу відчутно вище за середнє інших суддів. Повні ланцюжки показали ту саму упередженість. Astra поставив власний ланцюжок Astra³ на перше місце в кожному жанрі, тоді як Opus і Neon ставили його на місця від четвертого до сьомого з восьми. На специфікації для Confluence Neon помітив осиротілий вузол Redis у Mermaid-діаграмі Astra³, а Opus не знайшов розрахунку, який показав би, що відставання джерела, час життя схвалення й розбіжність годинників вкладаються в 60-секундний SLA на призупинення."
        },
        {
          "kind": "p",
          "text": "У першому тесті сповіщення про замовлення йшли з таблиці outbox через фоновий relay у EventBridge і SQS. Opus написав специфікацію, Neon її відредагував, а новий чат з Opus перевірив заморожену чернетку. Він пропустив три проблеми, які знайшов і виправив Sol, модель з іншої родини:"
        },
        {
          "kind": "ul",
          "items": [
            "Підтвердження повідомлення SQS, поки інший воркер тримав блокування обробки, могло мовчки втратити подію, якщо той воркер падав.",
            "Відкат міг лишити завислі рядки outbox, коли relay відставав.",
            "Текст подавав прийняття події в EventBridge як гарантовану доставку в SQS."
          ]
        },
        {
          "kind": "p",
          "text": "Під час сліпого суддівства Opus усе одно поставив власний ланцюжок на перше місце, тоді як і Neon, і Sol поставили його останнім."
        },
        {
          "kind": "callout",
          "label": "Правило",
          "text": "Фінальну перевірку критичного документа доручайте моделі, яка не була ні автором, ні редактором, навіть якщо відкриваєте новий чат. Для серйозних специфікацій беріть три різні родини моделей."
        },
        {
          "kind": "p",
          "text": "В українських ланцюжках першого тесту три судді оцінили Fable як редактора вище за Neon. Коли я беру Neon для української, то даю йому список слів, бо без нього він мовчки замінив *мердж* на *злиття*, а *ревʼю* на *огляд*."
        },
        {
          "kind": "p",
          "text": "У роботі над Agentic Playbook я дозволив Neon, координатору, після ревʼю вважати переробку розділу й новий підрозділ «швидкими правками». Приблизно чверть статті зʼявилася без окремого автора й без перевірки моделлю з іншої родини. Тепер я обмежую координатора одруківками або одним-двома фактичними реченнями. Усе, що більше, знову проходить повний конвеєр."
        }
      ]
    },
    {
      "id": "testing-on-confluence",
      "index": "04",
      "nav": "Confluence",
      "title": "Перевірка на Confluence",
      "blocks": [
        {
          "kind": "p",
          "text": "Одразу після першого бенчмарку я перевірив процес на 16 живих сторінках Confluence, де read-only аудитором був GPT-6.2 Sol (тепер це GPT-6.3 Astra на xhigh). Для наявних сторінок я переніс технічний аудит на початок. Коли Sol ішов останнім, його виправлення заново відкривали розділи, які вже вибудував Neon, і висушували текст, який відредагував Opus."
        },
        {
          "kind": "ul",
          "items": [
            "**Група 1.** Флагманські дизайн-документи, ADR, API-контракти й міграції проходили read-only аудит у Sol, а потім ішли через Neon і Opus.",
            "**Група 2.** Реєстри, дорожні карти, матриці й відкриті питання йшли через Neon і Opus."
          ]
        },
        {
          "kind": "figure",
          "id": "fig-03-field-lift"
        },
        {
          "kind": "ul",
          "items": [
            "**Sol (read-only аудит)** знайшов 50 системних дефектів. Серед них: TTL кешу, коротший за вікно резервного режиму; події скасування, які мовчки відкидалися, коли приходили не по порядку; прапорці згоди, що лишалися в кеші після відкликання; блокування рядків, які не захищали активну обробку замовлення; перевірки токена за `iat`, які обходило тихе оновлення там, де потрібен був `auth_time`; пропущене спорожнення черги перед перемиканням; твердження про таблиці БД, яких не існує, спростовані звіркою з живим кодом.",
            "**Neon (верстка й інтеграція)** вбудував ці виправлення, скоротив один аналіз із 27 таблиць до 6 й перегрупував великий реєстр за платформами.",
            "**Opus (голос і гігієна)** покращив читабельність, не висушивши текст, і виловив зламані маркери форматування, якорі всередині заголовків і випадкові назви AI-моделей у примітках до версій."
          ]
        },
        {
          "kind": "p",
          "text": "Кожна сторінка взяла планку якості й покращилася за всіма пʼятьма осями, зокрема за голосом (пʼять рядків за осями показують зріз до фінального виправлення останньої сторінки, а верхній рядок показує фінальне середнє). Оскільки Neon не лише оцінював «до» й «після», а й сам редагував кожну сторінку, оцінки «після», імовірно, завищені через упередженість на свою користь, описану в розділі 03. Незалежним доказом лишаються дефекти, звірені з кодом."
        }
      ]
    },
    {
      "id": "tokens-and-routes",
      "index": "05",
      "nav": "Токени й моделі",
      "title": "Витрати токенів і які моделі брати",
      "blocks": [
        {
          "kind": "figure",
          "id": "fig-04-token-audit"
        },
        {
          "kind": "p",
          "text": "Понад половину токенів забрав один довгий чат координатора, який перечитував попередні пакети сторінок. На переписування сторінок пішло менше третини, а read-only аудит, що знайшов системні дефекти, використав близько 2%."
        },
        {
          "kind": "ul",
          "items": [
            "Відкривайте новий чат координатора кожні один-два пакети, коли заповнено приблизно третину контекстного вікна.",
            "Давайте воркерам короткий явний список файлів, які треба прочитати.",
            "Обмежуйте виправлення після оцінювання одним-двома раундами."
          ]
        },
        {
          "kind": "p",
          "text": "На 101 запуск 13 грудня пішло 33.3 мільйона токенів, із них близько 7 мільйонів свіжих. Найменше знадобилося Astra: 1.12 мільйона свіжих токенів проти 2.31 мільйона в Opus і 3.54 мільйона в Neon. Перехід Astra → Neon → Opus з xhigh на high зменшив свіжі токени приблизно на пʼяту частину, а вихідні майже наполовину. Його середня оцінка за трьома жанрами трохи знизилася, а на Confluence high навіть ледь випередив xhigh. Astra³ використав приблизно третину свіжих токенів Astra → Opus → Neon. Я брав би його для швидких внутрішніх чернеток, але не замість перевірки моделлю з іншої родини."
        },
        {
          "kind": "callout",
          "label": "Правило",
          "text": "Якщо один текст виходить двома мовами, спершу доведіть до фіналу англійську версію. Потім адаптуйте її українською й перевірте паритет 1:1."
        },
        {
          "kind": "p",
          "text": "Якщо не зазначено інше, кожен крок нижче працює на xhigh."
        },
        {
          "kind": "table",
          "label": "Рекомендовані ланцюжки моделей за завданнями (бенчмарк 13 грудня 2026)",
          "head": [
            "Завдання",
            "Перший вибір",
            "Другий вибір / Бюджетний варіант"
          ],
          "rows": [
            [
              "Англійське есе або публічний текст",
              "Astra → Opus → Neon",
              "Astra → Neon → Opus на xhigh або на high, де свіжих токенів на 22% менше"
            ],
            [
              "Один текст, що виходить англійською й українською",
              "Astra → Opus → Neon для англійської, далі Fable адаптує текст українською, а Opus перевіряє паритет",
              "Якщо без Fable й одним проходом на обидві мови: Astra → Neon (список українських слів) → Opus або Astra → Opus → Neon"
            ],
            [
              "Окремий український текст",
              "Astra → Neon (список українських слів) → Opus або Astra → Opus → Neon",
              "Astra → Fable → Opus"
            ],
            [
              "Новий англійський HLS або ADR для Confluence",
              "Opus → Neon → Astra заради строгості й Mermaid",
              "Astra → Opus → Neon заради верстки й голосу Solution Architect"
            ],
            [
              "Рефакторинг наявних документів Confluence",
              "Група 1: Astra (read-only аудит) → Neon → Opus",
              "Група 2 (реєстри, дорожні карти, матриці): Neon → Opus"
            ],
            [
              "Швидка чернетка, редагування або аудит за один прохід",
              "Astra на high для чернеток і редагування, на xhigh для Anti-AI",
              "Opus на high для Anti-AI (на 43% менше свіжих токенів, ніж Opus на xhigh) або Astra³ для внутрішніх ітерацій над чернетками"
            ]
          ]
        }
      ]
    },
    {
      "id": "summary",
      "index": "06",
      "nav": "Підсумок",
      "title": "Підсумок",
      "blocks": [
        {
          "kind": "ul",
          "items": [
            "**Визначайтеся до чернетки.** Зафіксуйте, хто читатиме сторінку, що ці люди мають вирішити й скільки деталей їм потрібно.",
            "**Розділяйте ролі.** Навіть коли одна модель виграє кожен сольний тест, віддавайте роботу на перевірку іншій родині в новому чаті.",
            "**Підбирайте порядок і рівень міркування під документ.** Для швидкої чернетки я беру high, а публічний текст завершую перевіркою голосу. На наявних специфікаціях я хочу отримати технічні заперечення до того, як хтось перебудує сторінку.",
            "**Тримайте контекст коротким.** Давайте наступному координатору затверджену специфікацію, потрібні йому файли й рішення, які ще відкриті."
          ]
        },
        {
          "kind": "p",
          "text": "Повний конвеєр не потрібен для короткого статусу чи буденного коментаря в задачі. Беріть його для документів, які команда має переглянути, узгодити й узяти в роботу, де рішенню місце на першому екрані, а приховані прогалини обертаються переробкою."
        }
      ]
    }
  ]
};

export const technicalWritingWithAiArticle: Record<Lang, PlaybookContent> = {
  en,
  uk,
};
