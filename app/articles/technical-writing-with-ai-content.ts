// Bilingual content for Article 02, Technical Writing with AI
// (/articles/technical-writing-with-ai/ and /uk/articles/technical-writing-with-ai/).
// English is finalized first via isolated writer, editor, and Anti-AI review
// stages; Ukrainian is a 1:1 adaptation with identical chapter, block, table,
// callout, figure, and numeric parity. Figures render from ./benchmark-figures
// at their { kind: 'figure' } slots.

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
  skip: 'Skip to content',
  title: 'Technical Writing with AI',
  spec: {
    chapters: 'Chapters',
    reading: 'Reading Time',
    sources: WRITING_THIRD_SPEC.en.label,
    published: 'Published',
  },
  readingUnit: 'min',
  sourcesUnit: () => WRITING_THIRD_SPEC.en.value,
  contents: 'Contents',
  progress: 'Read',
  chapters: [
    {
      id: 'why-docs-get-closed',
      index: '00',
      nav: 'The problem',
      title: 'Why some docs get read and others get closed',
      blocks: [
        {
          kind: 'p',
          text: 'AI made it easy to turn notes into a Confluence page or an RFC. Teams publish far more documentation now, yet it often takes longer to see what a proposed change means.',
        },
        {
          kind: 'p',
          text: 'I’ve seen developers, PMs, and BAs open a page, scan equally weighted paragraphs, and close it within seconds because someone shared a raw draft as if it were ready for review.',
        },
        {
          kind: 'table',
          variant: 'compare',
          label: 'Raw AI text compared with a readable document',
          head: ['Raw AI text', 'Readable document'],
          rows: [
            [
              'Long runs of uniform paragraphs',
              'Short paragraphs, with lists, tables, and charts where they help',
            ],
            [
              'Filler, grand claims, stock transitions, and literal translations',
              'Plain, direct language without sales copy',
            ],
            [
              'No useful headings or anchors, with the decision buried in the body',
              'A clear hierarchy, with the issue and decision on the first screen',
            ],
            [
              'The same point repeated across sections',
              'Say Everything Once: every fact lives in one place',
            ],
            [
              'Confirmed facts mixed with assumptions',
              'Measured facts and assumptions labeled separately',
            ],
            [
              'Confident prose that hides technical gaps',
              'Technical claims verified by another model family',
            ],
          ],
        },
        {
          kind: 'p',
          text: 'I use a repeatable process that starts before the first draft, while the page’s purpose is still easy to change.',
        },
      ],
    },
    {
      id: 'the-process',
      index: '01',
      nav: 'The process',
      title: 'The process: interview, spec, and model roles',
      blocks: [
        {
          kind: 'p',
          text: 'A single chat asks one model to develop the content, organize it, and challenge its own choices. By review time, it already treats its assumptions as settled.',
        },
        {
          kind: 'ol',
          items: [
            '**Deep interview.** Work through 20 to 50 structured questions in rounds, from content and audience down to details. I use Gemini 4 Neon here because it’s easy to think aloud with and compare visual A/B mockups.',
            '**Specification.** Record format, tone, structure, tables, and boundaries in a spec you can review in one sitting, since a five-bullet outline leaves decisions open. Send the approved spec to fresh, separate chats.',
            '**Writer model.** Drafts to the approved spec.',
            '**Editor model.** Shapes the reading order with headings, tables, and visual anchors, and cuts repetition.',
            '**Reviewer model.** Runs an Anti-AI Roast to remove stock phrasing and literal translations while preserving voice, or a rigor audit to check technical claims.',
          ],
        },
        {
          kind: 'callout',
          label: 'Rule',
          text: 'Start drafting once a short spec fixes the audience, tone, structure, and level of detail.',
        },
        {
          kind: 'p',
          text: 'This article used the same process. My first two drafts skipped the interview and came out as an overly literary essay and a dry report crowded with numbers. A 30-question interview with visual A/B mockups settled the spec.',
        },
      ],
    },
    {
      id: 'roles-and-genres',
      index: '02',
      nav: 'Model roles',
      title: 'How I tested model roles',
      blocks: [
        {
          kind: 'p',
          text: 'I tested six OpenAI, Anthropic, and Google models across three roles at high and xhigh reasoning, starting with bilingual site and playbook copy, then an English technical essay and Confluence high-level solution design (HLS) and architecture decision record (ADR) documents with Mermaid diagrams. Every run used a fresh chat with no history. In the essay and Confluence tests, pipelines reused each writer’s frozen draft. After I stripped model names, three judge families scored outputs blind, and token counts came from local logs. Neon at xhigh scored the solo runs below (high / xhigh, Carbon high only).',
        },
        {
          kind: 'table',
          label:
            'Solo role scores across six models at high and xhigh reasoning',
          head: ['Model', 'Writer', 'Editor', 'Anti-AI Roast'],
          rows: [
            ['GPT-6.2 Sol', '8.49 / 9.10', '6.98 / 7.00', '6.58 / 6.13'],
            ['GPT-6.2 Astra', '8.59 / 9.09', '7.36 / 7.21', '6.86 / 7.18'],
            ['Claude Opus 5.5', '6.87 / 8.44', '6.79 / 7.83', '7.32 / 8.98'],
            ['Claude Fable 5.2', '7.63 / 7.25', '7.75 / 8.15', '9.02 / 9.01'],
            ['Gemini 4 Neon', '5.66 / 6.17', '8.70 / 9.08', '8.27 / 8.15'],
            ['Gemini 4 Carbon', '6.61', '8.22', '8.50'],
          ],
        },
        {
          kind: 'ul',
          items: [
            'In those single-judge solo runs, Sol and Astra wrote the strongest drafts, Gemini scored highest on structure (see section 03 for multi-judge scoring), and Claude led on Anti-AI review.',
            'During editing and review, Sol and Astra dried out prose. Sol flagged *Де моя дисципліна досі кульгає* (“where my discipline still limps”) as “staged humility.”',
            'Opus dropped more than a point at high and broke explicit rules in the brief, while Fable’s solo Anti-AI score held steady at high with noticeably fewer output tokens.',
            'Fable reviewing its own edit finished last, leaving in *розуміння документів* and *speed becomes debt*; switching the final pass to Opus raised the score noticeably.',
          ],
        },
        {
          kind: 'figure',
          id: 'fig-01-inversion',
        },
        {
          kind: 'p',
          text: 'Opus → Neon → Sol led on Confluence rigor and Mermaid, yet dropped near the bottom on the essay because Sol turned prose into instructions. There, Astra → Neon → Opus finished first.',
        },
        {
          kind: 'p',
          text: 'Confluence layout depended on Neon as editor: Sol stripped metadata tables and navigation, while Fable buried load baselines and mixed facts with assumptions. Compared with Opus → Neon → Sol, Sol → Neon → Opus traded top rigor for stronger first-screen layout and roughly a quarter fewer tokens.',
        },
      ],
    },
    {
      id: 'blind-spots',
      index: '03',
      nav: 'Blind spots',
      title: 'Blind spots and self-bias',
      blocks: [
        {
          kind: 'figure',
          id: 'fig-02-judge-bias',
        },
        {
          kind: 'p',
          text: 'The solo table came from one judge. When three families scored the top five editors blind, Neon and Opus each scored their own model more than a point higher than Sol did. With no OpenAI candidate in that pool, Sol served as the neutral baseline.',
        },
        {
          kind: 'p',
          text: 'The test spec routed order notifications from an outbox table through a background relay into EventBridge and SQS. Given a frozen, Neon-edited draft that Opus had written, a fresh Opus chat still missed three issues Sol found and fixed:',
        },
        {
          kind: 'ul',
          items: [
            'Acknowledging an SQS message while another worker held the processing lock (claim) could silently lose the event if that worker crashed.',
            'Rollback could leave outbox rows stranded when the relay lagged.',
            'The prose treated EventBridge accepting an event as guaranteed delivery to SQS.',
          ],
        },
        {
          kind: 'p',
          text: 'In blind judging, Opus still ranked its own pipeline first, while both Neon and Sol ranked it last.',
        },
        {
          kind: 'callout',
          label: 'Rule',
          text: 'Assign final review of a critical document to a model separate from its writer and editor, even in a fresh chat. Use three distinct model families for serious specs.',
        },
        {
          kind: 'p',
          text: 'For Ukrainian editing, the three-family average favored Fable over Neon, and without a word list, Neon silently replaced *мердж* with *злиття* and *ревʼю* with *огляд*.',
        },
        {
          kind: 'p',
          text: 'After the Agentic Playbook cleared the writing pipeline, Neon, the pipeline’s coordinator, treated a chapter revision and a new subsection as “quick edits.” It had ranked last in solo drafting, yet it added roughly a quarter of the article with no separate writer and no cross-family Anti-AI check. Limit the coordinator’s direct edits to typos or one or two factual sentences. Run section rewrites, new subsections, and additions longer than a paragraph back through the cross-family pipeline. For bilingual documents, finalize English first, then adapt the edits into Ukrainian and check both versions for parity.',
        },
      ],
    },
    {
      id: 'testing-on-confluence',
      index: '04',
      nav: 'Confluence test',
      title: 'Testing on Confluence',
      blocks: [
        {
          kind: 'p',
          text: 'For existing Confluence pages, I moved the technical audit up front. Running Sol last meant its corrections reopened sections Neon had laid out and dried out prose Opus had edited.',
        },
        {
          kind: 'ul',
          items: [
            '**Group 1.** Flagship designs, ADRs, API contracts, and migrations went through Sol’s read-only audit, then Neon and Opus.',
            '**Group 2.** Registers, roadmaps, matrices, and open questions went through Neon and Opus.',
          ],
        },
        {
          kind: 'figure',
          id: 'fig-03-field-lift',
        },
        {
          kind: 'ul',
          items: [
            '**Sol (read-only audit)** found 50 system defects, including a cache TTL shorter than the fallback window, silently dropped out-of-order cancellation events, consent flags cached past revocation, row locks leaving active order fulfillment unprotected, `iat` token checks bypassed by silent refresh where `auth_time` was needed, a missing queue drain before cutover, and claims about nonexistent DB tables, disproved against live source code.',
            '**Neon (layout and integration)** folded in those fixes, cut one analysis from 27 tables to six, and regrouped a large register by platform.',
            '**Opus (voice and hygiene)** improved readability without drying out the prose, catching broken formatting markers, anchors inside headings, and stray AI model names in version notes.',
          ],
        },
        {
          kind: 'p',
          text: 'Every page cleared the quality bar, with gains across all five axes, including voice (the five axis rows show the snapshot before the last page’s final fix, while the top row shows the final average). Because Neon judged both before and after and also edited every page, the after-scores likely run high given the self-bias in section 03; the code-verified defects remain the independent evidence.',
        },
      ],
    },
    {
      id: 'tokens-and-routes',
      index: '05',
      nav: 'Tokens and models',
      title: 'Token usage and which models to use',
      blocks: [
        {
          kind: 'figure',
          id: 'fig-04-token-audit',
        },
        {
          kind: 'p',
          text: 'Over half the tokens went to one long-lived coordinator chat replaying earlier batches of pages. Rewriting the pages took under a third, and the read-only audit that caught those defects used about 2%.',
        },
        {
          kind: 'p',
          text: 'In the benchmark, turn count also mattered more than text length: higher reasoning sometimes used fewer total tokens by finishing in fewer turns.',
        },
        {
          kind: 'ul',
          items: [
            'Start a fresh coordinator chat every one or two batches, at about a third of the context window.',
            'Give workers a short, explicit list of files to read.',
            'Cap fixes after judging at one or two rounds.',
          ],
        },
        {
          kind: 'p',
          text: 'I estimate these changes together will roughly halve total token use at the same quality bar. The chart shows the original run without them.',
        },
        {
          kind: 'callout',
          label: 'Rule',
          text: 'For one text published in two languages, finalize English first. Then adapt it into Ukrainian and check 1:1 parity.',
        },
        {
          kind: 'p',
          text: 'All pipelines below use xhigh.',
        },
        {
          kind: 'table',
          label: 'Recommended model pipelines by assignment at xhigh reasoning',
          head: [
            'Assignment',
            'First choice',
            'Second choice',
            'Opus, Neon, and Sol only',
          ],
          rows: [
            [
              'Standalone English essay or public copy',
              'Astra → Neon → Opus',
              'Astra → Fable → Opus',
              'Sol → Neon → Opus',
            ],
            [
              'Standalone Ukrainian copy',
              'Astra → Fable → Opus',
              'Astra → Neon → Opus, with a Ukrainian word list',
              'Sol → Neon → Opus, with the same word list',
            ],
            [
              'New English Confluence HLS or ADR',
              'Opus → Neon → Sol for rigor',
              'Sol → Neon → Opus for layout',
              'Both choices already use only these three',
            ],
            [
              'Refactoring existing Confluence docs',
              'Group 1: Sol (read-only audit) → Neon → Opus',
              'Group 2 (registers, roadmaps, matrices): Neon → Opus',
              'Both choices already use only these three',
            ],
            [
              'One text published in English and Ukrainian',
              'English first choice, then Fable adapts into Ukrainian and Opus checks parity',
              'English second choice, then the same adaptation and check',
              'Sol → Neon → Opus in English, then Neon adapts with the word list and Opus checks parity',
            ],
          ],
        },
      ],
    },
    {
      id: 'summary',
      index: '06',
      nav: 'Summary',
      title: 'Summary',
      blocks: [
        {
          kind: 'p',
          text: 'Specific model rankings will change with new releases, while the habits below carry over.',
        },
        {
          kind: 'ul',
          items: [
            '**Decide before drafting.** Run a structured interview and lock a short spec first, while audience, tone, and scope are still easy to change.',
            '**Separate the roles.** Draft, shape the structure, and run the final check in separate fresh chats. Assign critical documents to a reviewer from another model family.',
            '**Match the models to the document.** Public prose ends with an Anti-AI check. New architecture docs can end with a technical audit, while existing ones should be audited before layout edits begin.',
            '**Keep context short.** Open a fresh coordinator chat every one or two batches and hand workers an explicit list of files instead of replaying old turns.',
          ],
        },
        {
          kind: 'p',
          text: 'You don’t need the full pipeline for a quick status update or a routine ticket comment. Use it on documents a team has to review, agree on, and build from, where the decision belongs on the first screen and hidden gaps turn into rework.',
        },
      ],
    },
  ],
};

