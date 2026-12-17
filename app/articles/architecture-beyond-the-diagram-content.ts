// Bilingual content for Article 04, Architecture Beyond the Diagram
// (/articles/architecture-beyond-the-diagram/ and
// /uk/articles/architecture-beyond-the-diagram/).
// English is finalized first via isolated writer, editor, and Anti-AI review
// stages; Ukrainian is a 1:1 adaptation with identical chapter, block, table,
// callout, figure, and link parity. Fig. 01 renders from ./architecture-figures
// at its { kind: 'figure' } slot.

import type { Lang } from './agentic-playbook-content';
import type { ArticleContent } from './article-content-types';

export const ARCHITECTURE_CHAPTER_IDS = [
  'what-the-job-looks-like',
  'before-the-first-box',
  'between-the-teams',
  'checking-live-systems',
  'checking-the-design',
  'where-it-still-goes-wrong',
] as const;

export const ARCHITECTURE_THIRD_SPEC: Record<
  Lang,
  { label: string; value: string }
> = {
  en: { label: 'Format', value: 'Essay · Practice' },
  uk: { label: 'Формат', value: 'Есе · Практика' },
};

const en: ArticleContent = {
  skip: 'Skip to content',
  title: 'Architecture Beyond the Diagram',
  spec: {
    chapters: 'Chapters',
    reading: 'Reading Time',
    sources: ARCHITECTURE_THIRD_SPEC.en.label,
    published: 'Published',
  },
  readingUnit: 'min',
  sourcesUnit: () => ARCHITECTURE_THIRD_SPEC.en.value,
  contents: 'Contents',
  progress: 'Read',
  chapters: [
    {
      id: 'what-the-job-looks-like',
      index: '00',
      nav: 'Reality',
      title: 'What the job looks like',
      blocks: [
        {
          kind: 'p',
          text: 'A customer signs a license agreement in March. We set up the account in April, and the customer starts using the product in May. When does the first year end?',
        },
        {
          kind: 'p',
          text: 'People usually picture a Solution Architect drawing boxes on a whiteboard. I do that too. In a typical week I might start by talking that question through with the product and business teams. Even if we agree on first use, we still have to decide whether signing in to fill out a profile counts.',
        },
        {
          kind: 'p',
          text: 'Later that week I might test an import against a running system to find out where a batch limit from an old diagram actually lives. Or I’ll sit down with two engineering teams, and we’ll end up dropping an integration before anyone starts building it.',
        },
        {
          kind: 'p',
          text: 'Much of my work is following a rule like that license term from the call where we agree on it to the running product. Once we know where the system enforces it, we can usually automate a check that keeps it working through the next release.',
        },
      ],
    },
    {
      id: 'before-the-first-box',
      index: '01',
      nav: 'Discovery',
      title: 'Before the first box',
      blocks: [
        {
          kind: 'p',
          text: 'Suppose a company buys 100 seats. The buyer wants one order and one invoice and may not know for another month who’ll use the last few seats. That’s a problem if the first field we require at checkout is the employee’s email address. I ask legal who’s signing the agreement and agree with product and the business team on whether the buyer can reassign a seat. With security, I check how we match an employee signing in through SSO to an assigned seat.',
        },
        {
          kind: 'p',
          text: 'We could run the existing single-seat checkout 100 times. We’d have 100 synthetic orders to match back to one purchase, and if the job stopped halfway through, we’d have to figure out which ones we could safely retry. I’d keep one order and create 100 seat entitlements against it. Employees can activate their seats independently, billing can issue one invoice, and reporting can track how many seats are in use.',
        },
        { kind: 'figure', id: 'fig-arch-01-order-model' },
        {
          kind: 'p',
          text: 'I’d use separate orders if each employee signed a contract or paid individually. Even with a single buyer, I’d check whether separate legal entities or tax jurisdictions require us to split the purchase.',
        },
      ],
    },
    {
      id: 'between-the-teams',
      index: '02',
      nav: 'Boundaries',
      title: 'Who owns the event?',
      blocks: [
        {
          kind: 'p',
          text: 'With five to eight engineering teams working on a launch, I can go through each team’s design separately, agree with pretty much everything in it, and still have a problem once I put them together. The seams between those designs are my part of the job.',
        },
        {
          kind: 'p',
          text: 'Say the reporting team already gets subscription details from commerce and wants activation dates as well. Adding a field to the existing feed looks like a small change. For the commerce team, it means subscribing to events from the access service, storing a copy of the activation date, and passing it along. They have no other use for it.',
        },
        {
          kind: 'p',
          text: 'I’d have the reporting team subscribe directly to the access team’s existing event stream. Before we settle on the contract, I’d ask to see the report. A list of people who have access today and a count of last month’s activations need different things from the same stream.',
        },
        {
          kind: 'p',
          text: 'Take a user who activated a subscription on Friday and had access revoked on Monday. If the revocation arrives first, the late activation could put that user back on the list. We can avoid that by keeping the state with the highest version number for each subscription. We still need Friday’s event for the historical count, though. If it arrives twice, we can use the event ID to count it once.',
        },
        {
          kind: 'p',
          text: 'I’d get the teams together to agree on who publishes each change, what the version number tracks, and which identifier stays the same when we resend an event. Changing any of that later means coordinating a migration with every consumer. The reporting team can decide how to store its own copy when it starts building the report.',
        },
      ],
    },
    {
      id: 'checking-live-systems',
      index: '03',
      nav: 'Live Systems',
      title: 'What I check before we commit',
      blocks: [
        {
          kind: 'p',
          text: 'I don’t sit down and read service code line by line. I also don’t take “we built that a few releases ago” on faith. Quite often the feature is there and works perfectly well for the only application that’s ever called it.',
        },
        {
          kind: 'p',
          text: 'I point a read-only AI agent at the repositories to trace a request from the API down to the database and pull out the exact validation rules and schema constraints. Then I test the API directly or walk through a live request with one of the engineers. What’s in the repository might still be waiting for a release, and the limit in the running system might come from configuration.',
        },
        {
          kind: 'p',
          text: 'Three assumptions come up on most launches I work on.',
        },
        {
          kind: 'table',
          label: 'What I check before we commit',
          head: [
            'Common assumption',
            'What I verify',
            'What breaks if skipped',
          ],
          rows: [
            [
              'A request can contain several items.',
              'Can I submit two items together and retrieve both later?',
              'A unique constraint blocks the second item, or a lookup returns only the first.',
            ],
            [
              'We can raise the import limit.',
              'Is the limit in the UI, the API, or the database?',
              'Larger batches pass the UI check and fail partway through a migration.',
            ],
            [
              'We can retry a partial refund.',
              'Does the same idempotency key survive a timeout and an asynchronous retry?',
              'A second refund goes through while the first is still pending.',
            ],
          ],
        },
        {
          kind: 'p',
          text: 'With refunds, I also try the opposite case in a test environment. What happens if a customer returns two items of the same price an hour apart? Both partial refunds should go through against the same payment. If we use the payment ID as the idempotency key, we’ve prevented the duplicate and made the second refund impossible. Each refund needs its own key, and every retry of that refund has to reuse it.',
        },
      ],
    },
    {
      id: 'checking-the-design',
      index: '04',
      nav: 'Verification',
      title: 'What I can check automatically',
      blocks: [
        {
          kind: 'p',
          text: 'I keep the architecture spec, API contracts, and diagram sources under version control. With docs as code, I can run the same checks after every edit. A script compares the operations in a sequence diagram with the API contract and validates examples in the spec against the current schema. That catches renamed operations, missing required fields, and changes in field types.',
        },
        {
          kind: 'p',
          text: 'Some mistakes pass every check. Say a customer cancels a subscription halfway through the month and asks for a refund. The time we approve the refund and the end of the month are both valid timestamps, and the schema accepts either one. Whether we revoke access on approval or let the customer finish the month is a decision I need from product and the business side. Once we agree, we can test whether that customer can still open the product the following day.',
        },
        {
          kind: 'p',
          text: 'Until then, that decision is *Open* in the spec. *Known* covers what we’ve verified, with links to the evidence, and *Assumed* covers what we still need to test. I keep *Open* and *Deferred* separate. A decision two teams need before they can start work is open. Deferring one means we’ve agreed we can safely build without it for now.',
        },
        {
          kind: 'p',
          text: 'Read-only agents have made the tracing I described earlier much faster, especially when a request crosses several languages and repositories. I wrote about how I split up that work and set limits on each role in the [Agentic Playbook](/articles/agentic-playbook/). I also use agents to write the consistency checks, then deliberately break a contract to see whether the checks fail.',
        },
        {
          kind: 'p',
          text: 'For a contract review, I start a fresh chat with a different model family, following the process in [Technical Writing with AI](/articles/technical-writing-with-ai/). I’ll often give it just the contract and ask for a sequence of requests that would leave two systems disagreeing about the same order. If I can reproduce the failure, I agree with the teams on who owns the fix.',
        },
        {
          kind: 'p',
          text: 'The skills behind this workflow are public in [deus42/deus-agent-skills](https://github.com/deus42/deus-agent-skills): `deus-architect` for specs, `deus-drawing` for diagrams, and `deus-cross-model-review` for cross-family reviews.',
        },
      ],
    },
    {
      id: 'where-it-still-goes-wrong',
      index: '05',
      nav: 'Scars',
      title: 'Where I’ve gotten it wrong',
      blocks: [
        {
          kind: 'p',
          text: 'I’ve taken “it already works in production” at face value and only found out during integration that we were talking about slightly different things. By then the teams had to redo work because I’d put an assumption in the design as if I’d verified it.',
        },
        {
          kind: 'p',
          text: 'I once spent most of a leadership review explaining how we’d implement a change and left myself a few minutes to get a decision. These days, if the choice is between moving the launch and leaving a feature out of the first release, I open with what each option costs us, which one I recommend, and exactly what I need approved.',
        },
        {
          kind: 'p',
          text: 'I’ve also spent hours polishing a sequence diagram while the product and commercial teams were still changing the rules. A couple of examples in a shared document would have been easier to work through with them and a lot quicker to change.',
        },
        {
          kind: 'callout',
          label: 'Rule of thumb',
          text: 'Ask for one customer whose outcome depends on how you read the rule. It’s usually quicker to agree on what should happen to that customer than to keep refining the wording.',
        },
        {
          kind: 'p',
          text: 'Back to the license I started with. If it runs for a year from first use in May, the customer should still have access the following April. Product and the business side settle what counts as first use, and the teams agree on which service records it and how the others hear about it. Before I sign off, I check which date the running system actually stores. The automated test keeps the signing, setup, and first-use dates in different months, because if all three fall on the same day, it passes even when we’ve picked the wrong field.',
        },
        {
          kind: 'p',
          text: 'I’m still responsible for that rule after launch. If we cut the customer off in March, I’ll work with the teams to restore access, find out who else lost it early, and fix the rule in the service that applies it. A diagram helps me explain a design, but I judge the work by whether rules like this one still hold in production.',
        },
      ],
    },
  ],
};

