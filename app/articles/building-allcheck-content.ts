// Bilingual content for Article 03, Building and Running AllCheck
// (/articles/building-allcheck/ and /uk/articles/building-allcheck/).
// English is finalized first via isolated writer, editor, and Anti-AI review
// stages; Ukrainian is a 1:1 adaptation with identical chapter, block, table,
// callout, figure, and numeric parity. Figures render from ./allcheck-figures
// at their { kind: 'figure' } slots.

import type { Lang } from './agentic-playbook-content';
import type { ArticleContent } from './article-content-types';

export const ALLCHECK_CHAPTER_IDS = [
  'why-allcheck',
  'the-product',
  'small-server-production',
  'controlroom',
  'operational-scars',
  'beta-reality',
  'what-comes-next',
] as const;

export const ALLCHECK_THIRD_SPEC: Record<
  Lang,
  { label: string; value: string }
> = {
  en: { label: 'Format', value: 'Case Study · Open Beta' },
  uk: { label: 'Формат', value: 'Кейс · Відкрита бета' },
};

const en: ArticleContent = {
  skip: 'Skip to content',
  title: 'Building and Running AllCheck',
  spec: {
    chapters: 'Chapters',
    reading: 'Reading Time',
    sources: ALLCHECK_THIRD_SPEC.en.label,
    published: 'Published',
  },
  readingUnit: 'min',
  sourcesUnit: () => ALLCHECK_THIRD_SPEC.en.value,
  contents: 'Contents',
  progress: 'Read',
  chapters: [
    {
      id: 'why-allcheck',
      index: '00',
      nav: 'Origin',
      title: 'Why I built AllCheck',
      blocks: [
        {
          kind: 'p',
          text: 'After watching *Stalker*, I picked up *Roadside Picnic*, the book that inspired the film. I logged the film in Letterboxd and saved the book in Goodreads. Months later, Goodreads could still tell me when I’d added the book, but nothing there pointed back to the film that had sent me looking for it. Everything else was split up the same way. TV Time knew which episode I was on, and the games people recommended were scattered across random notes.',
        },
        {
          kind: 'p',
          text: 'I wanted one place for all of that, somewhere I could look up a title while I still had it in mind or check where I’d left off without scrolling through a social feed first. The other reason came from my day job as a Solution Architect. AI had made it much easier for me to build things on my own, and I wanted to see how far one person could push a real public product once other people started trusting it with their libraries.',
        },
        {
          kind: 'p',
          text: 'Seven months and over a thousand commits later, AllCheck has 1.53 million public URLs. I run it with six operations agents, and a couple dozen people have opened early beta accounts. Building the software turned out to be the easier half. I’m still figuring out what makes someone come back to AllCheck the following week.',
        },
      ],
    },
    {
      id: 'the-product',
      index: '01',
      nav: 'Product',
      title: 'What AllCheck actually is',
      blocks: [
        {
          kind: 'p',
          text: 'AllCheck is free in open beta. You can use it in English or Ukrainian, in a light or dark theme. Films, series, books, and games share one library, but they don’t all get logged the same way. With a film, marking it watched is usually enough. When I come back to a show after a few weeks away, I want to know which season I was on and which episode I stopped at.',
        },
        {
          kind: 'table',
          label: 'What each part of AllCheck gives you',
          head: ['Feature', 'What you can do'],
          rows: [
            [
              'Unified library',
              'Keep all four media together and track a series down to the episode.',
            ],
            [
              'Import & export',
              'Bring in Letterboxd, IMDb, or Goodreads history and export your library as JSON.',
            ],
            [
              'Search & streaming',
              'Search by title, premise, or mood and check availability across 12 regional streaming platforms.',
            ],
            [
              'Journal & Soulmates',
              'Look back through your own activity or find people with similar taste.',
            ],
          ],
        },
        {
          kind: 'p',
          text: 'I wanted people to be able to try AllCheck with the collection they already had. An empty account tells you very little about whether you’d want to keep a library there. With your own history in it, you can look up a film you remember rating years ago and see how quickly it turns up. You can also spend a month adding things, decide the app isn’t for you, and take everything with you. That’s why I built the export alongside the imports.',
        },
        {
          kind: 'p',
          text: 'Rabbit Holes are for recommendations that come with a reason. They’re curated lists where a film, a novel, a series, and a game can sit side by side, with a short note on why they belong together. If what you liked about a film was its premise, a note about a game that lets you play through a similar situation gives you more to go on than another page of science fiction.',
        },
        {
          kind: 'p',
          text: 'Festivals & Awards is for evenings when I want someone else to narrow the choice. There are more than 525 festival editions to browse, from 2015 to 2026. Open any edition and each film in its selection shows where it’s streaming in your region, so you don’t have to look up half a dozen promising titles one by one before finding something you can actually watch tonight.',
        },
      ],
    },
    {
      id: 'small-server-production',
      index: '02',
      nav: 'Production',
      title: 'One small server, real production',
      blocks: [
        {
          kind: 'p',
          text: 'The public site runs on one Hetzner VPS with 2 vCPUs and 4 GiB of RAM. It’s a Docker deployment of Next.js 16 and React 19, with Prisma talking to SQLite. Requests come in through a Cloudflare Tunnel, so I can keep the server’s inbound ports closed. CI builds an immutable image, stores it in GitHub Container Registry, and deploys it over Tailscale. If something starts misbehaving after a release, I can see exactly which build is serving requests.',
        },
        { kind: 'figure', id: 'fig-ac-01-architecture' },
        {
          kind: 'p',
          text: 'SQLite has handled the catalog comfortably. A film can show up in two languages, on a festival page, and in a curated list, and all of those pages point back to the same record, so counting URLs makes the database workload sound much larger than it is. The small server gave me trouble in other ways, mostly when several jobs needed the same resources at once.',
        },
        {
          kind: 'ul',
          items: [
            '**Backups.** Temporal runs more than 25 background sync pipelines and keeps its state in PostgreSQL. Its workers could use up every available connection right when a scheduled backup needed one. Capping each worker role’s share left room for backups to run alongside the normal sync work.',
            '**Memory.** The allocator held on to nearly a quarter of the machine’s RAM after the application had finished using it. I put a bound on that, then had to be careful about how tightly I limited Temporal. With too little headroom in its container, Go’s garbage collector ate enough CPU that the sync work slowed down.',
            '**Missing posters.** A fleet of headless Chrome browsers was making 300,000 requests an hour, around 85% of all traffic. A separate scraper wave coming through residential connections in more than 50 countries tied up so many image-serving slots that catalog pages came back 200 OK with the posters missing. I limited how many poster requests any one client can hold open at once, so everyone else’s images still load.',
          ],
        },
      ],
    },
    {
      id: 'controlroom',
      index: '03',
      nav: 'ControlRoom',
      title: 'ControlRoom and six autonomous agents',
      blocks: [
        {
          kind: 'p',
          text: 'ControlRoom lives in a separate private repo and runs on my Mac at home. When the Mac goes to sleep, the agents pause, while the site keeps serving requests and sending its own email alerts. I’d rather let an automated investigation wait until morning than pay for another server running around the clock.',
        },
        {
          kind: 'p',
          text: 'The agents get read-only access to production telemetry and can’t write to the database directly. When one of them proposes a code fix, it goes through the same review and CI as any other change. Within those limits, each agent has a specific job.',
        },
        {
          kind: 'table',
          label: 'The six ControlRoom agents and their guardrails',
          head: ['Agent', 'What it does', 'Guardrail'],
          rows: [
            [
              'Log Monitor & Fixer',
              'Reads production logs every half hour, diagnoses recurring errors and slowdowns, and tests fixes on local staging.',
              'Leaves migrations, deployment, and configuration alone. Sensitive fixes wait for my decision.',
            ],
            [
              'Anti-Scraping',
              'Watches Cloudflare traffic and applies temporary edge checks during scraper waves.',
              'Saves a snapshot first, checks the site still works afterward, and rolls back on expiry or a failed check.',
            ],
            [
              'Perf Suite',
              'Checks response times from outside the site and from the server every hour, and tracks real-user timings over 24 hours.',
              'Never load-tests production and stops if the server starts shedding load.',
            ],
            [
              'Festivals Curator',
              'Matches festival selections to catalog records and prepares the updates on staging.',
              'An independent Verifier checks every match before it reaches production.',
            ],
            [
              'X Agent',
              'Scores candidate stories, schedules posts, and checks that each one went out.',
              'Daily caps, link-free posts, and at most one self-reply.',
            ],
            [
              'Reddit + Letterboxd',
              'Drafts replies and list announcements, creates missing lists, and mirrors them to Letterboxd.',
              'Checks subreddit rules first, never posts unsolicited, and always says I built AllCheck.',
            ],
          ],
        },
        {
          kind: 'p',
          text: 'I care about the expiry on those edge checks because a scraper wave can move on while regular visitors are still getting challenged on the way in. The Verifier on the festival side is there for a different reason. When two films share a title, the agent that picked one can usually explain its choice convincingly, so asking it whether it’s sure doesn’t tell me much. A second agent checks the match instead. The Curator has linked more than 14,000 records, and a mistake in how it resolves shared titles could run through a lot of festival pages before anyone happened to recognize the wrong film.',
        },
        {
          kind: 'p',
          text: 'The agents run across several model subscriptions, so work continues when one hits its quota, and switching doesn’t change what an agent is allowed to do. I wrote more about that setup in the [Agentic Playbook](/articles/agentic-playbook/).',
        },
      ],
    },
    {
      id: 'operational-scars',
      index: '04',
      nav: 'Scars',
      title: 'Three operational scars',
      blocks: [
        {
          kind: 'p',
          text: 'I used to let the X Agent keep one long chat going between scheduled runs. It seemed convenient, since each run could pick up where the last one had left off. When I finally added up the usage, that one chat had burned 19.3 billion tokens across 542 turns and 405 compactions.',
        },
        {
          kind: 'p',
          text: 'Most runs only needed to know whether the previous post had actually gone out. What they got instead was a compacted summary of a growing conversation full of older decisions and attempts, so the next run still had to work out whether the latest one had succeeded. I replaced the chat with a small state graph saved to disk. Each run now reads the recorded step and checks the delivery evidence before deciding what to do next. That cut the token bill, and it made failed posts much easier to investigate, because I can open the record and see in seconds where the job stopped instead of scrolling back through a chat.',
        },
        {
          kind: 'p',
          text: 'The other mistake was ControlRoom’s first home screen, which looked too much like Grafana. I’d put enough panels on it to fill several screens, and on a quiet afternoon I enjoyed scrolling around to see what everything was doing. When something did break, I had to do the same scrolling just to find out whether there was anything I needed to decide. I rebuilt the page around one question: what actually needs my attention right now? Everything waiting on me fits on one laptop screen now, and the timings and logs behind each item are a click away.',
        },
        {
          kind: 'p',
          text: 'The third scar was in the codebase itself. At the pace I was building AllCheck with AI, it was easy to say yes to another one-off script. Seven months in, I audited the repo and found 328 of them in `scripts/`, each with a date in its name. The audit also turned up 97.8 MB of static JSON in `src/`, duplicated lease and retry loops, and secondary scrapers that had grown far larger than the job called for.',
        },
        {
          kind: 'p',
          text: 'I turned those patterns into a rule-based scanner that never calls an LLM, and cleaned up the repo. The duplicate loops became one shared implementation, and the static JSON in `src/` dropped to 1.48 MB, a 98.5% reduction. All told, the cleanup removed 52,611 lines, about 13% of the codebase, without changing how AllCheck behaves. The scanner is now public as `deus-anti-ai-code-slop` in [deus42/deus-agent-skills](https://github.com/deus42/deus-agent-skills), and it checks every diff before I commit.',
        },
        {
          kind: 'callout',
          label: 'Lesson',
          text: 'A scheduled job should pick up from a record on disk rather than from an old chat, a first screen should show only the decisions that are still open, and every cleanup should leave behind a check that stops the same shortcut from coming back.',
        },
      ],
    },
    {
      id: 'beta-reality',
      index: '05',
      nav: 'Open beta',
      title: 'Open beta reality: bots, noise, and honest signals',
      blocks: [
        {
          kind: 'p',
          text: 'In one 30-day stretch, roughly 175,000 bot visits accounted for about 99% of the raw traffic in Umami. Once I filtered those out, I was looking at around 18 real visitors a day. That was humbling, but I’d rather know it than keep optimizing a product for headless Chrome. With numbers that small, I want to know what brought each person to the site, especially the ones who stayed long enough to make an account.',
        },
        { kind: 'figure', id: 'fig-ac-02-beta-signals' },
        {
          kind: 'p',
          text: 'During that same month, the X Agent spent over a billion tokens on nearly 400 automated posts. I couldn’t attribute a single signup to them, and the account ended up locked. Google, meanwhile, had barely a hundred catalog URLs indexed, and close to 10% of the people it sent signed up. A catalog page is a natural way in for someone who’s already looking up a film.',
        },
        {
          kind: 'p',
          text: 'Over half of all signups came from Reddit, led by a single reply on r/TVTime where I said up front that AllCheck was mine and explained how it works. More than 35% of the visitors who came through that reply signed up. It’s a tiny sample, so I don’t read much into the percentage. What I can do is go back and read the question that prompted the reply, which tells me a lot more about why someone was willing to try a different tracker.',
        },
        {
          kind: 'p',
          text: 'Nearly 80% of new accounts activated on Day 1, and the largest imports ran to around 4,500 titles. Nobody moves years of history over out of idle curiosity, so those people clearly cared. And yet only about 10% came back after Day 7. The numbers show me the import, but not what happened the next time that person finished a film or sat down to watch another episode, and that gap is the main thing I need to understand now.',
        },
      ],
    },
    {
      id: 'what-comes-next',
      index: '06',
      nav: 'Next',
      title: 'What happens next',
      blocks: [
        {
          kind: 'p',
          text: 'I’m pausing new features for a while so I can talk to people who imported a library. I want to hear how it looked when they first opened it and which app they reached for the next time they had something to log. If an import dropped the season they were on, I have an importer to fix. If everything came across fine and they simply opened TV Time the next week out of habit, more import features won’t help, and I need to understand what keeps them there.',
        },
        {
          kind: 'p',
          text: 'I’m also getting much more of the catalog into Google’s index, to see how that signup rate holds up when search visitors land on a far wider range of titles. On X, I’m cutting posting to a quarter of what it was and putting that time into replying to people who are looking for a tracker and into lists that will still be worth finding a few months from now.',
        },
        {
          kind: 'p',
          text: 'If you try [AllCheck](https://allcheck.app/?utm_source=deus&utm_medium=referral&utm_campaign=article-allcheck), I’d love to hear what worked and where you gave up. And if you already brought your library over and never came back, I’d really like to know what happened. You can reach me on [LinkedIn](https://www.linkedin.com/in/deus42/) or [X](https://x.com/deuslexic).',
        },
      ],
    },
  ],
};