const uk: PlaybookContent = {
  skip: 'Перейти до тексту',
  title: 'Technical Writing with AI',
  spec: {
    chapters: 'Розділи',
    reading: 'Час читання',
    sources: WRITING_THIRD_SPEC.uk.label,
    published: 'Опубліковано',
  },
  readingUnit: 'хв',
  sourcesUnit: () => WRITING_THIRD_SPEC.uk.value,
  contents: 'Зміст',
  progress: 'Прочитано',
  chapters: [
    {
      id: 'why-docs-get-closed',
      index: '00',
      nav: 'Проблема',
      title: 'Чому одні документи читають, а інші закривають',
      blocks: [
        {
          kind: 'p',
          text: 'З AI стало легко перетворити нотатки на сторінку в Confluence чи RFC. Команди тепер публікують значно більше документації, але часто доводиться довше розбиратися, що означає запропонована зміна.',
        },
        {
          kind: 'p',
          text: 'Я бачив, як розробники, PM і BA відкривають сторінку, пробігають очима одноманітні абзаци й за кілька секунд закривають її, бо хтось поділився сирою чернеткою так, ніби вона готова до ревʼю.',
        },
        {
          kind: 'table',
          variant: 'compare',
          label: 'Порівняння сирого AI-тексту й читабельного документа',
          head: ['Сирий AI-текст', 'Читабельний документ'],
          rows: [
            [
              'Довгі блоки однакових абзаців',
              'Короткі абзаци, а там, де це допомагає, списки, таблиці й графіки',
            ],
            [
              'Вода, гучні заяви, шаблонні переходи й кальки',
              'Проста пряма мова без рекламних зворотів',
            ],
            [
              'Немає корисних заголовків і якорів, а рішення загублене в тексті',
              'Чітка ієрархія, а проблема й рішення на першому екрані',
            ],
            [
              'Та сама думка повторюється в різних розділах',
              'Усе сказано один раз: кожен факт має одне місце',
            ],
            [
              'Підтверджені факти змішані з припущеннями',
              'Виміряні факти й припущення позначені окремо',
            ],
            [
              'Упевнений тон, за яким ховаються технічні прогалини',
              'Технічні твердження перевірені моделлю з іншої родини',
            ],
          ],
        },
        {
          kind: 'p',
          text: 'Я працюю за повторюваним процесом, який починається до першої чернетки, поки призначення сторінки ще легко змінити.',
        },
      ],
    },
    {
      id: 'the-process',
      index: '01',
      nav: 'Процес',
      title: 'Процес: інтервʼю, специфікація й ролі моделей',
      blocks: [
        {
          kind: 'p',
          text: 'В одному чаті одна модель має і напрацювати зміст, і впорядкувати його, і поставити під сумнів власні рішення. Коли доходить до ревʼю, вона вже сприймає свої припущення як вирішене питання.',
        },
        {
          kind: 'ol',
          items: [
            '**Глибоке інтервʼю.** Пройдіть від 20 до 50 структурованих питань у кілька раундів, від змісту й аудиторії до деталей. Тут я беру Gemini 4 Neon, бо з ним легко думати вголос і порівнювати візуальні A/B-макети.',
            '**Специфікація.** Зафіксуйте формат, тон, структуру, таблиці й межі в специфікації, яку можна переглянути за один раз, бо план із пʼяти пунктів лишає рішення відкритими. Затверджену специфікацію передайте в нові окремі чати.',
            '**Модель-автор.** Пише чернетку за затвердженою специфікацією.',
            '**Модель-редактор.** Вибудовує порядок читання заголовками, таблицями й візуальними якорями та прибирає повтори.',
            '**Модель-ревʼюер.** Проводить Anti-AI Roast, щоб прибрати шаблонні фрази й кальки та зберегти голос, або аудит строгості, щоб перевірити технічні твердження.',
          ],
        },
        {
          kind: 'callout',
          label: 'Правило',
          text: 'Беріться за чернетку після того, як коротка специфікація зафіксує аудиторію, тон, структуру й рівень деталізації.',
        },
        {
          kind: 'p',
          text: 'Цю статтю написано за тим самим процесом. Перші дві чернетки я зробив без інтервʼю й отримав надто літературне есе та сухий звіт, перевантажений цифрами. Специфікація склалася після інтервʼю на 30 питань із візуальними A/B-макетами.',
        },
      ],
    },
    {
      id: 'roles-and-genres',
      index: '02',
      nav: 'Ролі моделей',
      title: 'Як я тестував ролі моделей',
      blocks: [
        {
          kind: 'p',
          text: 'Я протестував шість моделей OpenAI, Anthropic і Google у трьох ролях на рівнях міркування high і xhigh. Почав із двомовних текстів для сайту й плейбука, далі перейшов до англійського технічного есе та документів Confluence формату HLS (high-level solution design) і ADR (architecture decision record) із діаграмами Mermaid. Кожен запуск ішов у новому чаті без історії. У тестах з есе й Confluence ланцюжки брали ту саму заморожену чернетку кожного автора. Після того як я прибрав назви моделей, три родини суддів оцінювали результати наосліп, а кількість токенів я брав із локальних логів. Сольні запуски в таблиці нижче оцінював Neon на xhigh (high / xhigh, Carbon лише high).',
        },
        {
          kind: 'table',
          label: 'Сольні оцінки шести моделей за ролями на рівнях high і xhigh',
          head: ['Модель', 'Автор', 'Редактор', 'Anti-AI Roast'],
          rows: [
            ['GPT-6.2 Sol', '8.49 / 9.10', '6.98 / 7.00', '6.58 / 6.13'],
            ['GPT-6.2 Astra', '8.59 / 9.09', '7.36 / 7.21', '6.86 / 7.18'],
            ['Claude Opus 5.5', '6.87 / 8.44', '6.79 / 7.83', '7.32 / 8.98'],
            ['Claude Fable 5.2', '7.63 / 7.25', '7.75 / 8.15', '9.02 / 9.01'],
            ['Gemini 4 Neon', '5.66 / 6.17', '8.70 / 9.08', '8.27 / 8.15'],
            ['Gemini 4 Carbon', '6.61', '8.22', '8.50'],
          ],
        },
        {
          kind: 'ul',
          items: [
            'У цих сольних запусках з одним суддею найсильніші чернетки писали Sol і Astra, найвищий бал за структуру отримав Gemini (оцінку трьох родин див. у розділі 03), а в Anti-AI ревʼю першим був Claude.',
            'Під час редагування та ревʼю Sol і Astra висушували текст. Sol позначив *Де моя дисципліна досі кульгає* як «показну скромність».',
            'На high Opus втрачав понад бал і порушував явні правила із завдання, а Fable на high утримав сольну Anti-AI оцінку й витрачав помітно менше вихідних токенів.',
            'Fable, який перевіряв власну редактуру, фінішував останнім і пропустив фрази *розуміння документів* та *speed becomes debt*; заміна фінального проходу на Opus помітно підняла оцінку.',
          ],
        },
        {
          kind: 'figure',
          id: 'fig-01-inversion',
        },
        {
          kind: 'p',
          text: 'Ланцюжок Opus → Neon → Sol лідирував на Confluence за строгістю й Mermaid, але в есе опинився майже в самому низу, бо Sol перетворив прозу на інструкції. Там першим фінішував Astra → Neon → Opus.',
        },
        {
          kind: 'p',
          text: 'Верстка на Confluence залежала від Neon у ролі редактора: Sol прибирав таблиці метаданих і навігацію, а Fable ховав базові показники навантаження й змішував факти з припущеннями. Проти Opus → Neon → Sol варіант Sol → Neon → Opus поступився в строгості, але дав сильнішу верстку першого екрана й приблизно на чверть меншу витрату токенів.',
        },
      ],
    },
    {
      id: 'blind-spots',
      index: '03',
      nav: 'Сліпі зони',
      title: 'Сліпі зони й упередженість на свою користь',
      blocks: [
        {
          kind: 'figure',
          id: 'fig-02-judge-bias',
        },
        {
          kind: 'p',
          text: 'Сольну таблицю заповнив один суддя. Коли три родини наосліп оцінювали пʼятірку найкращих редакторів, кожен із суддів Neon і Opus оцінив власну модель більш ніж на бал вище, ніж це зробив Sol. Кандидата від OpenAI в тій групі не було, тож Sol слугував нейтральною точкою відліку.',
        },
        {
          kind: 'p',
          text: 'Тестова специфікація передавала сповіщення про замовлення з таблиці outbox через фоновий relay у EventBridge і SQS. Новий чат з Opus отримав заморожену чернетку, яку написав Opus і відредагував Neon, і все одно пропустив три проблеми, які знайшов і виправив Sol:',
        },
        {
          kind: 'ul',
          items: [
            'Підтвердження повідомлення SQS, поки інший воркер тримав блокування обробки (claim), могло мовчки втратити подію, якщо той воркер падав.',
            'Відкат міг лишити завислі рядки outbox, коли relay відставав.',
            'Текст подавав прийняття події в EventBridge як гарантовану доставку в SQS.',
          ],
        },
        {
          kind: 'p',
          text: 'Під час сліпого суддівства Opus усе одно поставив власний ланцюжок на перше місце, тоді як і Neon, і Sol поставили його останнім.',
        },
        {
          kind: 'callout',
          label: 'Правило',
          text: 'Фінальну перевірку критичного документа доручайте моделі, яка не була ні автором, ні редактором, навіть якщо відкриваєте новий чат. Для серйозних специфікацій беріть три різні родини моделей.',
        },
        {
          kind: 'p',
          text: 'В українській редактурі Fable випередив Neon за середньою оцінкою трьох родин, а без списку слів Neon мовчки замінив *мердж* на *злиття* і *ревʼю* на *огляд*.',
        },
        {
          kind: 'p',
          text: 'Після того як Agentic Playbook пройшов конвеєр письма, Neon, координатор цього конвеєра, сприйняв переробку розділу й новий підрозділ як «швидкі правки». У сольних чернетках він посів останнє місце, і все одно додав приблизно чверть статті без окремого автора й без перевірки Anti-AI моделлю з іншої родини. Прямі правки координатора обмежуйте одруківками або одним-двома фактичними реченнями. Переписані розділи, нові підрозділи й доповнення, довші за абзац, повертайте в конвеєр із моделями різних родин. У двомовних документах спершу доводьте до кінця англійську версію, потім адаптуйте правки українською й звіряйте обидві версії між собою.',
        },
      ],
    },
    {
      id: 'testing-on-confluence',
      index: '04',
      nav: 'Confluence',
      title: 'Перевірка на Confluence',
      blocks: [
        {
          kind: 'p',
          text: 'Для наявних сторінок Confluence я переніс технічний аудит на початок. Коли Sol ішов останнім, його виправлення заново відкривали розділи, які вже вибудував Neon, і висушували текст, який відредагував Opus.',
        },
        {
          kind: 'ul',
          items: [
            '**Група 1.** Флагманські дизайн-документи, ADR, API-контракти й міграції проходили read-only аудит у Sol, а потім ішли через Neon і Opus.',
            '**Група 2.** Реєстри, дорожні карти, матриці й відкриті питання йшли через Neon і Opus.',
          ],
        },
        {
          kind: 'figure',
          id: 'fig-03-field-lift',
        },
        {
          kind: 'ul',
          items: [
            '**Sol (read-only аудит)** знайшов 50 системних дефектів. Серед них: TTL кешу, коротший за вікно резервного режиму; події скасування, які мовчки відкидалися, коли приходили не по порядку; прапорці згоди, що лишалися в кеші після відкликання; блокування рядка, яке не захищало активну обробку замовлення; перевірки `iat`, які обходило тихе оновлення токена там, де потрібен був `auth_time`; пропущений злив черги перед перемиканням; твердження про неіснуючі таблиці БД, спростовані звіркою з живим кодом.',
            '**Neon (верстка й інтеграція)** вбудував ці виправлення, скоротив один аналіз із 27 таблиць до шести й перегрупував великий реєстр за платформами.',
            '**Opus (голос і гігієна)** покращив читабельність, не висушивши текст, і виловив зламані маркери форматування, якорі всередині заголовків і випадкові назви AI-моделей у примітках до версій.',
          ],
        },
        {
          kind: 'p',
          text: 'Кожна сторінка взяла планку якості й покращилася за всіма пʼятьма осями, зокрема за голосом (пʼять рядків за осями показують зріз до фінального виправлення останньої сторінки, а верхній рядок показує фінальне середнє). Оскільки Neon не лише оцінював «до» й «після», а й сам редагував кожну сторінку, з огляду на розділ 03 оцінки «після» ймовірно завищені; незалежним доказом лишаються дефекти, звірені з кодом.',
        },
      ],
    },
    {
      id: 'tokens-and-routes',
      index: '05',
      nav: 'Токени й моделі',
      title: 'Токени і які моделі брати',
      blocks: [
        {
          kind: 'figure',
          id: 'fig-04-token-audit',
        },
        {
          kind: 'p',
          text: 'Понад половину токенів забрав один довгий чат координатора, який перечитував попередні пакети сторінок. На переписування сторінок пішло менше третини, а read-only аудит, що знайшов ті дефекти, використав близько 2%.',
        },
        {
          kind: 'p',
          text: 'У бенчмарку кількість ходів теж важила більше за довжину тексту: вищий рівень міркування інколи загалом витрачав менше токенів, бо вкладався в менше ходів.',
        },
        {
          kind: 'ul',
          items: [
            'Відкривайте новий чат координатора кожні один-два пакети, коли заповнено приблизно третину контекстного вікна.',
            'Давайте воркерам короткий явний список файлів, які треба прочитати.',
            'Обмежуйте виправлення після оцінювання одним-двома раундами.',
          ],
        },
        {
          kind: 'p',
          text: 'За моєю оцінкою, разом ці зміни приблизно вдвічі зменшать загальну витрату токенів за тієї самої планки якості. Графік показує початковий запуск без них.',
        },
        {
          kind: 'callout',
          label: 'Правило',
          text: 'Якщо один текст виходить двома мовами, спершу доведіть до фіналу англійську версію. Потім адаптуйте її українською й перевірте паритет 1:1.',
        },
        {
          kind: 'p',
          text: 'Усі ланцюжки нижче працюють на xhigh.',
        },
        {
          kind: 'table',
          label: 'Рекомендовані ланцюжки моделей за завданнями на рівні xhigh',
          head: [
            'Завдання',
            'Перший вибір',
            'Другий вибір',
            'Лише Opus, Neon і Sol',
          ],
          rows: [
            [
              'Окреме англійське есе або публічний текст',
              'Astra → Neon → Opus',
              'Astra → Fable → Opus',
              'Sol → Neon → Opus',
            ],
            [
              'Окремий український текст',
              'Astra → Fable → Opus',
              'Astra → Neon → Opus, зі списком українських слів',
              'Sol → Neon → Opus, з тим самим списком слів',
            ],
            [
              'Новий англійський HLS або ADR для Confluence',
              'Opus → Neon → Sol заради строгості',
              'Sol → Neon → Opus заради верстки',
              'Обидва варіанти вже використовують лише ці три моделі',
            ],
            [
              'Рефакторинг наявних документів Confluence',
              'Група 1: Sol (read-only аудит) → Neon → Opus',
              'Група 2 (реєстри, дорожні карти, матриці): Neon → Opus',
              'Обидва варіанти вже використовують лише ці три моделі',
            ],
            [
              'Один текст англійською й українською',
              'Перший вибір для англійської, далі Fable адаптує українською, а Opus перевіряє паритет',
              'Другий вибір для англійської, далі та сама адаптація й перевірка',
              'Sol → Neon → Opus англійською, далі Neon адаптує зі списком слів, а Opus перевіряє паритет',
            ],
          ],
        },
      ],
    },
    {
      id: 'summary',
      index: '06',
      nav: 'Підсумок',
      title: 'Підсумок',
      blocks: [
        {
          kind: 'p',
          text: 'Конкретні рейтинги моделей зміняться з новими релізами, а звички нижче залишаться робочими.',
        },
        {
          kind: 'ul',
          items: [
            '**Визначайтеся до чернетки.** Спершу проведіть структуроване інтервʼю й зафіксуйте коротку специфікацію, поки аудиторію, тон і межі ще легко змінити.',
            '**Розділяйте ролі.** Пишіть чернетку, вибудовуйте структуру й робіть фінальну перевірку в окремих нових чатах. Критичні документи віддавайте на ревʼю моделі з іншої родини.',
            '**Підбирайте моделі під документ.** Публічні тексти завершуйте Anti-AI перевіркою. Нові архітектурні документи можна завершувати технічним аудитом, а наявні варто перевіряти до змін у верстці.',
            '**Тримайте контекст коротким.** Відкривайте новий чат координатора кожні один-два пакети й давайте воркерам явний список файлів замість перечитування старих ходів.',
          ],
        },
        {
          kind: 'p',
          text: 'Повний процес не потрібен для короткого статусу чи буденного коментаря в задачі. Беріть його для документів, які команда має переглянути, узгодити й узяти в роботу, де рішення має бути на першому екрані, а приховані прогалини обертаються переробкою.',
        },
      ],
    },
  ],
};

export const technicalWritingWithAiArticle: Record<Lang, PlaybookContent> = {
  en,
  uk,
};