const uk: ArticleContent = {
  skip: 'Перейти до тексту',
  title: 'Архітектура за межами діаграми',
  spec: {
    chapters: 'Розділи',
    reading: 'Час читання',
    sources: ARCHITECTURE_THIRD_SPEC.uk.label,
    published: 'Опубліковано',
  },
  readingUnit: 'хв',
  sourcesUnit: () => ARCHITECTURE_THIRD_SPEC.uk.value,
  contents: 'Зміст',
  progress: 'Прочитано',
  chapters: [
    {
      id: 'what-the-job-looks-like',
      index: '00',
      nav: 'Реальність',
      title: 'Який вигляд має ця робота',
      blocks: [
        {
          kind: 'p',
          text: 'Клієнт підписує ліцензійну угоду в березні. У квітні ми налаштовуємо акаунт, а в травні клієнт починає користуватися продуктом. Коли закінчується перший рік?',
        },
        {
          kind: 'p',
          text: 'Люди зазвичай уявляють, як Solution Architect малює квадратики на дошці. Це я теж роблю. Звичайний тиждень у мене може початися з того, що я обговорюю це питання про перший рік із продуктовою та бізнес-командами. Навіть якщо ми зійдемося на першому використанні, ще треба вирішити, чи рахується вхід в акаунт лише для того, щоб заповнити профіль.',
        },
        {
          kind: 'p',
          text: 'Пізніше того ж тижня я можу протестувати імпорт на системі, яка вже працює, щоб зʼясувати, де насправді живе ліміт на розмір пакета, вказаний на старій діаграмі. Або сяду з двома інженерними командами, і ми зрештою відмовимося від інтеграції ще до того, як хтось почне її будувати.',
        },
        {
          kind: 'p',
          text: 'Чимала частина моєї роботи зводиться до того, щоб простежити правило на кшталт цього строку дії ліцензії від дзвінка, на якому ми про нього домовляємося, до продукту, який уже працює. Коли ми знаємо, де саме система його застосовує, зазвичай можна автоматизувати перевірку, завдяки якій правило переживе наступний реліз.',
        },
      ],
    },
    {
      id: 'before-the-first-box',
      index: '01',
      nav: 'Правила',
      title: 'До першого квадратика',
      blocks: [
        {
          kind: 'p',
          text: 'Припустімо, компанія купує 100 місць. Покупець хоче одне замовлення й один рахунок і, можливо, ще місяць не знатиме, хто користуватиметься останніми кількома місцями. Це проблема, якщо під час оформлення замовлення ми першим ділом вимагаємо email працівника. У юристів я питаю, хто підписує угоду, а з продуктом і бізнесом узгоджую, чи може покупець перепризначити місце. З безпекою перевіряю, як ми зіставляємо працівника, який входить через SSO, з призначеним місцем.',
        },
        {
          kind: 'p',
          text: 'Ми могли б 100 разів прогнати наявне оформлення замовлення на одне місце. Тоді ми мали б 100 штучних замовлень, які треба зіставляти з однією покупкою, а якби завдання зупинилося на півдорозі, довелося б зʼясовувати, які з них можна безпечно повторити. Я залишив би одне замовлення й створив би до нього 100 прав на місце. Працівники можуть активувати свої місця незалежно один від одного, білінг може виставити один рахунок, а звітність може відстежувати, скільки місць використовується.',
        },
        { kind: 'figure', id: 'fig-arch-01-order-model' },
        {
          kind: 'p',
          text: 'Окремі замовлення я зробив би, якби кожен працівник сам підписував договір або сам платив. Навіть коли покупець один, я перевірив би, чи не вимагають різні юридичні особи або податкові юрисдикції розділити покупку.',
        },
      ],
    },
    {
      id: 'between-the-teams',
      index: '02',
      nav: 'Межі',
      title: 'Кому належить подія?',
      blocks: [
        {
          kind: 'p',
          text: 'Коли над запуском працює від пʼяти до восьми інженерних команд, я можу окремо переглянути дизайн кожної, погодитися майже з усім і все одно отримати проблему, щойно складу їх докупи. Стики між цими дизайнами і є моєю частиною роботи.',
        },
        {
          kind: 'p',
          text: 'Скажімо, команда звітності вже отримує від комерції дані про підписки і хоче отримувати ще й дати активації. Додати поле до наявного потоку даних здається дрібною зміною. Для команди комерції це означає підписатися на події сервісу доступу, зберігати копію дати активації й передавати її далі. Самій комерції ця дата більше ні для чого не потрібна.',
        },
        {
          kind: 'p',
          text: 'Я підписав би команду звітності напряму на наявний потік подій команди доступу. Перш ніж ми остаточно узгодимо контракт, я попросив би показати звіт. Списку людей, які мають доступ сьогодні, і кількості активацій за минулий місяць потрібні від того самого потоку різні речі.',
        },
        {
          kind: 'p',
          text: 'Візьмімо користувача, який активував підписку в пʼятницю, а в понеділок у нього відкликали доступ. Якщо відкликання прийде першим, запізніла активація може повернути цього користувача до списку. Цього можна уникнути, якщо для кожної підписки зберігати стан із найбільшим номером версії. Але пʼятнична подія нам усе одно потрібна, щоб порахувати минулі активації. Якщо вона прийде двічі, за ID події ми порахуємо її один раз.',
        },
        {
          kind: 'p',
          text: 'Я зібрав би команди разом, щоб домовитися, хто публікує кожну зміну, що саме відстежує номер версії і який ідентифікатор лишається тим самим, коли ми надсилаємо подію повторно. Змінювати щось із цього пізніше означає узгоджувати міграцію з кожним споживачем. А як зберігати власну копію, команда звітності може вирішити, коли почне будувати звіт.',
        },
      ],
    },
    {
      id: 'checking-live-systems',
      index: '03',
      nav: 'Реальні системи',
      title: 'Що я перевіряю до остаточного рішення',
      blocks: [
        {
          kind: 'p',
          text: 'Я не сідаю читати код сервісів рядок за рядком. Але й «ми зробили це кілька релізів тому» на віру не беру. Доволі часто фіча справді є й чудово працює для єдиного застосунку, який її взагалі колись викликав.',
        },
        {
          kind: 'p',
          text: 'Я запускаю в репозиторіях AI-агента з доступом лише для читання, щоб простежити запит від API до бази даних і витягнути точні правила валідації та обмеження схеми. Потім тестую API напряму або розбираю реальний запит разом із кимось з інженерів. Те, що лежить у репозиторії, може ще чекати на реліз, а ліміт у системі, яка вже працює, може братися з конфігурації.',
        },
        {
          kind: 'p',
          text: 'На більшості запусків, над якими я працюю, трапляються три припущення.',
        },
        {
          kind: 'table',
          label: 'Що я перевіряю до остаточного рішення',
          head: [
            'Поширене припущення',
            'Що я перевіряю',
            'Що ламається без перевірки',
          ],
          rows: [
            [
              'Запит може містити кілька позицій.',
              'Чи можу я надіслати дві позиції разом і потім отримати обидві?',
              'Обмеження унікальності блокує другу позицію, або пошук повертає лише першу.',
            ],
            [
              'Ми можемо підняти ліміт імпорту.',
              'Ліміт стоїть в UI, в API чи в базі даних?',
              'Більші пакети проходять перевірку в UI й падають посеред міграції.',
            ],
            [
              'Ми можемо повторити часткове повернення коштів.',
              'Чи зберігається той самий ключ ідемпотентності після тайм-ауту й асинхронної повторної спроби?',
              'Друге повернення проходить, поки перше ще в обробці.',
            ],
          ],
        },
        {
          kind: 'p',
          text: 'З поверненнями я ще пробую в тестовому середовищі протилежний випадок. Що буде, якщо клієнт із різницею в годину поверне два товари з однаковою ціною? Обидва часткові повернення мають пройти за тим самим платежем. Якщо за ключ ідемпотентності взяти ID платежу, ми запобіжимо дублікату й заразом зробимо друге повернення неможливим. Кожному поверненню потрібен власний ключ, і кожна повторна спроба цього повернення має брати саме його.',
        },
      ],
    },
    {
      id: 'checking-the-design',
      index: '04',
      nav: 'Перевірка',
      title: 'Що я можу перевірити автоматично',
      blocks: [
        {
          kind: 'p',
          text: 'Архітектурну специфікацію, API-контракти й вихідний код діаграм я тримаю в системі контролю версій. Завдяки підходу docs as code я можу запускати ті самі перевірки після кожної правки. Скрипт порівнює операції на діаграмі послідовності з API-контрактом і валідує приклади зі специфікації за поточною схемою. Такі перевірки ловлять перейменовані операції, пропущені обовʼязкові поля та зміни типів полів.',
        },
        {
          kind: 'p',
          text: 'Деякі помилки проходять усі перевірки. Скажімо, клієнт скасовує підписку посеред місяця й просить повернути кошти. Схема прийме і момент, коли ми схвалюємо повернення, і кінець місяця: обидві мітки часу коректні. Рішення, чи відкликати доступ у момент схвалення, чи дати клієнтові докористуватися до кінця місяця, мені потрібне від продукту й бізнесу. Коли ми домовимося, можна протестувати, чи зможе цей клієнт наступного дня ще відкрити продукт.',
        },
        {
          kind: 'p',
          text: 'Доти це рішення стоїть у специфікації як *Відкрито*. *Відомо* охоплює те, що ми перевірили, з посиланнями на докази, а *Припущено* охоплює те, що нам ще треба протестувати. *Відкрито* й *Відкладено* я тримаю окремо. Рішення, без якого дві команди не можуть почати роботу, відкрите. Якщо рішення відкладене, ми вже домовилися, що поки можемо безпечно будувати без нього.',
        },
        {
          kind: 'p',
          text: 'З агентами, які мають доступ лише для читання, простежувати запити так, як я описав вище, стало набагато швидше, особливо коли запит проходить через кілька мов програмування й репозиторіїв. Про те, як я ділю цю роботу і які межі ставлю кожній ролі, я писав у статті [Agentic Playbook](/uk/articles/agentic-playbook/). Перевірки узгодженості я теж пишу з агентами, а потім навмисно ламаю контракт, щоб побачити, чи перевірки впадуть.',
        },
        {
          kind: 'p',
          text: 'Для ревʼю контракту я відкриваю новий чат із моделлю з іншої родини, як описано в статті [Technical Writing with AI](/uk/articles/technical-writing-with-ai/). Часто я даю їй лише контракт і прошу послідовність запитів, після якої дві системи по-різному бачитимуть те саме замовлення. Якщо збій вдається відтворити, я домовляюся з командами, хто відповідає за виправлення.',
        },
        {
          kind: 'p',
          text: 'Навички, на яких тримається цей процес, лежать у публічному репозиторії [deus42/deus-agent-skills](https://github.com/deus42/deus-agent-skills): `deus-architect` для специфікацій, `deus-drawing` для діаграм і `deus-cross-model-review` для ревʼю моделями з інших родин.',
        },
      ],
    },
    {
      id: 'where-it-still-goes-wrong',
      index: '05',
      nav: 'Помилки',
      title: 'Де я помилявся',
      blocks: [
        {
          kind: 'p',
          text: 'Я приймав «це вже працює на проді» за чисту монету й лише під час інтеграції дізнавався, що ми говорили про трохи різні речі. На той час командам уже доводилося переробляти зроблене, бо я вписав у дизайн припущення так, ніби його перевірив.',
        },
        {
          kind: 'p',
          text: 'Якось я більшу частину ревʼю з керівництвом пояснював, як ми реалізуємо зміну, і лишив собі кілька хвилин, щоб отримати рішення. Тепер, якщо треба вибирати між перенесенням запуску й першим релізом без однієї фічі, я починаю з того, чого нам коштує кожен варіант, який із них я раджу і що саме мені треба погодити.',
        },
        {
          kind: 'p',
          text: 'Ще я годинами шліфував діаграму послідовності, поки продуктова й комерційна команди продовжували змінювати правила. Кілька прикладів у спільному документі було б простіше розібрати разом із ними й набагато швидше змінити.',
        },
        {
          kind: 'callout',
          label: 'Правило',
          text: 'Попросіть приклад одного клієнта, для якого результат залежить від того, як прочитати правило. Зазвичай швидше домовитися, що має статися з цим клієнтом, ніж далі уточнювати формулювання.',
        },
        {
          kind: 'p',
          text: 'Повернуся до ліцензії, з якої я почав. Якщо вона діє рік від першого використання в травні, наступного квітня клієнт усе ще повинен мати доступ. Що вважати першим використанням, вирішують продукт і бізнес, а команди домовляються, який сервіс його записує і як про це дізнаються інші. Перед погодженням я перевіряю, яку дату насправді зберігає система, що вже працює. В автоматичному тесті дати підписання, налаштування акаунта й першого використання стоять у різних місяцях, бо якщо всі три припадають на один день, тест проходить, навіть коли ми вибрали не те поле.',
        },
        {
          kind: 'p',
          text: 'Після запуску я й далі відповідаю за це правило. Якщо ми відключимо клієнта в березні, я разом із командами відновлю доступ, зʼясую, хто ще втратив його зарано, і виправлю правило в сервісі, який його застосовує. Діаграма допомагає мені пояснити дизайн, але роботу я оцінюю за тим, чи такі правила й далі виконуються на проді.',
        },
      ],
    },
  ],
};

export const architectureBeyondTheDiagramArticle: Record<Lang, ArticleContent> =
  {
    en,
    uk,
  };