const uk: ArticleContent = {
  skip: 'Перейти до тексту',
  title: 'Як я будую й тримаю AllCheck',
  spec: {
    chapters: 'Розділи',
    reading: 'Час читання',
    sources: ALLCHECK_THIRD_SPEC.uk.label,
    published: 'Опубліковано',
  },
  readingUnit: 'хв',
  sourcesUnit: () => ALLCHECK_THIRD_SPEC.uk.value,
  contents: 'Зміст',
  progress: 'Прочитано',
  chapters: [
    {
      id: 'why-allcheck',
      index: '00',
      nav: 'Витоки',
      title: 'Навіщо я зробив AllCheck',
      blocks: [
        {
          kind: 'p',
          text: 'Подивившись «Сталкера», я взявся за «Пікнік на узбіччі», книжку, за мотивами якої його зняли. Фільм я записав у Letterboxd, а книжку зберіг у Goodreads. Через кілька місяців Goodreads усе ще памʼятав, коли я її додав, але ніщо там не вело назад до фільму, через який я взагалі почав її шукати. З усім іншим було так само. TV Time знав, на якій я серії, а ігри, які мені радили, були розкидані по різних нотатках.',
        },
        {
          kind: 'p',
          text: 'Мені хотілося одного місця для всього цього, де можна знайти твір, поки назва ще не вилетіла з голови, або глянути, на чому я зупинився, і не гортати спершу соціальну стрічку. Друга причина прийшла з основної роботи, де я Solution Architect. З AI мені стало набагато простіше будувати щось самому, і я захотів перевірити, як далеко одна людина може зайти зі справжнім публічним продуктом, коли йому почнуть довіряти свої бібліотеки інші люди.',
        },
        {
          kind: 'p',
          text: 'Минуло сім місяців і понад тисяча комітів. Зараз в AllCheck 1,53 мільйона публічних URL. Тримаю я його разом із шістьма операційними агентами, а зо два десятки людей уже завели ранні бета-акаунти. Написати сам софт виявилося легшою половиною роботи. А от що змушує людину повернутися в AllCheck наступного тижня, я досі зʼясовую.',
        },
      ],
    },
    {
      id: 'the-product',
      index: '01',
      nav: 'Продукт',
      title: 'Що це за продукт',
      blocks: [
        {
          kind: 'p',
          text: 'У відкритій беті AllCheck безкоштовний. Користуватися ним можна українською чи англійською, у світлій або темній темі. Фільми, серіали, книжки та ігри живуть в одній бібліотеці, але записуються вони по-різному. Для фільму зазвичай досить позначити, що подивився. А коли я повертаюся до серіалу після кількох тижнів перерви, мені треба знати, який це був сезон і на якій серії я зупинився.',
        },
        {
          kind: 'table',
          label: 'Що дає кожен розділ AllCheck',
          head: ['Можливість', 'Що можна зробити'],
          rows: [
            [
              'Єдина бібліотека',
              'Тримати всі чотири види медіа разом і вести серіал аж до окремої серії.',
            ],
            [
              'Імпорт та експорт',
              'Перенести історію з Letterboxd, IMDb чи Goodreads і вивантажити свою бібліотеку в JSON.',
            ],
            [
              'Пошук і стримінг',
              'Шукати за назвою, завʼязкою чи настроєм і бачити, де це є на 12 регіональних стримінгових платформах.',
            ],
            [
              'Щоденник і Соулмейти',
              'Переглянути власну активність або знайти людей зі схожим смаком.',
            ],
          ],
        },
        {
          kind: 'p',
          text: 'Я хотів, щоб AllCheck можна було спробувати з колекцією, яка в людини вже є. Порожній акаунт мало що скаже про те, чи захочеться тримати там бібліотеку. А коли в ньому ваша власна історія, можна пошукати фільм, який ви оцінили багато років тому, і побачити, як швидко він знайдеться. Можна й місяць щось додавати, вирішити, що застосунок вам не підходить, і забрати все із собою. Тому експорт я робив одразу разом з імпортами.',
        },
        {
          kind: 'p',
          text: 'Кролячі нори я зробив для рекомендацій, які йдуть разом із поясненням. Це кураторські добірки, де фільм, роман, серіал і гра можуть стояти поруч, а коротка нотатка каже, чому вони разом. Якщо у фільмі вас зачепила завʼязка, нотатка про гру, де схожу ситуацію можна пройти самому, дасть вам більше, ніж ще одна сторінка з науковою фантастикою.',
        },
        {
          kind: 'p',
          text: 'Фестивалі та премії я відкриваю у вечори, коли хочу, щоб вибір за мене звузив хтось інший. Там можна погортати понад 525 фестивальних випусків, з 2015 до 2026 року. Відкриваєте будь-який, і біля кожного фільму з його відбору видно, де він є на стримінгах у вашому регіоні. Тож не треба по одному перевіряти пів десятка цікавих фільмів, перш ніж знайдеться щось, що справді можна подивитися сьогодні ввечері.',
        },
      ],
    },
    {
      id: 'small-server-production',
      index: '02',
      nav: 'Продакшн',
      title: 'Один малий сервер і справжній прод',
      blocks: [
        {
          kind: 'p',
          text: 'Публічний сайт працює на одному VPS від Hetzner із 2 vCPU і 4 GiB памʼяті. Усередині Docker із Next.js 16 і React 19, а до SQLite ходить Prisma. Запити приходять через Cloudflare Tunnel, тож вхідні порти сервера я можу тримати закритими. CI збирає незмінний образ, кладе його в GitHub Container Registry і деплоїть через Tailscale. Якщо після релізу щось починає чудити, я точно бачу, яка саме збірка обслуговує запити.',
        },
        { kind: 'figure', id: 'fig-ac-01-architecture' },
        {
          kind: 'p',
          text: 'SQLite спокійно тягне каталог. Той самий фільм може зʼявитися двома мовами, на сторінці фестивалю і в кураторській добірці, і всі ці сторінки ведуть до одного запису, тож за кількістю URL навантаження на базу здається набагато більшим, ніж є насправді. Клопоту малий сервер мені завдавав в іншому, здебільшого коли кільком задачам одночасно були потрібні ті самі ресурси.',
        },
        {
          kind: 'ul',
          items: [
            '**Бекапи.** Temporal крутить понад 25 фонових пайплайнів синхронізації і тримає свій стан у PostgreSQL. Його воркери могли зайняти всі доступні зʼєднання саме тоді, коли одне з них було потрібне плановому бекапу. Я обмежив, яку частку зʼєднань може брати кожна роль воркерів, і тепер бекапи спокійно йдуть поруч зі звичайною синхронізацією.',
            '**Памʼять.** Алокатор тримав майже чверть оперативної памʼяті машини й після того, як застосунок переставав нею користуватися. Я поставив цьому межу, а далі мусив обережно підбирати, наскільки жорстко обмежувати Temporal. Коли його контейнеру бракувало запасу, збирач сміття Go зʼїдав стільки CPU, що синхронізація сповільнювалася.',
            '**Зниклі постери.** Ботоферма на headless Chrome робила 300 тисяч запитів на годину, близько 85% усього трафіку. Окрема хвиля скрейперів, що йшла через домашні підключення з понад 50 країн, займала стільки слотів віддачі зображень, що сторінки каталогу поверталися з 200 OK, але без постерів. Я обмежив кількість запитів на постери, які один клієнт може тримати відкритими одночасно, тож у решти картинки й далі вантажаться.',
          ],
        },
      ],
    },
    {
      id: 'controlroom',
      index: '03',
      nav: 'ControlRoom',
      title: 'ControlRoom і шість автономних агентів',
      blocks: [
        {
          kind: 'p',
          text: 'ControlRoom живе в окремому приватному репозиторії й працює в мене вдома на Mac. Коли Mac засинає, агенти стають на паузу, а сайт і далі обслуговує запити та сам надсилає алерти на пошту. Хай краще автоматичне розслідування почекає до ранку, ніж я платитиму за ще один сервер, що працює цілодобово.',
        },
        {
          kind: 'p',
          text: 'Агенти мають доступ до телеметрії з проду лише на читання й не можуть писати в базу напряму. Коли хтось із них пропонує виправлення в коді, воно проходить те саме ревʼю й той самий CI, що й будь-яка інша зміна. У цих межах у кожного агента своя конкретна робота.',
        },
        {
          kind: 'table',
          label: 'Шість агентів ControlRoom і їхні запобіжники',
          head: ['Агент', 'Що робить', 'Запобіжник'],
          rows: [
            [
              'Log Monitor & Fixer',
              'Щопівгодини читає логи з проду, діагностує помилки й уповільнення, що повторюються, і перевіряє виправлення на локальному стейджингу.',
              'Не чіпає міграцій, деплою та конфігурації. Чутливі виправлення чекають на моє рішення.',
            ],
            [
              'Anti-Scraping',
              'Стежить за трафіком у Cloudflare і під час хвиль скрейперів вмикає тимчасові перевірки відвідувачів на edge.',
              'Спершу зберігає знімок стану, потім перевіряє, чи сайт працює нормально, і відкочує зміни, коли спливає термін або перевірка не проходить.',
            ],
            [
              'Perf Suite',
              'Щогодини міряє час відповіді ззовні й із самого сервера та стежить за швидкістю в реальних користувачів за останні 24 години.',
              'Ніколи не влаштовує навантажувальних тестів на проді й зупиняється, якщо сервер починає скидати навантаження.',
            ],
            [
              'Festivals Curator',
              'Зіставляє фільми з фестивальних відборів із записами каталогу й готує оновлення на стейджингу.',
              'Незалежний Verifier перевіряє кожен збіг, перш ніж він потрапить на прод.',
            ],
            [
              'X Agent',
              'Оцінює потенційні теми, планує пости й перевіряє, чи кожен справді вийшов.',
              'Денні ліміти, пости без посилань і щонайбільше одна відповідь на власний пост.',
            ],
            [
              'Reddit + Letterboxd',
              'Готує чернетки відповідей та анонсів списків, створює списки, яких бракує, і дублює їх у Letterboxd.',
              'Спершу перевіряє правила сабредиту, ніколи не пише без запиту й завжди каже, що AllCheck зробив я.',
            ],
          ],
        },
        {
          kind: 'p',
          text: 'Термін дії цих перевірок на edge для мене важливий, бо хвиля скрейперів може вже піти далі, а звичайних відвідувачів на вході все ще перевірятимуть. Verifier на фестивальному боці потрібен з іншої причини. Коли два фільми мають однакову назву, агент, який вибрав один із них, зазвичай переконливо пояснить свій вибір, тому питати в нього, чи він упевнений, мало що дає. Збіг натомість перевіряє інший агент. Curator уже привʼязав понад 14 тисяч записів, і помилка в тому, як він розрізняє фільми з однаковими назвами, могла б розійтися по багатьох фестивальних сторінках раніше, ніж хтось випадково помітив би, що фільм не той.',
        },
        {
          kind: 'p',
          text: 'Агенти працюють через кілька підписок на моделі, тож робота не зупиняється, коли одна з них упирається в ліміт, а перемикання не змінює того, що агентові дозволено. Докладніше про це я писав у статті [Agentic Playbook](/uk/articles/agentic-playbook/).',
        },
      ],
    },
    {
      id: 'operational-scars',
      index: '04',
      nav: 'Шрами',
      title: 'Три операційні шрами',
      blocks: [
        {
          kind: 'p',
          text: 'Раніше я дозволяв X Agent тягнути один довгий чат від одного планового запуску до наступного. Це здавалося зручним, бо кожен запуск міг продовжити з того місця, де зупинився попередній. Коли я нарешті порахував витрати, виявилося, що цей один чат спалив 19,3 мільярда токенів за 542 ходи й 405 стиснень контексту.',
        },
        {
          kind: 'p',
          text: 'Більшості запусків треба було знати тільки одне: чи попередній пост справді вийшов. Натомість вони отримували стиснутий переказ розмови, яка все росла й була повна старих рішень і спроб, тому наступний запуск однаково мусив зʼясовувати, чи вдався останній. Я замінив чат невеликим графом станів, який лежить на диску. Тепер кожен запуск читає записаний крок і перевіряє підтвердження доставки, а вже тоді вирішує, що робити далі. Рахунок за токени зменшився, а розбиратися з невдалими постами стало набагато простіше, бо я відкриваю запис і за кілька секунд бачу, де робота зупинилася, а не гортаю чат назад.',
        },
        {
          kind: 'p',
          text: 'Другою помилкою був перший головний екран ControlRoom, надто схожий на Grafana. Панелей я туди наставив на кілька екранів, і спокійного дня мені навіть подобалося гортати й дивитися, що там чим зайняте. А коли щось справді ламалося, доводилося гортати так само, тільки щоб зрозуміти, чи є там щось, що маю вирішити я. Я перебудував сторінку довкола одного питання: що справді потребує моєї уваги просто зараз? Тепер усе, що чекає на мене, вміщається на одному екрані ноутбука, а заміри й логи до кожного пункту відкриваються в один клік.',
        },
        {
          kind: 'p',
          text: 'Третій шрам був у самому коді. У тому темпі, в якому я будував AllCheck з AI, легко було сказати «так» ще одному одноразовому скрипту. Через сім місяців я провів аудит репозиторію й знайшов у `scripts/` 328 таких скриптів, кожен із датою в назві. Аудит також виявив 97,8 МБ статичного JSON у `src/`, продубльовані цикли lease і повторних спроб та другорядні скрейпери, які розрослися значно більше, ніж було треба для їхньої роботи.',
        },
        {
          kind: 'p',
          text: 'Ці патерни я перетворив на сканер, який працює за правилами й ніколи не викликає LLM, і почистив репозиторій. Продубльовані цикли стали однією спільною реалізацією, а статичний JSON у `src/` зменшився до 1,48 МБ, тобто на 98,5%. Загалом прибирання забрало 52\u00a0611 рядків, близько 13% усього коду, а поведінка AllCheck не змінилася. Тепер сканер опубліковано як `deus-anti-ai-code-slop` у [deus42/deus-agent-skills](https://github.com/deus42/deus-agent-skills), і він перевіряє кожен diff, перш ніж я зроблю коміт.',
        },
        {
          kind: 'callout',
          label: 'Урок',
          text: 'Планова задача має продовжувати роботу із запису на диску, а не зі старого чату. На першому екрані місце тільки рішенням, яких ще не ухвалено. Кожне прибирання має лишати по собі перевірку, яка не дасть знову піти тим самим легким шляхом.',
        },
      ],
    },
    {
      id: 'beta-reality',
      index: '05',
      nav: 'Відкрита бета',
      title: 'Реальність відкритої бети: боти, шум і чесні сигнали',
      blocks: [
        {
          kind: 'p',
          text: 'За один 30-денний відрізок близько 175 тисяч візитів ботів становили приблизно 99% сирого трафіку в Umami. Коли я їх відфільтрував, залишилося десь 18 справжніх відвідувачів на день. Це протверезило, але краще вже знати, ніж і далі оптимізувати продукт під headless Chrome. З такими малими числами мені хочеться знати, що привело на сайт кожну людину, особливо тих, хто затримався достатньо, щоб завести акаунт.',
        },
        { kind: 'figure', id: 'fig-ac-02-beta-signals' },
        {
          kind: 'p',
          text: 'За той самий місяць X Agent витратив понад мільярд токенів на майже 400 автоматичних постів. Жодної реєстрації я з ними повʼязати не зміг, а акаунт зрештою заблокували. У Google тим часом проіндексувалася заледве сотня URL каталогу, і майже 10% людей, які прийшли звідти, зареєструвалися. Для людини, яка вже й так шукає фільм, сторінка каталогу стає природним входом.',
        },
        {
          kind: 'p',
          text: 'Понад половину всіх реєстрацій дав Reddit, і найбільше з них принесла одна відповідь у r/TVTime, де я одразу сказав, що AllCheck мій, і пояснив, як він працює. Із відвідувачів, які прийшли з тієї відповіді, зареєструвалося понад 35%. Вибірка крихітна, тому на сам відсоток я особливо не зважаю. Зате можу повернутися й перечитати питання, на яке тоді відповідав, і воно каже мені значно більше про те, чому людина була готова спробувати інший трекер.',
        },
        {
          kind: 'p',
          text: 'Майже 80% нових акаунтів активувалися першого ж дня, а найбільші імпорти сягали близько 4500 творів. Ніхто не переносить роки своєї історії просто з цікавості, тож цим людям було явно не байдуже. І все ж після сьомого дня повернулося лише близько 10%. Цифри показують мені імпорт, але не те, що сталося, коли ця людина наступного разу додивилася фільм чи сіла за нову серію, і саме цю прогалину мені зараз треба зрозуміти насамперед.',
        },
      ],
    },
    {
      id: 'what-comes-next',
      index: '06',
      nav: 'Що далі',
      title: 'Що далі в беті',
      blocks: [
        {
          kind: 'p',
          text: 'Нові функції я на якийсь час ставлю на паузу, щоб поговорити з людьми, які імпортували бібліотеку. Хочу почути, який вигляд вона мала, коли вони вперше її відкрили, і за який застосунок вони взялися наступного разу, коли треба було щось записати. Якщо імпорт загубив сезон, на якому людина зупинилася, мені треба лагодити імпортер. А якщо все перенеслося нормально й наступного тижня вона просто за звичкою відкрила TV Time, нові можливості імпорту не допоможуть, і мені треба зрозуміти, що її там тримає.',
        },
        {
          kind: 'p',
          text: 'Паралельно я заводжу в індекс Google значно більшу частину каталогу. Хочу побачити, чи втримається той відсоток реєстрацій, коли люди з пошуку потраплятимуть на набагато ширше коло творів. В X я скорочую кількість постів до чверті від того, що було, а час, що звільнився, витрачаю на відповіді людям, які шукають трекер, і на списки, які варто буде знайти й через кілька місяців.',
        },
        {
          kind: 'p',
          text: 'Якщо спробуєте [AllCheck](https://allcheck.app/?utm_source=deus&utm_medium=referral&utm_campaign=article-allcheck), буду радий почути, що спрацювало, а в який момент ви здалися. А якщо ви вже перенесли свою бібліотеку й більше не повернулися, мені дуже хочеться знати, що сталося. Написати мені можна в [LinkedIn](https://www.linkedin.com/in/deus42/) або [X](https://x.com/deuslexic).',
        },
      ],
    },
  ],
};

export const buildingAllcheckArticle: Record<Lang, ArticleContent> = {
  en,
  uk,
};
