/* data.js — site content. Two languages, one shape. */

window.SITE = (function () {
  'use strict';

  var i18n = {
    ru: {
      'nav.name': 'Яна Павленко',
      'nav.method': 'Метод', 'nav.work': 'Проекты', 'nav.stack': 'Стек', 'nav.contact': 'Контакт',
      'hero.eyebrow': 'Продуктовая разработка · ИИ-сервисы · 2024—2026',
      'hero.t1': 'Проектирую', 'hero.t2': 'и собираю', 'hero.t3': 'продукты целиком',
      'hero.lede': 'От разговора с заказчиком до работающего сервиса в его контуре. Требования, спецификация, код, деплой, сопровождение.',
      'hero.cta1': 'Смотреть проекты', 'hero.cta2': 'LinkedIn',
      'facts.k1': 'проектов в портфолио',
      'facts.k2': 'операционная рутина: максимальное сокращение',
      'facts.k3': 'от идеи до деплоя — доработка без релиза',
      'facts.k4': 'технологии в стеке',
      'portrait.cap': 'Яна Павленко — инженер продукта. Удалённо, часовой пояс UTC+3.',
      'method.title': 'Метод',
      'method.lede': 'Выявляю и довожу требование заказчика до работающего сервиса в состоянии, когда его можно поддерживать без меня.',
      'm1.t': 'Код по BRD + spec',
      'm1.b': 'Каждая функция проходит цикл: бизнес-требования → ТЗ → спека → реализация → тест',
      'm2.t': 'Продуктовый подход',
      'm2.b': 'Сначала сегмент и его задача, ценность, юнит-экономика, самое рискованное допущение. Строю продукт вместе с Вами',
      'm3.t': 'Внедрение новых фич одной кнопкой',
      'm3.b': 'Пожелание надиктовывется прямо в админке и в течение часа готово к работе.',
      'work.title': 'Проекты',
      'work.lede': 'Часть репозиториев закрыта по условиям заказчика; доступ открываю по запросу.',
      'f.all': 'Все', 'f.ai': 'ИИ-продукты', 'f.web': 'Веб-сервисы', 'f.b2b': 'Внутренние системы', 'f.infra': 'Инфраструктура',
      'stack.title': 'Стек',
      'stack.lede': 'Инструмент выбирается под контур заказчика и срок поддержки.',
      'contact.title': 'Обсудим ваш продукт',
      'contact.lede': 'Возьмусь за продукт целиком: разберу задачу как продуктовую, напишу спецификацию, соберу, разверну и передам с документацией. Или подключусь к существующей системе — там, где нужно навести порядок.',
      'contact.write': 'Напишите — отвечу сегодня.',
      'contact.channel': 'Telegram-канал · @no_illusions',
      'p.problem': 'Проблема', 'p.solution': 'Решение', 'p.audience': 'Для кого', 'p.value': 'Что даёт бизнесу',
      'p.stack': 'Технологии',
      'p.repo': 'Репозиторий', 'p.repoPrivate': 'Репозиторий (закрыт)', 'p.private': 'код закрыт',
      'p.pages': 'Страница проекта',
      'st.prod': 'в продакшене', 'st.beta': 'открытая бета', 'st.closedBeta': 'закрытая бета', 'st.pub': 'опубликовано', 'st.development': 'в разработке'
    },
    en: {
      'nav.name': 'Yana Paulenka',
      'nav.method': 'Method', 'nav.work': 'Work', 'nav.stack': 'Stack', 'nav.contact': 'Contact',
      'hero.eyebrow': 'Product engineering · AI services · 2024—2026',
      'hero.t1': 'I design', 'hero.t2': 'and build', 'hero.t3': 'whole products',
      'hero.lede': 'From the first conversation with a client to a service running inside their own setup. Requirements, specification, code, deployment, support. Thirteen projects, including a CRM prototype, AI bots, web services, a 1C-Bitrix module and deployment infrastructure.',
      'hero.cta1': 'See the work', 'hero.cta2': 'LinkedIn',
      'facts.k1': 'projects in portfolio',
      'facts.k2': 'operational routine: largest cut achieved',
      'facts.k3': 'from idea to deploy — a change without a release',
      'facts.k4': 'technologies in the stack',
      'portrait.cap': 'Yana Paulenka — product engineer. Remote, UTC+3.',
      'method.title': 'Method',
      'method.lede': 'I do not "write code against tickets". I take a client requirement to a working feature — and to the state where it can be maintained without me.',
      'm1.t': 'Specification first, code second',
      'm1.b': 'Every feature runs the loop: spec → plan → tasks → implementation. The spec describes behaviour, not wishes — so anyone can come back a year later without re-reading the code.',
      'm2.t': 'A product-first approach',
      'm2.b': 'First the segment and its job, the value, the unit economics, the riskiest assumption. A feature that moves no metric does not enter the plan.',
      'm3.t': 'Features shipped by one button',
      'm3.b': 'The request is typed straight into the product’s admin panel, the task goes to GitHub, the change is tried in that product’s own sandbox and installs five minutes later with a button. Not right? One click rolls it back — the server always holds a specific branch.',
      'work.title': 'Work',
      'work.lede': 'Some repositories are private on the client’s terms; access on request.',
      'f.all': 'All', 'f.ai': 'AI products', 'f.web': 'Web services', 'f.b2b': 'Internal systems', 'f.infra': 'Infrastructure',
      'stack.title': 'Stack',
      'stack.lede': 'The tool is chosen for the client’s setup and support horizon, not by fashion.',
      'contact.title': 'Let’s talk about your product',
      'contact.lede': 'I can take a product end to end: frame the task as a product problem, write the specification, build it, deploy it and hand it over documented. Or join an existing system where things need to be put in order.',
      'contact.write': 'Write to me — you will get an answer today.',
      'contact.channel': 'Telegram channel · @no_illusions',
      'p.problem': 'Problem', 'p.solution': 'Solution', 'p.audience': 'Who it is for', 'p.value': 'Business outcome',
      'p.stack': 'Tech',
      'p.repo': 'Repository', 'p.repoPrivate': 'Repository (private)', 'p.private': 'private code',
      'p.pages': 'Project page',
      'st.prod': 'in production', 'st.beta': 'open beta', 'st.closedBeta': 'closed beta', 'st.pub': 'published', 'st.development': 'in development'
    }
  };

  var facts = {
    ru: [{ v: '13', k: 'facts.k1' }, { v: '5 ч → 1 мин', k: 'facts.k2' },
         { v: '5 мин', k: 'facts.k3' }, { v: '24', k: 'facts.k4' }],
    en: [{ v: '13', k: 'facts.k1' }, { v: '6 h → 1 min', k: 'facts.k2' },
         { v: '5 min', k: 'facts.k3' }, { v: '24', k: 'facts.k4' }]
  };

  var stack = {
    ru: [
      { h: 'Языки и рантайм', items: ['PHP 7.4 — 8.5 (без Composer)', 'Python 3.11+ / asyncio', 'Vanilla JS, Canvas, SVG', 'SQL'] },
      { h: 'Данные', items: ['SQLite (PDO / SQLAlchemy)', 'MySQL / InnoDB', 'Alembic-миграции', 'Excel: чтение .xls / .xlsx без библиотек'] },
      { h: 'ИИ', items: ['OpenRouter + Yandex Foundation Models', 'Цепочка фолбэков между провайдерами', 'Vision / OCR, распознавание речи', 'Версионирование промптов'] },
      { h: 'Платформы', items: ['Telegram Bot API / aiogram', '1С-Битрикс (модули, компоненты)', 'PWA, Service Worker, web push', 'Leaflet, Яндекс.Геокодер'] },
      { h: 'Интеграции', items: ['Яндекс.Директ API v5, Метрика', 'МойСклад', 'IMAP / SMTP', 'GitHub API, вебхуки'] },
      { h: 'Процесс', items: ['Spec-driven (GitHub Spec Kit)', 'BMAD, Jobs To Be Done', 'Автодеплой без доступа к серверу', 'CI на GitHub Actions'] }
    ],
    en: [
      { h: 'Languages & runtime', items: ['PHP 7.4 — 8.5 (no Composer)', 'Python 3.11+ / asyncio', 'Vanilla JS, Canvas, SVG', 'SQL'] },
      { h: 'Data', items: ['SQLite (PDO / SQLAlchemy)', 'MySQL / InnoDB', 'Alembic migrations', 'Excel: .xls / .xlsx parsed without libraries'] },
      { h: 'AI', items: ['OpenRouter + Yandex Foundation Models', 'Provider fallback chains', 'Vision / OCR, speech recognition', 'Versioned prompts'] },
      { h: 'Platforms', items: ['Telegram Bot API / aiogram', '1C-Bitrix (modules, components)', 'PWA, service worker, web push', 'Leaflet, Yandex Geocoder'] },
      { h: 'Integrations', items: ['Yandex.Direct API v5, Metrica', 'MoySklad', 'IMAP / SMTP', 'GitHub API, webhooks'] },
      { h: 'Process', items: ['Spec-driven (GitHub Spec Kit)', 'BMAD, Jobs To Be Done', 'Deployment without server access', 'CI on GitHub Actions'] }
    ]
  };

  var projects = [
    {
      "id": "genplan",
      "cat": [
        "ai",
        "b2b",
        "web"
      ],
      "year": "2026",
      "status": "development",
      "repo": "https://github.com/dansury/Genplan",
      "priv": true,
      "live": null,
      "liveLabel": null,
      "tech": [
        "HTML / JavaScript (прототип)",
        "BMAD",
        "GitHub Spec Kit",
        "Python / FastAPI (target)",
        "Hermes Agent / MCP (target)",
        "PostgreSQL / GenRouter (target)"
      ],
      "ru": {
        "name": "GenPlan — Agent-first, AI-first CRM",
        "tag": "ИИ-агенты работают с CRM, человек контролирует результат",
        "problem": "Традиционные CRM требуют постоянного ручного ввода данных. Сотрудники тратят время на заполнение карточек, постановку задач и перенос договорённостей из переписок и созвонов.",
        "solution": "В GenPlan основным интерфейсом взаимодействия становятся голосовые сообщения и диалог с ИИ. Лиды, задачи и договорённости формируются из сообщений и расшифровок встреч. CRM становится преимущественно управленческим дашбордом, хранилищем данных и бизнес-логики компании. Три уровня помощников Hermes Agent: Personal — персональный контекст, клиенты и задачи сотрудника; Crew — координация команды, обработка результатов встреч и контроль договорённостей; Corporate — корпоративные знания, бизнес-процессы и поддержка управления компанией. Сейчас — HTML-прототип, серверная агентная архитектура проектируется.",
        "audience": "Франчайзинговые сети, управляющие компании и распределённые команды.",
        "value": "Цель — сократить ручной ввод данных, сохранить корпоративные знания, координировать сотрудников, обучать франчайзи и централизованно предоставлять маркетинговые материалы."
      },
      "en": {
        "name": "GenPlan — Agent-first, AI-first CRM",
        "tag": "AI agents operate the CRM; people oversee the results",
        "problem": "Traditional CRMs require constant manual data entry. Employees spend time filling out records, creating tasks and transferring commitments from chats and calls.",
        "solution": "GenPlan makes voice messages and AI dialogue the primary interface. Leads, tasks and commitments are derived from messages and meeting transcripts. The CRM serves primarily as a management dashboard, data repository and business logic layer. Hermes Agent assistants operate at three levels: Personal — individual context, customers and tasks; Crew — team coordination, meeting outcomes and commitment tracking; Corporate — company knowledge, business processes and management support. Currently an HTML prototype; the server-side agent architecture is being designed.",
        "audience": "Franchise networks, management companies and distributed teams.",
        "value": "The goal is to reduce manual data entry, preserve company knowledge, coordinate staff, train franchisees and provide marketing materials centrally."
      }
    },
    {
      id: 'hermes-genrouter', cat: ['ai', 'infra'], year: '2026', status: 'pub',
      repo: 'https://github.com/dansury/hermes-genrouter-plugin', priv: false,
      live: null, liveLabel: null,
      tech: ['Python 3.11+', 'Hermes Agent', 'GenRouter API', 'CLI', 'GitHub Actions'],
      ru: {
        name: 'Hermes GenRouter — флагманские модели в агенте без VPN',
        tag: 'ChatGPT и Claude в Hermes Agent без VPN',
        problem: 'В РФ для подключения топовых моделей нужны VPN и сервисы оплаты зарубежными картами с наценкой.',
        solution: 'Плагин подключает модели ChatGPT и Claude к Hermes Agent через GenRouter.ru и работает на российском сервере или компьютере без VPN.',
        audience: 'Пользователи Hermes Agent и команды, желающие работать с API флагманских моделей без ограничений доступа и переплат за API.',
        value: 'Оплата в России. Сложные агентские бизнес-задачи на локальном российском сервере решаются быстро и качественно.'
      },
      en: {
        name: 'Hermes GenRouter — flagship models in your agent without a VPN',
        tag: 'ChatGPT and Claude in Hermes Agent without a VPN',
        problem: 'In Russia, accessing leading models requires a VPN and payment services that charge a markup for using foreign cards.',
        solution: 'The plugin connects ChatGPT and Claude models to Hermes Agent through GenRouter.ru and runs on a Russian server or local computer without a VPN.',
        audience: 'Hermes Agent users and teams who want to use flagship model APIs without access restrictions or API payment markups.',
        value: 'Pay in Russia. Solve complex agentic business tasks quickly and effectively on a local Russian server.'
      }
    },
    {
      id: 'neurosaas', cat: ['ai', 'infra'], year: '2026', status: 'pub',
      workflowImage: 'assets/img/neurosaas-workflow.png',
      repo: 'https://github.com/dansury/neurosaas_template', priv: false,
      live: null, liveLabel: null,
      tech: ['PHP 8.1+ без Composer', 'Yandex Foundation Models', 'GenRouter', 'OpenRouter', 'GitHub API', 'pull.php'],
      ru: {
        name: 'NeuroSaaS — шаблон ИИ-сервиса для PHP-хостинга',
        workflow: 'Цикл доработки: «Заказать доработку» → GitHub Issues → запуск ИИ-агента и слияние PR → код на GitHub → обновление сервиса через pull.php.',
        tag: 'Свой репозиторий, ИИ-подключения и установка одним файлом',
        problem: 'Для запуска ИИ-сервиса много времени уходит на подключение моделей, а заливать на хостинг обновленные файлы часто приходится вручную.',
        solution: 'Создаёте репозиторий из шаблона, даёте агенту ТЗ, а на хостинг загружаете один pull.php. Внутри — OpenRouter, Yandex и GenRouter, панель настроек, отправка Issues прямо из интерфейса, автообновления и откат.',
        audience: 'Предприниматели и разработчики, запускающие ИИ-сервис на обычном PHP-хостинге.',
        value: 'Основа для разработки: экономия токенов и высокое качество кода за счёт спек, панель настройки моделей, фичи заказываете прямо в своём интерфейсе, а обновления ставятся автоматически.'
      },
      en: {
        name: 'NeuroSaaS — AI service template for PHP hosting',
        workflow: 'Improvement cycle: request a change → GitHub Issues → run an AI agent and merge its PR → GitHub code → update the service through pull.php.',
        tag: 'Your own repository, AI connections and a single-file installer',
        problem: 'Launching an AI service means rebuilding model connections, a settings panel and code updates on the hosting server.',
        solution: 'Create a repository from the template, give an agent your requirements and upload one pull.php file. It includes Yandex, GenRouter and OpenRouter with fallback, a settings panel, GitHub Issues feedback, updates and rollback.',
        audience: 'Entrepreneurs and developers launching an AI service on ordinary PHP hosting.',
        value: 'A foundation for development: save tokens with specifications, configure models in a panel, request new features directly from your own interface and install updates automatically.'
      }
    },
    {
      id: 'kp', cat: ['ai', 'b2b'], year: '2026', status: 'prod',
      repo: 'https://github.com/dansury/kp-atlant', priv: true,
      pages: 'https://dansury.github.io/kp-atlant/',
      live: null, liveLabel: null,
      tech: ['PHP 8.1', 'SQLite', 'OpenRouter + Yandex', 'IMAP / SMTP', 'PWA', 'web push'],
      ru: {
        name: 'Автосборка КП по входящему email одной кнопкой',
        tag: 'Письмо-запрос → готовое коммерческое предложение',
        problem: 'Менеджер собирал каждое КП руками — часы на ответ и ошибки в ценах.',
        solution: 'Письмо разбирается и классифицируется одним вызовом модели; цены и остатки берутся из каталога, описания — из корпоративной вики. КП с карточками, фото и допродажей собирается кнопкой, push кладёт запрос менеджеру сразу.',
        audience: 'Производство или магазин с потоком B2B-запросов и небольшим отделом продаж.',
        value: 'Ответ за минуты вместо часов, а цену модель придумать не может — она приходит из каталога.'
      },
      en: {
        name: 'Quotes assembled from an inbound email in one click',
        tag: 'An enquiry email → a finished commercial proposal',
        problem: 'Every quote was assembled by hand — hours to reply and wrong prices.',
        solution: 'One model call parses and classifies the letter; prices and stock come from the catalogue, descriptions from the company wiki. The quote with cards, photos and upsell is built by a button, and push puts it in front of the manager at once.',
        audience: 'A manufacturer with a flow of B2B enquiries and a small sales team.',
        value: 'Replies in minutes instead of hours, and the model cannot invent a price — it comes from the catalogue.'
      }
    },
    {
      id: 'serials', cat: ['b2b'], year: '2025 — 2026', status: 'prod',
      repo: 'https://github.com/dansury/atlant.serials', priv: true,
      live: null, liveLabel: null,
      tech: ['PHP 7.4+', '1С-Битрикс', 'MySQL / InnoDB', 'PDF / Code 128 / QR / ZIP — своя реализация', 'МойСклад'],
      ru: {
        name: 'Автовёрстка типографской продукции',
        tag: 'Печатный лист этикеток со штрихкодами: 5 часов → 1 минута',
        problem: 'Вёрстка партии этикеток занимала до пяти часов и всё равно шла с ошибками.',
        solution: 'Модуль сам собирает печатный лист: Code 128, QR, разметка под резку, готовый PDF. Рядом — реестр серийных номеров, обмен со складом и проверка подлинности покупателем. PDF, штрихкод, QR и ZIP написаны внутри: на хостинге заказчика нет Composer.',
        audience: 'Производитель с серийным учётом продукции и его покупатели.',
        value: 'Пять часов ручной работы превратились в минуту, ошибки ушли вместе с ручным этапом, а подлинность покупатель проверяет сам.'
      },
      en: {
        name: 'Automatic print layout',
        tag: 'A sheet of barcode labels: 5 hours → 1 minute',
        problem: 'Laying out a batch of labels took up to five hours and still shipped with errors.',
        solution: 'The module composes the print sheet itself: Code 128, QR, cut marks, a finished PDF. Alongside it — a serial-number registry, warehouse exchange and buyer-side authenticity checks. PDF, barcode, QR and ZIP are written inside the module: the client’s hosting has no Composer.',
        audience: 'A manufacturer with serial-numbered products, and its buyers.',
        value: 'Five hours of manual work became one minute, the errors left with the manual step, and buyers verify authenticity themselves.'
      }
    },
    {
      id: 'cgm', cat: ['ai'], year: '2026', status: 'prod',
      repo: 'https://github.com/dansury/CGM-diet', priv: false,
      pages: 'https://dansury.github.io/CGM-diet/',
      live: 'https://t.me/CGMdiet_bot?utm_src=dangh', liveLabel: '@CGMdiet_bot',
      live2: 'https://cgm.skywood.club/?utm_src=dangh', live2Label: 'cgm.skywood.club',
      tech: ['Python', 'aiogram', 'SQLAlchemy / Alembic', 'vision-модели', 'health-sync'],
      ru: {
        name: 'Бот-диетолог: анализ еды по датчику глюкозы',
        tag: 'Дневник, который отвечает, от чего лично у вас скачет сахар',
        problem: 'Носитель монитора глюкозы видит скачки, но не знает, какая еда их вызывает.',
        solution: 'Фото тарелки, скриншот сенсора и голосовая отметка сводятся на общую шкалу времени. Через две-три недели бот отвечает числами: «после яблок у вас подъём +3.2 против +1.4, 11 наблюдений, достоверность высокая».',
        audience: 'Люди на непрерывном мониторинге глюкозы и их врачи.',
        value: 'Чем длиннее дневник, тем точнее выводы — удержание встроено в саму механику, а не в напоминания.'
      },
      en: {
        name: 'A diet bot that reads food against your glucose sensor',
        tag: 'A diary that answers what personally spikes your glucose',
        problem: 'People wearing a glucose monitor see the spikes but not which food caused them.',
        solution: 'A photo of the plate, a screenshot of the sensor and a voice note are aligned on one timeline. Two or three weeks in, the bot answers with numbers: "apples raise you +3.2 against +1.4, 11 observations, high confidence."',
        audience: 'People on continuous glucose monitoring and their doctors.',
        value: 'The longer the diary, the sharper the findings — retention sits in the mechanic, not in reminders.'
      }
    },
    {
      id: 'kraski', cat: ['b2b', 'web'], year: '2025 — 2026', status: 'prod',
      repo: 'https://github.com/dansury/kraskiweb', priv: true,
      live: 'https://paints.skywood.club/?demoaccess&utm_src=dangh', liveLabel: 'Демодоступ',
      tech: ['PHP 8.2+', 'SQLite', 'Leaflet', 'PWA / web push', 'ASR / OCR', 'Яндекс.Геокодер'],
      ru: {
        name: 'Маршрутная ERP с внутренним telegram',
        tag: 'Маршруты, склад и внутренний «телеграм» в одном веб-приложении',
        problem: 'Маршруты и учет материалов жили в Excel, а переписка по клиентам — в личных мессенджерах сотрудников.',
        solution: 'Карта клиентов с автосборкой маршрута, расчёт выдачи материалов, статусы и журнал аудита. На карточке клиента — общая лента как в телеграме: текст, фото, видео, голосовые с расшифровкой, push. Вход по вечной персональной ссылке: у полевых сотрудников нет корпоративной почты.',
        audience: 'Оптовый поставщик с выездными представителями.',
        value: 'Маршрут собирается за минуты и виден руководителю, а история по клиенту остаётся компании, а не уходит с сотрудником.'
      },
      en: {
        name: 'Field ERP with auto-routing',
        tag: 'Routes, stock and an in-house "Telegram" inside one web app',
        problem: 'Routes lived in Excel and client conversations lived in employees’ personal messengers.',
        solution: 'A client map with auto-assembled routes, material-issue calculation, statuses and an audit log. Every client card carries a shared thread that behaves like Telegram: text, photos, video, voice notes with transcription, push. Sign-in is a permanent personal link — field staff have no corporate email.',
        audience: 'A wholesaler with field sales representatives.',
        value: 'A route is assembled in minutes and visible to the manager, and the client’s history stays with the company instead of leaving with the employee.'
      }
    },
    {
      id: 'neuropro', cat: ['ai', 'web'], year: '2026', status: 'prod',
      repo: 'https://github.com/dansury/NeuroPro', priv: false,
      pages: 'https://dansury.github.io/NeuroPro/',
      live: 'https://neuropro.skywood.club/?utm_src=dangh', liveLabel: 'neuropro.skywood.club',
      tech: ['PHP 8.4 без Composer', 'SQLite', 'Yandex Vision OCR', 'OpenRouter / Yandex LLM', 'SVG', 'SMTP'],
      ru: {
        name: 'Генератор психофизиологических отчётов',
        tag: 'Отчёт по психофизиологическому тесту: считает код, пишет нейросеть',
        problem: 'Специалист тратил час на отчёт, а качество зависело от того, кто его писал.',
        solution: 'Код считает все показатели и строит радиальную диаграмму и матрицу; модель получает готовые числа и пишет брендированный PDF с психологическим отчётом, адаптированным под meta-профиль клиента. На выходе брендированный PDF, отправленный по email.',
        audience: 'Психологи и HR-специалисты на оборудовании «Эгоскоп».',
        value: 'Час работы превращается в минуты, а отчёт — той глубины детализации, которая подходит клиенту.'
      },
      en: {
        name: 'Psychophysiological Report Generator',
        tag: 'A psychophysiological report: code computes, the model writes',
        problem: 'An expert spent an hour per report, and the quality depended on who wrote it.',
        solution: 'Code computes every metric and renders the radar chart and the matrix; the model receives finished numbers and writes a branded PDF report adapted to the client’s meta-profile. Output is a branded PDF sent by email.',
        audience: 'Psychologists and HR specialists working with Egoscope hardware.',
        value: 'An hour of work becomes minutes, and the report matches exactly the level of detail the client needs.'
      }
    },
    {
      id: 'careerhack', cat: ['ai', 'web'], year: '2025 — 2026', status: 'prod',
      repo: 'https://github.com/dansury/careerhack', priv: true,
      live: 'https://careerhack.ru/?utm_src=dangh', liveLabel: 'careerhack.ru',
      tech: ['PHP 8', 'SQLite', 'LLM-скоринг', 'SMTP', 'JSON-LD / SEO', 'PWA'],
      ru: {
        name: 'CareerHack · Executive Matrix',
        tag: 'Воронка консалтинга: резюме → бесплатный индекс → платный отчёт',
        problem: 'Эксперт тратил час на каждого лида ещё до того, как понимал, готов ли тот платить.',
        solution: 'Посетитель загружает резюме и бесплатно получает «Индекс карьерной автономии», дальше — платный отчёт и запись на личный разбор. Вокруг: письма, рефералы, кабинет оператора, SEO.',
        audience: 'Эксперт с личным брендом, который продаёт консалтинг.',
        value: 'Первый шаг воронки бесплатный и автоматический — время автора уходит только на оплативших.'
      },
      en: {
        name: 'CareerHack · Executive Matrix',
        tag: 'A consulting funnel: CV → free index → paid report',
        problem: 'The expert spent an hour on every lead before knowing whether they would pay.',
        solution: 'The visitor uploads a CV and gets the free "Career Autonomy Index", then the paid report and a personal session. Around it: email flows, referrals, an operator console, SEO.',
        audience: 'An expert with a personal brand selling consulting.',
        value: 'The first step is free and automatic — the author’s time goes only to people who paid, and the price changes from the console, with no release.'
      }
    },
    {
      id: 'expertunpack', cat: ['ai'], year: '2024 — 2026', status: 'closedBeta',
      repo: 'https://github.com/dansury/expertunpack_bot', priv: true,
      live: 'https://t.me/expertunpack_bot?utm_src=dangh', liveLabel: '@expertunpack_bot',
      tech: ['Python', 'aiogram', 'SQLite', 'LLM', 'ASR', 'Telegram Payments'],
      ru: {
        name: 'ExpertUnpack',
        tag: 'Бот распаковывает эксперта вместо методолога',
        problem: 'Распаковка эксперта — часы интервью и календарь одного методолога.',
        solution: 'Бот ведёт по методологии, принимает ответ текстом, голосом или файлом и собирает из профиля оффер, кейсы и тексты для продаж. Две ценовые ступени, оплата внутри диалога.',
        audience: 'Эксперты, консультанты и наставники.',
        value: 'Методология работает круглосуточно и без методолога, а платят там же, где получили ценность.'
      },
      en: {
        name: 'ExpertUnpack',
        tag: 'A bot that unpacks an expert instead of a methodologist',
        problem: 'Unpacking an expert means hours of interviews and one methodologist’s calendar.',
        solution: 'The bot walks the methodology, accepts text, voice or files, and assembles the offer, the cases and the sales copy from the profile. Two price tiers, paid inside the chat.',
        audience: 'Experts, consultants and mentors.',
        value: 'The methodology runs around the clock without the methodologist, and people pay where the value landed.'
      }
    },
    {
      id: 'growth', cat: ['ai'], year: '2026', status: 'closedBeta',
      repo: 'https://github.com/dansury/Growth_Producer', priv: false,
      pages: 'https://dansury.github.io/Growth_Producer/',
      live: 'https://t.me/GrowthProducer_bot?utm_src=dangh', liveLabel: '@GrowthProducer_bot',
      tech: ['Python', 'LLM', 'ASR / OCR', 'граф заметок', '9 площадок'],
      ru: {
        name: 'Growth Producer',
        tag: 'Продюсер канала: от базы знаний до постов в девяти площадках',
        problem: 'У эксперта есть знания, но нет регулярности: три поста в первую неделю, тишина в третью.',
        solution: 'Присланное — текст, голос, файлы, видео — ложится в связанный граф заметок; из него собирается контент-план, а один смысл раскладывается в посты под девять площадок. Публикация — после кнопки «Подтвердить».',
        audience: 'Эксперты и малый бизнес, которые ведут канал сами.',
        value: 'Канал перестаёт зависеть от вдохновения, тексты остаются авторскими, а публикацию по-прежнему решает человек.'
      },
      en: {
        name: 'Growth Producer',
        tag: 'A channel producer: from knowledge base to posts on nine platforms',
        problem: 'The expert has the knowledge but no cadence: three posts in week one, silence by week three.',
        solution: 'Everything sent in — text, voice, files, video — lands in a linked graph of notes; a content plan is built from it and one idea is rewritten for nine platforms. Nothing goes out until Confirm is pressed.',
        audience: 'Experts and small businesses running their own channel.',
        value: 'The channel stops depending on inspiration, the writing still sounds like its author, and a human still decides what goes out.'
      }
    },
    {
      id: 'direct', cat: ['ai', 'infra'], year: '2026', status: 'pub',
      repo: 'https://github.com/dansury/yandex-direct-ads', priv: false,
      pages: 'https://dansury.github.io/yandex-direct-ads/',
      live: null, liveLabel: null,
      tech: ['Python stdlib', 'Яндекс.Директ API v5', 'Яндекс.Метрика', 'Claude Skill'],
      ru: {
        name: 'Директолог как ИИ-агент',
        tag: 'Аудит по 65 проверкам, юнит-экономика, автопилот кабинета',
        problem: 'Кабинет сливает бюджет на настройках по умолчанию, а аудит делают раз в квартал.',
        solution: '65 проверок с грейдом и планом исправлений, предельная ставка из юнит-экономики, кампания из одного JSON идемпотентно, правила оптимизации и офлайн-продажи из CRM в аналитику. Sandbox и dry-run включены по умолчанию.',
        audience: 'Владельцы рекламных кабинетов и агентства.',
        value: 'Аудит занимает минуты вместо дней, оптимизация идёт по выручке, и ничего не уходит в кабинет без подтверждения.'
      },
      en: {
        name: 'An ads specialist as an AI agent',
        tag: 'A 65-point audit, unit economics, autopilot for the account',
        problem: 'The account burns budget on default settings, and the audit happens quarterly.',
        solution: '65 checks with a grade and a fix plan, the maximum bid derived from unit economics, a campaign built from one JSON idempotently, optimisation rules and offline CRM sales pushed into analytics. Sandbox and dry-run are on by default.',
        audience: 'Ad-account owners and agencies.',
        value: 'An audit takes minutes instead of days, optimisation targets revenue, and nothing reaches the live account without confirmation.'
      }
    },
    {
      id: 'pull', cat: ['infra'], year: '2025 — 2026', status: 'pub',
      repo: 'https://github.com/dansury/pull', priv: false,
      pages: 'https://dansury.github.io/pull/',
      live: null, liveLabel: null,
      tech: ['PHP', 'GitHub ZIP API', 'без git и SSH'],
      ru: {
        name: 'Автодеплой с GitHub',
        tag: 'Обновление прода одним PHP-файлом — без git, SSH и доступа к серверу',
        problem: 'Код в GitHub, а на хостинге только FTP — перенос вручную ломается.',
        solution: 'Один PHP-файл скачивает ZIP выбранной ветки и раскладывает нужную папку рядом с собой. При каждом обновлении репозитория возможна автоподгрузка — прод обновляется сам, без участия человека.',
        audience: 'Владельцы сайтов на shared-хостинге и их разработчики.',
        value: 'Заказчик в любой момент знает, какая ветка на сервере, а откат — это выбор другой ветки, а не восстановление из бэкапа.'
      },
      en: {
        name: 'Auto-deploy from GitHub',
        tag: 'Production updated by one PHP file — no git, no SSH, no server access',
        problem: 'The code is on GitHub and the hosting has only FTP — copying by hand breaks.',
        solution: 'One PHP file downloads the ZIP of a chosen branch and lays the right folder next to itself. It can pull automatically on every push to the repository, so production updates itself.',
        audience: 'Owners of sites on shared hosting and their developers.',
        value: 'The client always knows which branch is live, and a rollback is picking another branch rather than restoring a backup.'
      }
    }
  ];

  return { i18n: i18n, facts: facts, stack: stack, projects: projects };
})();

