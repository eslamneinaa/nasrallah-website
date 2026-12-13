// Blog articles, Arabic and English. Each one goes live with the first build
// on or after its date (Qatar time); scheduled builds run from GitHub Actions
// (.github/workflows/publish-articles.yml).
import type { ArticleSource } from './articles'

export const articleSources: ArticleSource[] = [
  {
    slug: 'choosing-a-home-safe',
    date: '2026-11-04',
    title: {
      ar: 'كيف تختارون خزنة البيت المناسبة؟ 6 أسئلة قبل الشراء',
      en: 'How to Choose the Right Home Safe: 6 Questions Before You Buy',
    },
    description: {
      ar: 'قبل شراء خزنة أو تجوري للبيت في قطر: ماذا ستحفظون، وما المقاس والقفل المناسبان، وأين تضعونها، وهل تحتاج إلى تثبيت. دليل مختصر من مؤسسة نصر الله التجارية.',
      en: 'Before buying a home safe in Qatar: what you will keep in it, the right size and lock, where it goes and whether to anchor it.',
    },
    keywords: {
      ar: 'خزنة للبيت، تجوري للبيت في قطر، أفضل خزنة منزلية، خزنة حفظ أمانات',
      en: 'home safe Qatar, safe for the house, best home safe, safe for valuables',
    },
    body: {
      ar: [
        {
          p: 'الخزنة المنزلية تبقى معكم سنوات طويلة، ولهذا يستحق اختيارها بضع دقائق من التفكير قبل زيارة المعرض. من خبرتنا في بيع الخزائن في قطر منذ عام 1906، هذه هي الأسئلة الستة التي نطرحها على كل عميل قبل أن نرشّح له خزنة.',
        },
        { h: '1. ماذا ستحفظون في الخزنة؟' },
        {
          p: 'هذا السؤال يحدد نوع الخزنة قبل مقاسها. النقود والذهب تحتاج إلى خزنة حديدية بقفل قوي. أما جوازات السفر والعقود والصكوك فتحتاج قبل كل شيء إلى خزنة مقاومة للحريق، لأن الورق يتلف بالحرارة قبل أن تصله النار. وإن كانت مجوهرات وساعات فاختاروا خزنة يمكن تجهيزها من الداخل بأدراج مبطّنة.',
        },
        { h: '2. كم المساحة التي تحتاجونها اليوم وبعد خمس سنوات؟' },
        {
          p: 'الخطأ الأكثر شيوعًا شراء خزنة على قدر الحاجة الحالية تمامًا، ثم امتلاؤها بعد عام. ضعوا ما تريدون حفظه على طاولة وقيسوا المساحة التي يشغلها، ثم اختاروا خزنة أكبر منها قليلًا.',
        },
        { h: '3. من سيفتح الخزنة؟' },
        {
          p: 'إن كان شخص واحد يفتحها فقفل البصمة هو الأسرع والأسهل. وإن كان أكثر من فرد في البيت يحتاج إليها فالقفل الرقمي مناسب، ويمكن الجمع بين الاثنين كما في خزائن SAKURA التي تجمع البصمة ولوحة الأرقام. واحرصوا دائمًا على وجود مفتاح احتياطي يُحفظ بعيدًا عن الخزنة.',
        },
        { h: '4. أين ستضعونها؟' },
        {
          p: 'حدّدوا المكان قبل الشراء: داخل خزانة الملابس، أو في غرفة النوم، أو في مكتب البيت. قيسوا المكان والأبواب والممرات التي ستمرّ منها الخزنة عند التوصيل، فالخزائن الحديدية ثقيلة بطبيعتها.',
        },
        { h: '5. هل تحتاجون إلى تثبيتها؟' },
        {
          p: 'الخزنة الصغيرة يمكن حملها كاملة، ولهذا ننصح بتثبيتها في الأرض أو الجدار متى كان ذلك ممكنًا، أو وضعها داخل خزانة غرفة الملابس في مكان غير ظاهر.',
        },
        { h: '6. ما الميزانية المناسبة؟' },
        {
          p: 'يختلف السعر بحسب المقاس ومقاومة الحريق ونوع القفل والتشطيب. لا تجعلوا السعر وحده معيار الاختيار: الخزنة الرخيصة التي لا تصمد أمام الحريق أو العبث قد تكلّفكم أكثر بكثير مما وفّرتموه.',
        },
        { h: 'الخطوة التالية' },
        {
          p: 'أرسلوا لنا إجاباتكم عن هذه الأسئلة على واتساب، وسنرشّح لكم خزنتين أو ثلاثًا تناسب ما تحفظونه وميزانيتكم.',
        },
      ],
      en: [
        {
          p: 'A home safe stays with you for many years, so choosing one deserves a few minutes of thought before you visit the showroom. From our experience selling safes in Qatar since 1906, these are the six questions we ask every customer before recommending a safe.',
        },
        { h: '1. What will you keep in the safe?' },
        {
          p: 'This question decides the type of safe before its size. Cash and gold need a steel safe with a strong lock. Passports, contracts and title deeds need a fire-resistant safe above all, because paper is damaged by heat long before the flames reach it. For jewellery and watches, choose a safe that can be fitted inside with lined drawers.',
        },
        { h: '2. How much space do you need today, and in five years?' },
        {
          p: 'The most common mistake is buying a safe that fits exactly what you have now, then filling it within a year. Lay what you want to store on a table, measure the space it takes, and choose a safe a little larger than that.',
        },
        { h: '3. Who will open the safe?' },
        {
          p: 'If one person opens it, a fingerprint lock is the quickest and easiest. If several family members need it, a digital keypad suits better, and you can have both, as with SAKURA safes that combine fingerprint and keypad. Always make sure there is a backup key kept well away from the safe.',
        },
        { h: '4. Where will it go?' },
        {
          p: 'Decide on the spot before you buy: inside a wardrobe, in the bedroom or in a home office. Measure the space, the doors and the corridors the safe will pass through on delivery, because steel safes are heavy by nature.',
        },
        { h: '5. Do you need to anchor it?' },
        {
          p: 'A small safe can be carried away whole, so we recommend anchoring it to the floor or wall wherever possible, or placing it out of sight inside a dressing-room wardrobe.',
        },
        { h: '6. What is the right budget?' },
        {
          p: 'The price depends on the size, fire resistance, type of lock and finish. Do not let price alone decide: a cheap safe that fails against fire or tampering can cost you far more than you saved.',
        },
        { h: 'The next step' },
        {
          p: 'Send us your answers to these questions on WhatsApp, and we will recommend two or three safes that suit what you keep and your budget.',
        },
      ],
    },
    products: ['sakura-multi-lock-safe', 'sakura-fingerprint-safe', 'uchida-full-height-fire-resistant-safe'],
    links: [{ category: 'home-safes' }, { page: 'safe-buying-guide' }, { category: 'fire-resistant-safes' }],
  },
  {
    slug: 'fingerprint-vs-keypad-vs-key-safe-lock',
    date: '2026-11-08',
    title: {
      ar: 'خزنة بصمة أم أرقام أم مفتاح: أيّ قفل أفضل لخزنتكم؟',
      en: 'Fingerprint, Keypad or Key: Which Lock Is Best for Your Safe?',
    },
    description: {
      ar: 'خزنة بصمة أم بقفل رقمي أم بمفتاح؟ مقارنة بين أقفال الخزائن ومتى تجمعون بينها، مع نصائح من مؤسسة نصر الله التجارية لبيع الخزائن في قطر.',
      en: 'Safe locks compared: fingerprint, digital keypad and mechanical key, and when to combine them. Advice from Nasrallah Trading Est, safe sellers in Qatar.',
    },
    keywords: {
      ar: 'خزنة بالبصمة، خزنة بقفل رقمي، تجوري بصمة في قطر، أقفال الخزائن',
      en: 'fingerprint safe, digital keypad safe, fingerprint safe Qatar, safe locks',
    },
    body: {
      ar: [
        {
          p: 'القفل هو الجزء الذي تتعاملون معه كل يوم في الخزنة، وهو أيضًا أول ما يسأل عنه عملاؤنا. لكل نوع من الأقفال مزاياه، والاختيار الصحيح يعتمد على من يستخدم الخزنة وكم مرة يفتحها.',
        },
        { h: 'قفل البصمة' },
        {
          p: 'يفتح الخزنة بلمسة إصبع، فلا رقم تتذكرونه ولا مفتاح تحملونه. هو الأنسب لمن يفتح الخزنة كثيرًا، ولمن يريد أن يعرف أن أحدًا غيره لا يستطيع فتحها. وتتيح بعض الموديلات حفظ ما يصل إلى 10 بصمات مختلفة.',
        },
        { h: 'القفل الرقمي (لوحة الأرقام)' },
        {
          p: 'يفتح برقم سري تختارونه وتستطيعون تغييره متى شئتم. هو الأنسب للخزائن التي يستخدمها أكثر من شخص، كخزائن المحلات والمكاتب. احرصوا على اختيار رقم لا يرتبط بتاريخ ميلاد أو رقم هاتف، وغيّروه إذا عرفه شخص لم يعد يحتاج إليه.',
        },
        { h: 'المفتاح الميكانيكي' },
        {
          p: 'أبسط الأقفال وأكثرها اعتمادية، ولا يحتاج إلى بطارية. والأقفال في خزائننا من النوع الذي يصعب تقليد مفاتيحه، إذ يحتاج نسخها إلى أجهزة مخصّصة. وتتوفر في بعض الموديلات مفاتيح ماستر تفتح الخزنة دون القفل الرقمي، فيمكن استخدام أكثر من طريقة للفتح بحسب مستوى الصلاحية الممنوحة لكل مستخدم.',
        },
        { h: 'لماذا تجمع الخزائن الحديثة أكثر من قفل؟' },
        {
          p: 'لأن كل قفل يغطي نقطة ضعف الآخر: البصمة سريعة، والرقم مناسب لأكثر من مستخدم، والمفتاح يفتح الخزنة إذا نفدت البطارية. ولهذا تجمع خزنة SAKURA متعددة الأقفال بين البصمة ولوحة الأرقام والمفتاح في لوحة تحكم واحدة، وتجمع خزنة SAKURA السوداء البصمة والأرقام في مقبض عمودي واحد.',
        },
        { h: 'نصيحة أخيرة' },
        {
          p: 'لا تحفظوا المفتاح الاحتياطي داخل الخزنة نفسها ولا بجوارها، وغيّروا بطاريات القفل الإلكتروني بانتظام قبل أن تضعف تمامًا.',
        },
      ],
      en: [
        {
          p: 'The lock is the part of the safe you deal with every day, and it is the first thing our customers ask about. Each type of lock has its strengths, and the right choice depends on who uses the safe and how often they open it.',
        },
        { h: 'Fingerprint lock' },
        {
          p: 'It opens the safe with the touch of a finger: no code to remember and no key to carry. It suits people who open the safe often and who want to know that nobody else can open it. Some models can store up to 10 different fingerprints.',
        },
        { h: 'Digital keypad' },
        {
          p: 'It opens with a code you choose and can change whenever you like. It suits safes used by more than one person, such as safes in shops and offices. Choose a code that is not a birthday or a phone number, and change it if someone who no longer needs it knows it.',
        },
        { h: 'Mechanical key' },
        {
          p: 'The simplest and most dependable lock, and it needs no battery. The locks in our safes are of a type whose keys are hard to copy, as copying them needs specialised equipment. Some models also come with master keys that open the safe without the digital lock, so you can use more than one way of opening it depending on the access each user is given.',
        },
        { h: 'Why do modern safes combine more than one lock?' },
        {
          p: 'Because each lock covers the other’s weak point: the fingerprint is fast, the code suits several users, and the key opens the safe if the battery runs out. That is why the SAKURA Multi-Lock Safe brings a fingerprint scanner, a keypad and a key together on one control panel, and the black SAKURA fingerprint safe combines fingerprint and keypad in one vertical handle.',
        },
        { h: 'A final tip' },
        {
          p: 'Never keep the backup key inside the safe or next to it, and change the electronic lock’s batteries regularly before they run completely flat.',
        },
      ],
    },
    faq: {
      ar: [
        {
          q: 'خزنة بصمة ولا رقم سري؟ أيهم أحسن؟',
          a: 'البصمة أسرع لمن يفتح الخزنة وحده وكثيرًا، والرقم السري أنسب إذا تشارك الخزنة أكثر من شخص لأنه يُغيَّر بسهولة. وبعض خزائننا تجمع الاثنين مع مفتاح احتياطي، مثل SAKURA موديل EFI703 بالبصمة والأرقام والمفتاح.',
        },
        {
          q: 'وش يصير لو خلصت بطارية الخزنة الرقمية؟',
          a: 'في الموديلات التي تأتي بمفتاح احتياطي تُفتح الخزنة بالمفتاح ثم تُغيَّر البطاريات. لذلك احفظوا المفتاح الاحتياطي بعيدًا عن الخزنة، وغيّروا البطاريات بانتظام قبل أن تضعف تمامًا، واسألونا عن طريقة الفتح الاحتياطية لموديلكم.',
        },
      ],
      en: [
        {
          q: 'Fingerprint or keypad safe — which is better?',
          a: 'A fingerprint lock is quicker for one person who opens the safe often; a keypad suits a safe shared by several people because the code is easy to change. Some of our safes combine both with a backup key, such as the SAKURA EFI703 with fingerprint, keypad and key.',
        },
        {
          q: 'What happens if the digital safe battery dies?',
          a: 'On models with a backup key, open the safe with the key and change the batteries. So keep the backup key away from the safe, replace the batteries regularly before they run flat, and ask us how your model opens in an emergency.',
        },
      ],
    },
    products: ['sakura-fingerprint-safe', 'sakura-multi-lock-safe', 'uchida-full-height-fire-resistant-safe'],
    links: [{ article: 'choosing-a-home-safe' }],
  },
  {
    slug: 'fire-resistant-safe-for-documents',
    date: '2026-11-12',
    title: {
      ar: 'خزنة مستندات ضد الحريق: كيف تحمون وثائقكم المهمة؟',
      en: 'Fireproof Document Safe: How to Protect Your Important Documents',
    },
    description: {
      ar: 'خزنة مستندات ضد الحريق: لماذا تحتاج الوثائق والعقود إلى خزنة مقاومة للحريق، وكيف تختارونها، وما الذي يُحفظ فيها. دليل من مؤسسة نصر الله التجارية.',
      en: 'A fireproof document safe: why papers and contracts need a fire-resistant safe, how to choose one and what to keep in it. From Nasrallah Trading Est.',
    },
    keywords: {
      ar: 'خزنة مقاومة للحريق في قطر، خزنة حفظ مستندات، خزنة حفظ وثائق، تجوري ضد الحريق',
      en: 'fire-resistant safe Qatar, document safe, safe for papers, fireproof safe',
    },
    body: {
      ar: [
        {
          p: 'يظن كثيرون أن أي خزنة حديدية تحمي ما بداخلها من الحريق، والحقيقة غير ذلك. الحديد يوصل الحرارة، والورق يبدأ بالتلف عند درجات حرارة أقل بكثير من حرارة الحريق نفسه. ولهذا صُنعت الخزائن المقاومة للحريق بجدران عازلة تُبقي الحرارة في الداخل منخفضة لمدة محددة.',
        },
        { h: 'ما الذي تحفظونه في خزنة مقاومة للحريق؟' },
        {
          ul: [
            'جوازات السفر والبطاقات الشخصية وشهادات الميلاد.',
            'العقود وصكوك الملكية والوكالات.',
            'الشهادات الدراسية والمستندات الرسمية.',
            'النقد والشيكات.',
            'السجلات والملفات المهمة في الشركات.',
          ],
        },
        { h: 'كيف تختارون الخزنة المقاومة للحريق؟' },
        {
          p: 'اسألوا أولًا عن مدة مقاومة الحريق التي اختُبرت عليها الخزنة، فهي الرقم الأهم، وقد اختُبرت خزائننا لمقاومة الحريق في معامل مخصّصة. ثم اختاروا المقاس بحسب كمية الأوراق، وتذكروا أن المستندات تتراكم مع الوقت.',
        },
        { h: 'للشركات والجهات الحكومية' },
        {
          p: 'الأرشيف الكبير يحتاج إلى أكثر من خزنة واحدة. توفّر خزائن UCHIDA بارتفاعها الكامل مساحة واسعة للسجلات والنقد، بقفل رقمي مع مفتاح احتياطي وثلاث مفصلات متينة. وللملفات اليومية يمكن الجمع بينها وبين خزائن الملفات ذات الأدراج.',
        },
        { h: 'نصائح لحفظ المستندات داخل الخزنة' },
        {
          ul: [
            'ضعوا المستندات في ملفات أو أكياس محكمة لحمايتها من الرطوبة.',
            'احتفظوا بنسخة رقمية من كل مستند مهم في مكان آخر.',
            'لا تملؤوا الخزنة حتى آخرها، واتركوا مساحة لما سيأتي.',
          ],
        },
      ],
      en: [
        {
          p: 'Many people assume any steel safe protects its contents from fire, but that is not so. Steel conducts heat, and paper starts to be damaged at temperatures far lower than the fire itself. That is why fire-resistant safes are built with insulated walls that keep the inside cool for a set period.',
        },
        { h: 'What to keep in a fire-resistant safe' },
        {
          ul: [
            'Passports, ID cards and birth certificates.',
            'Contracts, title deeds and powers of attorney.',
            'Academic certificates and official documents.',
            'Cash and cheques.',
            'Important company records and files.',
          ],
        },
        { h: 'How to choose a fire-resistant safe' },
        {
          p: 'First ask how long the safe was tested to resist fire, as that is the most important figure; our safes have been fire-tested in specialised laboratories. Then choose the size by the amount of paper you have, remembering that documents pile up over time.',
        },
        { h: 'For companies and government bodies' },
        {
          p: 'A large archive needs more than one safe. Full-height UCHIDA safes give generous space for records and cash, with a digital lock, a backup key and three heavy-duty hinges. For everyday files, you can pair them with drawer filing cabinets.',
        },
        { h: 'Tips for storing documents in a safe' },
        {
          ul: [
            'Put documents in sealed folders or bags to protect them from humidity.',
            'Keep a digital copy of every important document somewhere else.',
            'Do not fill the safe to the top; leave room for what is to come.',
          ],
        },
      ],
    },
    faq: {
      ar: [
        {
          q: 'كيف أحمي الأوراق الأصلية والعقود من الحريق؟',
          a: 'بخزنة مقاومة للحريق لا بأي خزنة حديدية، لأن الحديد وحده يوصل الحرارة والورق يتلف عند حرارة أقل بكثير من حرارة الحريق. اختاروا مدة المقاومة المناسبة، ساعة أو ساعتين، ورتّبوا الأوراق في أظرف أو ملفات داخلها.',
        },
        {
          q: 'وين أحفظ جوازات العائلة في البيت؟',
          a: 'في خزنة منزلية مقاومة للحريق تجمعها مع شهادات الميلاد والعقود في مكان واحد، فتحميها من السرقة والحريق معًا ويسهل الوصول إليها عند السفر. خزنة صغيرة بتصنيف ساعة تكفي غالبًا، مثل UCHIDA موديل HS-23KE أو ZE-SS.',
        },
      ],
      en: [
        {
          q: 'How do I protect original documents and contracts from fire?',
          a: 'With a fire-resistant safe, not just any steel safe: steel alone conducts heat, and paper is damaged at temperatures far below those of the fire itself. Choose the right rating, one or two hours, and keep the papers in envelopes or folders inside.',
        },
        {
          q: 'Where should I keep family passports at home?',
          a: 'In a fire-resistant home safe that keeps them together with birth certificates and contracts, protected from theft and fire and easy to reach when you travel. A small 1-hour safe is usually enough, such as the UCHIDA HS-23KE or ZE-SS.',
        },
      ],
    },
    products: ['uchida-full-height-fire-resistant-safe', 'uchida-designer-fire-resistant-safe'],
    links: [{ category: 'fire-resistant-safes' }, { category: 'filing-cabinets' }],
  },
  {
    slug: 'safe-prices-in-qatar',
    date: '2026-11-17',
    updated: '2026-12-13',
    title: {
      ar: 'أسعار الخزن في قطر 2026: ما الذي يحدد سعر الخزنة والتجوري؟',
      en: 'Safe Prices in Qatar 2026: What Decides the Price of a Safe?',
    },
    description: {
      ar: 'لماذا تختلف أسعار الخزائن والتجوري في قطر؟ المقاس، ومقاومة الحريق، ونوع القفل، والماركة وبلد الصنع، والتجهيز الداخلي والتشطيب. دليل من مؤسسة نصر الله.',
      en: 'Why do safe prices in Qatar vary so much? Size, fire rating, lock type, brand and country of origin, interior fit-out and finish. A guide from Nasrallah.',
    },
    keywords: {
      ar: 'أسعار الخزن في قطر 2026، أسعار الخزائن في قطر، سعر التجوري، سعر خزنة حديد، أسعار خزنة ضد الحريق، كم سعر الخزنة',
      en: 'safe prices Qatar 2026, safe prices Qatar, safe price Doha, how much is a safe, fireproof safe price, steel safe cost',
    },
    body: {
      ar: [
        {
          p: 'أول سؤال يصلنا من كثير من العملاء: كم سعر الخزنة؟ والإجابة الصادقة أن سعر الخزنة أو التجوري في قطر لا يُحدَّد بكلمة «خزنة» وحدها، بل بمجموعة من العوامل التي تجعل خزنتين متشابهتين في الشكل مختلفتين كثيرًا في السعر. في هذا المقال نشرح هذه العوامل واحدًا واحدًا، حتى تعرفوا ما الذي تدفعون مقابله، وتختاروا الخزنة التي تستحق ميزانيتكم.',
        },
        { priceTable: true },
        { h: '1. المقاس والسعة الداخلية' },
        {
          p: 'كلما كبرت الخزنة زادت كمية الحديد والمواد العازلة فيها، وزاد وزنها وتكلفة تصنيعها ونقلها. ولهذا تبدأ الأسعار بالخزائن الصغيرة التي توضع داخل خزانة الملابس، وترتفع مع الخزائن الكبيرة بارتفاع كامل والخزائن ببابين. انتبهوا إلى السعة الداخلية لا إلى المقاس الخارجي فقط: جدار الخزنة المقاومة للحريق سميك، فتكون المساحة الداخلية أصغر بوضوح من الأبعاد الخارجية. لهذا نذكر في صفحة كل منتج الأبعاد الخارجية والداخلية معًا.',
        },
        { h: '2. مقاومة الحريق: ساعة أم ساعتان؟' },
        {
          p: 'الخزنة المقاومة للحريق تحتاج إلى طبقة عازلة بين جدارين من الحديد، تحمي ما بداخلها من حرارة الحريق. وكلما طالت مدة الحماية زادت هذه الطبقة، فزاد الوزن والسعر. في تشكيلتنا خزائن مقاومة للحريق لمدة ساعة، وأخرى لمدة ساعتين. إن كنتم ستحفظون عقودًا وصكوكًا وجوازات سفر ومستندات لا يمكن تعويضها، فمقاومة الحريق تستحق ما تضيفه إلى السعر. أما إن كانت الخزنة لنقود قليلة تُفتح يوميًا في محل، فقد تكفيكم خزنة أصغر.',
        },
        { h: '3. نوع القفل' },
        {
          p: 'القفل جزء مهم من سعر الخزنة. القفل بالمفتاح هو الأبسط، ثم القفل الرقمي بلوحة أرقام، ثم القفل الدوّار ذو الأرقام، ثم قارئ البصمة. وبعض الخزائن تجمع أكثر من قفل في باب واحد، مثل البصمة مع لوحة الأرقام والمفتاح، وهي أعلى سعرًا لأنها تمنحكم أكثر من طريقة لفتح الخزنة وأكثر من طبقة حماية. اختاروا القفل بحسب من سيفتح الخزنة وكم مرة يفتحها في اليوم، لا بحسب السعر وحده.',
        },
        { h: '4. الماركة وبلد الصنع' },
        {
          p: 'نبيع في قطر خزائن من UCHIDA وSAKURA وKUROGANE، وخزائن حديدية ولوكرات وخزائن ملفات من GODREJ. تختلف الماركات في بلد الصنع وطريقة التصنيع والتشطيب، وهذا ينعكس على السعر. ونذكر بلد الصنع في صفحة المنتج متى كان معروفًا لدينا، حتى تقارنوا بوضوح.',
        },
        { h: '5. التجهيز الداخلي' },
        {
          p: 'الخزنة الفارغة من الداخل أرخص من خزنة مجهزة بأدراج مبطّنة بالمخمل للمجوهرات، أو وسائد للساعات، أو دوّار للساعات الأوتوماتيكية، أو أدراج خشبية بمقابض نحاسية. هذا التجهيز يُصنع ويُركّب بحسب الطلب، ولهذا نعرض سعر الخزائن بالأدراج والأدراج المنفردة حسب الطلب، بعد أن نعرف ما الذي ستحفظونه.',
        },
        { h: '6. التصميم والتشطيب الخارجي' },
        {
          p: 'الخزائن الفاخرة بأبواب مزخرفة أو بتصاميم متعددة تُعامل كقطعة أثاث في البيت، لا كصندوق حديدي فقط. هذا التشطيب يضيف إلى السعر، لكنه يسمح بوضع الخزنة في غرفة الملابس أو المكتب دون أن تبدو غريبة عن المكان.',
        },
        { h: '7. الوزن والتوصيل' },
        {
          p: 'التوصيل مجاني داخل قطر. لكن الخزائن الثقيلة تحتاج إلى فريق ومعدات لنقلها، والخزائن التي يزيد وزنها على 50 كجم يخضع توصيلها للتقييد طبقًا للموقع الداخلي للعميل: الدرج، والمصعد، وعرض الأبواب والممرات. لهذا نسألكم عن المكان قبل التوصيل.',
        },
        { h: 'ما الخزنة المناسبة لكل استخدام؟' },
        {
          ul: [
            'للبيت: خزنة صغيرة أو متوسطة مقاومة للحريق بقفل رقمي أو بالبصمة، توضع في غرفة النوم أو خزانة الملابس.',
            'للمجوهرات والساعات: خزنة مقاومة للحريق بأدراج مبطّنة، ويُحدَّد سعرها بعد اختيار التجهيز الداخلي.',
            'للمحلات والكاشير: خزنة إيداع يُسقط فيها الموظف النقود دون أن يفتح الخزنة، أو صندوق نقود للدرج اليومي.',
            'للشركات والمؤسسات: خزانة ملفات مقاومة للحريق للعقود والسجلات، وخزائن حديدية ولوكرات للموظفين.',
          ],
        },
        { h: 'كيف تقارنون بين سعرين؟' },
        {
          ul: [
            'قارنوا السعة الداخلية لا المقاس الخارجي.',
            'اسألوا عن مدة مقاومة الحريق، وهل هي ساعة أم ساعتان.',
            'انظروا إلى نوع القفل، وهل يوجد مفتاح احتياطي.',
            'تأكدوا من بلد الصنع والماركة.',
            'اسألوا هل التوصيل مشمول، وما شروطه للخزائن الثقيلة.',
          ],
        },
        { h: 'الخزنة الرخيصة قد تكون الأغلى' },
        {
          p: 'خزنة لا تصمد أمام الحريق، أو قفل يتعطل بعد سنة، قد يكلّفكم أكثر بكثير مما وفّرتموه عند الشراء. الخزنة تبقى معكم سنوات طويلة، ولهذا ننصح بأن تبدؤوا بما تريدون حفظه، ثم تختاروا أصغر خزنة تحميه جيدًا، بدل أن تبدؤوا بالسعر.',
        },
        {
          p: 'وتذكّروا أن المقارنة العادلة تكون بين خزنتين متقاربتين في المقاس ومقاومة الحريق ونوع القفل. أما مقارنة خزنة صغيرة بقفل مفتاح بخزنة كبيرة مقاومة للحريق لمدة ساعتين بقفل بصمة، فهي مقارنة بين منتجين مختلفين تمامًا وإن حمل كلاهما اسم خزنة أو تجوري.',
        },
        { h: 'اعرفوا السعر الدقيق' },
        {
          p: 'تجدون السعر في صفحة كل منتج على موقعنا، وبعض المنتجات سعرها حسب الطلب لأنها تُجهّز بحسب ما تحفظونه. أرسلوا لنا على واتساب ما تريدون حفظه ومكان الخزنة، أو اطلبوا عرض سعر من الموقع، وسنرشّح لكم خزنتين أو ثلاثًا تناسب ميزانيتكم.',
        },
      ],
      en: [
        {
          p: 'One of the first questions we hear is: how much does a safe cost? The honest answer is that the price of a safe in Qatar is not set by the word “safe” alone. A handful of factors can make two safes that look alike very different in price. This article walks through those factors one by one, so you know what you are paying for and can choose the safe that deserves your budget.',
        },
        { priceTable: true },
        { h: '1. Size and internal capacity' },
        {
          p: 'The bigger the safe, the more steel and insulation it contains, and the more it weighs and costs to make and move. Prices therefore start with compact safes that fit inside a wardrobe and rise through full-height safes and double-door safes. Look at the internal capacity, not just the outside size: the walls of a fire-resistant safe are thick, so the space inside is clearly smaller than the outside dimensions. That is why every product page on our site lists both the outside and inside dimensions.',
        },
        { h: '2. Fire rating: one hour or two?' },
        {
          p: 'A fire-resistant safe needs a layer of insulation between two steel walls to protect what is inside from the heat of a fire. The longer the protection, the thicker that layer, and the heavier and dearer the safe. Our range includes safes rated for one hour and safes rated for two hours. If you will keep contracts, title deeds, passports and papers that cannot be replaced, the fire rating is worth what it adds to the price. If the safe is for a small amount of cash opened every day in a shop, a smaller safe may be enough.',
        },
        { h: '3. Lock type' },
        {
          p: 'The lock is a large part of a safe’s price. A key lock is the simplest, then a digital keypad, then a combination dial, then a fingerprint reader. Some safes combine several locks in one door, such as a fingerprint reader with a keypad and a key. These cost more because they give you more than one way in and more than one layer of protection. Choose the lock for who will open the safe and how often, not for the price alone.',
        },
        { h: '4. Brand and country of origin' },
        {
          p: 'In Qatar we sell safes from UCHIDA, SAKURA and KUROGANE, and steel cupboards, lockers and filing cabinets from GODREJ. Brands differ in where and how they are made and in their finish, and this shows in the price. We list the country of origin on the product page whenever we know it, so you can compare clearly.',
        },
        { h: '5. Interior fit-out' },
        {
          p: 'An empty safe costs less than one fitted with velvet-lined jewellery drawers, watch cushions, a winder for automatic watches, or wooden drawers with brass handles. This fit-out is made and installed to order, which is why safes with drawers, and drawers sold on their own, are priced on request once we know what you will keep in them.',
        },
        { h: '6. Design and exterior finish' },
        {
          p: 'Luxury safes with decorated doors or a choice of designs are treated as furniture in the home, not just a steel box. That finish adds to the price, but it lets the safe sit in a dressing room or study without looking out of place.',
        },
        { h: '7. Weight and delivery' },
        {
          p: 'Delivery is free within Qatar. Heavy safes, however, need a team and equipment to move them, and for safes over 50 kg delivery is subject to restrictions depending on access at the customer’s site: stairs, lifts, and the width of doors and corridors. That is why we ask about the location before delivery.',
        },
        { h: 'Which safe suits which use?' },
        {
          ul: [
            'For the home: a small or medium fire-resistant safe with a digital or fingerprint lock, in the bedroom or a wardrobe.',
            'For jewellery and watches: a fire-resistant safe with lined drawers, priced once the interior fit-out is chosen.',
            'For shops and cashiers: a deposit safe that staff can drop cash into without opening it, or a cash box for the daily float.',
            'For companies and institutions: a fire-resistant filing cabinet for contracts and records, and steel cupboards and lockers for staff.',
          ],
        },
        { h: 'How to compare two prices' },
        {
          ul: [
            'Compare the internal capacity, not the outside size.',
            'Ask about the fire rating: one hour or two.',
            'Look at the lock type and whether there is a backup key.',
            'Check the brand and the country of origin.',
            'Ask whether delivery is included, and on what terms for heavy safes.',
          ],
        },
        { h: 'The cheapest safe can cost the most' },
        {
          p: 'A safe that does not survive a fire, or a lock that fails after a year, can cost far more than you saved at the till. A safe stays with you for many years, so we suggest starting with what you want to protect, then choosing the smallest safe that protects it well, rather than starting with the price.',
        },
        {
          p: 'Remember that a fair comparison is between two safes of similar size, fire rating and lock. Comparing a small key-lock safe with a large two-hour fire-resistant safe with a fingerprint lock is comparing two quite different products, even if both are called a safe.',
        },
        { h: 'Get the exact price' },
        {
          p: 'You will find the price on each product page on our site, and some products are priced on request because they are fitted out for what you keep. Send us on WhatsApp what you want to store and where the safe will go, or request a quotation through the site, and we will recommend two or three safes that suit your budget.',
        },
      ],
    },
    faq: {
      ar: [
        {
          q: 'كم أسعار الخزائن في قطر؟',
          a: 'تختلف كثيرًا بحسب النوع والمقاس: صناديق النقود تبدأ من 590 ريال قطري، والخزائن الفندقية الصغيرة من 1,150 ريال، وتصل الخزائن الكبيرة المقاومة للحريق إلى 27,450 ريال للخزنة ذات البابين. والسعر معلن في صفحة كل منتج.',
        },
        {
          q: 'ليش في خزائن رخيصة وخزائن غالية بنفس الحجم؟',
          a: 'لأن الحجم وحده لا يحدد السعر: مقاومة الحريق ومدتها، ونوع القفل، والماركة وبلد الصنع، والتجهيز الداخلي والتشطيب كلها ترفعه أو تخفضه. ولهذا قارنوا بين خزنتين متقاربتين في مقاومة الحريق ونوع القفل، لا في الحجم فقط.',
        },
      ],
      en: [
        {
          q: 'How much do safes cost in Qatar?',
          a: 'It varies widely by type and size: cash boxes start at QAR 590, small hotel safes at QAR 1,150, and large fire-resistant safes reach QAR 27,450 for the double-door safe. Every product page shows its price.',
        },
        {
          q: 'Why do safes of the same size differ so much in price?',
          a: 'Because size alone does not set the price: the fire rating, the lock, the brand and country of manufacture, and the interior and finish all raise or lower it. So compare two safes with a similar fire rating and lock, not just a similar size.',
        },
      ],
    },
    products: ['uchida-compact-digital-safe', 'uchida-fingerprint-safe', 'sakura-multi-lock-safe', 'uchida-double-door-safe'],
    links: [{ category: 'fire-resistant-safes' }, { category: 'luxury-safes' }, { page: 'request-quote' }, { article: 'choosing-a-home-safe' }],
  },
  {
    slug: 'opening-a-locked-safe-in-qatar',
    date: '2026-11-16',
    title: {
      ar: 'نسيتم الرقم السري أو ضاع مفتاح الخزنة؟ هكذا تُفتح الخزنة المقفولة في قطر',
      en: 'Forgot the Code or Lost the Key? How a Locked Safe Is Opened in Qatar',
    },
    seoTitle: {
      ar: 'فتح خزنة مقفولة في قطر: نسيتم الرقم السري أو ضاع المفتاح؟',
      en: 'Open a Locked Safe in Qatar: Forgot the Code or Lost the Key?',
    },
    description: {
      ar: 'نسيتم الرقم السري أو ضاع المفتاح؟ فتح خزنة مقفولة في قطر بعد استيفاء اشتراطات وزارة الداخلية: ماذا تفعلون، وكيف تتم الخدمة لدى مؤسسة نصر الله التجارية.',
      en: 'Open a locked safe in Qatar: what to do if you forget the code or lose the key, and how opening works once the Ministry of Interior’s requirements are met.',
    },
    keywords: {
      ar: 'فتح خزنة مقفولة في قطر، فتح تجوري، نسيت رقم الخزنة، فني خزائن قطر',
      en: 'open locked safe Qatar, safe opening service, forgot safe code, safe technician Qatar',
    },
    body: {
      ar: [
        {
          p: 'يحدث هذا أكثر مما تتوقعون: رقم سري تغيّر ولم يُكتب، أو مفتاح ضاع أثناء الانتقال من بيت إلى آخر، أو خزنة قديمة ورثتها العائلة ولا أحد يعرف طريقة فتحها. الخبر الجيد أن الخزنة المقفولة يمكن فتحها، والمهم أن يتم ذلك بالطريقة الصحيحة.',
        },
        { h: 'قبل أن تتصلوا بنا' },
        {
          ul: [
            'جرّبوا المفتاح الاحتياطي إن كانت الخزنة تعمل بقفل إلكتروني مع مفتاح.',
            'غيّروا بطاريات القفل الإلكتروني، فكثير من الخزائن «المقفولة» بطارياتها فارغة فقط.',
            'ابحثوا عن فاتورة الشراء أو أي ورقة جاءت مع الخزنة.',
          ],
        },
        { h: 'لماذا تُطلب اشتراطات وزارة الداخلية؟' },
        {
          p: 'لأن فتح خزنة شخص آخر أمر حساس. لهذا لا نفتح أي خزنة مقفولة إلا بعد استيفاء الاشتراطات المطلوبة من وزارة الداخلية، حمايةً لكم ولممتلكاتكم، وحتى لا تُفتح خزنة إلا لمن تصرّح لهم وزارة الداخلية.',
        },
        { p: 'توجّهوا إلى مركز الشرطة التابع لمحل إقامتكم لاستخراج أمر فتح الخزنة، ثم تابعوا الإجراءات معنا.' },
        { h: 'كيف تتم الخدمة؟' },
        {
          p: 'بعد استصدار أمر فتح الخزنة من الجهة المختصة، نحدّد موعد الفتح بحضور المختصين، ويتولّى فريقنا الفني تنفيذ الخدمة.',
        },
        { h: 'كيف تتجنبون المشكلة مستقبلًا؟' },
        {
          ul: [
            'احفظوا المفتاح الاحتياطي في مكان آمن بعيدًا عن الخزنة.',
            'اكتبوا الرقم السري واحفظوه في مكان لا يعرفه غيركم.',
            'غيّروا البطاريات بانتظام.',
          ],
        },
        { p: 'لطلب خدمة فتح خزنة مقفولة، تواصلوا معنا على واتساب 5562 3268 أو على الهاتف 4458 3211.' },
      ],
      en: [
        {
          p: 'It happens more often than you would think: a code that was changed and never written down, a key lost while moving house, or an old family safe that nobody knows how to open. The good news is that a locked safe can be opened; what matters is that it is done the right way.',
        },
        { h: 'Before you call us' },
        {
          ul: [
            'Try the backup key if the safe has an electronic lock with a key.',
            'Change the electronic lock’s batteries; many “locked” safes simply have flat batteries.',
            'Look for the purchase invoice or any paperwork that came with the safe.',
          ],
        },
        { h: 'Why are there Ministry of Interior requirements?' },
        {
          p: 'Because opening someone’s safe is a sensitive matter. That is why we never open a locked safe until the Ministry of Interior’s requirements are met, to protect you and your property and to make sure a safe is opened only for those the Ministry of Interior authorises.',
        },
        {
          p: 'Go to the police station for the area you live in to obtain an order to open the safe, then follow the procedure with us.',
        },
        { h: 'How does the service work?' },
        {
          p: 'Once the competent authority has issued the order to open the safe, we set an appointment for the opening in the presence of the officials, and our technical team carries out the work.',
        },
        { h: 'How to avoid the problem in future' },
        {
          ul: [
            'Keep the backup key in a safe place well away from the safe.',
            'Write down the code and keep it where nobody else knows.',
            'Change the batteries regularly.',
          ],
        },
        { p: 'To request locked-safe opening, contact us on WhatsApp at 5562 3268 or by phone at 4458 3211.' },
      ],
    },
    faq: {
      ar: [
        {
          q: 'نسيت الرقم السري للخزنة، وش أسوي؟',
          a: 'إن كان لخزنتكم مفتاح احتياطي فجرّبوه أولًا. وإن بقيت مقفلة، توجّهوا إلى مركز الشرطة التابع لمحل إقامتكم لاستخراج أمر فتح الخزنة، ثم تواصلوا معنا لتحديد الموعد، ويتولّى فريقنا الفني الفتح بحضور المختصين.',
        },
        {
          q: 'ضاع مفتاح الخزنة، تقدرون تفتحونها؟',
          a: 'نعم، بعد استيفاء اشتراطات وزارة الداخلية: استخراج أمر فتح الخزنة من مركز الشرطة التابع لمحل إقامتكم، ثم نحدّد موعد الفتح ويتولّى فريقنا الفني تنفيذه.',
        },
      ],
      en: [
        {
          q: 'I forgot my safe code — what should I do?',
          a: 'If your safe has a backup key, try it first. If it stays locked, go to the police station for your area of residence to obtain an order to open the safe, then contact us to set a time; our technical team opens it in the presence of the officials.',
        },
        {
          q: 'I lost my safe key — can you open it?',
          a: 'Yes, once the Ministry of Interior’s requirements are met: obtain an order to open the safe from the police station for your area of residence, then we set a time and our technical team carries it out.',
        },
      ],
    },
    products: [],
    links: [{ page: 'contact' }, { article: 'home-safe-for-the-bedroom' }],
  },
  {
    slug: 'jewellery-and-watch-safes',
    date: '2026-11-20',
    title: {
      ar: 'خزائن المجوهرات والساعات: كيف تحفظون مقتنياتكم دون خدش؟',
      en: 'Jewellery and Watch Safes: How to Keep Your Pieces Free of Scratches',
    },
    seoTitle: {
      en: 'Jewellery and Watch Safes: Keep Your Pieces Free of Scratches',
    },
    description: {
      ar: 'كيف تختارون خزنة المجوهرات والساعات وتجهيزها من الداخل بأدراج مخملية ومجسّمات للعقود ووسائد للساعات. خزائن المجوهرات في قطر من مؤسسة نصر الله التجارية.',
      en: 'How to choose a jewellery and watch safe and fit it with velvet drawers, necklace busts and watch cushions. Jewellery safes in Qatar from Nasrallah Trading Est.',
    },
    keywords: {
      ar: 'خزنة مجوهرات في قطر، خزنة ذهب، خزنة ساعات، تجوري مجوهرات',
      en: 'jewellery safe Qatar, gold safe, watch safe, jewellery storage',
    },
    body: {
      ar: [
        {
          p: 'المجوهرات والساعات الثمينة تحتاج إلى أكثر من الحماية من السرقة. القطع التي تُرمى معًا في درج واحد تتلامس وتُخدش، والسلاسل تتشابك، والساعات الأوتوماتيكية تتوقف إن تُركت دون حركة. ولهذا لا تكتمل خزنة المجوهرات إلا بتجهيز داخلي مدروس.',
        },
        { h: 'ما الذي يميّز خزنة المجوهرات؟' },
        {
          ul: [
            'أدراج مبطّنة بالمخمل تمنع الخدش.',
            'مجسّمات للعقود والسلاسل حتى لا تتشابك.',
            'بكرات للخواتم وحوامل للأقراط.',
            'وسائد للساعات تحفظ شكل السوار.',
            'تشطيبات خشبية ومقابض نحاسية تليق بما بداخلها.',
          ],
        },
        { h: 'كيف تخطّطون التجهيز الداخلي؟' },
        {
          p: 'ابدؤوا بعدّ القطع: كم عقدًا، وكم خاتمًا، وكم ساعة؟ ثم فكّروا في القطع التي تلبسونها يوميًا والتي تُحفظ للمناسبات. الأولى تُوضع في الأدراج العليا سهلة الوصول، والثانية في الأدراج السفلى. ثم نجمع طلباتكم ونصمّم التجهيز الداخلي خصيصًا لكم، ولا نبدأ العمل إلا بعد موافقتكم على التصميم.',
        },
        { h: 'الساعات تحتاج عناية خاصة' },
        {
          p: 'خصّصوا لكل ساعة وسادة مستقلة، وأبعدوا الساعات عن المغناطيس والرطوبة. وتتوفر لدينا دوّارات الساعات الأوتوماتيكية (Watch Winders) التي تُبقي ساعاتكم في حركة مستمرة حتى لا تتوقف.',
        },
        { h: 'القفل المناسب لخزنة المجوهرات' },
        {
          p: 'لأن خزنة المجوهرات تُفتح كثيرًا قبل المناسبات، يكون قفل البصمة أو القفل الرقمي الأنسب لها، مع مفتاح احتياطي محفوظ في مكان آخر.',
        },
        { p: 'شاهدوا نماذج من تجهيزات المجوهرات والساعات على موقعنا، أو زورونا في المعرض لتلمسوا الخامات بأنفسكم.' },
      ],
      en: [
        {
          p: 'Fine jewellery and watches need more than protection from theft. Pieces thrown together in one drawer touch and scratch, chains tangle, and automatic watches stop when left without movement. That is why a jewellery safe is only complete with a well-planned interior.',
        },
        { h: 'What makes a jewellery safe different?' },
        {
          ul: [
            'Velvet-lined drawers that prevent scratches.',
            'Busts for necklaces and chains so they do not tangle.',
            'Ring rolls and earring holders.',
            'Watch cushions that keep the strap’s shape.',
            'Wood finishes and brass handles worthy of what is inside.',
          ],
        },
        { h: 'How to plan the interior' },
        {
          p: 'Start by counting your pieces: how many necklaces, rings and watches? Then think about which pieces you wear every day and which are kept for occasions. The first go in the easy-to-reach upper drawers, the second in the lower ones. We then gather your requirements and design the interior especially for you, and we only start work once you have approved the design.',
        },
        { h: 'Watches need special care' },
        {
          p: 'Give each watch its own cushion, and keep watches away from magnets and humidity. We also offer watch winders that keep your automatic watches moving so they never stop.',
        },
        { h: 'The right lock for a jewellery safe' },
        {
          p: 'Because a jewellery safe is opened often before occasions, a fingerprint or digital lock suits it best, with a backup key kept elsewhere.',
        },
        {
          p: 'See examples of our jewellery and watch interiors on our website, or visit the showroom to feel the materials for yourself.',
        },
      ],
    },
    products: ['jewellery-display-drawers', 'watch-drawers', 'wood-and-brass-drawer-interior'],
    links: [{ category: 'jewellery-watch-interiors' }],
  },
  {
    slug: 'cash-safe-for-shops-and-offices',
    date: '2026-11-24',
    title: {
      ar: 'خزنة فلوس للمحل والشركة: دليل أصحاب الأعمال في قطر',
      en: 'Cash Safes for Shops and Companies: A Guide for Business Owners in Qatar',
    },
    seoTitle: {
      en: 'Cash Safe for Shops and Companies: A Guide for Qatar',
    },
    description: {
      ar: 'خزنة فلوس للمحل: كيف يختار أصحاب المحلات والشركات في قطر خزنة النقود المناسبة، من المقاس والقفل ومقاومة الحريق إلى من يملك الرقم السري.',
      en: 'A cash safe for a shop: how business owners in Qatar choose the right one, from size, lock and fire resistance to anchoring and who holds the code.',
    },
    keywords: {
      ar: 'خزنة نقود في قطر، خزنة كاش للمحل، خزنة للشركات، تجوري للمحلات',
      en: 'cash safe Qatar, safe for shops, safe for companies, business safe',
    },
    body: {
      ar: [
        {
          p: 'في المحل أو الشركة، الخزنة جزء من نظام العمل اليومي: تُفتح في الصباح وتُغلق في المساء، ويستخدمها أكثر من موظف، وتحفظ الإيراد والشيكات والمستندات. ولهذا تختلف طريقة اختيارها عن خزنة البيت.',
        },
        { h: 'المقاس: لا تشتروا على قدر اليوم' },
        {
          p: 'احسبوا ما تحفظونه في أكثر الأيام ازدحامًا، لا في اليوم العادي، وأضيفوا إليه الشيكات والمستندات ودفاتر الحسابات.',
        },
        { h: 'القفل: من يفتح الخزنة؟' },
        {
          p: 'القفل الرقمي مناسب لأنه يسمح بتغيير الرقم السري عند تغيّر الموظفين، دون الحاجة إلى تغيير القفل. ويضيف قفل البصمة طبقة أخرى من التحكم في من يفتح الخزنة. احتفظوا بالمفتاح الاحتياطي لدى صاحب العمل فقط.',
        },
        { h: 'مقاومة الحريق' },
        {
          p: 'إن كانت الخزنة ستحفظ مستندات وشيكات إلى جانب النقد، فاختاروا خزنة مقاومة للحريق، مثل خزائن UCHIDA بأقفالها الرقمية ومفاتيحها الاحتياطية.',
        },
        { h: 'التثبيت والمكان' },
        { p: 'ضعوا الخزنة بعيدًا عن نظر الزبائن، ويُفضّل تثبيتها في الأرض أو الجدار حتى لا يمكن حملها.' },
        { h: 'للشركات والمؤسسات الكبيرة' },
        {
          p: 'نتعامل مع الوزارات والبنوك والشركات، ووضع أكثر من 1000 عميل ثقتهم بنا. أخبرونا بعدد الفروع وما يُحفظ في كل منها، ونجهّز لكم عرض سعر يشمل كل الخزائن المطلوبة مع التوصيل المجاني.',
        },
      ],
      en: [
        {
          p: 'In a shop or company, the safe is part of the daily routine: opened in the morning and closed in the evening, used by more than one employee, and holding the takings, cheques and documents. That is why choosing one differs from choosing a home safe.',
        },
        { h: 'Size: do not buy for today alone' },
        {
          p: 'Work out what you keep on your busiest days, not on an ordinary day, and add cheques, documents and account books.',
        },
        { h: 'Lock: who opens the safe?' },
        {
          p: 'A digital keypad suits because the code can be changed when staff change, without replacing the lock. A fingerprint lock adds another layer of control over who opens the safe. Keep the backup key with the business owner only.',
        },
        { h: 'Fire resistance' },
        {
          p: 'If the safe will hold documents and cheques as well as cash, choose a fire-resistant safe, such as UCHIDA safes with their digital locks and backup keys.',
        },
        { h: 'Anchoring and placement' },
        {
          p: 'Place the safe out of customers’ sight, and ideally anchor it to the floor or wall so it cannot be carried away.',
        },
        { h: 'For large companies and institutions' },
        {
          p: 'We work with ministries, banks and companies, and more than 1,000 clients have placed their trust in us. Tell us how many branches you have and what is kept at each, and we will prepare a quotation covering every safe you need, with free delivery.',
        },
      ],
    },
    faq: {
      ar: [
        {
          q: 'ما أفضل خزنة لمحل يتعامل بالكاش؟',
          a: 'المحل الذي تمر فيه النقود طوال اليوم تناسبه خزنة إيداع: يودع الموظف النقود دون أن يفتحها، ولا يفتحها إلا صاحب المحل. ويُفضَّل أن تجمع بين قفل رقمي ومفتاح، وأن توضع بعيدًا عن نظر الزبائن.',
        },
        {
          q: 'كيف أحمي فلوس المحل آخر الدوام؟',
          a: 'أودعوا إيراد اليوم في خزنة إيداع ليلي، مثل UCHIDA موديل UFLC-360E بدرجها الذي يُسحب للخارج، فيضع الموظف النقود دون أن يعرف الرقم السري. ولا تتركوا النقود في درج الكاشير بعد الإغلاق.',
        },
        {
          q: 'أبي خزنة فلوس للمطعم، شنو تنصحون؟',
          a: 'للمطعم نرشّح خزنة الإيداع الليلي UCHIDA موديل UFLC-360E لإيراد آخر اليوم، أو خزنة الإيداع UCHIDA موديل PB-ND15 المقاومة للحريق لمدة ساعتين لمن يريد حماية النقود والأوراق من الحريق أيضًا.',
        },
      ],
      en: [
        {
          q: 'What is the best safe for a shop that handles cash?',
          a: 'A shop that takes cash all day is best served by a deposit safe: staff drop the cash without opening it, and only the owner opens it. Ideally it combines a digital lock with a key and stands out of customers’ sight.',
        },
        {
          q: 'How do I protect shop cash at the end of the day?',
          a: 'Drop the day’s takings into a night deposit safe, such as the UCHIDA UFLC-360E with its pull-out drawer, so staff can deposit cash without knowing the code. Never leave cash in the till drawer after closing.',
        },
        {
          q: 'Which cash safe do you recommend for a restaurant?',
          a: 'For a restaurant we recommend the UCHIDA UFLC-360E night deposit safe for end-of-day takings, or the UCHIDA PB-ND15 deposit safe with a 2-hour fire rating if you also want to protect cash and papers from fire.',
        },
      ],
    },
    products: ['uchida-full-height-fire-resistant-safe', 'sakura-multi-lock-safe', 'sakura-fingerprint-safe'],
    links: [{ category: 'fire-resistant-safes' }, { page: 'request-quote' }],
  },
  {
    slug: 'uchida-sakura-godrej-compared',
    date: '2026-11-28',
    title: {
      ar: 'أي علامة خزائن تناسبكم: UCHIDA أم SAKURA أم GODREJ أم KUROGANE؟',
      en: 'Which Safe Brand Suits You: UCHIDA, SAKURA, GODREJ or KUROGANE?',
    },
    description: {
      ar: 'علامات الخزائن لدينا: UCHIDA للخزائن المقاومة للحريق والإيداع، وSAKURA للأقفال الحديثة والتصاميم اللافتة، وGODREJ الهندية منذ 1902، وKUROGANE اليابانية.',
      en: 'Our safe brands: UCHIDA for fire-resistant and deposit safes, SAKURA for modern locks and striking designs, GODREJ of India since 1902, KUROGANE of Japan.',
    },
    keywords: {
      ar: 'خزائن UCHIDA، خزائن SAKURA، خزائن GODREJ في قطر، خزائن KUROGANE اليابانية، أفضل ماركة خزائن',
      en: 'UCHIDA safes, SAKURA safes, GODREJ Qatar, KUROGANE Japanese safes, best safe brand',
    },
    body: {
      ar: [
        {
          p: 'يسألنا كثير من العملاء: أي ماركة أفضل؟ والإجابة الصادقة: لكل علامة مجال تتميّز فيه. في مؤسسة نصر الله التجارية نوفّر أربع علامات أصلية، وهذا ما نرشّح كل واحدة منها له.',
        },
        { h: 'UCHIDA: أوسع تشكيلة لدينا' },
        {
          p: 'علامة UCHIDA هي الأساس في تشكيلتنا: خزائن مقاومة للحريق بارتفاع كامل، وخزائن ببابين للمؤسسات، وخزائن صغيرة بقفل رقمي، وخزائن بالبصمة. ومنها أيضًا خزائن الإيداع التي يودع فيها الموظفون النقود دون فتح الخزنة، وخزائن سجلات مقاومة للحريق، وخزائن المفاتيح، وتصاميم فاخرة بواجهة مضلّعة أو بتشطيب خشب الجوز أو باللون الأحمر.',
        },
        { h: 'SAKURA: أقفال حديثة وتصاميم لافتة' },
        {
          p: 'تتميّز خزائن SAKURA بأقفالها الحديثة: خزنة متعددة الأقفال تجمع البصمة ولوحة الأرقام والمفتاح، وخزنة سوداء تجمع البصمة والأرقام في مقبض عمودي. ولمن يريد خزنة تكون جزءًا من الديكور، تأتي خزنة SAKURA بباب مزخرف بالزهور على خلفية سوداء أو مرآة فضية. وتقدّم SAKURA أيضًا خزائن ملفات مقاومة للحريق بأربعة أدراج.',
        },
        { h: 'GODREJ: خبرة هندية منذ عام 1902' },
        {
          p: 'بدأت شركة Godrej & Boyce في مومباي بصناعة الأقفال عام 1897، ثم صنعت أولى خزائنها عام 1902، ومنذ ذلك الحين صار اسمها من أشهر أسماء الخزائن في الهند. ولدينا من GODREJ ما تحتاج إليه المكاتب والمدارس والمؤسسات: خزائن حديدية بباب واحد أو بابين أو بأبواب زجاجية، ولوكرات من باب واحد إلى ستة أبواب، وخزائن ملفات بدرجين أو ثلاثة أو خمسة أدراج.',
        },
        { h: 'KUROGANE: صناعة يابانية' },
        {
          p: 'KUROGANE علامة شركة Kurogane Kosakusho اليابانية، التي تأسست في أوساكا عام 1927 وتعمل في صناعة الأثاث المكتبي ومعدات المباني. ومن إنتاجها خزائن Wing Safe المصنوعة في اليابان، بقفل رقمي دوّار وقفل بمفتاح، لحماية السجلات المهمة والمقتنيات الثمينة من الحريق والسرقة.',
        },
        { h: 'كيف تختارون؟' },
        {
          ul: [
            'لحفظ المستندات والنقد من الحريق، أو لخزائن الإيداع والمفاتيح: UCHIDA.',
            'لفتح سريع بالبصمة أو لخزنة بتصميم لافت: SAKURA.',
            'لتجهيز مكتب أو مدرسة أو غرفة موظفين: GODREJ.',
            'لمن يفضّل الصناعة اليابانية والقفل الرقمي الدوّار الكلاسيكي: KUROGANE.',
          ],
        },
        { p: 'وفي المعرض تجدون العلامات الأربع جنبًا إلى جنب، فتقارنون بأنفسكم قبل الشراء.' },
      ],
      en: [
        {
          p: 'Many customers ask us which brand is best. The honest answer: each brand has a field where it excels. At Nasrallah Trading Est we carry four genuine brands, and this is what we recommend each one for.',
        },
        { h: 'UCHIDA: our widest range' },
        {
          p: 'UCHIDA is the backbone of our range: full-height fire-resistant safes, double-door safes for institutions, compact digital safes and fingerprint safes. It also covers deposit safes that let staff drop cash without opening the safe, fire-resistant records cabinets, key cabinets, and luxury designs with a fluted front, a walnut finish or a bold red body.',
        },
        { h: 'SAKURA: modern locks and eye-catching designs' },
        {
          p: 'SAKURA safes stand out for their modern locks: a multi-lock safe combining fingerprint, keypad and key, and a black safe that puts fingerprint and keypad into one vertical handle. For a safe that is part of the décor, the SAKURA floral safe has a floral door on black or on a silver mirror finish. SAKURA also makes fire-resistant four-drawer filing cabinets.',
        },
        { h: 'GODREJ: Indian expertise since 1902' },
        {
          p: 'Godrej & Boyce of Mumbai began making locks in 1897 and built its first safes in 1902, and its name has been one of the best known in Indian safes ever since. From GODREJ we carry what offices, schools and institutions need: steel cupboards with one door, two doors or glass doors, lockers from one to six doors, and filing cabinets with two, three or five drawers.',
        },
        { h: 'KUROGANE: made in Japan' },
        {
          p: 'KUROGANE is the brand of Kurogane Kosakusho, a Japanese company founded in Osaka in 1927 that makes office furniture and building equipment. Its Wing Safe range is made in Japan, with a combination dial and a key lock, to protect important records and valuables against fire and theft.',
        },
        { h: 'How to choose' },
        {
          ul: [
            'To protect documents and cash from fire, or for deposit safes and key cabinets: UCHIDA.',
            'For quick fingerprint opening or a safe with a striking design: SAKURA.',
            'To equip an office, school or staff room: GODREJ.',
            'If you prefer Japanese manufacture and a classic combination dial: KUROGANE.',
          ],
        },
        {
          p: 'In the showroom you will find all four brands side by side, so you can compare for yourself before you buy.',
        },
      ],
    },
    faq: {
      ar: [
        {
          q: 'قارن بين UCHIDA وSAKURA وGODREJ حسب الاستخدام',
          a: 'UCHIDA أوسع تشكيلة لدينا: خزائن مقاومة للحريق وإيداع وفنادق وملفات ومفاتيح وتصاميم فاخرة. وSAKURA للأقفال الحديثة بالبصمة والأرقام والخزائن الفندقية الرقمية والتصاميم المزخرفة. أما GODREJ فللدواليب الحديدية واللوكرات وخزائن الملفات في المكاتب والمدارس.',
        },
      ],
      en: [
        {
          q: 'Compare UCHIDA, SAKURA and GODREJ by use case',
          a: 'UCHIDA is our widest range: fire-resistant, deposit, hotel, filing and key safes and luxury designs. SAKURA covers modern fingerprint and keypad locks, digital hotel safes and decorative designs. GODREJ is for steel cupboards, lockers and filing cabinets in offices and schools.',
        },
      ],
    },
    products: [
      'uchida-full-height-fire-resistant-safe',
      'sakura-floral-safe',
      'godrej-two-door-steel-cupboard',
      'kurogane-wing-safe',
    ],
    links: [{ page: 'products' }],
  },
  {
    slug: 'filing-cabinets-for-offices',
    date: '2026-12-02',
    title: {
      ar: 'خزائن الملفات للمكاتب والجهات الحكومية: كم درجًا تحتاجون؟',
      en: 'Filing Cabinets for Offices and Government Bodies: How Many Drawers Do You Need?',
    },
    seoTitle: {
      en: 'Filing Cabinets for Offices: How Many Drawers Do You Need?',
    },
    description: {
      ar: 'كيف تختارون خزانة الملفات المناسبة لمكتبكم أو أرشيف شركتكم في قطر: عدد الأدراج، والمساحة، والقفل، والفرق بين خزانة الملفات والخزنة المقاومة للحريق.',
      en: 'Choosing a filing cabinet for an office or archive in Qatar: number of drawers, space and lock, and how it differs from a fire-resistant safe.',
    },
    keywords: {
      ar: 'خزانة ملفات في قطر، خزائن أرشيف، خزانة ملفات حديد، خزائن حفظ ملفات للمكاتب',
      en: 'filing cabinet Qatar, archive cabinets, steel filing cabinet, office file storage',
    },
    body: {
      ar: [
        {
          p: 'الملفات في المكاتب تتكاثر بسرعة، وخزانة الملفات الصحيحة توفّر الوقت كل يوم: كل ملف في مكانه، والأدراج تنزلق بسهولة، والقفل يحفظ ما لا ينبغي أن يطّلع عليه الجميع.',
        },
        { h: 'كم درجًا تحتاجون؟' },
        {
          ul: [
            'درجان: لمكتب موظف واحد، وتوضع غالبًا بجوار المكتب أو تحته.',
            'ثلاثة أدراج: للمكاتب الصغيرة والأقسام التي تتعامل مع ملفات يومية.',
            'أربعة أو خمسة أدراج: للأرشيف والأقسام الإدارية والجهات الحكومية.',
          ],
        },
        { p: 'قاعدة بسيطة: احسبوا عدد الملفات الحالية وأضيفوا إليها ما يُتوقع خلال ثلاث سنوات.' },
        { h: 'خزانة ملفات أم خزنة مقاومة للحريق؟' },
        {
          p: 'خزانة الملفات مصمّمة للتنظيم والوصول اليومي، أما الخزنة المقاومة للحريق فمصمّمة لحماية ما لا يمكن تعويضه. كثير من المؤسسات تجمع بين الاثنين: خزائن ملفات للعمل اليومي، وخزنة مقاومة للحريق للعقود والصكوك والمستندات الأصلية.',
        },
        { h: 'ما لدينا من خزائن الملفات' },
        {
          p: 'نوفّر خزانة ملفات UCHIDA بأربعة أدراج، وخزائن ملفات GODREJ الحديدية بدرجين وثلاثة وخمسة أدراج، لتختاروا ما يناسب المساحة وحجم الأرشيف.',
        },
        { h: 'للطلبات الكبيرة' },
        {
          p: 'إن كنتم تجهّزون مكتبًا جديدًا أو أرشيفًا كاملًا، أرسلوا لنا عدد الموظفين وحجم الأرشيف التقريبي، ونجهّز لكم عرض سعر شاملًا مع التوصيل المجاني.',
        },
      ],
      en: [
        {
          p: 'Files in an office multiply quickly, and the right filing cabinet saves time every day: every file in its place, drawers that glide easily, and a lock that keeps private what not everyone should see.',
        },
        { h: 'How many drawers do you need?' },
        {
          ul: [
            'Two drawers: for one person’s desk, usually placed beside or under it.',
            'Three drawers: for small offices and departments handling files every day.',
            'Four or five drawers: for archives, administrative departments and government bodies.',
          ],
        },
        { p: 'A simple rule: count your current files and add what you expect over the next three years.' },
        { h: 'Filing cabinet or fire-resistant safe?' },
        {
          p: 'A filing cabinet is designed for organisation and daily access, while a fire-resistant safe is designed to protect what cannot be replaced. Many institutions combine the two: filing cabinets for daily work, and a fire-resistant safe for contracts, deeds and original documents.',
        },
        { h: 'Our filing cabinets' },
        {
          p: 'We offer the UCHIDA four-drawer filing cabinet, and GODREJ steel filing cabinets with two, three and five drawers, so you can choose what suits your space and the size of your archive.',
        },
        { h: 'For large orders' },
        {
          p: 'If you are fitting out a new office or a whole archive, send us the number of staff and the approximate size of the archive, and we will prepare a full quotation with free delivery.',
        },
      ],
    },
    products: [
      'sakura-four-drawer-filing-cabinet',
      'godrej-two-drawer-filing-cabinet',
      'godrej-three-drawer-filing-cabinet',
      'godrej-five-drawer-filing-cabinet',
    ],
    links: [{ category: 'filing-cabinets' }, { article: 'fire-resistant-safe-for-documents' }],
  },
  {
    slug: 'rust-resistant-steel-lockers-in-qatar',
    date: '2026-11-17',
    title: {
      ar: 'لوكرات حديد مقاومة للصدأ في قطر: كيف تختارون لوكرات تصمد أمام الرطوبة؟',
      en: 'Rust-Proof Steel Lockers in Qatar: How to Choose Lockers That Resist Rust',
    },
    seoTitle: {
      ar: 'لوكرات حديد مقاومة للصدأ في قطر: كيف تختارونها؟',
      en: 'Rust-Proof Steel Lockers in Qatar: How to Choose Them',
    },
    description: {
      ar: 'لوكرات حديد مقاومة للصدأ في قطر: كيف تختارون لوكرات تصمد أمام الرطوبة، وأين تضعونها، وكيف تعتنون بها، وكم بابًا تحتاجون.',
      en: 'Rust-proof steel lockers in Qatar: how to choose lockers that stand up to humidity, where to put them, how to care for them and how many doors you need.',
    },
    keywords: {
      ar: 'لوكرات حديد مقاومة للصدأ في قطر، لوكر مقاوم للصدأ، لوكرات مقاومة للرطوبة، منع صدأ اللوكرات',
      en: 'rust proof lockers in Qatar, rust-proof steel lockers, rust resistant lockers, lockers for humid places, locker rust prevention',
    },
    body: {
      ar: [
        {
          p: 'اللوكر الحديدي يمنح كل موظف أو طالب مكانًا خاصًا بقفل لحفظ أغراضه الشخصية، ويقلّل الفوضى في أماكن العمل. لكن في قطر هناك سؤال يسبق عدد الأبواب: هل سيصمد اللوكر أمام الرطوبة؟ الرطوبة في الصيف، والقرب من البحر، وغرف تبديل الملابس قرب المسابح والحمّامات، كلها تجعل الصدأ أكبر عدو للّوكرات الحديدية. في هذا المقال نشرح كيف تختارون لوكرات تبقى سليمة سنوات، وأين تضعونها، وكيف تعتنون بها.',
        },
        { h: 'لماذا يصدأ اللوكر؟' },
        {
          p: 'الحديد يصدأ حين يلتقي بالماء والهواء دون طبقة تحميه. وأكثر ما يسبّب الصدأ في اللوكرات: خدش في الدهان يكشف الحديد، وأغراض مبللة تُترك مغلقة داخل الخانة، وأرضية تُغسل بالماء فتبقى قاعدة اللوكر مبللة، وغياب التهوية داخل الخانة.',
        },
        { h: 'ماذا تفحصون قبل الشراء؟' },
        {
          ul: [
            'التشطيب: دهان متساوٍ يغطي الحديد من الداخل والخارج، دون خدوش أو مناطق مكشوفة.',
            'التهوية: فتحات في الأبواب تسمح بمرور الهواء، فلا تحتبس الرطوبة والروائح داخل الخانة. لوكرات GODREJ التي نبيعها مزوّدة بفتحات تهوية في الأبواب.',
            'جودة الحديد والتصنيع: أبواب مستقيمة تُغلق بإحكام، ومفصلات ثابتة لا تتأرجح.',
            'الأقفال: قفل لكل خانة، فلا يضطر أحد إلى ترك أغراضه مكشوفة.',
            'الماركة: اختاروا ماركة معروفة يسهل الحصول على خدمتها في قطر.',
          ],
        },
        { h: 'أين تضعون اللوكرات؟' },
        {
          ul: [
            'في مكان جاف، بعيدًا عن مصبّ المياه ورذاذ الحمّامات والمسابح.',
            'على أرضية جافة أو قاعدة مرتفعة قليلًا، حتى لا تبقى قاعدة اللوكر في الماء عند غسل الأرضية.',
            'مع ترك مسافة صغيرة عن الجدار إن كان الجدار رطبًا.',
            'في مكان مكيّف أو جيد التهوية متى أمكن، فالحرارة مع الرطوبة تسرّع الصدأ.',
          ],
        },
        { h: 'العناية اليومية بالّلوكرات' },
        {
          ul: [
            'لا تتركوا المناشف والملابس المبللة داخل الخانة، خصوصًا في الأندية والمسابح.',
            'امسحوا اللوكر بقطعة قماش مع ماء وصابون خفيف، ثم جففوه جيدًا.',
            'تجنّبوا المنظفات القوية والكلور على الدهان، فهي تضعفه مع الوقت.',
            'إن ظهر خدش يكشف الحديد، عالجوه بدهان مناسب فورًا قبل أن يبدأ الصدأ.',
            'افحصوا الأقفال والمفصلات كل فترة، فالمشكلة الصغيرة أسهل علاجًا.',
          ],
        },
        { h: 'كم بابًا في العمود الواحد؟' },
        {
          p: 'كل لوكرات GODREJ لدينا بمقاس خارجي واحد تقريبًا: 38 × 183 × 45.7 سم (عرض × ارتفاع × عمق)، ويختلف عدد الأبواب داخل العمود:',
        },
        {
          ul: [
            'باب واحد (LC1): مساحة كاملة لشخص واحد، مناسب لتعليق الملابس وزيّ العمل.',
            'بابان (LC2): لشخصين في نفس المساحة، مع مكان معقول للملابس.',
            'ثلاثة أبواب (LC3) أو أربعة (LC4): للأغراض الشخصية والحقائب الصغيرة.',
            'ستة أبواب (LC6): أكبر عدد من الخانات في أقل مساحة، للهواتف والمحافظ والأغراض الصغيرة.',
          ],
        },
        {
          p: 'وإن كنتم تتوقعون زيادة عدد الموظفين أو الطلاب، فاحسبوا ذلك من البداية واتركوا مكانًا لأعمدة إضافية بجوار الأعمدة الحالية. بما أن المقاس الخارجي واحد في كل الأنواع، يمكن أن تقف الأعمدة الجديدة بجوار القديمة في صف واحد مرتب، حتى لو اختلف عدد الأبواب فيها.',
        },
        { h: 'كيف تحسبون العدد المطلوب؟' },
        {
          p: 'ابدؤوا بعدد الأشخاص في أكثر الورديات ازدحامًا، ثم قرّروا ما يحتاج كل شخص إلى حفظه. مثال: 30 موظفًا يحتاجون إلى حفظ هواتفهم وحقائبهم فقط، يكفيهم خمسة أعمدة بستة أبواب. أما إن احتاجوا إلى تعليق زيّ العمل فالأنسب لوكرات بباب أو بابين.',
        },
        { h: 'لوكرات أم خزانة حديدية؟' },
        {
          p: 'اللوكرات تناسب الأماكن التي يحتاج فيها كل شخص إلى خانة خاصة بقفل. أما إن كان الهدف حفظ ملفات القسم أو أدوات مشتركة، فالخزانة الحديدية ببابين أو بباب واحد أنسب، لأن فيها أرففًا واسعة يستعملها الفريق كله. وكثير من المكاتب يجمع بين الاثنين: لوكرات لأغراض الموظفين الشخصية، وخزائن حديدية للملفات والأدوات.',
        },
        { h: 'التركيب والسلامة' },
        {
          p: 'اللوكر عمود طويل وضيق، ولهذا ننصح بتثبيت الأعمدة ببعضها أو بالجدار، خصوصًا في المدارس والأندية حيث يكثر الأطفال والحركة. وضعوا الأعمدة على أرضية مستوية حتى تُغلق الأبواب بإحكام، واتركوا أمامها مساحة كافية لفتح الأبواب دون أن تعيق الممر.',
        },
        { h: 'مفاتيح اللوكرات' },
        {
          p: 'مع عشرات الخانات تتراكم المفاتيح الاحتياطية بسرعة، وتضيع حين يغادر موظف أو ينتهي العام الدراسي. احفظوا المفاتيح الاحتياطية مرقّمة في خزانة مفاتيح مقفلة، وسجّلوا رقم كل خانة واسم صاحبها، فيسهل تسليم الخانة واستلامها دون كسر قفل أو تغييره.',
        },
        { h: 'الألوان' },
        {
          p: 'نوفّر لوكرات GODREJ باللون البيج أو الزيتي.',
        },
        { h: 'لمن تناسب اللوكرات؟' },
        {
          p: 'الشركات والمصانع ومواقع العمل، والمدارس والجامعات، والأندية الرياضية وصالات الألعاب، والمستشفيات وغرف الموظفين. وفي الأماكن الأكثر رطوبة مثل الأندية والمسابح، اهتموا بالمكان والتهوية والعناية اليومية أكثر من غيرها.',
        },
        {
          p: 'أرسلوا لنا عدد الأشخاص ونوع الاستخدام ومكان التركيب، ونرشّح لكم التوزيع المناسب مع عرض سعر.',
        },
      ],
      en: [
        {
          p: 'A steel locker gives every employee or student a private, lockable place for their belongings and cuts clutter in the workplace. In Qatar, though, one question comes before the number of doors: will the locker stand up to humidity? Summer humidity, the nearby sea, and changing rooms beside pools and showers all make rust the biggest enemy of steel lockers. This article explains how to choose lockers that stay sound for years, where to put them and how to look after them.',
        },
        { h: 'Why do lockers rust?' },
        {
          p: 'Steel rusts when water and air reach it without a protective layer. The usual causes in lockers are a scratch in the paint that exposes the steel, wet items shut inside a compartment, floors washed with water that leave the locker’s base wet, and no airflow inside the compartment.',
        },
        { h: 'What to check before you buy' },
        {
          ul: [
            'Finish: an even coat of paint covering the steel inside and out, with no scratches or bare patches.',
            'Ventilation: openings in the doors that let air through, so moisture and odours do not build up inside. The GODREJ lockers we sell have ventilation louvres in their doors.',
            'Steel and build quality: straight doors that close firmly, and hinges that do not wobble.',
            'Locks: a lock on every compartment, so nobody has to leave their things exposed.',
            'Brand: choose a known brand that is easy to get serviced in Qatar.',
          ],
        },
        { h: 'Where to put lockers' },
        {
          ul: [
            'Somewhere dry, away from drains and the spray of showers and pools.',
            'On a dry floor or a slightly raised base, so the bottom of the locker does not sit in water when the floor is washed.',
            'With a small gap from the wall if the wall is damp.',
            'In an air-conditioned or well-ventilated space where possible, since heat together with humidity speeds up rust.',
          ],
        },
        { h: 'Everyday care' },
        {
          ul: [
            'Do not leave wet towels or clothes inside a compartment, especially in clubs and pools.',
            'Wipe the locker with a cloth, water and mild soap, then dry it well.',
            'Avoid harsh cleaners and chlorine on the paint, as they weaken it over time.',
            'If a scratch exposes the steel, treat it with suitable paint straight away, before rust sets in.',
            'Check the locks and hinges from time to time; small problems are easier to fix.',
          ],
        },
        { h: 'How many doors per column?' },
        {
          p: 'All our GODREJ lockers share roughly the same outside size, 38 × 183 × 45.7 cm (W × H × D), with a different number of doors in the column:',
        },
        {
          ul: [
            'One door (LC1): a full-height space for one person, suited to hanging clothes and uniforms.',
            'Two doors (LC2): for two people in the same footprint, with reasonable room for clothes.',
            'Three doors (LC3) or four (LC4): for personal items and small bags.',
            'Six doors (LC6): the most compartments in the least space, for phones, wallets and small items.',
          ],
        },
        {
          p: 'If you expect more staff or students, plan for it from the start and leave room for extra columns beside the current ones. Since every type shares the same outside size, new columns can stand beside the old ones in one tidy row, even with a different number of doors.',
        },
        { h: 'How to work out how many you need' },
        {
          p: 'Start with the number of people on your busiest shift, then decide what each person needs to store. For example, 30 employees who only need to store their phones and bags are well served by five six-door columns. If they need to hang uniforms, lockers with one or two doors suit better.',
        },
        { h: 'Lockers or a steel cupboard?' },
        {
          p: 'Lockers suit places where each person needs a private compartment with its own lock. If the aim is to store a department’s files or shared equipment, a one-door or two-door steel cupboard suits better, since its wide shelves serve the whole team. Many offices combine the two: lockers for staff belongings, and steel cupboards for files and equipment.',
        },
        { h: 'Installation and safety' },
        {
          p: 'A locker is a tall, narrow column, so we recommend fixing columns to each other or to the wall, especially in schools and clubs with children and lots of movement. Stand the columns on a level floor so the doors close firmly, and leave enough space in front to open the doors without blocking the walkway.',
        },
        { h: 'Locker keys' },
        {
          p: 'With dozens of compartments, spare keys pile up quickly and go missing when an employee leaves or the school year ends. Keep the spare keys numbered in a locked key cabinet, and record each compartment’s number and its owner, so handing a locker over and taking it back never means breaking or changing a lock.',
        },
        { h: 'Colours' },
        {
          p: 'We offer GODREJ lockers in beige or olive.',
        },
        { h: 'Who are lockers for?' },
        {
          p: 'Companies, factories and work sites; schools and universities; sports clubs and gyms; hospitals and staff rooms. In the dampest places, such as clubs and pools, pay extra attention to placement, ventilation and daily care.',
        },
        {
          p: 'Send us the number of people, the type of use and where the lockers will go, and we will recommend the right layout with a quotation.',
        },
      ],
    },
    faq: {
      ar: [
        {
          q: 'كيف أختار لوكرات ما تصدي من الرطوبة؟',
          a: 'افحصوا الدهان والحواف قبل الشراء، وضعوا اللوكرات على أرضية جافة بعيدًا عن الماء المباشر، ولا تتركوا أغراضًا مبللة مغلقة داخل الخانات، وعالجوا أي خدش في الدهان مبكرًا. ولوكرات GODREJ لدينا متوفرة باللون البيج والزيتي.',
        },
      ],
      en: [
        {
          q: 'How do I choose lockers that resist rust and humidity?',
          a: 'Check the paint and edges before buying, stand the lockers on a dry floor away from direct water, never leave wet things shut inside, and touch up any scratch in the paint early. Our GODREJ lockers come in beige and olive.',
        },
      ],
    },
    products: ['godrej-single-steel-locker', 'godrej-two-tier-steel-locker', 'godrej-three-door-steel-locker', 'godrej-six-door-steel-locker'],
    links: [{ category: 'steel-lockers' }, { category: 'steel-cupboards' }, { category: 'key-cabinets' }, { page: 'request-quote' }],
  },
  {
    slug: 'home-safe-for-the-bedroom',
    date: '2026-11-17',
    title: {
      ar: 'خزنة غرفة النوم: أفضل مكان وحجم لخزنة البيت',
      en: 'Home Safe for the Bedroom: The Best Place and Size',
    },
    description: {
      ar: 'أين تضعون خزنة البيت في غرفة النوم، وما الحجم المناسب لخزانة الملابس، وكيف تثبتونها وتعتنون بها. نصائح من مؤسسة نصر الله التجارية في قطر منذ 1906.',
      en: 'Where to put a home safe in the bedroom, what size fits a wardrobe, and how to anchor and care for it. Advice from Nasrallah Trading Est in Qatar since 1906.',
    },
    keywords: {
      ar: 'خزنة غرفة النوم، خزنة للبيت، خزنة داخل الدولاب، أين أضع الخزنة، تجوري للبيت في قطر، مقاس خزنة البيت',
      en: 'home safe for bedroom, bedroom safe, wardrobe safe, where to put a safe at home, home safe Qatar, home safe size',
    },
    body: {
      ar: [
        {
          p: 'غرفة النوم هي المكان الذي يختاره أغلب عملائنا لخزنة البيت، وهذا اختيار في محله: هي أكثر غرف البيت خصوصية، وبعيدة عن الضيوف والعمال، وقريبة منكم حين تحتاجون إلى ما في الخزنة. لكن نجاح هذا الاختيار يعتمد على أمرين: المكان الصحيح داخل الغرفة، والحجم الذي يناسب هذا المكان. هذه خلاصة ما نقوله لعملائنا عند كل توصيل.',
        },
        { h: 'لماذا غرفة النوم؟' },
        {
          ul: [
            'خصوصية: لا يدخلها الزوار، ولا يراها من يأتي للصيانة أو التنظيف عادة.',
            'سهولة الوصول: تفتحون الخزنة صباحًا ومساءً دون أن تمرّوا بغرف البيت.',
            'المجوهرات والساعات قريبة من غرفة الملابس حيث تلبسونها.',
          ],
        },
        { h: 'أفضل الأماكن داخل غرفة النوم' },
        {
          ul: [
            'داخل خزانة الملابس: مخفية عن النظر وسهلة الوصول، وهو المكان الأكثر شيوعًا.',
            'في غرفة الملابس الملحقة بغرفة النوم، حيث تتسع لخزنة أكبر.',
            'في زاوية يمكن فيها تثبيت الخزنة في الأرض أو الجدار.',
            'بعيدًا عن النافذة، حتى لا تُرى من الخارج.',
          ],
        },
        { h: 'ما الحجم المناسب لخزانة الملابس؟' },
        {
          p: 'قبل أن تختاروا الخزنة، قيسوا المكان: العرض، والارتفاع، والعمق من الداخل، مع ترك مسافة كافية لفتح باب الخزنة بالكامل. ثم قارنوا ذلك بالأبعاد الخارجية للخزنة، فهي المقاس الذي يدخل المكان، بينما الأبعاد الداخلية هي ما يتسع لأغراضكم. بعض الأمثلة من تشكيلتنا (عرض × ارتفاع × عمق):',
        },
        {
          ul: [
            'خزنة UCHIDA الصغيرة بقفل رقمي موديل HS-23KE: نحو 44.4 × 24.9 × 35.2 سم ووزنها 29 كجم، منخفضة الارتفاع فتناسب رفًا سفليًا في الدولاب.',
            'خزنة UCHIDA بالبصمة موديل ZE-SS: نحو 43.3 × 35.6 × 37.2 سم ووزنها 33 كجم، لمن يريد فتحًا سريعًا بالبصمة.',
            'خزنة SAKURA بالبصمة موديل ONS-FE: نحو 33 × 60.3 × 51.1 سم ووزنها 67 كجم، ضيقة وطويلة تناسب جانب الدولاب أو غرفة الملابس.',
          ],
        },
        {
          p: 'إن كنتم ستحفظون أوراقًا مهمة مع الذهب، فاختاروا خزنة مقاومة للحريق، وكلها مقاومة للحريق في الأمثلة السابقة. وإن كانت المجوهرات كثيرة، ففكّروا في خزنة مجوهرات بأدراج مبطّنة في غرفة الملابس بدل خزنة صغيرة في الدولاب.',
        },
        { h: 'اختاروا أكبر قليلًا مما تحتاجون' },
        {
          p: 'الخطأ الأكثر شيوعًا شراء خزنة على قدر الحاجة الحالية تمامًا، ثم امتلاؤها بعد عام. ضعوا ما تريدون حفظه على السرير وقيسوا المساحة التي يشغلها، ثم اختاروا خزنة أكبر منها قليلًا، بشرط أن تدخل المكان الذي قستموه.',
        },
        { h: 'خزنة واحدة أم اثنتان؟' },
        {
          p: 'بعض العائلات تفضّل خزنتين بدل خزنة كبيرة واحدة: خزنة صغيرة في غرفة النوم لما يُستعمل يوميًا مثل النقود والساعات التي تُلبس كثيرًا، وخزنة أكبر مقاومة للحريق في غرفة الملابس أو مكتب البيت للأوراق المهمة والذهب الذي لا يُلبس إلا في المناسبات. بهذا لا تُفتح الخزنة الكبيرة كل يوم، ولا يعرف كل من في البيت مكانها.',
        },
        { h: 'الأطفال والخزنة' },
        {
          p: 'إن كان في البيت أطفال، فاختاروا مكانًا لا يصلون إليه بسهولة، ولا تفتحوا الخزنة أمامهم. القفل الرقمي أو البصمة أفضل من المفتاح في هذه الحالة، لأن المفتاح قد يُعثر عليه ويُلعب به، أما الرقم السري والبصمة فيبقيان معكم وحدكم.',
        },
        { h: 'الوزن والأرضية والتوصيل' },
        {
          p: 'الخزائن الحديدية ثقيلة بطبيعتها، فتأكدوا أن رف الدولاب أو أرضيته يتحمل وزن الخزنة، والأفضل وضعها على الأرض مباشرة. وقيسوا الأبواب والممرات والدرج الذي ستمر منه عند التوصيل. التوصيل مجاني داخل قطر، والخزائن التي يزيد وزنها على 50 كجم يخضع توصيلها للتقييد طبقًا للموقع الداخلي للعميل.',
        },
        {
          p: 'وإن كانت غرفة النوم في الطابق العلوي، فأخبرونا بذلك عند الطلب، وأخبرونا هل يوجد مصعد، وما عرض الدرج والأبواب. هذه المعلومات تساعد فريق التوصيل على تجهيز المعدات المناسبة، وتساعدنا على ترشيح خزنة يمكن إيصالها إلى المكان الذي اخترتموه بأمان.',
        },
        { h: 'تثبيت الخزنة' },
        {
          p: 'الخزنة الصغيرة يمكن حملها كاملة، ولهذا ننصح بتثبيتها في الأرض أو الجدار متى كان ذلك ممكنًا. التثبيت يجعل حملها صعبًا، ويحوّل الخزنة الصغيرة من غرض يمكن أخذه إلى جزء ثابت من البيت.',
        },
        { h: 'أخطاء شائعة' },
        {
          ul: [
            'وضع الخزنة في مجلس الضيوف أو مكان ظاهر للزوار والعمال.',
            'وضعها في مكان رطب، مثل جدار مشترك مع الحمّام، فالرطوبة تضرّ المستندات والقفل الإلكتروني.',
            'ترك المفتاح الاحتياطي فوق الخزنة أو في درج بجوارها.',
            'كتابة الرقم السري على ورقة ملصقة بالخزنة.',
          ],
        },
        { h: 'العناية بالخزنة وقفلها' },
        {
          p: 'غيّروا بطاريات القفل الإلكتروني بانتظام، ولا تنتظروا حتى تضعف تمامًا، ونظّفوا قارئ البصمة بقطعة قماش ناعمة جافة. امسحوا الخزنة من الغبار، وتجنّبوا المنظفات القوية على التشطيبات الخشبية والنحاسية. وإن لاحظتم أن الباب أصبح ثقيلًا أو أن القفل لا يستجيب كالمعتاد، تواصلوا معنا قبل أن تتفاقم المشكلة.',
        },
        { h: 'هل تحتاجون إلى نصيحة؟' },
        {
          p: 'أرسلوا لنا صورة المكان ومقاساته على واتساب، ونخبركم بالخزنة التي تناسبه.',
        },
      ],
      en: [
        {
          p: 'The bedroom is where most of our customers choose to keep their home safe, and with good reason: it is the most private room in the house, away from guests and workers, and close at hand when you need what is inside. But the choice only works if you get two things right: the right spot in the room, and a size that fits that spot. Here is what we tell our customers at every delivery.',
        },
        { h: 'Why the bedroom?' },
        {
          ul: [
            'Privacy: visitors do not go in, and people who come to clean or repair usually do not see it.',
            'Easy access: you open the safe morning and evening without crossing the house.',
            'Jewellery and watches stay close to the dressing room where you put them on.',
          ],
        },
        { h: 'The best places in the bedroom' },
        {
          ul: [
            'Inside the wardrobe: out of sight and easy to reach, and the most common choice.',
            'In a dressing room off the bedroom, where there is room for a larger safe.',
            'In a corner where the safe can be anchored to the floor or wall.',
            'Away from the window, so it cannot be seen from outside.',
          ],
        },
        { h: 'What size fits a wardrobe?' },
        {
          p: 'Before choosing the safe, measure the spot: the inside width, height and depth, leaving enough room to open the safe’s door fully. Compare that with the safe’s outside dimensions, which are what must fit the space, while the inside dimensions are what holds your things. A few examples from our range (W × H × D):',
        },
        {
          ul: [
            'UCHIDA compact digital safe, model HS-23KE: about 44.4 × 24.9 × 35.2 cm and 29 kg. It is low, so it suits a bottom shelf in the wardrobe.',
            'UCHIDA fingerprint safe, model ZE-SS: about 43.3 × 35.6 × 37.2 cm and 33 kg, for quick opening with a fingerprint.',
            'SAKURA fingerprint safe, model ONS-FE: about 33 × 60.3 × 51.1 cm and 67 kg. It is narrow and tall, suited to the side of a wardrobe or a dressing room.',
          ],
        },
        {
          p: 'If you will keep important papers alongside your gold, choose a fire-resistant safe; all three examples above are fire-resistant. If you have a lot of jewellery, consider a jewellery safe with lined drawers in the dressing room rather than a small safe in the wardrobe.',
        },
        { h: 'Choose a little bigger than you need' },
        {
          p: 'The most common mistake is buying a safe that fits exactly what you have now, then filling it within a year. Lay what you want to keep on the bed, measure the space it takes, and choose a safe a little larger, as long as it still fits the spot you measured.',
        },
        { h: 'One safe or two?' },
        {
          p: 'Some families prefer two safes to one large one: a small safe in the bedroom for everyday things such as cash and the watches worn most, and a larger fire-resistant safe in the dressing room or home office for important papers and the gold worn only on occasions. That way the larger safe is not opened every day, and not everyone in the house needs to know where it is.',
        },
        { h: 'Children and the safe' },
        {
          p: 'If there are children in the house, choose a spot they cannot easily reach, and do not open the safe in front of them. A keypad or fingerprint lock is better than a key here, because a key can be found and played with, while a code and a fingerprint stay with you alone.',
        },
        { h: 'Weight, floor and delivery' },
        {
          p: 'Steel safes are heavy by nature, so make sure the wardrobe shelf or floor can carry the safe’s weight; it is best to stand it directly on the floor. Measure the doors, corridors and stairs it will pass through on delivery. Delivery is free within Qatar, and for safes over 50 kg it is subject to restrictions depending on access at the customer’s site.',
        },
        {
          p: 'If the bedroom is upstairs, tell us when you order, and let us know whether there is a lift and how wide the stairs and doors are. This helps the delivery team bring the right equipment, and helps us recommend a safe that can reach the spot you chose safely.',
        },
        { h: 'Anchoring the safe' },
        {
          p: 'A small safe can be carried away whole, so we recommend anchoring it to the floor or wall whenever possible. Anchoring makes it hard to lift and turns a small safe from something that can be taken into a fixed part of the house.',
        },
        { h: 'Common mistakes' },
        {
          ul: [
            'Putting the safe in the majlis or anywhere visible to visitors and workers.',
            'Placing it somewhere damp, such as a wall shared with a bathroom: humidity harms documents and the electronic lock.',
            'Leaving the backup key on top of the safe or in a drawer next to it.',
            'Writing the code on a note stuck to the safe.',
          ],
        },
        { h: 'Caring for the safe and its lock' },
        {
          p: 'Change the electronic lock’s batteries regularly and do not wait until they run completely flat, and clean the fingerprint reader with a soft, dry cloth. Dust the safe and avoid harsh cleaners on wood and brass finishes. If you notice the door has become heavy or the lock does not respond as usual, contact us before the problem grows.',
        },
        { h: 'Need advice?' },
        {
          p: 'Send us a photo of the spot and its measurements on WhatsApp, and we will tell you which safe fits it.',
        },
      ],
    },
    faq: {
      ar: [
        {
          q: 'وين أحط الخزنة في البيت؟',
          a: 'يختار أغلب عملائنا غرفة النوم لأنها أكثر غرف البيت خصوصية: داخل خزانة الملابس أو في ركن غير ظاهر، على الأرض مباشرة أو على رف يتحمل وزنها، مع مسافة كافية لفتح بابها. وقيسوا المكان من الداخل قبل اختيار المقاس.',
        },
      ],
      en: [
        {
          q: 'Where should I put a safe in my house?',
          a: 'Most of our customers choose the bedroom, the most private room in the house: inside the wardrobe or in a corner out of sight, on the floor or on a shelf that can bear its weight, with room for the door to open fully. Measure the space inside before choosing the size.',
        },
      ],
    },
    products: ['uchida-compact-digital-safe', 'uchida-fingerprint-safe', 'sakura-fingerprint-safe', 'uchida-fire-resistant-jewellery-and-watch-safe'],
    links: [{ category: 'home-safes' }, { page: 'safe-buying-guide' }, { article: 'choosing-a-home-safe' }],
  },
  {
    slug: 'one-hour-or-two-hour-fire-safe',
    date: '2026-12-06',
    title: {
      ar: 'خزنة ضد الحريق ساعة أم ساعتين؟ كيف تختارون مدة الحماية المناسبة',
      en: 'A 1-Hour or 2-Hour Fire Safe? Choosing the Right Fire Rating',
    },
    description: {
      ar: 'ماذا يعني تصنيف الخزنة المقاومة للحريق لمدة ساعة أو ساعتين، ومتى تكفي الساعة ومتى تحتاجون ساعتين، مع الأوزان والأسعار والموديلات المتوفرة في قطر.',
      en: 'What a 1-hour or 2-hour fire rating means, when one hour is enough and when you need two, with the weights, prices and models available in Qatar.',
    },
    keywords: {
      ar: 'خزنة مقاومة للحريق ساعتين، خزنة ضد الحريق ساعة، تصنيف الحريق للخزائن، خزنة حريق 120 دقيقة، خزنة ضد الحريق قطر',
      en: '2-hour fire safe, 1-hour fire safe, safe fire rating, 120 minute fire safe, fireproof safe Qatar',
    },
    body: {
      ar: [
        {
          p: 'حين تقرؤون «مقاومة للحريق» في وصف خزنة، تجدون بجانبها رقمًا: ساعة أو ساعتان. هذا الرقم هو أهم ما في الخزنة المقاومة للحريق، وهو ما يفرّقها عن أي صندوق حديدي آخر. وفي هذا المقال نشرح ماذا يعني، ومتى تكفي الساعة، ومتى يستحق الأمر خزنة بتصنيف ساعتين، وما الذي يتغيّر في الوزن والسعر بينهما.',
        },
        { h: 'ماذا يعني تصنيف الحريق؟' },
        {
          p: 'الحديد وحده لا يحمي من الحريق، لأنه يوصل الحرارة إلى الداخل، والورق يبدأ بالتلف عند درجات حرارة أقل بكثير من حرارة الحريق نفسه. لهذا تُصنع الخزنة المقاومة للحريق بطبقة عازلة بين جدارين من الحديد، تبطئ وصول الحرارة إلى ما بداخلها. وتصنيف الساعة أو الساعتين هو المدة التي اختُبرت الخزنة على حماية ما بداخلها خلالها، أي 60 دقيقة أو 120 دقيقة.',
        },
        {
          p: 'معنى ذلك أن الخزنة تمنحكم وقتًا، لا حماية بلا حدود. فكلما طالت مدة التصنيف زاد هامش الأمان إن طال الحريق أو تأخر إطفاؤه.',
        },
        { h: 'متى تكفي خزنة بتصنيف ساعة؟' },
        {
          p: 'في أغلب البيوت تكون الخزنة لجوازات السفر والذهب والنقود وبعض العقود، وكميتها صغيرة. هنا تكفي غالبًا خزنة صغيرة أو متوسطة بتصنيف ساعة، وهي أخف وزنًا وأسهل في التوصيل والوضع داخل خزانة الملابس. ومن الخزائن بتصنيف ساعة لدينا:',
        },
        {
          ul: [
            'خزنة UCHIDA بالبصمة موديل ZE-SS، بوزن 33 كجم وسعر 2,250 ريال قطري.',
            'خزنة UCHIDA الصغيرة بقفل رقمي موديل HS-23KE، بوزن 29 كجم وسعر 1,390 ريال.',
            'خزنة SAKURA بالبصمة والأرقام موديل ONS-FE، بوزن 67 كجم وسعر 4,794 ريال.',
            'خزنة KUROGANE اليابانية الصغيرة موديل SK-12، بوزن 55 كجم وسعر 1,836 ريال.',
          ],
        },
        { h: 'متى تحتاجون تصنيف ساعتين؟' },
        {
          p: 'حين تكون الخزنة لأوراق لا يمكن تعويضها: العقود الأصلية، والصكوك، وسجلات الشركة، والمستندات الرسمية، أو حين تجمع النقود والمستندات بكميات كبيرة في مكتب أو مؤسسة. في هذه الحالات تستحق الحماية الأطول وزنها وسعرها. ومن الخزائن بتصنيف ساعتين لدينا:',
        },
        {
          ul: [
            'خزنة UCHIDA البيج بقفل رقمي موديل BK-172KE، بوزن 144 كجم وسعر 7,150 ريال.',
            'خزنة UCHIDA السوداء بقفل رقمي موديل BK-265KE، بوزن 245 كجم وسعر 10,590 ريال.',
            'خزنة SAKURA متعددة الأقفال موديل EFI703 بالبصمة والأرقام والمفتاح، بوزن 375 كجم.',
            'خزنة UCHIDA ببابين موديل E-526، بوزن 550 كجم، للبنوك والمؤسسات.',
            'وخزنة الإيداع UCHIDA موديل PB-ND15 بوزن 136 كجم وسعر 3,990 ريال، وخزانة السجلات UCHIDA موديل UMB4-4K بأربعة أدراج.',
          ],
        },
        { h: 'الفرق في الوزن والسعر' },
        {
          p: 'الطبقة العازلة الأسمك تعني خزنة أثقل وأغلى. في تشكيلتنا تبدأ الخزائن بتصنيف ساعة من 1,150 ريال قطري للخزنة الفندقية الصغيرة موديل HS-23K1، وتبدأ الخزائن بتصنيف ساعتين من 3,990 ريال لخزنة الإيداع موديل PB-ND15. وكل الخزائن بتصنيف ساعتين لدينا يزيد وزنها على 50 كجم، ولذلك يخضع توصيلها، وهو مجاني داخل قطر، للتقييد طبقًا للموقع الداخلي للعميل.',
        },
        {
          p: 'لهذا لا تقارنوا السعر وحده: قارنوا خزنتين متقاربتين في المقاس وتصنيف الحريق ونوع القفل، ثم اسألوا أنفسكم كم تساوي الأوراق التي ستحفظونها لو ضاعت.',
        },
        { h: 'ماذا عن الفلاشات والأقراص الصلبة؟' },
        {
          p: 'الوسائط الرقمية تتأثر بالحرارة أسرع بكثير من الورق، ومدة مقاومة الحريق المذكورة للخزنة لا تعني بالضرورة أنها تحميها. احتفظوا بنسخة احتياطية في مكان آخر، واسألونا قبل الاعتماد على الخزنة لحفظ وسائط رقمية مهمة.',
        },
        { h: 'نصائح قبل الشراء' },
        {
          ul: [
            'اكتبوا ما ستحفظونه اليوم وما ستضيفونه خلال السنوات القادمة، واختاروا مقاسًا أكبر قليلًا.',
            'اقرؤوا الأبعاد الداخلية لا الخارجية فقط، فالجدران العازلة تأخذ جزءًا من المساحة.',
            'أخبرونا بالطابق والمدخل والمصعد قبل الطلب إن كانت الخزنة ثقيلة.',
            'رتّبوا الأوراق في أظرف أو ملفات داخل الخزنة، وأغلقوا الباب جيدًا في كل مرة.',
          ],
        },
        { h: 'سؤالان يحسمان الاختيار' },
        {
          p: 'السؤال الأول: هل يمكن تعويض ما ستحفظونه؟ إن كانت للورقة نسخة في مكان آخر، فتصنيف ساعة يكفي غالبًا. وإن كانت أصلًا وحيدًا، كالعقود والصكوك الموقّعة، فالساعتان أولى. والسؤال الثاني: أين ستوضع الخزنة؟ الخزنة الثقيلة بتصنيف ساعتين تحتاج أرضية متينة ومدخلًا يسمح بإدخالها، أما خزنة الساعة الصغيرة فتوضع في خزانة الملابس أو تحت المكتب.',
        },
        {
          p: 'وإن تعذّر الاختيار، فخزنتان أفضل من واحدة: خزنة صغيرة بتصنيف ساعة لما يُستعمل كل يوم من نقود وساعات، وخزنة أكبر بتصنيف ساعتين للأوراق الأصلية التي لا تُفتح إلا نادرًا.',
        },
        { h: 'شاهدوا الفرق بأنفسكم' },
        {
          p: 'في معرضنا بسوق العين على طريق سلوى تستطيعون رؤية الخزائن بتصنيف ساعة وساعتين جنبًا إلى جنب، وتجربة أقفالها، والمقارنة بين أحجامها. وتجدون مقاسات كل الموديلات وأسعارها في جدول المقارنة بقسم الخزائن المقاومة للحريق على موقعنا.',
        },
      ],
      en: [
        {
          p: 'When a safe is described as fire-resistant, a number comes with it: one hour or two. That number is the most important thing about a fire-resistant safe, and what sets it apart from any other steel box. This article explains what it means, when one hour is enough, when a 2-hour safe is worth it, and what changes in weight and price between them.',
        },
        { h: 'What does a fire rating mean?' },
        {
          p: 'Steel alone does not protect against fire, because it conducts heat inwards, and paper is damaged at temperatures far below those of the fire itself. So a fire-resistant safe is built with an insulating layer between two steel walls that slows the heat reaching its contents. The 1-hour or 2-hour rating is the time the safe was tested to protect its contents: 60 or 120 minutes.',
        },
        {
          p: 'In other words, the safe buys you time; it is not unlimited protection. The longer the rating, the wider the safety margin if a fire lasts longer or takes time to put out.',
        },
        { h: 'When is a 1-hour safe enough?' },
        {
          p: 'In most homes the safe holds passports, gold, cash and a few contracts, in small quantities. A compact or medium 1-hour safe is usually enough here, and it is lighter and easier to deliver and fit inside a wardrobe. Our 1-hour safes include:',
        },
        {
          ul: [
            'The UCHIDA ZE-SS fingerprint safe, 33 kg, QAR 2,250.',
            'The compact UCHIDA HS-23KE with a digital lock, 29 kg, QAR 1,390.',
            'The SAKURA ONS-FE with fingerprint and keypad, 67 kg, QAR 4,794.',
            'The compact Japanese KUROGANE SK-12, 55 kg, QAR 1,836.',
          ],
        },
        { h: 'When do you need a 2-hour rating?' },
        {
          p: 'When the safe holds papers that cannot be replaced: original contracts, title deeds, company records and official documents, or when cash and documents are kept in quantity in an office or institution. Here the longer protection is worth its weight and price. Our 2-hour safes include:',
        },
        {
          ul: [
            'The beige UCHIDA BK-172KE with a digital lock, 144 kg, QAR 7,150.',
            'The black UCHIDA BK-265KE with a digital lock, 245 kg, QAR 10,590.',
            'The SAKURA EFI703 multi-lock safe with fingerprint, keypad and key, 375 kg.',
            'The UCHIDA E-526 double-door safe, 550 kg, for banks and institutions.',
            'And the UCHIDA PB-ND15 deposit safe, 136 kg, QAR 3,990, and the four-drawer UCHIDA UMB4-4K records cabinet.',
          ],
        },
        { h: 'The difference in weight and price' },
        {
          p: 'Thicker insulation means a heavier, dearer safe. In our range, 1-hour safes start at QAR 1,150 for the small HS-23K1 hotel safe, and 2-hour safes at QAR 3,990 for the PB-ND15 deposit safe. Every 2-hour safe we carry weighs more than 50 kg, so its delivery, free within Qatar, is subject to restrictions depending on access at the customer’s site.',
        },
        {
          p: 'So do not compare price alone: compare two safes close in size, fire rating and lock, then ask yourself what the papers inside would be worth if they were lost.',
        },
        { h: 'What about USB drives and hard disks?' },
        {
          p: 'Digital media are damaged by heat far sooner than paper, and a safe’s fire rating does not necessarily cover them. Keep a backup somewhere else, and ask us before relying on a safe for important digital media.',
        },
        { h: 'Tips before you buy' },
        {
          ul: [
            'List what you will keep today and what you will add over the coming years, and choose a slightly larger size.',
            'Read the inside dimensions, not just the outside ones: the insulated walls take up part of the space.',
            'Tell us the floor, entrance and lift before ordering a heavy safe.',
            'Keep papers in envelopes or folders inside the safe, and close the door firmly every time.',
          ],
        },
        { h: 'Two questions that settle it' },
        {
          p: 'First: can what you keep be replaced? If a paper has a copy elsewhere, a 1-hour rating is usually enough. If it is a one-off original, such as signed contracts and title deeds, two hours is the better choice. Second: where will the safe go? A heavy 2-hour safe needs a solid floor and an entrance it can pass through, while a small 1-hour safe fits in a wardrobe or under a desk.',
        },
        {
          p: 'If you cannot decide, two safes are better than one: a small 1-hour safe for the cash and watches you use every day, and a larger 2-hour safe for original papers that are rarely opened.',
        },
        { h: 'See the difference for yourself' },
        {
          p: 'At our showroom in Souq Al Ein on Salwa Road you can see 1-hour and 2-hour safes side by side, try their locks and compare their sizes. The sizes and prices of every model are in the comparison table in the fire-resistant safes section of our site.',
        },
      ],
    },
    faq: {
      ar: [
        {
          q: 'هل تصنيف ساعتين يعني أن الخزنة لا تتأثر بالحريق أبدًا؟',
          a: 'لا. يعني أنها اختُبرت على حماية ما بداخلها لمدة 120 دقيقة. هي أطول حماية في تشكيلتنا، لكنها ليست بلا حدود.',
        },
        {
          q: 'هل يمكن توصيل خزنة بتصنيف ساعتين إلى شقة في طابق علوي؟',
          a: 'أخبرونا بالطابق وعرض الدرج والأبواب ووجود المصعد قبل الطلب. التوصيل مجاني داخل قطر، والخزائن التي يزيد وزنها على 50 كجم يخضع توصيلها للتقييد طبقًا للموقع الداخلي للعميل.',
        },
      ],
      en: [
        {
          q: 'Does a 2-hour rating mean the safe is never affected by fire?',
          a: 'No. It means it was tested to protect its contents for 120 minutes. It is the longest protection in our range, but it is not unlimited.',
        },
        {
          q: 'Can a 2-hour safe be delivered to a flat on an upper floor?',
          a: 'Tell us the floor, the width of the stairs and doors and whether there is a lift before ordering. Delivery within Qatar is free; for safes over 50 kg it is subject to restrictions depending on access at the customer’s site.',
        },
      ],
    },
    products: ['uchida-compact-digital-safe', 'uchida-fingerprint-safe', 'uchida-beige-digital-safe', 'sakura-multi-lock-safe'],
    links: [{ category: 'fire-resistant-safes' }, { article: 'fire-resistant-safe-for-documents' }, { article: 'safe-prices-in-qatar' }, { page: 'request-quote' }],
  },
  {
    slug: 'luxury-gifts-that-last',
    date: '2026-12-10',
    title: {
      ar: 'هدية فخمة تدوم: أفكار هدايا للعروس والزوجة ومحبي الساعات في قطر',
      en: 'A Luxury Gift That Lasts: Ideas for a Bride, a Wife and a Watch Lover in Qatar',
    },
    seoTitle: {
      en: 'Luxury Gift That Lasts: For a Bride, a Wife or a Watch Lover',
    },
    description: {
      ar: 'أفكار هدية فخمة تبقى سنوات: شنطة مجوهرات للسفر للعروس، وخزنة مجوهرات بأدراج مخملية للزوجة، وخزنة بدوّار ساعات لمحب الساعات، مع الأسعار.',
      en: 'Luxury gifts that last for years: a travel jewellery case for a bride, a velvet-drawer jewellery safe for a wife, and a watch winder safe for a watch lover.',
    },
    keywords: {
      ar: 'هدية فخمة للعروس، هدية للزوجة، هدية رجالية فخمة، هدية لمحب الساعات، هدية زواج فخمة، هدية ملكة، خزنة هدية',
      en: 'luxury gift for bride, gift for wife Qatar, luxury gift for him, gift for watch lover, wedding gift idea Qatar, gift safe',
    },
    body: {
      ar: [
        {
          p: 'أجمل الهدايا هي التي تبقى وتُستعمل، لا التي تُفتح مرة ثم تُنسى في درج. ومع مواسم الأعراس والملكة، واليوم الوطني والأعياد، يبحث كثيرون في قطر عن هدية فخمة تليق بمن يحبون وتدوم معهم سنوات. وهنا أفكار من معرضنا لهدايا تجمع الفخامة والفائدة: تحفظ أثمن ما يملكه من تُهدى إليه، وتبقى أمام عينيه كل يوم.',
        },
        { h: 'هدية للعروس: شنطة مجوهرات للسفر' },
        {
          p: 'في الأشهر الأولى بعد الزواج تكثر الأسفار والحفلات والإقامة في الفنادق، وتتنقل أطقم الذهب والألماس معها. شنطة المجوهرات المقسّمة من الداخل تحمل الطقم كاملًا في مكان واحد: خانات للعقود والأساور والخواتم والأقراط، ووسائد للساعات، وبطانة ناعمة تمنع تلامس القطع، وأقفال ذهبية محكمة. وهي تصميم خاص من مؤسسة نصر الله التجارية لا تجدونه في مكان آخر في قطر، بتشطيب أسود بملمس جلد التمساح أو رمادي فاتح، وسعرها 2,700 ريال قطري.',
        },
        {
          p: 'ولهذا تصلح هدية للملكة أو للعرس، أو هدية من العروس لنفسها، لأنها تُستعمل في كل سفر ومناسبة بعد الزفاف.',
        },
        { h: 'هدية للزوجة: خزنة مجوهرات بأدراج مخملية' },
        {
          p: 'إن كانت الهدية للبيت، فخزنة المجوهرات بتجهيز داخلي هي الهدية التي تبقى معها العمر كله. نصمّم الأدراج بحسب المقتنيات: أدراج مبطّنة بالمخمل، ومجسّمات للعقود، وبكرات للخواتم، ووسائد للساعات، بتشطيبات خشبية ومقابض نحاسية، ولا نبدأ العمل إلا بعد الموافقة على التصميم. لذلك تُسعّر خزائن المجوهرات المجهّزة حسب الطلب.',
        },
        {
          p: 'ومن الخزائن التي تناسب هذه الهدية خزنة UCHIDA الحمراء موديل ZC-50 بأدراجها الجلدية وتصنيف حريق ساعة، وخزنة UCHIDA موديل PB-104 للمجوهرات والساعات بتصنيف ساعتين لمن يريد مساحة أكبر. وإن كانت المفاجأة مهمة، فاختاروا الخزنة الآن، واتركوا تصميم الأدراج لتختاره صاحبة الهدية بنفسها بحسب مجوهراتها.',
        },
        { h: 'هدية رجالية فخمة: خزنة بدوّار ساعات' },
        {
          p: 'لمحب الساعات الأوتوماتيكية لا شيء يضاهي خزنة بدوّار ساعات مدمج. الساعة الأوتوماتيكية تتوقف إذا تُركت دون حركة، والدوّار يُبقي أربع ساعات في دوران مستمر داخل إطار خشبي بلمسات جلدية وبكرات مضيئة، فتبقى الساعات تعمل ومحمية وجاهزة للبس. وفوق الدوّار درج جلدي للأحزمة والقطع الصغيرة، وتصنيف مقاومة الخزنة للحريق ساعة. سعرها حسب الطلب.',
        },
        { h: 'لهواة الساعات: أدراج الساعات' },
        {
          p: 'ولمن يملك مجموعة ساعات كبيرة، أدراج الساعات المجهّزة هدية تليق بالمجموعة: تحمل كل ساعة على بكرة أو وسادة مخملية خاصة بها، ببطانة زرقاء أو سوداء، خلف واجهات بنقشة خشبية ومقابض نحاسية، فتبقى الساعات محمية ومعروضة بأناقة داخل الخزنة. وسعرها حسب الطلب لأنها تُجهّز بحسب عدد الساعات.',
        },
        { h: 'هدية للعائلة: خزنة صغيرة للبيت الجديد' },
        {
          p: 'لمن ينتقل إلى بيت جديد، خزنة صغيرة مقاومة للحريق هدية عملية وفخمة في الوقت نفسه: تجمع الجوازات والذهب والعقود في مكان واحد. خزنة UCHIDA بالبصمة موديل ZE-SS سعرها 2,250 ريال قطري، وتُفتح بلمسة إصبع، وتصنيف مقاومتها للحريق ساعة.',
        },
        { h: 'لماذا تُعد الخزنة هدية فخمة؟' },
        {
          p: 'الهدية الفخمة ليست الأغلى ثمنًا، بل التي تشعر صاحبها بقيمة ما يملك. الخزنة أو الشنطة المجهّزة تقول لمن تُهدى إليه إن مجوهراته وساعاته وأوراقه تستحق مكانًا خاصًا بها، وتذكّره بمن أهداها كلما فتحها. ولأنها مصنوعة لتدوم، فهي هدية تبقى بعد أن تُنسى هدايا المناسبة الأخرى.',
        },
        { h: 'مناسبات تليق بها هذه الهدايا' },
        {
          ul: [
            'الملكة والعرس والشبكة، وذكرى الزواج.',
            'اليوم الوطني في 18 ديسمبر، والأعياد.',
            'الانتقال إلى بيت جديد أو افتتاح مكتب جديد.',
            'هدية التخرج أو الترقية لمن يحب الساعات.',
          ],
        },
        { h: 'كيف تختارون الهدية المناسبة؟' },
        {
          ul: [
            'فكّروا في ما يملكه من تُهدى إليه: مجوهرات كثيرة، أم ساعات، أم أوراق ومستندات.',
            'اسألوا عن المكان: الشنطة تُحمل، والخزنة الصغيرة توضع في خزانة الملابس، والخزنة الكبيرة تحتاج مكانًا ثابتًا.',
            'للخزائن الثقيلة أخبرونا بالطابق والمدخل قبل التوصيل.',
            'اختاروا الهدية قبل المناسبة بوقت كافٍ، خصوصًا إن كانت بتجهيز داخلي حسب الطلب.',
          ],
        },
        { h: 'لمسات تكمّل الهدية' },
        {
          ul: [
            'إن كانت الهدية شنطة لعروس، فاختاروا اللون الذي تفضّله: الأسود بملمس جلد التمساح أو الرمادي الفاتح.',
            'سلّموا المفتاح الاحتياطي للخزنة مع الهدية في ظرف مستقل، ونبّهوا صاحبها أن يحفظه بعيدًا عنها.',
            'إن كانت الخزنة بقفل بصمة، فاتركوا لصاحب الهدية تسجيل بصمته بنفسه عند استلامها.',
          ],
        },
        {
          p: 'وإن كنتم خارج الدوحة، فالتوصيل مجاني إلى كل مناطق قطر، ومنها الريان والوكرة ولوسيل والخور وأم صلال.',
        },
        { h: 'شاهدوا الهدايا في المعرض' },
        {
          p: 'تجدون شنط المجوهرات وخزائن المجوهرات وخزنة دوّار الساعات في معرضنا بسوق العين على طريق سلوى بالدوحة، ويمكنكم مشاهدتها بالفيديو على صفحة «استعرض تشكيلتنا». والتوصيل مجاني داخل قطر، وللمزيد راسلونا على واتساب.',
        },
      ],
      en: [
        {
          p: 'The best gifts are the ones that stay and get used, not the ones opened once and forgotten in a drawer. With the seasons of weddings and engagements, National Day and Eid, many people in Qatar look for a luxury gift worthy of someone they love that will last for years. Here are ideas from our showroom for gifts that bring luxury and use together: they keep the recipient’s most precious things, and stay in sight every day.',
        },
        { h: 'For a bride: a travel jewellery case' },
        {
          p: 'The first months of marriage bring trips, parties and hotel stays, and the gold and diamond sets travel too. A jewellery case divided inside carries a whole set in one place: compartments for necklaces, bangles, rings and earrings, cushions for watches, a soft lining that keeps pieces from touching, and secure gold-tone clasps. It is a design of our own you will not find anywhere else in Qatar, in black crocodile texture or light grey, and costs QAR 2,700.',
        },
        {
          p: 'That is why it suits an engagement or a wedding, or a bride treating herself, because it is used on every trip and occasion after the wedding.',
        },
        { h: 'For a wife: a jewellery safe with velvet drawers' },
        {
          p: 'If the gift is for the home, a jewellery safe with a fitted interior is a gift that lasts a lifetime. We design the drawers around the collection: velvet-lined drawers, necklace busts, ring rolls and watch cushions, in wood finishes with brass handles, and we start work only once the design is approved. That is why fitted jewellery safes are priced on request.',
        },
        {
          p: 'Safes that suit this gift include the red UCHIDA ZC-50 with leather drawers and a 1-hour fire rating, and the UCHIDA PB-104 jewellery and watch safe with a 2-hour rating for more space. If the surprise matters, choose the safe now and leave the drawer design for her to choose around her own jewellery.',
        },
        { h: 'A luxury gift for him: a watch winder safe' },
        {
          p: 'For a lover of automatic watches nothing compares with a safe with a built-in watch winder. An automatic watch stops when it sits still; the winder keeps four watches turning in a wooden frame with leather trim and softly lit rotors, so they stay running, protected and ready to wear. Above the winder is a leather drawer for straps and smaller pieces, and the safe has a 1-hour fire rating. Its price is on request.',
        },
        { h: 'For collectors: watch drawers' },
        {
          p: 'For someone with a large watch collection, fitted watch drawers make a gift worthy of it: each watch sits on its own velvet roll or cushion, lined in blue or black, behind wood-finish fronts with brass handles, protected and on display inside the safe. They are priced on request, because they are fitted to the number of watches.',
        },
        { h: 'For the family: a small safe for a new home' },
        {
          p: 'For a family moving into a new home, a small fire-resistant safe is a gift that is both practical and fine: it keeps passports, gold and contracts together. The UCHIDA ZE-SS fingerprint safe costs QAR 2,250, opens with a touch of a finger and has a 1-hour fire rating.',
        },
        { h: 'Why a safe makes a luxury gift' },
        {
          p: 'A luxury gift is not the most expensive one but the one that makes its owner feel the value of what they have. A fitted safe or case tells the recipient that their jewellery, watches and papers deserve a place of their own, and reminds them of the giver every time they open it. Made to last, it stays long after other gifts of the season are forgotten.',
        },
        { h: 'Occasions that suit these gifts' },
        {
          ul: [
            'Engagements, weddings and wedding anniversaries.',
            'National Day on 18 December, and Eid.',
            'Moving into a new home or opening a new office.',
            'A graduation or promotion gift for someone who loves watches.',
          ],
        },
        { h: 'How to choose the right gift' },
        {
          ul: [
            'Think about what the recipient owns: lots of jewellery, watches, or papers and documents.',
            'Think about the place: a case is carried, a small safe sits in a wardrobe, a large safe needs a fixed spot.',
            'For heavy safes, tell us the floor and entrance before delivery.',
            'Choose the gift well before the occasion, especially if it has a made-to-order interior.',
          ],
        },
        { h: 'Finishing touches' },
        {
          ul: [
            'If the gift is a case for a bride, choose the colour she prefers: black crocodile texture or light grey.',
            'Hand over the safe’s backup key with the gift in a separate envelope, and remind the owner to keep it away from the safe.',
            'If the safe has a fingerprint lock, let the recipient enrol their own fingerprint when it arrives.',
          ],
        },
        {
          p: 'If you are outside Doha, delivery is free anywhere in Qatar, including Al Rayyan, Al Wakrah, Lusail, Al Khor and Umm Salal.',
        },
        { h: 'See the gifts at the showroom' },
        {
          p: 'You will find our jewellery cases, jewellery safes and the watch winder safe at our showroom in Souq Al Ein on Salwa Road, Doha, and you can watch them on video on our “Explore our collection” page. Delivery within Qatar is free; message us on WhatsApp for more.',
        },
      ],
    },
    faq: {
      ar: [
        {
          q: 'هل تنفع خزنة المجوهرات هدية مفاجئة؟',
          a: 'نعم. اختاروا الخزنة الآن، واتركوا تصميم الأدراج لصاحبة الهدية بحسب مجوهراتها، فنحن لا نبدأ التجهيز الداخلي إلا بعد الموافقة على التصميم.',
        },
        {
          q: 'كم سعر شنطة المجوهرات للسفر؟',
          a: '2,700 ريال قطري، مع توصيل مجاني داخل قطر.',
        },
      ],
      en: [
        {
          q: 'Can a jewellery safe be a surprise gift?',
          a: 'Yes. Choose the safe now and leave the drawer design to her, around her own jewellery; we start the interior only once the design is approved.',
        },
        {
          q: 'How much is the travel jewellery case?',
          a: 'QAR 2,700, with free delivery within Qatar.',
        },
      ],
    },
    products: ['travel-jewellery-cases', 'uchida-red-safe-with-leather-drawers', 'watch-winder-safe', 'uchida-fingerprint-safe'],
    links: [{ category: 'jewellery-watch-interiors' }, { category: 'luxury-safes' }, { article: 'travel-jewellery-cases-for-weddings-and-travel' }, { page: 'contact' }],
  },
  {
    slug: 'two-key-safe-for-shared-use',
    date: '2026-12-12',
    title: {
      ar: 'خزنة بقفلين لا تُفتح إلا بالمفتاحين معًا: أمان إضافي للشركات والمكاتب والاستخدام المشترك',
      en: 'A Two-Key Safe That Opens Only With Both Keys: Extra Security for Companies and Shared Use',
    },
    seoTitle: {
      ar: 'خزنة بقفلين: أمان إضافي للشركات والمكاتب والاستخدام المشترك',
      en: 'Two-Key Safe: Extra Security for Companies and Shared Use',
    },
    description: {
      ar: 'خزنة بقفلين لا تُفتح إلا بالمفتاحين معًا: كيف تعمل، ولماذا تناسب الشركات والمكاتب والشركاء والاستخدام المشترك، وكيف توزّعون المفتاحين.',
      en: 'A two-key safe opens only with both keys together: how it works, why it suits companies, offices, partners and shared use, and how to hand out the keys.',
    },
    keywords: {
      ar: 'خزنة بقفلين، خزنة بمفتاحين، خزنة للاستخدام المشترك، خزنة للشركات، خزنة مكتب بمفتاحين',
      en: 'two key safe, dual key safe, dual control safe, safe for shared use, office safe Qatar',
    },
    body: {
      ar: [
        {
          p: 'في كثير من الشركات والمكاتب لا تكون الخزنة لشخص واحد. يحفظ فيها المحاسب النقد والشيكات، ويحفظ فيها المدير العقود، وقد يتشاركها شريكان في محل أو مشروع. وهنا يظهر سؤال مهم: هل يستطيع شخص واحد أن يفتح الخزنة وحده؟ الخزنة بقفلين تجيب عن هذا السؤال بوضوح: لا.',
        },
        { h: 'كيف تعمل الخزنة بقفلين؟' },
        {
          p: 'على باب الخزنة قفلان بمفتاح، أحدهما فوق الآخر، ولا يُفتح الباب إلا بالمفتاحين معًا. فإذا كان كل مفتاح مع شخص مختلف، لا تُفتح الخزنة إلا بحضور الاثنين. ولأن القفلين ميكانيكيان، فلا بطارية تنفد، ولا رقم سري يمكن أن يُعرف أو يُنسى.',
        },
        { h: 'لماذا هي أمان إضافي؟' },
        {
          ul: [
            'لا يستطيع شخص واحد أن يفتح الخزنة وحده، مهما كانت صلاحياته.',
            'كل مرة تُفتح فيها الخزنة تكون بعلم شخصين، فيقلّ الخطأ وتقلّ الشكوك.',
            'ضياع مفتاح واحد أو وصوله إلى يد غيركم لا يكفي لفتح الخزنة.',
            'تقلّ الخلافات حول من فتح الخزنة ومتى، لأن الفتح لا يتم إلا بالاتفاق.',
          ],
        },
        { h: 'لمن تناسب الخزنة بقفلين؟' },
        {
          ul: [
            'الشركات والمكاتب التي تحفظ النقد والشيكات والعقود الأصلية.',
            'الشركاء في محل أو مشروع، حين يريد كل شريك أن يطمئن إلى أن الخزنة لا تُفتح دون علمه.',
            'المكاتب التي تريد أن تفصل صلاحية الفتح بين المحاسب والمدير.',
            'العائلات التي تحفظ أمانات مشتركة، كأوراق الملكية أو ذهب العائلة.',
          ],
        },
        { h: 'كيف توزّعون المفتاحين؟' },
        {
          ul: [
            'أعطوا كل مفتاح لشخص مختلف، ولا تجمعوا المفتاحين مع الشخص نفسه.',
            'لا تحفظوا المفتاحين في مكان واحد، ولا تتركوا أيًّا منهما قرب الخزنة أو في قفلها.',
            'سجّلوا مع من يوجد كل مفتاح، وراجعوا ذلك كلما تغيّر أحد حاملي المفاتيح.',
            'عند مغادرة أحد حاملي المفاتيح، استلموا منه المفتاح قبل أن يغادر.',
            'إن كانت لديكم مفاتيح احتياطية، فاحفظوها في مكان آخر بعيد عن الخزنة وعن المفاتيح الأصلية.',
          ],
        },
        { h: 'خزنة UCHIDA موديل K-TWO KEY' },
        {
          p: 'خزنة UCHIDA بقفلين بمفتاح لا تُفتح إلا معًا، ومقبض للسحب على لوحة من الستانلس بطول الباب. وفي الداخل رف ودرج سفلي بقفل لترتيب النقود والمستندات. أبعادها الخارجية 46.3 × 66.5 × 51.2 سم (عرض × ارتفاع × عمق)، ووزنها 100 كجم، وتصنيف مقاومتها للحريق ساعتان، وهي صنع تايلاند، باللون البيج أو الأبيض، وسعرها 3,190 ريال قطري. والتوصيل مجاني داخل قطر، ولأن وزنها 100 كجم يخضع توصيلها للتقييد طبقًا للموقع الداخلي للعميل.',
        },
        { h: 'مقارنة بباقي موديلات K' },
        {
          p: 'الخزنة نفسها متوفرة بقفل مختلف: موديل K-ONE KEY بقفل مفتاح واحد باللون الأسود بسعر 2,990 ريال، وموديل K-N/K بقفل رقمي دوّار ومفتاح باللون الرمادي بسعر 1,399 ريال. وكلها بالأبعاد والوزن وتصنيف الحريق نفسها، فالاختيار بينها اختيار لطريقة الفتح التي تناسب من سيستخدم الخزنة.',
        },
        { h: 'ماذا لو ضاع أحد المفتاحين؟' },
        {
          p: 'لا تحاولوا فتح الخزنة بالقوة، فذلك قد يتلف القفل والباب. تواصلوا معنا أولًا. وإن بقيت الخزنة مقفلة، نقدّم خدمة فتح الخزائن المقفولة بعد استيفاء اشتراطات وزارة الداخلية.',
        },
        { h: 'لماذا مقاومة للحريق أيضًا؟' },
        {
          p: 'الشركات تحفظ في الخزنة نفسها عقودًا وشيكات ومستندات لا يمكن تعويضها. القفلان يحميان من أن تُفتح الخزنة دون علم الطرفين، وتصنيف الساعتين يحمي ما بداخلها من حرارة الحريق طوال المدة المصنّفة. وبهذا تجمع الخزنة الحمايتين معًا: من الفتح، ومن النار.',
        },
        { h: 'أين توضع الخزنة في المكتب؟' },
        {
          ul: [
            'في غرفة لا يدخلها الزبائن والزوار.',
            'على أرضية تتحمل وزنها، فالخزنة تزن 100 كجم.',
            'في مكان يسهل أن يجتمع عنده حاملا المفتاحين متى احتاجا إلى فتحها.',
            'مع مسافة كافية أمامها لفتح الباب بالكامل وسحب الدرج.',
          ],
        },
        { h: 'نصائح للاستخدام اليومي' },
        {
          ul: [
            'حدّدوا أوقاتًا ثابتة لفتح الخزنة، مثل بداية الدوام ونهايته، حتى لا يُطلب حاملا المفتاحين في كل وقت.',
            'دوّنوا ما يدخل الخزنة وما يخرج منها في سجل يوقّع عليه الاثنان.',
            'تأكدوا بعد كل استعمال أن الباب أُغلق وأن المفتاحين سُحبا من القفلين.',
          ],
        },
        {
          p: 'وللشركات التي لديها أكثر من فرع، نجهّز عرض سعر واحدًا لعدة خزائن بقفلين، مع التوصيل داخل قطر.',
        },
        {
          p: 'ولأن القفلين ميكانيكيان، تعمل الخزنة دون كهرباء أو بطاريات، وهذا يريح المكاتب التي تُغلق فترات طويلة في الإجازات ثم تعود إلى خزنتها كما تركتها.',
        },
        { h: 'جرّبوها في المعرض' },
        {
          p: 'تفضّلوا بزيارة معرضنا في سوق العين على طريق سلوى بالدوحة لتجربة القفلين بأنفسكم، أو اطلبوا عرض سعر لعدة خزائن لفروعكم ومكاتبكم.',
        },
      ],
      en: [
        {
          p: 'In many companies and offices the safe does not belong to one person. The accountant keeps cash and cheques in it, the manager keeps contracts, and two partners may share it in a shop or a venture. That raises an important question: can one person open the safe alone? A two-key safe answers it clearly: no.',
        },
        { h: 'How does a two-key safe work?' },
        {
          p: 'The door has two key locks, one above the other, and it opens only with both keys together. If each key is held by a different person, the safe opens only when both are there. And because both locks are mechanical, there is no battery to run flat and no code to be learned or forgotten.',
        },
        { h: 'Why is it extra security?' },
        {
          ul: [
            'No one person can open the safe alone, whatever their role.',
            'Every opening happens with two people aware of it, which means fewer mistakes and fewer doubts.',
            'One lost key, or one key in the wrong hands, is not enough to open the safe.',
            'There are fewer disputes over who opened the safe and when, because it opens only by agreement.',
          ],
        },
        { h: 'Who is a two-key safe for?' },
        {
          ul: [
            'Companies and offices keeping cash, cheques and original contracts.',
            'Partners in a shop or venture, where each wants to know the safe cannot be opened without them.',
            'Offices that want to split the right to open the safe between the accountant and the manager.',
            'Families keeping shared valuables, such as property papers or family gold.',
          ],
        },
        { h: 'How to hand out the keys' },
        {
          ul: [
            'Give each key to a different person; never let one person hold both.',
            'Do not keep the two keys in one place, and never leave either near the safe or in its lock.',
            'Record who holds each key, and review it whenever a key holder changes.',
            'When a key holder leaves, collect the key before they go.',
            'If you have spare keys, keep them somewhere else, away from the safe and from the main keys.',
          ],
        },
        { h: 'The UCHIDA K-TWO KEY' },
        {
          p: 'An UCHIDA safe with two key locks that open only together, and a pull handle on a brushed steel panel down the door. Inside, a shelf and a lockable drawer keep cash and documents in order. It measures 46.3 × 66.5 × 51.2 cm outside (W × H × D), weighs 100 kg, has a 2-hour fire rating, is made in Thailand, comes in beige or white, and costs QAR 3,190. Delivery within Qatar is free; at 100 kg, it is subject to restrictions depending on access at the customer’s site.',
        },
        { h: 'How it compares with the other K models' },
        {
          p: 'The same safe comes with other locks: the K-ONE KEY with one key lock, in black, at QAR 2,990, and the K-N/K with a combination dial and key, in grey, at QAR 1,399. All share the same size, weight and fire rating, so choosing between them is choosing how the people who use the safe will open it.',
        },
        { h: 'What if one key is lost?' },
        {
          p: 'Do not try to force the safe open; that can damage the lock and the door. Contact us first. If the safe stays locked, we open locked safes once the Ministry of Interior’s requirements are met.',
        },
        { h: 'Why fire-resistant too?' },
        {
          p: 'Companies keep contracts, cheques and documents that cannot be replaced in the same safe. The two locks stop it being opened without both people knowing, and the 2-hour rating protects what is inside from the heat of a fire for the rated time. So the safe brings both protections together: against opening, and against fire.',
        },
        { h: 'Where should the safe go in the office?' },
        {
          ul: [
            'In a room that customers and visitors do not enter.',
            'On a floor that can bear it, as the safe weighs 100 kg.',
            'Somewhere both key holders can easily meet when they need to open it.',
            'With enough room in front to open the door fully and pull out the drawer.',
          ],
        },
        { h: 'Everyday tips' },
        {
          ul: [
            'Set fixed times for opening the safe, such as the start and end of the working day, so the key holders are not called on at any hour.',
            'Record what goes in and out of the safe in a log that both sign.',
            'After every use, check that the door is shut and both keys are out of the locks.',
          ],
        },
        {
          p: 'For companies with several branches, we prepare one quotation for several two-key safes, with delivery within Qatar.',
        },
        {
          p: 'Because both locks are mechanical, the safe works with no power or batteries, which suits offices that close for long holidays and come back to the safe just as they left it.',
        },
        { h: 'Try it at the showroom' },
        {
          p: 'Visit our showroom in Souq Al Ein on Salwa Road, Doha, to try the two locks yourself, or ask for a quotation for several safes for your branches and offices.',
        },
      ],
    },
    faq: {
      ar: [
        {
          q: 'هل يمكن فتح الخزنة بقفلين بمفتاح واحد؟',
          a: 'لا. لا تُفتح الخزنة إلا بالمفتاحين معًا، ولهذا يمكن أن يحمل كل مفتاح شخص مختلف.',
        },
        {
          q: 'هل تحتاج الخزنة بقفلين إلى بطارية؟',
          a: 'لا. القفلان ميكانيكيان بمفتاح، فلا بطارية ولا رقم سري.',
        },
      ],
      en: [
        {
          q: 'Can a two-key safe be opened with one key?',
          a: 'No. It opens only with both keys together, which is why each key can be held by a different person.',
        },
        {
          q: 'Does a two-key safe need a battery?',
          a: 'No. Both locks are mechanical key locks, with no battery and no code.',
        },
      ],
    },
    products: ['uchida-safe-k-two-key', 'uchida-safe-k-one-key', 'uchida-safe-k-dial'],
    links: [{ category: 'fire-resistant-safes' }, { article: 'fingerprint-vs-keypad-vs-key-safe-lock' }, { article: 'opening-a-locked-safe-in-qatar' }, { page: 'request-quote' }],
  },
  {
    slug: 'upper-floor-safe-delivery',
    date: '2026-12-14',
    title: {
      ar: 'توصيل الخزنة إلى الطوابق العليا: ما الذي يجب التأكد منه قبل الشراء؟',
      en: 'Delivering a Safe to an Upper Floor: What to Check Before You Buy',
    },
    seoTitle: {
      ar: 'توصيل الخزنة إلى الطوابق العليا: ما الذي تتأكدون منه قبل الشراء؟',
    },
    description: {
      ar: 'خزنة لشقة أو مكتب في طابق علوي؟ نوصل الخزائن إلى الطوابق العليا في الأماكن المناسبة. تأكدوا من هذه النقاط قبل الشراء لتجنّب عوائق التوصيل.',
      en: 'A safe for a flat or office on an upper floor? Where suitable, we deliver to upper floors. Check these points before buying to avoid delivery obstacles.',
    },
    keywords: {
      ar: 'توصيل خزنة في قطر، توصيل تجوري للطابق العلوي، نقل خزنة ثقيلة، توصيل خزائن مجاني',
      en: 'safe delivery Qatar, upper floor safe delivery, moving a heavy safe, free safe delivery',
    },
    body: {
      ar: [
        {
          p: 'الخزنة الجيدة ثقيلة بطبيعتها، فجدرانها الحديدية وعزلها ضد الحريق هما ما يحميان ما بداخلها. ولهذا فإن وصولها إلى شقة أو مكتب في طابق علوي يحتاج إلى تخطيط بسيط قبل الشراء، لا بعده.',
        },
        {
          p: 'في مؤسسة نصر الله التجارية التوصيل مجاني، وفي الأماكن المناسبة نوصل الخزنة إلى الطوابق العليا. لكننا نطلب دائمًا التأكد من إمكانية التوصيل قبل الشراء، حتى لا تواجهوا أي عوائق يوم التوصيل.',
        },
        { h: 'ما الذي نتأكد منه معكم قبل الشراء؟' },
        {
          ul: [
            'المصعد: هل يوجد مصعد؟ وما مقاس بابه ومقصورته، وما الحمولة القصوى المكتوبة عليه؟',
            'الدرج: إن لم يكن هناك مصعد مناسب، فما عرض الدرج، وكم عدد الطوابق، وهل فيه منعطفات ضيقة؟',
            'الأبواب والممرات: عرض باب العمارة وباب الشقة أو المكتب والممر المؤدي إلى مكان الخزنة.',
            'مكان الخزنة نفسه: هل الأرضية مناسبة لوزن الخزنة؟ وهل المساحة كافية لفتح بابها بالكامل؟',
            'إدارة المبنى: بعض الأبراج والمجمعات تشترط موعدًا مسبقًا أو تصريحًا لاستخدام مصعد الخدمة.',
            'الوصول إلى المبنى: هل يمكن لسيارة التوصيل الوقوف قريبًا من المدخل؟',
          ],
        },
        { h: 'أسهل طريقة: أرسلوا لنا صورًا ومقاسات' },
        {
          p: 'قبل أن تختاروا الخزنة، أرسلوا لنا على واتساب صورًا للمدخل والمصعد أو الدرج والمكان الذي ستوضع فيه الخزنة، مع المقاسات التقريبية. نراجعها ونخبركم إن كان التوصيل ممكنًا، ونرشّح لكم المقاس الذي يصل بسهولة ويناسب المكان.',
        },
        { h: 'لماذا نصرّ على التأكد مسبقًا؟' },
        {
          p: 'لأن اكتشاف أن الخزنة أكبر من المصعد أو أثقل من حمولته يوم التوصيل يعني تأخيرًا وإزعاجًا لكم. أما التأكد قبل الشراء فيجعل يوم التوصيل سهلًا: تصل الخزنة إلى مكانها وتبدؤون استخدامها في اليوم نفسه.',
        },
        {
          p: 'ولمن يفضّل خزنة أكبر في مكان صعب الوصول إليه، نقترح أحيانًا مقاسًا أصغر قليلًا يمرّ بسهولة، أو خزنتين بدل خزنة واحدة كبيرة.',
        },
      ],
      en: [
        {
          p: 'A good safe is heavy by nature: its steel walls and fire insulation are what protect its contents. That is why getting it into an apartment or office on an upper floor needs a little planning before you buy, not after.',
        },
        {
          p: 'At Nasrallah Trading Est delivery is free, and where the location is suitable we deliver the safe to upper floors. But we always ask to confirm that delivery is possible before purchase, so you do not run into any obstacles on delivery day.',
        },
        { h: 'What we check with you before purchase' },
        {
          ul: [
            'The lift: is there one? What are the sizes of its door and car, and what maximum load is written on it?',
            'The stairs: if there is no suitable lift, how wide are the stairs, how many floors, and are there tight turns?',
            'Doors and corridors: the width of the building entrance, the apartment or office door, and the corridor to where the safe will stand.',
            'The spot itself: is the floor suitable for the safe’s weight, and is there room to open its door fully?',
            'Building management: some towers and compounds require an appointment or a permit to use the service lift.',
            'Access to the building: can the delivery vehicle park near the entrance?',
          ],
        },
        { h: 'The easiest way: send us photos and measurements' },
        {
          p: 'Before choosing your safe, send us on WhatsApp photos of the entrance, the lift or stairs and the spot where the safe will go, with approximate measurements. We will review them, tell you whether delivery is possible, and recommend a size that gets there easily and suits the space.',
        },
        { h: 'Why do we insist on checking first?' },
        {
          p: 'Because finding out on delivery day that the safe is bigger than the lift or heavier than its load limit means delay and inconvenience for you. Checking before purchase makes delivery day easy: the safe reaches its place and you start using it the same day.',
        },
        {
          p: 'For customers who want a large safe in a hard-to-reach spot, we sometimes suggest a slightly smaller size that passes easily, or two safes instead of one large one.',
        },
      ],
    },
    products: [],
    links: [{ page: 'contact' }, { article: 'choosing-a-home-safe' }, { category: 'fire-resistant-safes' }],
  },
  {
    slug: 'lost-all-safe-keys',
    date: '2026-12-18',
    title: {
      ar: 'فقدتم كل مفاتيح الخزنة؟ هكذا نساعدكم عبر الشركة المصنّعة',
      en: 'Lost All Your Safe Keys? How We Help Through the Manufacturer',
    },
    description: {
      ar: 'ضاعت كل مفاتيح خزنتكم، الأصلية والاحتياطية؟ في بعض الحالات نساعدكم بالتواصل مع الشركة المصنّعة لمعرفة الحل. ما الذي تجهّزونه، وكيف تتجنّبون المشكلة.',
      en: 'Lost every key to your safe? In some cases we can help by contacting the manufacturer to see if there is a solution. What to prepare, and how to avoid it.',
    },
    keywords: {
      ar: 'فقدت مفتاح الخزنة، ضياع مفاتيح التجوري، مفتاح بديل للخزنة في قطر، فتح خزنة بدون مفتاح',
      en: 'lost safe key, lost safe keys Qatar, replacement safe key, open safe without key',
    },
    body: {
      ar: [
        {
          p: 'ضياع مفتاح واحد مشكلة يحلّها المفتاح الاحتياطي. أما ضياع كل المفاتيح، الأصلية والاحتياطية معًا، فهو الموقف الذي يقلق أصحاب الخزائن أكثر من غيره، خاصة إذا كانت الخزنة تعمل بالمفتاح فقط، أو كانت الخزنة مغلقة والمفتاح الاحتياطي في داخلها.',
        },
        { h: 'كيف نساعدكم؟' },
        {
          p: 'في بعض الحالات نستطيع مساعدتكم بالتواصل مع الشركة المصنّعة للخزنة، لمعرفة إن كان هناك حل مناسب لموديل خزنتكم. يختلف الحل من شركة إلى أخرى ومن موديل إلى آخر، ولهذا نبحث كل حالة على حدة ونخبركم بما هو ممكن قبل أي خطوة.',
        },
        { h: 'ما الذي تجهّزونه قبل التواصل معنا؟' },
        {
          ul: [
            'اسم العلامة التجارية للخزنة وموديلها إن كان مكتوبًا عليها.',
            'أي رقم أو ملصق موجود على الخزنة أو على بابها.',
            'فاتورة الشراء إن كانت متوفرة، خاصة إن كانت الخزنة من معرضنا.',
            'صورًا واضحة للخزنة من الأمام ولمكان القفل.',
          ],
        },
        { h: 'وإن لم يكن هناك حل من الشركة المصنّعة؟' },
        {
          p: 'إن كانت الخزنة مقفولة ولم يتوفر حل من الشركة المصنّعة، يمكن فتحها عبر خدمة فتح الخزائن المقفولة بعد استيفاء اشتراطات وزارة الداخلية: تستخرجون أمر فتح الخزنة من مركز الشرطة التابع لمحل إقامتكم، ثم نحدّد موعد الفتح بحضور المختصين.',
        },
        { h: 'كيف تتجنّبون الموقف من البداية؟' },
        {
          ul: [
            'لا تحفظوا المفتاح الاحتياطي داخل الخزنة نفسها.',
            'احفظوا المفتاح الاحتياطي في مكان آمن آخر يعرفه شخص تثقون به.',
            'اكتبوا موديل الخزنة واحتفظوا بفاتورة الشراء مع أوراقكم المهمة.',
            'إن ضاع مفتاح واحد، تواصلوا معنا فورًا ولا تنتظروا ضياع الآخر.',
          ],
        },
        { p: 'للمساعدة في حالة فقدان مفاتيح الخزنة، تواصلوا معنا على واتساب 5562 3268 أو على الهاتف 4458 3211.' },
      ],
      en: [
        {
          p: 'Losing one key is a problem the spare key solves. Losing every key, the original and the spare together, is the situation safe owners dread most, especially when the safe works by key only, or when it is locked with the spare key inside.',
        },
        { h: 'How we help' },
        {
          p: 'In some cases we can help by contacting the safe’s manufacturer to find out whether there is a suitable solution for your model. The solution varies from one manufacturer and model to another, so we look into each case individually and tell you what is possible before taking any step.',
        },
        { h: 'What to prepare before contacting us' },
        {
          ul: [
            'The safe’s brand and model, if written on it.',
            'Any number or label on the safe or its door.',
            'The purchase invoice if you have it, especially if the safe came from our showroom.',
            'Clear photos of the front of the safe and of the lock.',
          ],
        },
        { h: 'And if the manufacturer has no solution?' },
        {
          p: 'If the safe is locked and the manufacturer has no solution, it can be opened through our locked-safe opening service once the Ministry of Interior’s requirements are met: you obtain an order to open the safe from the police station for your area, and we then set an appointment for the opening in the presence of the officials.',
        },
        { h: 'How to avoid this in the first place' },
        {
          ul: [
            'Never keep the spare key inside the safe itself.',
            'Keep the spare key in another safe place known to someone you trust.',
            'Note the safe’s model and keep the purchase invoice with your important papers.',
            'If one key goes missing, contact us straight away rather than waiting for the other to go too.',
          ],
        },
        { p: 'For help after losing your safe keys, contact us on WhatsApp at 5562 3268 or by phone at 4458 3211.' },
      ],
    },
    products: [],
    links: [{ article: 'opening-a-locked-safe-in-qatar' }, { page: 'contact' }],
  },
  {
    slug: 'travel-jewellery-cases-for-weddings-and-travel',
    date: '2026-11-17',
    title: {
      ar: 'شنطة مجوهرات للسفر: كيف تختارونها وتحمون مجوهراتكم في السفر والأعراس؟',
      en: 'Travel Jewellery Case: How to Choose One and Protect Your Jewellery on the Move',
    },
    seoTitle: {
      ar: 'شنطة مجوهرات للسفر: كيف تختارونها وتحمون مجوهراتكم؟',
      en: 'Travel Jewellery Case: How to Choose One and Travel Safely',
    },
    description: {
      ar: 'كيف تختارون شنطة مجوهرات للسفر، وكيف تحمون الذهب والألماس والساعات في الطائرة والفندق والأعراس. شنط مجوهرات مقسّمة من الداخل من مؤسسة نصر الله التجارية في قطر.',
      en: 'How to choose a travel jewellery case, and protect gold, diamonds and watches on the plane, in the hotel and at weddings. Divided jewellery cases in Qatar.',
    },
    keywords: {
      ar: 'شنطة مجوهرات للسفر، حقيبة مجوهرات للسفر، شنطة ذهب للأعراس، شنطة مجوهرات في قطر، حفظ المجوهرات في الفندق',
      en: 'travel jewellery case, travel jewelry case, jewellery case Qatar, wedding jewellery case, jewellery storage for travel',
    },
    body: {
      ar: [
        {
          p: 'الخزنة تحمي مجوهراتكم في البيت، لكن ماذا عن الأيام التي تخرج فيها المجوهرات معكم؟ السفر، والإقامة في فندق، وحفلات الأعراس والمناسبات، كلها مواقف تُحمل فيها أثمن القطع في علب متفرقة أو أكياس صغيرة، فتتلامس وتُخدش وتتشابك، ويسهل أن تضيع قطعة دون أن تنتبهوا. شنطة المجوهرات للسفر تحل هذه المشكلة، بشرط أن تختاروها جيدًا.',
        },
        { h: 'لماذا لا تكفي علبة المجوهرات العادية؟' },
        {
          ul: [
            'العلب الصغيرة المتفرقة يصعب تتبّعها، وتضيع بسهولة بين الأغراض.',
            'الأكياس القماشية لا تفصل القطع، فتتشابك السلاسل وتُخدش الأحجار.',
            'الساعات تحتاج إلى وسائد تحفظ شكل السوار، لا إلى درج مزدحم.',
          ],
        },
        { h: 'كيف تختارون شنطة المجوهرات للسفر؟' },
        {
          p: 'قبل الشراء، فكّروا في هذه النقاط الخمس:',
        },
        {
          ul: [
            'الحجم: احسبوا عدد الأطقم التي تسافرون بها عادة. شنطة تحمل طقمًا كاملًا أو أكثر في مكان واحد أفضل من عدة علب صغيرة.',
            'التقسيم الداخلي: ابحثوا عن خانات منفصلة للعقود والأساور والخواتم والأقراط، حتى لا تتلامس القطع.',
            'الساعات: إن كنتم تسافرون بساعات، فاختاروا شنطة فيها وسائد تحفظ كل ساعة في مكانها.',
            'البطانة: البطانة الناعمة تمنع الخدوش، وتحمي الذهب والأحجار من الاحتكاك أثناء الحركة.',
            'الإغلاق والحمل: أقفال محكمة لا تنفتح بالخطأ، ومقبض متين يسهل حمله في اليد.',
          ],
        },
        { h: 'ما الذي يميّز شنط المجوهرات لدينا؟' },
        {
          p: 'صمّمت مؤسسة نصر الله التجارية شنطًا مقسّمة من الداخل تحمل طقمًا كاملًا في مكان واحد، وهي تصميم خاص لا تجدونه في مكان آخر في قطر:',
        },
        {
          ul: [
            'خانات مخصّصة للعقود والأساور والخواتم والأقراط.',
            'وسائد للساعات تحفظ كل ساعة في مكانها.',
            'بطانة ناعمة تمنع تلامس القطع.',
            'أقفال ذهبية محكمة ومقبض متين للحمل.',
            'تشطيب أسود بملمس جلد التمساح، أو لون رمادي فاتح.',
          ],
        },
        { h: 'متى تحتاجون إليها؟' },
        {
          ul: [
            'السفر: تبقى المجوهرات معكم في مكان واحد بدل أن تتوزع بين الحقائب.',
            'الفنادق: ترتيب واضح يخبركم فورًا إن كانت قطعة ناقصة.',
            'الحفلات والأعراس: تحمل العروس وأهلها أطقم الذهب والألماس إلى قاعة الحفل وصالون التجميل في شنطة واحدة مرتّبة.',
            'الهدايا: شنطة مجوهرات مرتّبة هدية تليق بالعروس أو بمن يحب المجوهرات.',
          ],
        },
        { h: 'ماذا تضعون في الشنطة؟' },
        {
          p: 'اكتبوا قائمة قصيرة بالقطع التي ستأخذونها، وضعوها داخل الشنطة نفسها أو صوّروها على الهاتف. عند كل انتقال، من البيت إلى المطار ومن الفندق إلى الحفل، راجعوا القائمة سريعًا. هذه العادة البسيطة تأخذ دقيقة واحدة، لكنها تكشف فورًا أي قطعة نُسيت في غرفة الفندق أو في صالون التجميل.',
        },
        { h: 'شنطة مجوهرات العروس' },
        {
          p: 'في الأعراس تتنقل أطقم الذهب والألماس بين البيت وصالون التجميل وقاعة الحفل، وغالبًا في ساعات مزدحمة يكثر فيها الناس والهدايا والحقائب. شنطة واحدة مقسّمة يحملها شخص واحد موثوق من أهل العروس، ويعرف ما فيها قطعة قطعة، أفضل بكثير من علب متفرقة تتوزع بين أكثر من يد. وبعد الحفل، تعود كل قطعة إلى خانتها قبل مغادرة القاعة، فيُعرف فورًا إن كان شيء ناقصًا.',
        },
        { h: 'كيف تحمون مجوهراتكم في السفر؟' },
        {
          ul: [
            'احملوا شنطة المجوهرات معكم في حقيبة اليد، ولا تضعوها في الحقائب المشحونة.',
            'خذوا ما ستلبسونه فعلًا فقط، واتركوا باقي القطع في خزنة البيت.',
            'صوّروا الأطقم قبل السفر، ليسهل التأكد من وجود كل قطعة عند العودة.',
            'في الفندق، احفظوا الشنطة في خزنة الغرفة أو خزنة الاستقبال حين تخرجون، ولا تتركوها على الطاولة.',
            'أعيدوا كل قطعة إلى خانتها فور خلعها، خصوصًا في آخر الليل بعد الحفلات.',
            'لا تفتحوا الشنطة في الأماكن العامة أو أمام الغرباء.',
          ],
        },
        { h: 'أخطاء شائعة في السفر بالمجوهرات' },
        {
          ul: [
            'وضع المجوهرات في الحقيبة المشحونة لتوفير المساحة في حقيبة اليد.',
            'لبس كل الأطقم في الطريق بدل حفظها في الشنطة.',
            'ترك الشنطة في غرفة الفندق مفتوحة أو على السرير أثناء الخروج.',
            'خلط الساعات مع الأساور في خانة واحدة، فتُخدش زجاجة الساعة.',
          ],
        },
        {
          p: 'وإن كانت الرحلة طويلة أو فيها أكثر من مناسبة، فرتّبوا الأطقم داخل الشنطة بحسب المناسبة: طقم لكل يوم أو لكل حفلة في خانات متجاورة. بهذا لا تُخرجون كل القطع كلما احتجتم إلى قطعة واحدة، ويقل احتمال أن تسقط قطعة صغيرة كالقرط أو الخاتم دون أن تنتبهوا لها.',
        },
        { h: 'العناية بالمجوهرات داخل الشنطة' },
        {
          p: 'ضعوا العطر ومستحضرات التجميل قبل لبس المجوهرات لا بعدها، وامسحوا القطع بقطعة قماش ناعمة قبل إعادتها إلى الشنطة. افصلوا اللؤلؤ والأحجار الرقيقة عن القطع الصلبة، واتركوا الشنطة في مكان جاف بعيدًا عن الحرارة والرطوبة.',
        },
        { h: 'وعند العودة إلى البيت' },
        {
          p: 'شنطة السفر ليست بديلًا عن الخزنة. عند العودة أعيدوا المجوهرات إلى خزنة المجوهرات في البيت، والأفضل خزنة مقاومة للحريق بأدراج مبطّنة تحفظ كل قطعة في مكانها. تعرّفوا على خزائن المجوهرات والساعات وأدراجها في القسم الخاص بها على موقعنا.',
        },
        {
          p: 'شاهدوا شنط المجوهرات في معرضنا في الدوحة، أو اسألونا عنها على واتساب.',
        },
      ],
      en: [
        {
          p: 'A safe protects your jewellery at home, but what about the days your jewellery goes out with you? Travelling, staying in a hotel, weddings and celebrations are all times when the most precious pieces are carried in assorted boxes or small pouches, where they touch, scratch and tangle, and a piece can go missing without you noticing. A travel jewellery case solves this, provided you choose it well.',
        },
        { h: 'Why is an ordinary jewellery box not enough?' },
        {
          ul: [
            'Small separate boxes are hard to keep track of and easily lost among your things.',
            'Fabric pouches do not keep pieces apart, so chains tangle and stones get scratched.',
            'Watches need cushions that keep the strap’s shape, not a crowded drawer.',
          ],
        },
        { h: 'How to choose a travel jewellery case' },
        {
          p: 'Before you buy, think about these five points:',
        },
        {
          ul: [
            'Size: count the sets you usually travel with. One case that carries a full set or more in one place beats several small boxes.',
            'Inside layout: look for separate compartments for necklaces, bangles, rings and earrings, so pieces never touch.',
            'Watches: if you travel with watches, choose a case with cushions that hold each watch in place.',
            'Lining: a soft lining prevents scratches and protects gold and stones from rubbing as you move.',
            'Closing and carrying: secure clasps that will not open by accident, and a sturdy handle that is easy to carry.',
          ],
        },
        { h: 'What makes our jewellery cases different?' },
        {
          p: 'Nasrallah Trading Est designed cases divided inside to carry a whole set in one place, a special design you will not find anywhere else in Qatar:',
        },
        {
          ul: [
            'Dedicated compartments for necklaces, bangles, rings and earrings.',
            'Watch cushions that hold each watch in its place.',
            'Soft linings that keep pieces from touching.',
            'Secure gold-tone clasps and a sturdy carry handle.',
            'A black crocodile-texture finish, or light grey.',
          ],
        },
        { h: 'When do you need one?' },
        {
          ul: [
            'Travelling: your jewellery stays together in one place instead of spread across bags.',
            'Hotels: a clear layout tells you at once if a piece is missing.',
            'Parties and weddings: the bride and her family carry their gold and diamond sets to the wedding hall and the salon in one tidy case.',
            'Gifts: a well-arranged jewellery case is a gift worthy of a bride or anyone who loves jewellery.',
          ],
        },
        { h: 'What goes in the case?' },
        {
          p: 'Write a short list of the pieces you are taking, and keep it inside the case or as a photo on your phone. At every move, from home to the airport and from the hotel to the party, check the list quickly. This simple habit takes a minute, but it shows at once if a piece was left in the hotel room or at the salon.',
        },
        { h: 'A jewellery case for the bride' },
        {
          p: 'At weddings, gold and diamond sets travel between the home, the salon and the wedding hall, often in busy hours full of people, gifts and bags. One divided case, carried by one trusted person from the bride’s family who knows every piece in it, is far better than separate boxes spread across several hands. After the party, every piece goes back in its compartment before leaving the hall, so you know at once if anything is missing.',
        },
        { h: 'How to protect your jewellery when travelling' },
        {
          ul: [
            'Keep the jewellery case with you in your hand luggage, never in checked bags.',
            'Take only what you will actually wear, and leave the rest in the safe at home.',
            'Photograph your sets before you travel, so it is easy to check every piece on your return.',
            'At the hotel, lock the case in the room safe or the front-desk safe when you go out, and never leave it on the table.',
            'Put each piece back in its compartment as soon as you take it off, especially late at night after a party.',
            'Do not open the case in public places or in front of strangers.',
          ],
        },
        { h: 'Common mistakes when travelling with jewellery' },
        {
          ul: [
            'Packing jewellery in checked luggage to save room in your hand luggage.',
            'Wearing every set on the journey instead of keeping them in the case.',
            'Leaving the case open, or on the bed, in the hotel room while you are out.',
            'Mixing watches with bangles in one compartment, so the watch glass gets scratched.',
          ],
        },
        {
          p: 'If the trip is long or has more than one occasion, arrange the sets in the case by occasion: a set for each day or each party in neighbouring compartments. That way you do not take everything out each time you need one piece, and a small earring or ring is less likely to fall without you noticing.',
        },
        { h: 'Caring for jewellery inside the case' },
        {
          p: 'Put on perfume and make-up before your jewellery, not after, and wipe each piece with a soft cloth before it goes back in the case. Keep pearls and delicate stones apart from harder pieces, and store the case somewhere dry, away from heat and humidity.',
        },
        { h: 'When you are back home' },
        {
          p: 'A travel case is not a substitute for a safe. When you get home, return your jewellery to the jewellery safe, ideally a fire-resistant safe with lined drawers that keep every piece in its place. See our jewellery and watch safes and their drawers in their own section of the site.',
        },
        {
          p: 'See the jewellery cases in our showroom in Doha, or ask us about them on WhatsApp.',
        },
      ],
    },
    faq: {
      ar: [
        {
          q: 'كيف أحمي ذهبي وأنا مسافرة أو في عرس؟',
          a: 'احملوا الأطقم في شنطة مجوهرات مقسّمة تُغلق بإحكام ويحملها شخص واحد طوال الوقت، ولا تضعوها في الحقائب المشحونة. اكتبوا قائمة بالقطع وراجعوها عند كل انتقال، وأعيدوها إلى خزنة البيت فور العودة.',
        },
      ],
      en: [
        {
          q: 'How do I protect my gold when travelling or at a wedding?',
          a: 'Carry your sets in a divided jewellery case that closes securely and stays with one person the whole time, and never put it in checked luggage. List the pieces and check them at every move, and return them to your safe at home as soon as you are back.',
        },
      ],
    },
    products: ['travel-jewellery-cases', 'jewellery-display-drawers', 'uchida-fire-resistant-jewellery-and-watch-safe', 'marble-interior-jewellery-safe'],
    links: [{ category: 'jewellery-watch-interiors' }, { category: 'hotel-safes' }, { article: 'jewellery-and-watch-safes' }],
  },
  {
    slug: 'one-key-safe',
    date: '2026-12-21',
    title: {
      ar: 'خزنة بمفتاح واحد: متى تكفي، وكيف تحمون مفتاحها؟',
      en: 'A One-Key Safe: When It Is Enough, and How to Look After the Key',
    },
    description: {
      ar: 'خزنة بقفل مفتاح واحد: بسيطة بلا رقم سري ولا بطارية. متى تكفي للبيت والمحل، وكيف تحمون المفتاح، ومتى تحتاجون قفلًا رقميًا أو مفتاحين.',
      en: 'A one-key safe is simple, with no code and no battery. When it is enough for a home or shop, how to protect the key, and when you need a keypad or two keys.',
    },
    keywords: {
      ar: 'خزنة بمفتاح، خزنة بقفل مفتاح، خزنة مفتاح واحد، خزنة بدون رقم سري، خزنة بدون بطارية',
      en: 'key lock safe, one key safe, safe without code, safe without battery, key safe Qatar',
    },
    body: {
      ar: [
        {
          p: 'ليس كل من يشتري خزنة يريد رقمًا سريًا يتذكّره أو بصمة يسجّلها. كثيرون يفضّلون الطريقة الأبسط: مفتاح يُدار فيُفتح الباب. والخزنة بمفتاح واحد ليست خيارًا قديمًا أو أقل أمانًا بالضرورة، بل هي الأنسب في مواقف كثيرة، بشرط أن تعرفوا متى تكفي وكيف تحمون مفتاحها.',
        },
        { h: 'مزايا القفل بالمفتاح' },
        {
          ul: [
            'لا يحتاج إلى بطارية، فلا تتوقف الخزنة لأن البطارية نفدت.',
            'لا رقم سري يُنسى أو يعرفه غيركم بالنظر.',
            'استعمال سهل لكل أفراد البيت، ومنهم كبار السن.',
            'القفل بالمفتاح من أبسط الأقفال وأكثرها اعتمادية، فليس فيه ما يتعطل من إلكترونيات.',
          ],
        },
        { h: 'متى تكفي خزنة بمفتاح واحد؟' },
        {
          ul: [
            'حين يستخدم الخزنة شخص واحد يحمل مفتاحها.',
            'للبيت، لحفظ الجوازات والعقود والذهب والنقود.',
            'للمحل الصغير الذي يملك صاحبه وحده مفتاح الخزنة.',
            'لمن لا يرتاح إلى الأقفال الإلكترونية والأرقام السرية.',
          ],
        },
        { h: 'ومتى تحتاجون شيئًا آخر؟' },
        {
          ul: [
            'إذا كان أكثر من شخص يفتح الخزنة، فالقفل الرقمي أنسب لأن الرقم السري يُغيَّر بسهولة عند تغيّر الموظفين.',
            'إذا أردتم ألا تُفتح الخزنة إلا بحضور شخصين، فاختاروا خزنة بقفلين لا تُفتح إلا بالمفتاحين معًا.',
            'إذا كنتم تفتحون الخزنة مرات كثيرة في اليوم، فقفل البصمة أسرع.',
          ],
        },
        { h: 'كيف تحمون مفتاح الخزنة؟' },
        {
          ul: [
            'لا تحفظوا المفتاح قرب الخزنة، ولا تتركوه في قفلها.',
            'لا تكتبوا على المفتاح ما يدل على أنه مفتاح خزنة.',
            'احفظوا المفتاح الاحتياطي، إن وُجد، في مكان آخر بعيد عن المفتاح الأصلي وعن الخزنة.',
            'أخبروا شخصًا تثقون به بمكان المفتاح الاحتياطي، حتى لا يضيع الوصول إلى الخزنة إن غبتم.',
          ],
        },
        { h: 'خزائن بمفتاح واحد لدينا' },
        {
          p: 'خزنة UCHIDA موديل K-ONE KEY باللون الأسود: قفل واحد بمفتاح ومقبض للسحب على لوحة من الستانلس، وفي الداخل رف ودرج سفلي بقفل. أبعادها الخارجية 46.3 × 66.5 × 51.2 سم (عرض × ارتفاع × عمق)، ووزنها 100 كجم، وتصنيف مقاومتها للحريق ساعتان، وهي صنع تايلاند، وسعرها 2,990 ريال قطري. والتوصيل مجاني داخل قطر، ولأن وزنها 100 كجم يخضع توصيلها للتقييد طبقًا للموقع الداخلي للعميل.',
        },
        {
          p: 'ولمن يريد خزنة صغيرة بمفتاح لخزانة الملابس أو غرفة الفندق، هناك خزنة UCHIDA الفندقية موديل HS-23K1 بقفل مفتاح، بأبعاد 44.4 × 24.3 × 35.2 سم ووزن 23 كجم وتصنيف حريق ساعة، وسعرها 1,150 ريال قطري.',
        },
        {
          p: 'وقبل الشراء، فكّروا فيمن سيحمل المفتاح، ومن سيحمل المفتاح الاحتياطي، وأين سيُحفظ كل منهما، فهذه الأسئلة أهم من شكل الخزنة نفسها. وإن كنتم تفضّلون المفتاح لكن تريدون طبقة أمان إضافية، فموديل K-TWO KEY بقفلين لا يُفتحان إلا معًا.',
        },
        { h: 'مفتاح واحد أم مفتاحان أم قفل دوّار؟' },
        {
          p: 'خزنة K نفسها متوفرة بثلاثة أقفال: مفتاح واحد في موديل K-ONE KEY بسعر 2,990 ريال، وقفلان لا يُفتحان إلا معًا في موديل K-TWO KEY بسعر 3,190 ريال، وقفل رقمي دوّار ومفتاح في موديل K-N/K بسعر 1,399 ريال. الأبعاد والوزن وتصنيف الحريق واحدة، والفرق في طريقة الفتح ومن يملكها.',
        },
        { h: 'لماذا يهم تصنيف الحريق مع القفل بالمفتاح؟' },
        {
          p: 'القفل يمنع فتح الخزنة، لكن الحريق خطر آخر لا يوقفه أي قفل. ولهذا فإن خزنة بمفتاح واحد ومقاومة للحريق، مثل K-ONE KEY بتصنيف ساعتين، تحمي الجوازات والعقود والنقود من السرقة ومن حرارة الحريق معًا.',
        },
        { h: 'أين تضعون الخزنة في البيت؟' },
        {
          ul: [
            'في غرفة النوم أو داخل خزانة الملابس، بعيدًا عن أعين الضيوف والعمال.',
            'على أرضية أو رف يتحمل وزنها، فوزن K-ONE KEY 100 كجم.',
            'مع مسافة كافية لفتح الباب بالكامل وسحب الدرج.',
          ],
        },
        { h: 'العناية بالقفل والمفتاح' },
        {
          ul: [
            'أديروا المفتاح بهدوء وبالاتجاه الصحيح، وإن أصبح صعب الدوران فلا تضغطوا عليه بقوة، وتواصلوا معنا.',
            'أبقوا المفتاح نظيفًا وجافًا، ولا تستعملوه لغير الخزنة.',
          ],
        },
        {
          p: 'وفي البيوت التي فيها أطفال، يفضّل بعض العملاء القفل الرقمي أو البصمة، لأن المفتاح قد يُعثر عليه. فإن اخترتم المفتاح، فاحفظوه في مكان لا يصل إليه الأطفال.',
        },
        { h: 'إذا ضاع المفتاح' },
        {
          p: 'جرّبوا المفتاح الاحتياطي أولًا. وإن لم يكن لديكم مفتاح آخر وبقيت الخزنة مقفلة، نقدّم خدمة فتح الخزائن المقفولة بعد استيفاء اشتراطات وزارة الداخلية. ولا تحاولوا فتحها بالقوة، فقد يتلف القفل والباب.',
        },
        {
          p: 'شاهدوا خزائن المفتاح في معرضنا بسوق العين على طريق سلوى بالدوحة، أو اسألونا على واتساب عن الخزنة المناسبة لما تحفظونه.',
        },
      ],
      en: [
        {
          p: 'Not everyone who buys a safe wants a code to remember or a fingerprint to enrol. Many prefer the simplest way: a key that turns and opens the door. A one-key safe is not an outdated or necessarily less secure choice; in many situations it is the right one, as long as you know when it is enough and how to protect its key.',
        },
        { h: 'The advantages of a key lock' },
        {
          ul: [
            'No battery, so the safe never stops because a battery ran out.',
            'No code to forget, or for someone else to learn by watching.',
            'Easy for everyone in the house to use, older family members included.',
            'A key lock is one of the simplest and most dependable locks, with no electronics to fail.',
          ],
        },
        { h: 'When is a one-key safe enough?' },
        {
          ul: [
            'When one person uses the safe and holds its key.',
            'At home, for passports, contracts, gold and cash.',
            'In a small shop where only the owner holds the safe key.',
            'For anyone uncomfortable with electronic locks and codes.',
          ],
        },
        { h: 'And when do you need something else?' },
        {
          ul: [
            'If several people open the safe, a keypad suits better, because the code is easy to change when staff change.',
            'If the safe should open only with two people present, choose a two-key safe that opens only with both keys together.',
            'If you open the safe many times a day, a fingerprint lock is quicker.',
          ],
        },
        { h: 'How to protect the safe key' },
        {
          ul: [
            'Do not keep the key near the safe, and never leave it in the lock.',
            'Do not mark the key in any way that shows it opens a safe.',
            'Keep any spare key somewhere else, away from the main key and from the safe.',
            'Tell someone you trust where the spare key is, so access to the safe is not lost if you are away.',
          ],
        },
        { h: 'Our one-key safes' },
        {
          p: 'The black UCHIDA K-ONE KEY: one key lock and a pull handle on a brushed steel panel, with a shelf and a lockable drawer inside. It measures 46.3 × 66.5 × 51.2 cm outside (W × H × D), weighs 100 kg, has a 2-hour fire rating, is made in Thailand, and costs QAR 2,990. Delivery within Qatar is free; at 100 kg, it is subject to restrictions depending on access at the customer’s site.',
        },
        {
          p: 'For a small key safe for a wardrobe or a hotel room, there is the UCHIDA HS-23K1 hotel safe with a key lock, 44.4 × 24.3 × 35.2 cm, 23 kg, with a 1-hour fire rating, at QAR 1,150.',
        },
        {
          p: 'Before buying, think about who will hold the key, who will hold the spare, and where each will be kept; these questions matter more than the look of the safe. If you prefer a key but want an extra layer of security, the K-TWO KEY has two locks that open only together.',
        },
        { h: 'One key, two keys or a combination dial?' },
        {
          p: 'The same K safe comes with three locks: one key on the K-ONE KEY at QAR 2,990, two locks that open only together on the K-TWO KEY at QAR 3,190, and a combination dial with a key on the K-N/K at QAR 1,399. Size, weight and fire rating are the same; the difference is how the safe opens, and who can open it.',
        },
        { h: 'Why the fire rating matters with a key lock' },
        {
          p: 'A lock stops the safe being opened, but fire is another danger that no lock stops. So a one-key safe that is also fire-resistant, like the K-ONE KEY with its 2-hour rating, protects passports, contracts and cash from theft and from the heat of a fire.',
        },
        { h: 'Where to put the safe at home' },
        {
          ul: [
            'In the bedroom or inside a wardrobe, out of sight of guests and workers.',
            'On a floor or shelf that can bear it: the K-ONE KEY weighs 100 kg.',
            'With enough room to open the door fully and pull out the drawer.',
          ],
        },
        { h: 'Caring for the lock and key' },
        {
          ul: [
            'Turn the key gently; if it becomes hard to turn, do not force it, and contact us.',
            'Keep the key clean and dry, and do not use it for anything but the safe.',
          ],
        },
        {
          p: 'In homes with children, some customers prefer a keypad or fingerprint lock, because a key can be found. If you choose a key, keep it where children cannot reach it.',
        },
        { h: 'If the key is lost' },
        {
          p: 'Try the spare key first. If you have no other key and the safe stays locked, we open locked safes once the Ministry of Interior’s requirements are met. Do not try to force it open, as that can damage the lock and the door.',
        },
        {
          p: 'See our key safes at the showroom in Souq Al Ein on Salwa Road, Doha, or ask us on WhatsApp which safe suits what you keep.',
        },
      ],
    },
    faq: {
      ar: [
        {
          q: 'هل الخزنة بمفتاح واحد آمنة؟',
          a: 'أمانها في متانة الخزنة ومقاومتها للحريق وفي حفظ مفتاحها بعيدًا عنها. فموديل K-ONE KEY مثلًا مصنّف لمقاومة الحريق لمدة ساعتين، ومفتاحه لا يحتاج إلى بطارية.',
        },
        {
          q: 'ماذا أفعل إذا ضاع مفتاح الخزنة؟',
          a: 'استعملوا المفتاح الاحتياطي إن وُجد. وإن بقيت الخزنة مقفلة، نقدّم خدمة فتح الخزائن المقفولة بعد استيفاء اشتراطات وزارة الداخلية.',
        },
      ],
      en: [
        {
          q: 'Is a one-key safe secure?',
          a: 'Its security lies in a strong body, its fire rating and keeping the key away from it. The K-ONE KEY, for example, has a 2-hour fire rating, and its key lock needs no battery.',
        },
        {
          q: 'What should I do if I lose the safe key?',
          a: 'Use the spare key if you have one. If the safe stays locked, we open locked safes once the Ministry of Interior’s requirements are met.',
        },
      ],
    },
    products: ['uchida-safe-k-one-key', 'uchida-key-hotel-safe', 'uchida-safe-k-two-key', 'uchida-safe-k-dial'],
    links: [{ article: 'two-key-safe-for-shared-use' }, { article: 'lost-all-safe-keys' }, { article: 'fingerprint-vs-keypad-vs-key-safe-lock' }, { category: 'fire-resistant-safes' }],
  },
  {
    slug: 'steel-cupboard-or-safe',
    date: '2026-12-24',
    title: {
      ar: 'دولاب حديد أم خزنة؟ الفرق بينهما ومتى تحتاجون كلًّا منهما',
      en: 'Steel Cupboard or Safe? The Difference and When You Need Each',
    },
    description: {
      ar: 'ما الفرق بين الدولاب الحديد والخزنة: البناء والقفل ومقاومة الحريق والوزن والسعر، ومتى يكفي دولاب GODREJ ومتى تحتاجون خزنة أو خزانة ملفات مقاومة للحريق.',
      en: 'Steel cupboard or safe: build, lock, fire rating, weight and price, and when a GODREJ almirah is enough or a safe or fire-resistant filing cabinet is needed.',
    },
    keywords: {
      ar: 'الفرق بين دولاب حديد وخزنة، دولاب حديد قطر، خزنة أمان، دولاب جودريج، خزانة حديد للمكتب',
      en: 'steel cupboard vs safe, steel almirah Qatar, GODREJ almirah, security safe, office steel cupboard',
    },
    body: {
      ar: [
        {
          p: 'يسألنا كثير من أصحاب المكاتب والمدارس والبيوت: هل يكفيني دولاب حديد بقفل، أم أحتاج خزنة؟ الاثنان من الحديد، والاثنان يُقفلان، لكنهما صُنعا لغرضين مختلفين. الدولاب الحديد ينظّم الملفات والأدوات والمستلزمات خلف باب متين، أما الخزنة فمصمّمة لحماية النقود والمقتنيات الثمينة والمستندات من السرقة، والمقاومة للحريق منها تحميها من الحرارة أيضًا.',
        },
        { h: 'البناء: ألواح حديد أم جسم مصمت؟' },
        {
          p: 'الدولاب الحديد مصنوع من ألواح حديد بأرفف أو أدراج، وهو خفيف نسبيًا: دولاب GODREJ ببابين موديل FHC4 يزن 45 كجم بارتفاع 183 سم. أما الخزنة فجسمها أثقل بكثير؛ خزنة UCHIDA السوداء موديل BK-265KE تزن 245 كجم مع أنها أقصر، لأن جدرانها وأبوابها مصنوعة لمقاومة الكسر، وفيها طبقة عازلة تحمي من الحريق.',
        },
        { h: 'القفل' },
        {
          p: 'في الدواليب الحديدية قفل بمفتاح، ومنها موديلات بقفل غاطس مثل LC1ES4 وFHC4، وهو كافٍ لمنع العبث اليومي. أما الخزائن فأقفالها أكثر إحكامًا: قفل رقمي، أو بصمة، أو قفل دوّار ميكانيكي، وكثير منها يجمع أكثر من قفل مع مفتاح احتياطي.',
        },
        { h: 'مقاومة الحريق' },
        {
          p: 'الدواليب الحديدية من GODREJ لدينا غير مصنّفة لمقاومة الحريق، وكذلك خزائن الملفات الحديدية العادية. فإن كانت الأوراق أصلية لا يمكن تعويضها، فالحل خزنة مقاومة للحريق بتصنيف ساعة أو ساعتين، أو خزانة ملفات مقاومة للحريق مثل UCHIDA موديل UMB4-4K أو SAKURA موديل UB4-4DLK.',
        },
        { h: 'السعر' },
        {
          p: 'الدواليب الحديدية أوفر بكثير: من 690 ريال قطري لدولاب GODREJ بباب واحد موديل LC1ES4 إلى 1,490 ريال للدولاب ببابين ومقبض. أما الخزائن فتبدأ من 1,150 ريال للخزنة الفندقية الصغيرة، وتصل إلى 27,450 ريال للخزنة ذات البابين. والفرق في السعر هو فرق في الحماية، ولذلك لا معنى للمقارنة بين السعرين إلا بعد أن تحددوا ما ستحفظونه.',
        },
        { h: 'متى يكفي الدولاب الحديد؟' },
        {
          ul: [
            'لملفات العمل اليومية والأدوات والمستلزمات المكتبية.',
            'لتنظيم المستودع وغرف المعلمين والموظفين.',
            'حين يكون الهدف الترتيب ومنع العبث، لا حماية النقود.',
          ],
        },
        { h: 'متى تحتاجون خزنة؟' },
        {
          ul: [
            'للنقود والذهب والمجوهرات والساعات.',
            'للعقود الأصلية والصكوك والمستندات الرسمية، ويُفضَّل أن تكون مقاومة للحريق.',
            'حين يمكن أن تكون السرقة أو الحريق خسارة لا تعوَّض.',
          ],
        },
        { h: 'خزانة الملفات: حل في المنتصف' },
        {
          p: 'بين الدولاب والخزنة تقع خزانة الملفات. خزائن GODREJ الحديدية بدرجين أو ثلاثة أو خمسة أدراج، بقفل علوي، وأسعارها من 590 إلى 960 ريال قطري، تناسب ملفات العمل اليومية وتحفظها مرتبة. أما خزائن الملفات المقاومة للحريق بأربعة أدراج من UCHIDA وSAKURA فأسعارها من 6,000 إلى 7,099 ريال، وأوزانها بين 320 و400 كجم، وهي للسجلات والأرشيف الذي لا يمكن تعويضه.',
        },
        { h: 'الأبواب الزجاجية: للعرض لا للحماية' },
        {
          p: 'دولاب GODREJ بأبواب زجاجية موديل FHC4 FG SWD يناسب المكتبات وعرض الملفات والكتب والدروع، لكنه للعرض والتنظيم. أما ما تريدون إخفاءه وحمايته فمكانه خلف باب فولاذي مصمت.',
        },
        { h: 'خزنة صغيرة داخل الدولاب' },
        {
          p: 'يجمع بعض العملاء الترتيب والحماية معًا: دولاب حديد للملفات والمستلزمات، وفي داخله خزنة صغيرة للنقود والمفاتيح المهمة، مثل خزنة UCHIDA موديل HS-23KE بعرض 44.4 سم ووزن 29 كجم. قيسوا الرف من الداخل قبل الطلب، وتأكدوا أنه يتحمل وزن الخزنة.',
        },
        { h: 'وماذا عن اللوكرات؟' },
        {
          p: 'اللوكر ليس دولابًا صغيرًا: كل خانة فيه بقفل مستقل لشخص واحد. لوكرات GODREJ من باب واحد إلى ستة أبواب بأسعار من 540 إلى 749 ريال قطري، وهي الحل حين يحتاج كل موظف أو طالب إلى مكان خاص به، بينما يبقى الدولاب للأغراض المشتركة.',
        },
        { h: 'أخطاء شائعة' },
        {
          ul: [
            'حفظ نقود المحل أو المكتب في درج الدولاب الحديد بدل خزنة.',
            'وضع العقود والصكوك الأصلية في خزانة ملفات غير مقاومة للحريق.',
            'ترك مفتاح الدولاب أو الخزنة فوقه أو في درج قريب منه.',
            'شراء خزنة كبيرة لحفظ ملفات يومية يكفيها دولاب أو خزانة ملفات.',
          ],
        },
        { h: 'الحل الذي تختاره أغلب المكاتب' },
        {
          p: 'أغلب المكاتب والمدارس لا تختار بينهما، بل تجمع الاثنين: دواليب حديد وخزائن ملفات للعمل اليومي، وخزنة واحدة مقاومة للحريق للنقود والأوراق الأصلية. ولحفظ أغراض الموظفين الشخصية هناك اللوكرات الحديدية بخانات مستقلة.',
        },
        { h: 'اطلبوا الحل المناسب' },
        {
          p: 'أخبرونا بما ستحفظونه وبعدد الموظفين والمكاتب، ونرشّح لكم المزيج المناسب من الدواليب والخزائن وخزائن الملفات في عرض سعر واحد، مع توصيل مجاني داخل قطر. أو زورونا في معرضنا بسوق العين على طريق سلوى، حيث تُعرض الدواليب والخزائن وخزائن الملفات جنبًا إلى جنب، لتشاهدوا الفرق بأنفسكم.',
        },
      ],
      en: [
        {
          p: 'Many office, school and home owners ask us: is a lockable steel cupboard enough, or do I need a safe? Both are steel and both lock, but they are made for different jobs. A steel cupboard organises files, tools and supplies behind a sturdy door; a safe is designed to protect cash, valuables and documents from theft, and a fire-resistant safe protects them from heat as well.',
        },
        { h: 'The build: steel panels or a solid body?' },
        {
          p: 'A steel cupboard is made of steel panels with shelves or drawers, and is relatively light: the GODREJ FHC4 double-door cupboard weighs 45 kg and stands 183 cm high. A safe is far heavier; the black UCHIDA BK-265KE weighs 245 kg although it is shorter, because its walls and door are built to resist forcing, with an insulating layer against fire.',
        },
        { h: 'The lock' },
        {
          p: 'Steel cupboards have a key lock, some models a recessed one, such as the LC1ES4 and FHC4, which is enough to stop everyday tampering. Safes have much more secure locks: a digital keypad, a fingerprint reader or a mechanical combination dial, and many combine more than one lock with a backup key.',
        },
        { h: 'Fire resistance' },
        {
          p: 'Our GODREJ steel cupboards are not fire rated, and neither are standard steel filing cabinets. If the papers are originals that cannot be replaced, the answer is a fire-resistant safe rated for one or two hours, or a fire-resistant filing cabinet such as the UCHIDA UMB4-4K or the SAKURA UB4-4DLK.',
        },
        { h: 'Price' },
        {
          p: 'Steel cupboards cost far less: from QAR 690 for the single-door GODREJ LC1ES4 to QAR 1,490 for the double-door model with a handle. Safes start at QAR 1,150 for a small hotel safe and reach QAR 27,450 for the double-door safe. The difference in price is a difference in protection.',
        },
        { h: 'When a steel cupboard is enough' },
        {
          ul: [
            'For everyday work files, tools and office supplies.',
            'For organising store rooms and staff or teachers’ rooms.',
            'When the aim is order and stopping tampering, not protecting cash.',
          ],
        },
        { h: 'When you need a safe' },
        {
          ul: [
            'For cash, gold, jewellery and watches.',
            'For original contracts, title deeds and official documents, ideally in a fire-resistant safe.',
            'When theft or fire would be a loss that cannot be made good.',
          ],
        },
        { h: 'The filing cabinet: the middle ground' },
        {
          p: 'Between the cupboard and the safe sits the filing cabinet. GODREJ steel filing cabinets with two, three or five drawers and a top lock, from QAR 590 to QAR 960, keep daily work files in order. The four-drawer fire-resistant filing cabinets from UCHIDA and SAKURA, from QAR 6,000 to QAR 7,099 and weighing 320 to 400 kg, are for records and archives that cannot be replaced.',
        },
        { h: 'Glass doors: for display, not protection' },
        {
          p: 'The GODREJ FHC4 FG SWD with glass doors suits libraries and displaying files, books and awards, but it is for display and order. What you want hidden and protected belongs behind a solid steel door.',
        },
        { h: 'A small safe inside the cupboard' },
        {
          p: 'Some customers combine order and protection: a steel cupboard for files and supplies, with a small safe inside it for cash and important keys, such as the UCHIDA HS-23KE, 44.4 cm wide and 29 kg. Measure the shelf inside before ordering, and make sure it can bear the safe’s weight.',
        },
        { h: 'And lockers?' },
        {
          p: 'A locker is not a small cupboard: each compartment has its own lock for one person. GODREJ lockers with one to six doors cost QAR 540 to QAR 749, and are the answer when every employee or student needs a place of their own, while the cupboard stays for shared things.',
        },
        { h: 'Common mistakes' },
        {
          ul: [
            'Keeping shop or office cash in a steel cupboard drawer instead of a safe.',
            'Putting original contracts and deeds in a filing cabinet that is not fire-resistant.',
            'Leaving the cupboard or safe key on top of it or in a drawer nearby.',
            'Buying a large safe for daily files that a cupboard or filing cabinet would hold.',
          ],
        },
        { h: 'What most offices choose' },
        {
          p: 'Most offices and schools do not choose between them; they use both: steel cupboards and filing cabinets for daily work, and one fire-resistant safe for cash and original papers. For staff belongings there are steel lockers with separate compartments. Many of our customers from India and Pakistan know the GODREJ steel cupboard as an almirah; it is the same product.',
        },
        { h: 'Ask for the right mix' },
        {
          p: 'Tell us what you will store and how many staff and offices you have, and we will recommend the right mix of cupboards, safes and filing cabinets in one quotation, with free delivery within Qatar. Or visit our showroom in Souq Al Ein to see the difference for yourself.',
        },
      ],
    },
    faq: {
      ar: [
        {
          q: 'هل الدولاب الحديد مقاوم للحريق؟',
          a: 'الدواليب الحديدية من GODREJ لدينا غير مصنّفة لمقاومة الحريق. للحماية من الحريق اختاروا خزنة أو خزانة ملفات مقاومة للحريق.',
        },
        {
          q: 'هل الدولاب الحديد يُقفل؟',
          a: 'نعم، بقفل بمفتاح، ومنها موديلات بقفل غاطس مثل LC1ES4 وFHC4.',
        },
      ],
      en: [
        {
          q: 'Is a steel cupboard fire-resistant?',
          a: 'Our GODREJ steel cupboards are not fire rated. For protection from fire, choose a fire-resistant safe or filing cabinet.',
        },
        {
          q: 'Does a steel cupboard lock?',
          a: 'Yes, with a key lock; some models, such as the LC1ES4 and FHC4, have a recessed lock.',
        },
      ],
    },
    products: ['godrej-two-door-steel-cupboard', 'godrej-single-door-steel-cupboard', 'uchida-black-digital-safe', 'uchida-fire-resistant-records-cabinet'],
    links: [{ category: 'steel-cupboards' }, { category: 'fire-resistant-safes' }, { category: 'filing-cabinets' }, { page: 'request-quote' }],
  },
  {
    slug: 'hotel-safes-for-rooms-and-serviced-apartments',
    date: '2027-01-01',
    title: {
      ar: 'خزائن الفنادق: كيف تجهّزون غرف الفندق والشقق الفندقية بالخزنة المناسبة؟',
      en: 'Hotel Safes: How to Equip Hotel Rooms and Serviced Apartments with the Right Safe',
    },
    seoTitle: {
      ar: 'خزائن الفنادق: الخزنة المناسبة لغرف الفندق والشقق الفندقية',
      en: 'Hotel Safes: The Right Safe for Rooms and Serviced Apartments',
    },
    description: {
      ar: 'دليل اختيار خزائن الغرف للفنادق والشقق الفندقية وسكن الموظفين في قطر: القفل الرقمي أم المفتاح، والمقاس، ومكان التركيب، وتجهيز مبنى كامل بالكميات.',
      en: 'In-room safes for hotels, serviced apartments and staff housing in Qatar: digital or key lock, size, where to fit them, and equipping a whole building.',
    },
    keywords: {
      ar: 'خزائن فندقية، خزنة فندق، خزنة غرف الفنادق، خزائن الشقق الفندقية في قطر',
      en: 'hotel safes Qatar, in-room safe, hotel room safe, serviced apartment safe',
    },
    body: {
      ar: [
        {
          p: 'خزنة الغرفة من أول ما يبحث عنه النزيل بعد أن يضع حقيبته: مكان صغير آمن لجواز السفر والنقود والهاتف والمجوهرات. وغيابها، أو صعوبة استخدامها، من الأشياء التي يذكرها النزلاء في تقييماتهم. لهذا يستحق اختيار خزائن الغرف تفكيرًا مسبقًا قبل تجهيز الفندق أو المبنى.',
        },
        {
          h: 'قفل رقمي أم قفل بمفتاح؟',
        },
        {
          p: 'في الفنادق يفضَّل غالبًا القفل الرقمي: يضبط النزيل رقمه الخاص عند الوصول، فلا يحتاج الفندق إلى تسليم مفاتيح واستلامها. خزائن SAKURA الفندقية لدينا تأتي بلوحة أرقام وشاشة ومقبض دوّار، والقفل حاصل على شهادة CE.',
        },
        {
          p: 'أما القفل بالمفتاح فمناسب لسكن الموظفين والشقق المؤجرة لمدد طويلة، حيث يستلم الساكن المفتاح مع مفتاح الشقة. خزائن UCHIDA الفندقية بالمفتاح بسيطة يُعتمد عليها، وتتوفر بلونين: الأسود والعاجي.',
        },
        {
          h: 'المقاس ومكان التركيب',
        },
        {
          ul: [
            'قيسوا الرف أو الدرج داخل خزانة الملابس قبل الطلب، واتركوا مسافة لفتح الباب بالكامل.',
            'اختاروا مقاسًا يتسع لجهاز لابتوب صغير إن كان نزلاؤكم من رجال الأعمال.',
            'ثبّتوا الخزنة في الرف أو الجدار حتى لا يمكن حملها.',
            'ضعوها على ارتفاع مريح يرى فيه النزيل لوحة الأرقام دون أن ينحني كثيرًا.',
          ],
        },
        {
          h: 'لون الخزنة وأثاث الغرفة',
        },
        {
          p: 'الخزنة جزء من الغرفة التي يراها النزيل كل يوم. اللون العاجي ينسجم مع الخزائن الخشبية الفاتحة، والأسود مع الأثاث الداكن، والفضي مع التصاميم العصرية.',
        },
        {
          h: 'تجهيز فندق أو مبنى كامل',
        },
        {
          p: 'أرسلوا لنا عدد الغرف ومقاس الرف المخصص للخزنة، ونجهّز لكم عرض سعر للكميات مع التوصيل المجاني داخل قطر. ويمكنكم زيارة معرضنا في سوق العين على طريق سلوى لتجربة القفل قبل الطلب.',
        },
      ],
      en: [
        {
          p: 'The in-room safe is one of the first things guests look for after putting down their bags: a small, secure place for passports, cash, phones and jewellery. A missing or awkward safe is the kind of detail guests mention in reviews, so choosing room safes deserves some thought before you equip a hotel or a building.',
        },
        {
          h: 'Digital lock or key lock?',
        },
        {
          p: 'Hotels usually prefer a digital lock: guests set their own code on arrival, so the hotel never has to hand out and collect keys. Our SAKURA hotel safes have a keypad, a display and a turning knob, and the lock carries CE approval.',
        },
        {
          p: 'A key lock suits staff housing and long-let apartments, where residents receive the safe key with the flat key. Our key-locked UCHIDA hotel safes are simple and dependable, in black or ivory.',
        },
        {
          h: 'Size and placement',
        },
        {
          ul: [
            'Measure the shelf or drawer inside the wardrobe before ordering, and leave room for the door to open fully.',
            'Choose a size that takes a small laptop if many of your guests travel on business.',
            'Anchor the safe to the shelf or wall so it cannot be carried off.',
            'Fit it at a comfortable height where guests can see the keypad without bending low.',
          ],
        },
        {
          h: 'Colour and furniture',
        },
        {
          p: 'The safe is part of a room guests see every day. Ivory blends with light wooden wardrobes, black with dark furniture, and silver with modern interiors.',
        },
        {
          h: 'Equipping a whole hotel or building',
        },
        {
          p: 'Send us the number of rooms and the size of the shelf set aside for the safe, and we will prepare a quotation for the quantity, with free delivery across Qatar. You are also welcome at our Souq Al Ein showroom on Salwa Road to try the locks before you order.',
        },
      ],
    },
    products: [
      'sakura-digital-hotel-safe',
      'sakura-compact-digital-hotel-safe',
      'uchida-key-hotel-safe',
    ],
    links: [
      {
        category: 'hotel-safes',
      },
      {
        category: 'key-cabinets',
      },
      {
        page: 'request-quote',
      },
    ],
  },
  {
    slug: 'how-a-deposit-safe-works',
    date: '2027-01-11',
    title: {
      ar: 'خزنة الإيداع: كيف تحمون إيراد اليوم دون أن يعرف الموظفون الرقم السري؟',
      en: 'Deposit Safes: How to Protect the Day’s Takings Without Sharing the Code',
    },
    seoTitle: {
      ar: 'خزنة الإيداع: احموا إيراد اليوم دون مشاركة الرقم السري',
      en: 'Deposit Safes: Protect the Day’s Takings Without Sharing the Code',
    },
    description: {
      ar: 'كيف تعمل خزنة الإيداع والإيداع الليلي، ولماذا تناسب المحلات والمطاعم ومحطات الوقود والفروع في قطر، وكيف تنظّمون الإيداع بين الورديات.',
      en: 'How deposit and night deposit safes work, why they suit shops, restaurants, fuel stations and branches in Qatar, and how to organise drops between shifts.',
    },
    keywords: {
      ar: 'خزنة إيداع، خزنة إيداع ليلي، خزنة للمطاعم، خزنة لمحطات الوقود في قطر',
      en: 'deposit safe Qatar, night deposit safe, drop safe, safe for restaurants',
    },
    body: {
      ar: [
        {
          p: 'في كثير من المحلات يستلم الكاشير النقود طوال اليوم، ثم تبقى في الدرج حتى يأتي صاحب العمل أو المدير. وكلما زاد المبلغ في الدرج زاد الخطر. والحل التقليدي، إعطاء الرقم السري للخزنة لكل موظف، يخلق مشكلة أكبر. هنا تأتي خزنة الإيداع.',
        },
        {
          h: 'كيف تعمل؟',
        },
        {
          p: 'لخزنة الإيداع جزءان: درج إيداع في الأعلى يستطيع الموظف فتحه ووضع النقود أو الظرف فيه، وجسم الخزنة المقفل في الأسفل. عند إغلاق الدرج تسقط النقود إلى الداخل، ولا يمكن إخراجها من الدرج نفسه. أما الباب الرئيسي فلا يفتحه إلا صاحب الرقم السري أو المفتاح.',
        },
        {
          h: 'لمن تناسب؟',
        },
        {
          ul: [
            'المطاعم والمقاهي التي تعمل بورديات متتالية.',
            'محطات الوقود والسوبرماركت والبقالات.',
            'الصيدليات والمحلات التي تفتح إلى ساعات متأخرة.',
            'فروع الشركات التي تجمع النقود يوميًا قبل إيداعها في البنك.',
          ],
        },
        {
          h: 'نصائح لتنظيم الإيداع',
        },
        {
          ul: [
            'حدّدوا مبلغًا أقصى في درج الكاشير، وما زاد عنه يُودع فورًا.',
            'ضعوا كل إيداع في ظرف مكتوب عليه التاريخ والوردية والمبلغ واسم الموظف.',
            'ثبّتوا الخزنة في الأرض أو داخل خزانة حتى لا يمكن حملها.',
            'اجعلوا الرقم السري للباب الرئيسي عند شخص أو شخصين فقط، وغيّروه عند تغيّر الموظفين المسؤولين.',
          ],
        },
        {
          h: 'خزائن الإيداع لدينا',
        },
        {
          p: 'نوفّر خزائن إيداع من UCHIDA، منها خزنة بدرج إيداع علوي وقفل بمفتاح، وخزنة الإيداع الليلي بدرج يُسحب للخارج ولوحة أرقام رقمية ومفتاح على الباب الرئيسي. أخبرونا بطبيعة عملكم وعدد الورديات، ونرشّح لكم الأنسب.',
        },
      ],
      en: [
        {
          p: 'In many shops the cashier takes cash all day, and it stays in the till until the owner or manager arrives. The more money in the till, the bigger the risk. The usual workaround, giving every employee the safe code, creates a bigger problem. This is what a deposit safe is for.',
        },
        {
          h: 'How does it work?',
        },
        {
          p: 'A deposit safe has two parts: a drop drawer on top that staff can open to put in cash or an envelope, and the locked body of the safe below. When the drawer closes, the cash falls inside and cannot be taken back out through the drawer. The main door opens only for whoever holds the code or the key.',
        },
        {
          h: 'Who is it for?',
        },
        {
          ul: [
            'Restaurants and cafés that run back-to-back shifts.',
            'Fuel stations, supermarkets and grocery stores.',
            'Pharmacies and shops that open late.',
            'Company branches that collect cash daily before banking it.',
          ],
        },
        {
          h: 'Tips for organising deposits',
        },
        {
          ul: [
            'Set a maximum amount for the till, and drop anything above it straight away.',
            'Put each drop in an envelope marked with the date, shift, amount and employee’s name.',
            'Anchor the safe to the floor or inside a cabinet so it cannot be carried off.',
            'Keep the main door code with one or two people only, and change it when the people in charge change.',
          ],
        },
        {
          h: 'Our deposit safes',
        },
        {
          p: 'We carry UCHIDA deposit safes, including one with a top drop drawer and a key lock, and a night deposit safe with a pull-out drawer and a digital keypad and key on the main door. Tell us about your business and how many shifts you run, and we will recommend the right one.',
        },
      ],
    },
    products: ['uchida-deposit-safe', 'uchida-night-deposit-safe', 'bsm-auto-cash-box'],
    links: [
      {
        category: 'deposit-safes',
      },
      {
        article: 'cash-safe-for-shops-and-offices',
      },
      {
        category: 'cash-boxes',
      },
    ],
  },
  {
    slug: 'safes-and-lockers-by-sector',
    date: '2027-01-16',
    title: {
      ar: 'خزائن ولوكرات حسب القطاع: ماذا تحتاج المدارس والمستشفيات والبنوك والمطاعم في قطر؟',
      en: 'Safes and Lockers by Sector: What Schools, Hospitals, Banks and Restaurants in Qatar Need',
    },
    seoTitle: {
      ar: 'خزائن ولوكرات حسب القطاع: المدارس والمستشفيات والبنوك في قطر',
      en: 'Safes and Lockers by Sector: Schools, Hospitals, Banks in Qatar',
    },
    description: {
      ar: 'دليل توريد الخزائن واللوكرات للمؤسسات في قطر: ما يناسب المدارس والمستشفيات والبنوك والمطاعم والفنادق والمصانع ومعارض السيارات، وكيف تحسبون الكميات.',
      en: 'A guide to supplying safes and lockers to organisations in Qatar: what suits schools, hospitals, banks, restaurants, hotels, factories and car showrooms.',
    },
    keywords: {
      ar: 'توريد خزائن مدارس، توريد خزائن مستشفيات، توريد خزائن البنوك، خزائن المطاعم، لوكرات سكن العمال، خزائن معارض السيارات',
      en: 'lockers and cabinets for schools qatar, safes for hospitals, bank safe supplier qatar, restaurant safes, labour camp lockers, car showroom key cabinet',
    },
    body: {
      ar: [
        {
          p: 'حين تجهّز مؤسسة مقرًّا جديدًا أو فرعًا إضافيًا، تكون الخزائن واللوكرات جزءًا من قائمة طويلة، وكثيرًا ما تُشترى متأخرة أو بغير المقاس المناسب. ولكل قطاع احتياجاته: المدرسة تحتاج لوكرات قبل أي شيء، والبنك يحتاج خزائن مقاومة للحريق، والمطعم يحتاج خزنة إيداع. في هذا الدليل نجمع ما يناسب كل قطاع من تشكيلتنا، لتبدؤوا بقائمة صحيحة.',
        },
        { h: 'المدارس والجامعات' },
        {
          p: 'اللوكرات الحديدية أول ما تحتاجه المدارس للطلاب والمعلمين: لوكرات GODREJ من باب واحد إلى ستة أبواب بالمقاس الخارجي نفسه، فتُصفّ أعمدة مختلفة جنبًا إلى جنب. وللسجلات وملفات الطلاب خزائن ملفات حديدية بدرجين أو ثلاثة أو خمسة أدراج، ولأوراق الامتحانات والشهادات الأصلية خزانة ملفات أو خزنة مقاومة للحريق.',
        },
        { h: 'المستشفيات والعيادات' },
        {
          p: 'لوكرات لغرف الموظفين والطاقم، وخزائن ملفات لسجلات المرضى، ودواليب حديد للمستلزمات. وفي الاستقبال صندوق نقود بقفل للمبالغ اليومية، أو خزنة صغيرة بقفل رقمي حين تتشارك المناوبات الخزنة نفسها.',
        },
        {
          p: 'وفي الصيدليات يكفي غالبًا صندوق نقود بقفل للكاشير، مع خزانة ملفات للفواتير والأوراق.',
        },
        { h: 'البنوك ومحلات الصرافة والذهب' },
        {
          p: 'هنا تكون الحماية من السرقة والحريق معًا أولوية: خزائن مقاومة للحريق بتصنيف ساعتين، منها خزنة UCHIDA ببابين موديل E-526 بوزن 550 كجم، وخزنة UCHIDA بارتفاع كامل موديل UBO-335E، وخزنة SAKURA متعددة الأقفال موديل EFI703 بالبصمة والأرقام والمفتاح. ولإيداعات اليوم خزائن الإيداع التي لا تُفتح عند الإيداع.',
        },
        { h: 'المطاعم والسوبرماركت ومحطات الوقود' },
        {
          p: 'النقود تُستلم طوال اليوم، ولا ينبغي أن يعرف كل موظف الرقم السري. خزنة الإيداع UCHIDA موديل PB-ND15 بتصنيف حريق ساعتين، أو خزنة الإيداع الليلي موديل UFLC-360E بدرج يُسحب للخارج، يودع فيهما الكاشير الإيراد دون فتح الخزنة. وصناديق النقود من UCHIDA للكاشير ونقل النقود.',
        },
        { h: 'الفنادق والشقق الفندقية والمجمعات السكنية' },
        {
          p: 'خزائن فندقية للغرف: SAKURA بقفل رقمي وشاشة حاصلة على شهادة CE يضع فيها النزيل رمزه الخاص، أو UCHIDA بقفل مفتاح. ولإدارة المفاتيح خزائن مفاتيح تُعلّق على الجدار بخطافات مرقّمة وميداليات ملوّنة، لـ 60 أو 100 مفتاح.',
        },
        { h: 'الوزارات والجهات الحكومية والسفارات' },
        {
          p: 'الأرشيف الرسمي يحتاج خزائن سجلات مقاومة للحريق: UCHIDA موديل UMB4-4K بأربعة أدراج وتصنيف ساعتين، وSAKURA موديل UB4-4DLK بقفل رقمي. وللوثائق والنقد خزائن مقاومة للحريق بأحجام مختلفة، وللمكاتب دواليب حديد بباب أو بابين أو بأبواب زجاجية.',
        },
        { h: 'المصانع والمستودعات وسكن العمال' },
        {
          p: 'لوكرات حديد لكل عامل، ودواليب حديد للأدوات والمستلزمات، وخزائن مفاتيح للمعدات والمركبات. وفي الأماكن الرطبة اهتموا بتهوية المكان وبعدم ترك أغراض مبللة داخل اللوكرات حتى لا يصدأ الحديد.',
        },
        { h: 'معارض السيارات وشركات التأجير' },
        {
          p: 'خزانة مفاتيح UCHIDA لـ 60 مفتاحًا أو 100 مفتاح، تُقفل بمفتاح، ويمكن تعليق أكثر من خزانة جنبًا إلى جنب كلما زاد عدد السيارات. وللإيرادات اليومية خزنة نقود بقفل رقمي ومفتاح احتياطي.',
        },
        { h: 'الأندية الرياضية' },
        {
          p: 'لوكرات لغرف تبديل الملابس، يُختار عدد أبوابها حسب ما يحفظه كل مشترك: باب واحد لتعليق الملابس، أو ستة أبواب للهواتف والمحافظ.',
        },
        { h: 'مكاتب المحاماة والمحاسبة' },
        {
          p: 'العقود الأصلية والوكالات وملفات العملاء أوراق لا تعوَّض، فتحتاج خزانة ملفات أو خزنة مقاومة للحريق، مع دواليب حديد للملفات الجارية. ولأن أكثر من موظف يفتح الخزنة، فالقفل الرقمي مناسب لأنه يسمح بتغيير الرقم السري عند تغيّر الموظفين.',
        },
        { h: 'قبل الطلب: معلومات تساعدنا' },
        {
          ul: [
            'نوع النشاط وعدد الفروع ومواقعها.',
            'ما سيُحفظ في كل خزنة أو خزانة: نقود، أوراق أصلية، ملفات يومية، أغراض شخصية.',
            'الطوابق والمصاعد وعرض الأبواب في كل موقع.',
            'موعد التشغيل المطلوب، لترتيب التوصيل قبله.',
            'هل تحتاجون خزائن مقاومة للحريق، وما مدة الحماية المطلوبة: ساعة أم ساعتان.',
            'الألوان المطلوبة للوكرات والدواليب إن كانت مهمة لتصميم المكان.',
          ],
        },
        { h: 'كيف تحسبون الكميات؟' },
        {
          ul: [
            'اللوكرات: عدد الأشخاص في أكثر الورديات ازدحامًا، ثم عدد الأبواب الذي يحتاجه كل شخص.',
            'خزائن الملفات: حجم الأرشيف اليوم مع زيادة السنوات القادمة.',
            'الخزائن: ما يُحفظ في كل فرع أو مكتب، والأوراق التي لا يمكن تعويضها.',
            'المواقع: عدد الفروع والطوابق والمداخل، لتجهيز التوصيل.',
          ],
        },
        { h: 'عرض سعر واحد للمؤسسة كلها' },
        {
          p: 'نتعامل مع الوزارات والهيئات الخاصة والبنوك والشركات، ووضع أكثر من 1000 عميل ثقتهم بنا. أرسلوا لنا القائمة، ونرشّح لكم الموديلات المناسبة ونجهّز عرض سعر واحدًا يجمع الخزائن واللوكرات والدواليب وخزائن الملفات والمفاتيح. والتوصيل مجاني داخل قطر، والخزائن التي يزيد وزنها على 50 كجم يخضع توصيلها للتقييد طبقًا للموقع الداخلي للعميل.',
        },
      ],
      en: [
        {
          p: 'When an organisation fits out new premises or another branch, safes and lockers are part of a long list, and are often bought late or in the wrong size. Each sector has its own needs: a school needs lockers before anything else, a bank needs fire-resistant safes, a restaurant needs a deposit safe. This guide gathers what suits each sector from our range, so you start with the right list.',
        },
        { h: 'Schools and universities' },
        {
          p: 'Steel lockers come first for students and teachers: GODREJ lockers with one to six doors in the same outside size, so different columns line up side by side. For records and student files there are steel filing cabinets with two, three or five drawers, and for exam papers and original certificates a fire-resistant filing cabinet or safe.',
        },
        { h: 'Hospitals and clinics' },
        {
          p: 'Lockers for staff rooms, filing cabinets for patient records, and steel cupboards for supplies. At reception, a lockable cash box for daily takings, or a small safe with a digital lock when several shifts share it.',
        },
        {
          p: 'In pharmacies, a lockable cash box at the till is usually enough, with a filing cabinet for invoices and papers.',
        },
        { h: 'Banks, exchange houses and gold shops' },
        {
          p: 'Here protection from theft and fire together comes first: 2-hour fire-resistant safes, including the 550 kg UCHIDA E-526 double-door safe, the full-height UCHIDA UBO-335E and the SAKURA EFI703 multi-lock safe with fingerprint, keypad and key. For the day’s deposits there are deposit safes that never open to take a deposit.',
        },
        { h: 'Restaurants, supermarkets and fuel stations' },
        {
          p: 'Cash comes in all day, and not every member of staff should know the code. The UCHIDA PB-ND15 deposit safe with a 2-hour fire rating, or the UFLC-360E night deposit safe with a pull-out drawer, let the cashier drop takings without opening the safe. UCHIDA cash boxes serve the till and carrying cash.',
        },
        { h: 'Hotels, serviced apartments and compounds' },
        {
          p: 'In-room hotel safes: SAKURA with a CE-approved digital lock and display on which each guest sets a code, or UCHIDA with a key lock. For managing keys, wall-mounted key cabinets with numbered hooks and colour tags, for 60 or 100 keys.',
        },
        { h: 'Ministries, government bodies and embassies' },
        {
          p: 'Official archives need fire-resistant records cabinets: the four-drawer UCHIDA UMB4-4K with a 2-hour rating and the SAKURA UB4-4DLK with a digital lock. For documents and cash there are fire-resistant safes in several sizes, and for offices steel cupboards with one, two or glass doors.',
        },
        { h: 'Factories, warehouses and labour accommodation' },
        {
          p: 'Steel lockers for every worker, steel cupboards for tools and supplies, and key cabinets for equipment and vehicles. In humid places keep the room ventilated and never leave wet things inside the lockers, so the steel does not rust.',
        },
        { h: 'Car showrooms and rental companies' },
        {
          p: 'UCHIDA key cabinets for 60 or 100 keys with a key lock; several can hang side by side as the fleet grows. For daily takings, a cash safe with a digital lock and backup key.',
        },
        { h: 'Gyms and sports clubs' },
        {
          p: 'Lockers for changing rooms, with the number of doors chosen by what each member keeps: one door for hanging clothes, or six doors for phones and wallets.',
        },
        { h: 'Law firms and accountants' },
        {
          p: 'Original contracts, powers of attorney and client files cannot be replaced, so they need a fire-resistant filing cabinet or safe, with steel cupboards for current files. Because several staff open the safe, a digital lock suits it: the code can be changed when staff change.',
        },
        { h: 'Before ordering: information that helps us' },
        {
          ul: [
            'Your type of business and the number and locations of your branches.',
            'What each safe or cabinet will hold: cash, original papers, daily files or personal belongings.',
            'Floors, lifts and door widths at each site.',
            'When you need everything in place, so delivery is arranged before then.',
            'Whether you need fire-resistant safes, and for how long: one hour or two.',
            'The colours you want for lockers and cupboards, if they matter to the design of the space.',
          ],
        },
        { h: 'How to work out quantities' },
        {
          ul: [
            'Lockers: the number of people on the busiest shift, then the doors each person needs.',
            'Filing cabinets: today’s archive plus the growth of the coming years.',
            'Safes: what each branch or office keeps, and the papers that cannot be replaced.',
            'Sites: the number of branches, floors and entrances, to plan delivery.',
          ],
        },
        { h: 'One quotation for the whole organisation' },
        {
          p: 'We work with ministries, private bodies, banks and companies, and more than 1,000 clients have put their trust in us. Send us your list, and we will recommend suitable models and prepare one quotation covering safes, lockers, cupboards, filing cabinets and key cabinets. Delivery within Qatar is free; for safes over 50 kg it is subject to restrictions depending on access at the customer’s site.',
        },
      ],
    },
    faq: {
      ar: [
        {
          q: 'هل تجهزون عرض سعر واحدًا لعدة أنواع ومواقع؟',
          a: 'نعم، نجهّز عرض سعر واحدًا يجمع كل الأنواع والكميات لكل الفروع.',
        },
        {
          q: 'هل تناسب اللوكرات الحديدية سكن العمال؟',
          a: 'نعم، لوكرات GODREJ من باب واحد إلى ستة أبواب تناسب سكن العمال والمصانع، مع الاهتمام بتهوية المكان لتجنّب الصدأ.',
        },
      ],
      en: [
        {
          q: 'Can you prepare one quotation for several types and sites?',
          a: 'Yes, we prepare one quotation covering every type and quantity for all your branches.',
        },
        {
          q: 'Do steel lockers suit labour accommodation?',
          a: 'Yes, GODREJ lockers with one to six doors suit labour accommodation and factories; keep the room ventilated to avoid rust.',
        },
      ],
    },
    products: ['godrej-six-door-steel-locker', 'uchida-deposit-safe', 'uchida-double-door-safe', 'uchida-tall-key-cabinet'],
    links: [{ category: 'steel-lockers' }, { category: 'deposit-safes' }, { category: 'hotel-safes' }, { page: 'request-quote' }],
  },
  {
    slug: 'organising-keys-with-a-key-cabinet',
    date: '2027-01-21',
    title: {
      ar: 'خزانة المفاتيح: كيف تنظّمون مفاتيح المبنى أو الفندق أو معرض السيارات؟',
      en: 'Key Cabinets: How to Organise the Keys of a Building, Hotel or Car Showroom',
    },
    seoTitle: {
      ar: 'خزانة المفاتيح: تنظيم مفاتيح المبنى أو الفندق أو معرض السيارات',
      en: 'Key Cabinets: Organising Keys for a Building, Hotel or Showroom',
    },
    description: {
      ar: 'كيف تختارون خزانة المفاتيح المناسبة لعدد مفاتيحكم، وكيف ترقّمونها وتصنّفونها بالألوان، ومن يحتفظ بمفتاح الخزانة، مع نصائح لتسجيل استلام المفاتيح.',
      en: 'How to choose a key cabinet for the number of keys you hold, number and colour-code them, decide who keeps the cabinet key, and log who takes which key.',
    },
    keywords: {
      ar: 'خزانة مفاتيح، صندوق مفاتيح، خزانة مفاتيح للفنادق، تنظيم المفاتيح في قطر',
      en: 'key cabinet Qatar, key box, key cabinet for hotels, key management',
    },
    body: {
      ar: [
        {
          p: 'في المجمعات السكنية والفنادق والشركات ومعارض السيارات، تتراكم المفاتيح بسرعة: مفاتيح الشقق والمكاتب والمخازن والسيارات وغرف الكهرباء. وحين تكون معلّقة على لوحة مفتوحة أو في درج، يضيع الوقت في البحث عنها، ويصعب معرفة من أخذ مفتاحًا ولم يُعده.',
        },
        {
          h: 'ما الذي تقدمه خزانة المفاتيح؟',
        },
        {
          p: 'خزانة المفاتيح تمنح كل مفتاح خطافًا مرقّمًا في مكان ثابت، وتُقفل بمفتاح حتى لا يصل إليها إلا المسؤول. فيعرف المسؤول بنظرة واحدة أي خطاف فارغ، وبالتالي أي مفتاح خارج الخزانة.',
        },
        {
          h: 'كم خطافًا تحتاجون؟',
        },
        {
          p: 'عدّوا المفاتيح الموجودة اليوم وأضيفوا ما يقارب الربع للتوسع المستقبلي. لدينا خزانة UCHIDA صغيرة بمقبض للحمل، وخزانة UCHIDA طويلة ونحيفة بصفوف أكثر من الخطافات للأماكن التي تكثر فيها المفاتيح.',
        },
        {
          h: 'نظام بسيط للترقيم والألوان',
        },
        {
          ul: [
            'خصّصوا لونًا لكل فئة: الأصفر للشقق مثلًا والأزرق للمكاتب أو السيارات.',
            'اكتبوا على الميدالية رقم الخطاف فقط، لا رقم الشقة أو اسم المكان، حتى لا يفيد المفتاح من يجده.',
            'احتفظوا بقائمة تربط رقم الخطاف بالمكان، في مكان منفصل عن الخزانة.',
            'علّقوا المفاتيح الاحتياطية في صف خاص بها.',
          ],
        },
        {
          h: 'سجل الاستلام والتسليم',
        },
        {
          p: 'أضيفوا دفترًا بسيطًا بجوار الخزانة: التاريخ، ورقم المفتاح، واسم من استلمه، ووقت إعادته. هذه العادة الصغيرة توفّر الكثير من المشاكل، خصوصًا مع فرق الصيانة والمقاولين.',
        },
        {
          h: 'زورونا',
        },
        {
          p: 'تفضلوا بزيارة معرضنا في سوق العين على طريق سلوى لمعاينة خزائن المفاتيح، أو أرسلوا لنا عدد مفاتيحكم على واتساب ونرشّح لكم المقاس المناسب.',
        },
      ],
      en: [
        {
          p: 'In residential compounds, hotels, companies and car showrooms, keys pile up quickly: flats, offices, stores, cars and plant rooms. Hung on an open board or tossed in a drawer, they waste time to find, and it is hard to tell who took a key and never brought it back.',
        },
        {
          h: 'What does a key cabinet give you?',
        },
        {
          p: 'A key cabinet gives every key a numbered hook in a fixed place, and locks so only the person in charge can reach them. One glance shows which hook is empty, and so which key is out.',
        },
        {
          h: 'How many hooks do you need?',
        },
        {
          p: 'Count the keys you hold today and add about a quarter for growth. We have a compact UCHIDA cabinet with a carry handle, and a tall, slim UCHIDA cabinet with more rows of hooks for places with a lot of keys.',
        },
        {
          h: 'A simple numbering and colour system',
        },
        {
          ul: [
            'Give each group a colour: yellow for flats, say, and blue for offices or cars.',
            'Write only the hook number on the tag, never the flat number or place, so a lost key is useless to whoever finds it.',
            'Keep a list linking hook numbers to places, stored away from the cabinet.',
            'Hang spare keys on a row of their own.',
          ],
        },
        {
          h: 'Log who takes each key',
        },
        {
          p: 'Keep a simple book beside the cabinet: the date, the key number, who took it and when it came back. This small habit saves a lot of trouble, especially with maintenance teams and contractors.',
        },
        {
          h: 'Visit us',
        },
        {
          p: 'Come to our Souq Al Ein showroom on Salwa Road to see the key cabinets, or send us the number of keys you hold on WhatsApp and we will recommend the right size.',
        },
      ],
    },
    products: ['uchida-key-cabinet', 'uchida-tall-key-cabinet'],
    links: [
      {
        category: 'key-cabinets',
      },
      {
        category: 'hotel-safes',
      },
      {
        page: 'contact',
      },
    ],
  },
  {
    slug: 'cash-box-or-safe',
    date: '2027-01-31',
    title: {
      ar: 'صندوق النقود أم الخزنة؟ ما الفرق ومتى تحتاجون كلًّا منهما',
      en: 'Cash Box or Safe? The Difference, and When You Need Each',
    },
    description: {
      ar: 'الفرق بين صندوق النقود والخزنة الحديدية في الحماية والاستخدام اليومي، ومتى يكفي صندوق النقود للمحل، ومتى تحتاجون إلى خزنة، ولماذا يجمع كثيرون بينهما.',
      en: 'How a cash box and a steel safe differ in protection and daily use, when a cash box is enough for a shop, when you need a safe, and why many use both.',
    },
    keywords: {
      ar: 'صندوق نقود، صندوق كاش، الفرق بين صندوق النقود والخزنة، خزنة للمحل',
      en: 'cash box Qatar, cash box vs safe, shop safe, cashier cash box',
    },
    body: {
      ar: [
        {
          p: 'كثيرًا ما يسألنا أصحاب المحلات: هل يكفيني صندوق نقود أم أحتاج إلى خزنة؟ والجواب أن لكل منهما وظيفة مختلفة، وفي أغلب الأعمال يكمّل أحدهما الآخر.',
        },
        {
          h: 'صندوق النقود: للاستخدام خلال اليوم',
        },
        {
          p: 'صندوق النقود أصغر وأخف وأسرع في الفتح والإغلاق. يُستخدم عند الكاونتر لحفظ نقود اليوم وترتيبها، أو لنقل النقود بين المحل والمكتب والبنك. يُقفل بأقفال رقمية دوّارة أو بلوحة أرقام مع مفتاح، لكنه ليس مصممًا ليبقى فيه مبلغ كبير طوال الليل.',
        },
        {
          h: 'الخزنة: للحفظ الطويل',
        },
        {
          p: 'الخزنة الحديدية أثقل وأمتن، وكثير منها مقاوم للحريق، وتُثبّت في الأرض أو الجدار. هي المكان الذي تبقى فيه النقود بعد الإغلاق، ومعها الشيكات والعقود والأختام.',
        },
        {
          h: 'مقارنة سريعة',
        },
        {
          ul: [
            'الوزن: صندوق النقود يُحمل باليد، والخزنة تبقى في مكانها.',
            'الاستخدام: الصندوق يُفتح مرات كثيرة في اليوم، والخزنة مرات قليلة.',
            'المبلغ: الصندوق لنقود التشغيل اليومية، والخزنة لما يزيد عنها.',
            'الحريق: الصندوق لا يُعتمد عليه في الحريق، وكثير من الخزائن مصممة لذلك.',
          ],
        },
        {
          h: 'الحل الذي نراه في أغلب المحلات',
        },
        {
          p: 'صندوق نقود عند الكاونتر لنقود اليوم، وخزنة أو خزنة إيداع في المكتب الخلفي لما يزيد عن حد معيّن ولإيراد آخر اليوم. هكذا يبقى العمل سريعًا عند الكاشير، والمبالغ الكبيرة في مكان آمن.',
        },
        {
          h: 'ماذا نوفّر؟',
        },
        {
          p: 'صناديق نقود UCHIDA بدرج أمامي للكاشير، وصندوق رقمي يُفتح درجه بزر، وصندوق محمول بمقبض، إلى جانب خزائن النقود وخزائن الإيداع. أخبرونا بحجم عملكم ونرشّح لكم المزيج المناسب.',
        },
      ],
      en: [
        {
          p: 'Shop owners often ask us whether a cash box is enough or whether they need a safe. The answer is that each does a different job, and in most businesses one complements the other.',
        },
        {
          h: 'The cash box: for use during the day',
        },
        {
          p: 'A cash box is smaller, lighter and quicker to open and close. It sits at the counter to hold and sort the day’s cash, or carries cash between the shop, the office and the bank. It locks with combination dials or a keypad and key, but it is not built to hold a large sum overnight.',
        },
        {
          h: 'The safe: for keeping',
        },
        {
          p: 'A steel safe is heavier and stronger, many are fire-resistant, and it is anchored to the floor or wall. It is where cash stays after closing, along with cheques, contracts and company stamps.',
        },
        {
          h: 'A quick comparison',
        },
        {
          ul: [
            'Weight: a cash box is carried by hand; a safe stays put.',
            'Use: the box opens many times a day; the safe a few times.',
            'Amount: the box holds working cash; the safe holds anything above that.',
            'Fire: a cash box cannot be relied on in a fire; many safes are built for it.',
          ],
        },
        {
          h: 'What we see in most shops',
        },
        {
          p: 'A cash box at the counter for the day’s cash, and a safe or deposit safe in the back office for anything over a set amount and for the end-of-day takings. The till stays quick, and large sums stay secure.',
        },
        {
          h: 'What we carry',
        },
        {
          p: 'UCHIDA cash boxes with a front cashier drawer, a digital box whose drawer opens at the push of a button, and a portable box with a handle, alongside cash safes and deposit safes. Tell us how your business runs and we will recommend the right mix.',
        },
      ],
    },
    products: ['bsm-auto-cash-box', 'bsm-digital-auto-cash-box', 'bsm-portable-cash-box', 'uchida-deposit-safe'],
    links: [
      {
        category: 'cash-boxes',
      },
      {
        category: 'deposit-safes',
      },
      {
        category: 'fire-resistant-safes',
      },
    ],
  },
  {
    slug: 'watch-winder-safe-for-automatic-watches',
    date: '2027-02-10',
    title: {
      ar: 'دوّار الساعات داخل الخزنة: هل تحتاجه ساعتكم الأوتوماتيكية؟',
      en: 'A Watch Winder Inside Your Safe: Does Your Automatic Watch Need One?',
    },
    seoTitle: {
      en: 'A Watch Winder Safe: Does Your Automatic Watch Need One?',
    },
    description: {
      ar: 'لماذا تتوقف الساعة الأوتوماتيكية عند تركها، وما فائدة دوّار الساعات، ولماذا يجمعه كثير من هواة الساعات مع الخزنة في قطعة واحدة.',
      en: 'Why an automatic watch stops when it is left unworn, what a watch winder does, and why many collectors combine it with a safe.',
    },
    keywords: {
      ar: 'دوار ساعات، خزنة ساعات، خزنة بدوار ساعات، حفظ الساعات الأوتوماتيكية',
      en: 'watch winder safe, watch safe Qatar, automatic watch winder, watch storage',
    },
    body: {
      ar: [
        {
          p: 'الساعة الأوتوماتيكية تتعبأ من حركة المعصم أثناء ارتدائها. وحين تُترك في الدرج يومين أو ثلاثة تقريبًا، بحسب الساعة، تتوقف. فإذا عاد صاحبها لارتدائها احتاج إلى ضبط الوقت والتاريخ من جديد، وهو أمر مزعج مع الساعات ذات التقويم أو أطوار القمر.',
        },
        {
          h: 'ما وظيفة دوّار الساعات؟',
        },
        {
          p: 'دوّار الساعات قاعدة تحمل الساعة وتديرها ببطء بين حين وآخر، كأنها على المعصم، فتبقى معبّأة وجاهزة للارتداء في أي وقت. وهو مفيد خصوصًا لمن يملك أكثر من ساعة أوتوماتيكية ويبدّل بينها.',
        },
        {
          h: 'لماذا داخل الخزنة؟',
        },
        {
          p: 'الساعات الفاخرة من أغلى ما يُحفظ في البيت، ووضع الدوّار على رف مكشوف يعني أنها خارج الخزنة طوال الوقت. الخزنة المجهزة بدوّار تجمع الأمرين: الساعات تبقى معبّأة، ومقفلة في الوقت نفسه.',
        },
        {
          h: 'ما الذي تبحثون عنه؟',
        },
        {
          ul: [
            'عدد الساعات التي تريدون إبقاءها معبّأة، والمساحة للساعات الأخرى.',
            'إطار ووسائد تحمل الساعة بثبات دون أن تضغط على السوار.',
            'مساحة إضافية للأوراق والعلب والمجوهرات، مثل درج مبطّن.',
            'قفل سهل الاستخدام، لأنكم ستفتحون الخزنة كثيرًا.',
          ],
        },
        {
          h: 'خزنة دوّار الساعات لدينا',
        },
        {
          p: 'لدينا خزنة بيضاء مجهزة بدوّار لأربع ساعات في إطار خشبي، مع درج جلدي في الأعلى. ويمكن أيضًا تجهيز خزائن أخرى بأدراج للساعات مبطّنة بالمخمل. زورونا في معرضنا بسوق العين لمعاينتها.',
        },
      ],
      en: [
        {
          p: 'An automatic watch winds itself from the movement of the wrist. Left in a drawer for roughly two or three days, depending on the watch, it stops. When its owner picks it up again, the time and date need setting from scratch, which is tiresome on watches with a calendar or moon phase.',
        },
        {
          h: 'What does a watch winder do?',
        },
        {
          p: 'A watch winder holds the watch and turns it slowly from time to time, as if it were on the wrist, so it stays wound and ready to wear. It is especially useful for anyone with several automatic watches who wears them in turn.',
        },
        {
          h: 'Why inside the safe?',
        },
        {
          p: 'Fine watches are among the most valuable things kept at home, and a winder on an open shelf means they spend all their time outside the safe. A safe fitted with a winder does both jobs: the watches stay wound and locked away.',
        },
        {
          h: 'What to look for',
        },
        {
          ul: [
            'How many watches you want kept wound, and room for the rest.',
            'A frame and cushions that hold each watch firmly without straining the strap.',
            'Extra space for papers, boxes and jewellery, such as a lined drawer.',
            'An easy lock, because you will open the safe often.',
          ],
        },
        {
          h: 'Our watch winder safe',
        },
        {
          p: 'We have a white safe fitted with a four-watch winder in a wooden frame, with a leather drawer above. Other safes can also be fitted with velvet-lined watch drawers. Visit our Souq Al Ein showroom to see them.',
        },
      ],
    },
    products: ['watch-winder-safe', 'watch-drawers', 'uchida-red-safe-with-leather-drawers'],
    links: [
      {
        category: 'jewellery-watch-interiors',
      },
      {
        category: 'luxury-safes',
      },
      {
        article: 'jewellery-and-watch-safes',
      },
    ],
  },
  {
    slug: 'keeping-gold-and-cash-safe-in-ramadan-and-eid',
    date: '2027-02-20',
    title: {
      ar: 'في رمضان والعيد: كيف تحفظون الذهب والنقود والعيديات في البيت بأمان؟',
      en: 'Ramadan and Eid: Keeping Gold, Cash and Eid Gifts Safe at Home',
    },
    seoTitle: {
      ar: 'في رمضان والعيد: حفظ الذهب والنقود والعيديات في البيت بأمان',
    },
    description: {
      ar: 'في رمضان والعيد تكثر الزيارات والنقود والذهب في البيت. نصائح عملية لحفظ المجوهرات والعيديات والزكاة في مكان آمن خلال المناسبات.',
      en: 'Ramadan and Eid bring more visitors, cash and gold into the house. Practical tips for keeping jewellery, Eid money and zakat secure through the season.',
    },
    keywords: {
      ar: 'حفظ الذهب في البيت، خزنة للعيد، حفظ النقود في رمضان، خزنة مجوهرات منزلية',
      en: 'keep gold safe at home, home safe Eid, Ramadan cash safety, jewellery safe',
    },
    body: {
      ar: [
        {
          p: 'في رمضان والعيد يمتلئ البيت بالضيوف والعمال والزيارات، وتزيد النقود الموجودة فيه: عيديات الأطفال، ومبالغ الزكاة والصدقات قبل توزيعها، وذهب العيد الذي يُخرج من مكانه للمناسبات. وهذا بالضبط الوقت الذي يحتاج فيه البيت إلى ترتيب أفضل لما يُحفظ فيه.',
        },
        {
          h: 'اجمعوا الأشياء الثمينة في مكان واحد',
        },
        {
          p: 'الذهب الموزّع بين الأدراج والحقائب يصعب تتبّعه، ولا تعرفون إن نقص منه شيء إلا بعد وقت. ضعوا المجوهرات والنقود في خزنة واحدة، ورتّبوها بحيث تعرفون بنظرة ما في الداخل.',
        },
        {
          h: 'افصلوا نقود الزكاة والعيديات',
        },
        {
          ul: [
            'ضعوا كل مبلغ في ظرف مكتوب عليه الغرض والمبلغ: زكاة، صدقة، عيديات.',
            'احتفظوا بالأظرف في الخزنة حتى يوم التوزيع.',
            'سجّلوا ما وُزّع حتى لا يختلط الحساب.',
          ],
        },
        {
          h: 'بعد المناسبة، أعيدوا الذهب فورًا',
        },
        {
          p: 'أكثر ما يضيع من الذهب يضيع بعد المناسبات: قطعة تُخلع على عجل وتُترك على طاولة. اجعلوا إعادة المجوهرات إلى الخزنة عادة في نهاية كل زيارة أو حفلة.',
        },
        {
          h: 'الخزنة نفسها',
        },
        {
          ul: [
            'ضعوها في مكان لا يدخله الضيوف، كغرفة النوم أو غرفة الملابس.',
            'ثبّتوها في الأرض أو الجدار إن كانت صغيرة.',
            'لا تشاركوا الرقم السري مع العاملين في البيت.',
            'إن كنتم ستسافرون في إجازة العيد، تأكدوا من إغلاقها جيدًا قبل الخروج.',
          ],
        },
        {
          h: 'تحتاجون إلى خزنة قبل العيد؟',
        },
        {
          p: 'اطّلعوا على الخزائن المنزلية وخزائن المجوهرات لدينا، أو تواصلوا معنا على واتساب. التوصيل مجاني داخل قطر. وكل عام وأنتم بخير.',
        },
      ],
      en: [
        {
          p: 'Ramadan and Eid fill the house with guests, helpers and visits, and with more cash than usual: children’s Eid money, zakat and charity set aside before it is given, and Eid gold taken out for occasions. This is exactly when a household needs to organise its valuables better.',
        },
        {
          h: 'Keep valuables in one place',
        },
        {
          p: 'Gold spread across drawers and handbags is hard to keep track of, and you may not notice a missing piece for some time. Keep jewellery and cash together in one safe, arranged so you can see what is inside at a glance.',
        },
        {
          h: 'Separate zakat and Eid money',
        },
        {
          ul: [
            'Put each sum in an envelope marked with its purpose and amount: zakat, charity, Eid gifts.',
            'Keep the envelopes in the safe until the day they are given.',
            'Note what has been given so the accounts stay clear.',
          ],
        },
        {
          h: 'After each occasion, put the gold back',
        },
        {
          p: 'Most lost gold goes missing after an occasion: a piece taken off in a hurry and left on a table. Make returning jewellery to the safe a habit at the end of every visit or party.',
        },
        {
          h: 'The safe itself',
        },
        {
          ul: [
            'Place it where guests do not go, such as the bedroom or dressing room.',
            'Anchor it to the floor or wall if it is small.',
            'Do not share the code with household staff.',
            'If you travel over the Eid holiday, make sure it is locked before you leave.',
          ],
        },
        {
          h: 'Need a safe before Eid?',
        },
        {
          p: 'Browse our home safes and jewellery safes, or message us on WhatsApp. Delivery is free across Qatar. Eid Mubarak in advance.',
        },
      ],
    },
    products: ['sakura-fingerprint-safe', 'marble-interior-jewellery-safe', 'uchida-compact-digital-safe'],
    links: [
      {
        category: 'home-safes',
      },
      {
        category: 'luxury-safes',
      },
      {
        article: 'jewellery-and-watch-safes',
      },
    ],
  },
  {
    slug: 'safes-for-charities-and-donation-cash',
    date: '2027-03-02',
    title: {
      ar: 'حفظ التبرعات في الجمعيات والمساجد والمراكز: خزنة الإيداع وصندوق النقود',
      en: 'Keeping Donations Safe at Charities, Mosques and Centres: Deposit Safes and Cash Boxes',
    },
    seoTitle: {
      ar: 'حفظ التبرعات في الجمعيات والمساجد: خزنة الإيداع وصندوق النقود',
      en: 'Keeping Donations Safe: Deposit Safes and Cash Boxes',
    },
    description: {
      ar: 'كيف تحفظ الجمعيات والمساجد والمراكز المجتمعية التبرعات النقدية بأمان وشفافية: خزنة الإيداع، وصندوق النقود المحمول، ونظام بسيط للعدّ والتسجيل.',
      en: 'How charities, mosques and community centres can keep cash donations secure and transparent: deposit safes, portable cash boxes and a simple counting routine.',
    },
    keywords: {
      ar: 'خزنة تبرعات، حفظ التبرعات، خزنة إيداع للجمعيات، صندوق نقود للمساجد',
      en: 'donation safe, charity cash safe, deposit safe for mosques, cash box for donations',
    },
    body: {
      ar: [
        {
          p: 'في رمضان خصوصًا، تستقبل الجمعيات والمساجد والمراكز المجتمعية تبرعات نقدية كثيرة، يجمعها متطوعون مختلفون في أوقات مختلفة. والأمانة هنا مضاعفة: حماية المال، وحماية سمعة القائمين عليه.',
        },
        {
          h: 'خزنة الإيداع: يودع الجميع ولا يفتح إلا المسؤول',
        },
        {
          p: 'خزنة الإيداع تحل المشكلة الأساسية: يستطيع أي متطوع إيداع الظرف عبر الدرج العلوي، لكن لا أحد يستطيع إخراج المال إلا من يملك الرقم السري أو المفتاح. فلا يحتاج المسؤول إلى توزيع الرقم السري على الجميع.',
        },
        {
          h: 'صندوق النقود المحمول للفعاليات',
        },
        {
          p: 'في الإفطارات الجماعية والمعارض الخيرية والأسواق، يكون صندوق النقود المحمول بمقبض وأقفال رقمية أنسب، ثم تُنقل محتوياته إلى الخزنة في نهاية اليوم.',
        },
        {
          h: 'نظام بسيط للشفافية',
        },
        {
          ul: [
            'يُعدّ المال بحضور شخصين على الأقل.',
            'يوضع كل مبلغ في ظرف مكتوب عليه التاريخ والمصدر والمبلغ وتوقيع من عدّه.',
            'تُسجّل الأظرف في دفتر قبل إيداعها.',
            'تُفتح الخزنة في أوقات محددة، ويُودع المال في البنك بانتظام.',
            'يُغيَّر الرقم السري عند تغيّر المسؤولين.',
          ],
        },
        {
          h: 'مكان الخزنة',
        },
        {
          p: 'ضعوا الخزنة في مكتب يُقفل، لا في ممر أو مدخل، وثبّتوها في الأرض أو الجدار. وإن كانت تُحفظ معها سجلات أو مستندات مهمة، ففكّروا في خزنة مقاومة للحريق.',
        },
        {
          h: 'نساعدكم في الاختيار',
        },
        {
          p: 'أخبرونا بطبيعة نشاطكم وحجم التبرعات المتوقعة، ونرشّح لكم خزنة الإيداع أو صندوق النقود المناسب، مع التوصيل المجاني داخل قطر.',
        },
      ],
      en: [
        {
          p: 'In Ramadan especially, charities, mosques and community centres receive a great deal of cash, collected by different volunteers at different times. The trust involved is double: protecting the money, and protecting the reputation of the people who look after it.',
        },
        {
          h: 'A deposit safe: everyone drops, only the person in charge opens',
        },
        {
          p: 'A deposit safe solves the core problem: any volunteer can drop an envelope through the top drawer, but nobody can take money out without the code or key. The person in charge never has to share the code.',
        },
        {
          h: 'A portable cash box for events',
        },
        {
          p: 'At community iftars, charity fairs and markets, a portable cash box with a handle and combination locks is more practical, and its contents go into the safe at the end of the day.',
        },
        {
          h: 'A simple routine for transparency',
        },
        {
          ul: [
            'Count money with at least two people present.',
            'Put each sum in an envelope marked with the date, source, amount and the counter’s signature.',
            'Record envelopes in a book before they go in the safe.',
            'Open the safe at set times, and bank the money regularly.',
            'Change the code when the people in charge change.',
          ],
        },
        {
          h: 'Where to put the safe',
        },
        {
          p: 'Place it in a lockable office, not a corridor or entrance, and anchor it to the floor or wall. If important records are kept with it, consider a fire-resistant safe.',
        },
        {
          h: 'We can help you choose',
        },
        {
          p: 'Tell us about your organisation and the donations you expect, and we will recommend the right deposit safe or cash box, with free delivery across Qatar.',
        },
      ],
    },
    products: ['uchida-deposit-safe', 'uchida-night-deposit-safe', 'bsm-portable-cash-box'],
    links: [
      {
        category: 'deposit-safes',
      },
      {
        category: 'cash-boxes',
      },
      {
        article: 'how-a-deposit-safe-works',
      },
    ],
  },
  {
    slug: 'tajouri-khazna-or-khazina-safe-names',
    date: '2027-03-12',
    title: {
      ar: 'تجوري أم خزنة أم خزينة؟ أسماء الخزائن في قطر والخليج وما يقصده كل اسم',
      en: 'Tajouri, Khazna or Khazina? What Safes Are Called in Qatar and the Gulf',
    },
    seoTitle: {
      ar: 'تجوري أم خزنة أم خزينة؟ أسماء الخزائن في قطر والخليج',
      en: 'Tajouri, Khazna or Khazina? What Safes Are Called in Qatar',
    },
    description: {
      ar: 'تجوري، خزنة، خزينة، خزانة حديدية، صندوق أمانات: ماذا يعني كل اسم، وما الذي يقصده الناس في قطر والخليج عند البحث عن خزنة.',
      en: 'Tajouri, khazna, khazina, steel cupboard, safe deposit box: what each name means, and what people in Qatar and the Gulf usually mean when they look for a safe.',
    },
    keywords: {
      ar: 'تجوري، خزنة، خزينة، تجوري حديد، الفرق بين التجوري والخزنة',
      en: 'tajouri meaning, khazna, safe in Arabic, tajouri Qatar',
    },
    body: {
      ar: [
        {
          p: 'يصلنا الطلب نفسه بكلمات مختلفة: «أبغى تجوري»، «عندكم خزنة صغيرة؟»، «أبحث عن خزينة للمحل». وكلها صحيحة. لكن معرفة ما يقصده كل اسم تساعدكم على البحث وعلى شرح ما تحتاجونه.',
        },
        {
          h: 'تجوري',
        },
        {
          p: 'الاسم الشائع في قطر والخليج للخزنة الحديدية التي تُحفظ فيها النقود والذهب والمستندات. ويقصد به الناس غالبًا الخزنة الثقيلة ذات الباب السميك والقفل الرقمي أو المفتاح.',
        },
        {
          h: 'خزنة وخزينة',
        },
        {
          p: '«خزنة» هي الكلمة العربية الفصيحة الأكثر استخدامًا في الكتابة والإعلانات. و«خزينة» تُستخدم في بعض البلدان بالمعنى نفسه، وتُستخدم أيضًا بمعنى الخزانة المالية للدولة أو الشركة.',
        },
        {
          h: 'خزانة حديدية',
        },
        {
          p: 'قد تعني الخزنة نفسها، لكنها تُستخدم كثيرًا للدولاب الحديدي المكتبي الذي يُقفل، لحفظ الملفات والأدوات. وهو أقل حماية من الخزنة لكنه أوسع بكثير.',
        },
        {
          h: 'أسماء أخرى',
        },
        {
          ul: [
            'خزنة مقاومة للحريق: مصممة لحماية ما في داخلها من الحرارة.',
            'خزنة إيداع: يُودع فيها المال عبر درج دون فتح الخزنة.',
            'صندوق نقود أو صندوق كاش: صندوق صغير للكاشير أو لنقل النقود.',
            'صندوق أمانات: يُقصد به غالبًا صندوق يُستأجر في البنك.',
            'خزنة فندقية: خزنة صغيرة لغرف الفنادق.',
          ],
        },
        {
          h: 'كيف تطلبون ما تحتاجونه؟',
        },
        {
          p: 'لا يهم الاسم بقدر ما يهم ما ستحفظونه وأين. أخبرونا بذلك، وسنعرف إن كنتم تحتاجون إلى تجوري للبيت، أو خزنة إيداع للمحل، أو خزانة حديدية للمكتب.',
        },
      ],
      en: [
        {
          p: 'The same request reaches us in different words: “I want a tajouri”, “Do you have a small khazna?”, “I’m looking for a khazina for the shop.” All of them are right, but knowing what each name means helps you search and explain what you need.',
        },
        {
          h: 'Tajouri',
        },
        {
          p: 'The everyday word in Qatar and the Gulf for a steel safe that holds cash, gold and documents. People usually mean a heavy safe with a thick door and a digital or key lock.',
        },
        {
          h: 'Khazna and khazina',
        },
        {
          p: '“Khazna” is the standard Arabic word, the one most used in writing and advertising. “Khazina” means the same in some countries, and is also used for a state’s or company’s treasury.',
        },
        {
          h: 'Steel cupboard',
        },
        {
          p: 'The Arabic “khizana hadidiya” can mean a safe, but often means a lockable steel office cupboard for files and supplies. It protects less than a safe but holds far more.',
        },
        {
          h: 'Other names',
        },
        {
          ul: [
            'Fire-resistant safe: built to protect its contents from heat.',
            'Deposit safe: cash goes in through a drawer without opening the safe.',
            'Cash box: a small box for the cashier or for carrying cash.',
            'Safe deposit box: usually a box rented at a bank.',
            'Hotel safe: a small safe for hotel rooms.',
          ],
        },
        {
          h: 'How to ask for what you need',
        },
        {
          p: 'The name matters less than what you will keep and where. Tell us that, and we will know whether you need a tajouri for the house, a deposit safe for the shop or a steel cupboard for the office.',
        },
      ],
    },
    products: ['uchida-full-height-fire-resistant-safe', 'uchida-deposit-safe', 'godrej-two-door-steel-cupboard'],
    links: [
      {
        page: 'products',
      },
      {
        page: 'safe-buying-guide',
      },
      {
        category: 'steel-cupboards',
      },
    ],
  },
  {
    slug: 'how-to-judge-a-safe-before-buying',
    date: '2027-03-22',
    title: {
      ar: 'كيف تحكمون على جودة الخزنة قبل الشراء؟ 7 أشياء تفحصونها بأنفسكم',
      en: 'How to Judge a Safe Before You Buy: 7 Things to Check Yourself',
    },
    description: {
      ar: 'سبعة أشياء تفحصونها بأنفسكم في المعرض قبل شراء خزنة: الباب والمفصلات والمسامير والقفل والوزن والتشطيب وخدمة ما بعد البيع.',
      en: 'Seven things to check in the showroom before buying a safe: the door, hinges, bolts, lock, weight, finish and after-sales service.',
    },
    keywords: {
      ar: 'جودة الخزنة، كيف أختار خزنة جيدة، خزنة أصلية، نصائح شراء خزنة في قطر',
      en: 'safe quality, how to choose a good safe, safe buying tips Qatar',
    },
    body: {
      ar: [
        {
          p: 'تتشابه الخزائن في الصور، لكن الفرق يظهر حين تقفون أمامها وتفتحون بابها. هذه سبعة أشياء ننصح كل عميل بفحصها بنفسه في المعرض قبل أن يقرر.',
        },
        {
          h: '1. الباب وطريقة إغلاقه',
        },
        {
          p: 'افتحوا الباب وأغلقوه أكثر من مرة. الباب الجيد يتحرك بسلاسة ويُغلق بإحكام دون فراغات ظاهرة حوله، ولا يهتز عند تحريك المقبض.',
        },
        {
          h: '2. المفصلات',
        },
        {
          p: 'المفصلات الخارجية المتينة تسمح بفتح الباب بزاوية واسعة وتحمل وزنه سنوات. انظروا إلى حجمها وطريقة تثبيتها.',
        },
        {
          h: '3. مسامير الإغلاق',
        },
        {
          p: 'حين يُغلق القفل تخرج مسامير من الباب إلى جسم الخزنة. اسألوا البائع أن يريكم إياها والباب مفتوح، وكم جانبًا من الباب تُقفل.',
        },
        {
          h: '4. القفل',
        },
        {
          p: 'جرّبوا القفل بأنفسكم: سهولة إدخال الرقم، ووضوح الشاشة، واستجابة قارئ البصمة. واسألوا عن المفتاح الاحتياطي، وعما يحدث إن نفدت البطارية.',
        },
        {
          h: '5. الوزن',
        },
        {
          p: 'الوزن مؤشر على سماكة الحديد ومواد العزل. خزنتان بالمقاس نفسه وفارق كبير في الوزن ليستا متساويتين في الحماية.',
        },
        {
          h: '6. التشطيب من الداخل والخارج',
        },
        {
          p: 'الطلاء المتساوي والحواف النظيفة والتجهيز الداخلي المرتب علامات على عناية المصنع. افتحوا الأدراج والرفوف وتأكدوا من ثباتها.',
        },
        {
          h: '7. من سيخدمكم بعد البيع؟',
        },
        {
          p: 'الخزنة تبقى سنوات، وقد تحتاجون يومًا إلى مساعدة في القفل أو المفتاح. اشتروا من جهة معروفة تستطيع التواصل مع الشركة المصنّعة عند الحاجة. وهذا ما نفعله في مؤسسة نصر الله التجارية منذ عام 1906.',
        },
        {
          h: 'تعالوا وجرّبوا',
        },
        {
          p: 'معرضنا في سوق العين على طريق سلوى مفتوح لتجربة كل ما سبق بأيديكم قبل الشراء.',
        },
      ],
      en: [
        {
          p: 'Safes look alike in photos, but the difference shows when you stand in front of one and open its door. These are seven things we encourage every customer to check for themselves in the showroom before deciding.',
        },
        {
          h: '1. The door and how it closes',
        },
        {
          p: 'Open and close the door several times. A good door moves smoothly and shuts firmly with no visible gaps around it, and does not rattle when you turn the handle.',
        },
        {
          h: '2. The hinges',
        },
        {
          p: 'Sturdy external hinges let the door open wide and carry its weight for years. Look at their size and how they are fixed.',
        },
        {
          h: '3. The locking bolts',
        },
        {
          p: 'When the lock closes, bolts move from the door into the body of the safe. Ask to see them with the door open, and how many sides of the door they lock.',
        },
        {
          h: '4. The lock',
        },
        {
          p: 'Try the lock yourself: how easily the code goes in, how clear the display is, how quickly the fingerprint reader responds. Ask about the backup key and what happens if the battery runs out.',
        },
        {
          h: '5. The weight',
        },
        {
          p: 'Weight reflects the thickness of the steel and the insulation. Two safes of the same size with a big difference in weight do not protect equally.',
        },
        {
          h: '6. The finish, inside and out',
        },
        {
          p: 'Even paint, clean edges and a neat interior show the care the maker took. Open the drawers and shelves and check they are solid.',
        },
        {
          h: '7. Who will look after you afterwards?',
        },
        {
          p: 'A safe lasts for years, and one day you may need help with a lock or a key. Buy from an established seller who can reach the manufacturer when needed. That is what Nasrallah Trading Est has done since 1906.',
        },
        {
          h: 'Come and try',
        },
        {
          p: 'Our Souq Al Ein showroom on Salwa Road is open for you to check all of this with your own hands before you buy.',
        },
      ],
    },
    products: ['kurogane-wing-safe', 'uchida-double-door-safe', 'uchida-full-height-fire-resistant-safe'],
    links: [
      {
        page: 'safe-buying-guide',
      },
      {
        article: 'uchida-sakura-godrej-compared',
      },
      {
        page: 'contact',
      },
    ],
  },
  {
    slug: 'digital-safe-lock-battery',
    date: '2027-04-01',
    title: {
      ar: 'بطارية القفل الرقمي في الخزنة: متى تغيّرونها وماذا تفعلون إن نفدت؟',
      en: 'The Battery in a Digital Safe Lock: When to Change It, and What to Do If It Runs Out',
    },
    seoTitle: {
      ar: 'بطارية القفل الرقمي في الخزنة: متى تغيّرونها وماذا لو نفدت؟',
      en: 'Digital Safe Lock Battery: When to Change It, and If It Runs Out',
    },
    description: {
      ar: 'علامات ضعف بطارية القفل الرقمي أو قفل البصمة في الخزنة، ومتى تغيّرونها، وماذا تفعلون إن نفدت والخزنة مقفلة، ولماذا يجب حفظ المفتاح الاحتياطي خارجها.',
      en: 'Signs a digital or fingerprint safe lock is running low, when to change batteries, what to do if they die with the safe locked, and where the spare key goes.',
    },
    keywords: {
      ar: 'بطارية الخزنة، تغيير بطارية الخزنة، الخزنة لا تفتح، قفل رقمي الخزنة',
      en: "safe battery, change safe battery, safe won't open, digital safe lock",
    },
    body: {
      ar: [
        {
          p: 'الأقفال الرقمية وأقفال البصمة تعمل ببطاريات، وهذا أمر يعرفه الجميع وينساه الجميع. ثم يأتي يوم لا تستجيب فيه الخزنة، وغالبًا في وقت تحتاجون فيه ما بداخلها.',
        },
        {
          h: 'علامات ضعف البطارية',
        },
        {
          ul: [
            'صوت تنبيه مختلف أو ضوء تحذير عند إدخال الرقم، بحسب الموديل.',
            'بطء في استجابة لوحة الأرقام أو الشاشة.',
            'قارئ البصمة يحتاج إلى أكثر من محاولة.',
            'المقبض أو المحرك يتحرك ببطء عند الفتح.',
          ],
        },
        {
          h: 'متى تغيّرونها؟',
        },
        {
          p: 'لا تنتظروا حتى تنفد. اجعلوا تغيير البطاريات عادة سنوية في موعد ثابت تتذكرونه، وغيّروها فور ظهور أي علامة تحذير. استخدموا بطاريات جديدة جيدة من النوع الذي يحدده دليل الخزنة، وغيّروها كلها معًا.',
        },
        {
          h: 'إن نفدت والخزنة مقفلة',
        },
        {
          p: 'تختلف الحلول بحسب الموديل: بعض الخزائن فيها نقطة توصيل خارجية لبطارية مؤقتة تشغّل القفل لفتحه، وأغلبها فيها قفل مفتاح احتياطي خلف غطاء صغير. لهذا يجب أن يكون المفتاح الاحتياطي محفوظًا خارج الخزنة دائمًا، في مكان آمن تعرفونه.',
        },
        {
          h: 'أخطاء شائعة',
        },
        {
          ul: [
            'حفظ المفتاح الاحتياطي داخل الخزنة نفسها.',
            'ترك بطاريات قديمة داخل القفل حتى تتسرب.',
            'محاولة فتح الغطاء أو القفل بالقوة، مما قد يتلفه.',
            'الخلط بين بطاريات جديدة وقديمة.',
          ],
        },
        {
          h: 'إن لم يُفتح القفل',
        },
        {
          p: 'إن جرّبتم البطاريات الجديدة والمفتاح الاحتياطي ولم تُفتح الخزنة، فلا تحاولوا كسرها. تواصلوا معنا: نقدّم خدمة فتح الخزائن المقفولة بعد استيفاء اشتراطات وزارة الداخلية، ونتواصل مع الشركة المصنّعة عند الحاجة.',
        },
      ],
      en: [
        {
          p: 'Digital and fingerprint locks run on batteries, something everyone knows and everyone forgets. Then comes the day the safe will not respond, usually just when you need what is inside.',
        },
        {
          h: 'Signs the battery is low',
        },
        {
          ul: [
            'A different beep or a warning light when you enter the code, depending on the model.',
            'A slow keypad or display.',
            'A fingerprint reader that needs several attempts.',
            'A handle or motor that moves sluggishly when opening.',
          ],
        },
        {
          h: 'When to change it',
        },
        {
          p: 'Do not wait until it dies. Make changing the batteries a yearly habit on a fixed date you will remember, and change them as soon as any warning appears. Use good new batteries of the type the safe’s manual specifies, and replace them all together.',
        },
        {
          h: 'If it dies with the safe locked',
        },
        {
          p: 'The answer depends on the model: some safes have an external contact for a temporary battery that powers the lock long enough to open it, and most have a backup key lock behind a small cover. That is why the backup key must always be kept outside the safe, somewhere secure that you know.',
        },
        {
          h: 'Common mistakes',
        },
        {
          ul: [
            'Keeping the backup key inside the safe itself.',
            'Leaving old batteries in the lock until they leak.',
            'Forcing the cover or the lock, which can damage it.',
            'Mixing new and old batteries.',
          ],
        },
        {
          h: 'If the lock still will not open',
        },
        {
          p: 'If fresh batteries and the backup key do not open the safe, do not try to break it. Contact us: we offer a locked-safe opening service once the Ministry of Interior’s requirements are met, and we contact the manufacturer when needed.',
        },
      ],
    },
    products: ['sakura-fingerprint-safe', 'uchida-fingerprint-safe', 'sakura-multi-lock-safe'],
    links: [
      {
        article: 'opening-a-locked-safe-in-qatar',
      },
      {
        article: 'fingerprint-vs-keypad-vs-key-safe-lock',
      },
      {
        page: 'contact',
      },
    ],
  },
  {
    slug: 'bank-safe-deposit-box-or-home-safe',
    date: '2027-04-11',
    title: {
      ar: 'صندوق الأمانات في البنك أم خزنة في البيت؟ مقارنة تساعدكم على القرار',
      en: 'A Bank Safe Deposit Box or a Safe at Home? A Comparison to Help You Decide',
    },
    seoTitle: {
      ar: 'صندوق الأمانات في البنك أم خزنة في البيت؟ مقارنة للقرار',
      en: 'Bank Safe Deposit Box or a Safe at Home? A Comparison',
    },
    description: {
      ar: 'مقارنة بين استئجار صندوق أمانات في البنك وشراء خزنة للبيت في قطر: سهولة الوصول، والتكلفة على المدى الطويل، والحماية من الحريق، ومتى يناسب كلٌّ منهما.',
      en: 'Renting a bank safe deposit box versus owning a home safe in Qatar: access, long-term cost, fire protection, and when each makes sense.',
    },
    keywords: {
      ar: 'صندوق أمانات البنك، خزنة البيت أم البنك، حفظ الذهب في البنك، خزنة منزلية',
      en: 'bank safe deposit box Qatar, home safe or bank, store gold at the bank, home safe',
    },
    body: {
      ar: [
        {
          p: 'حين يكثر الذهب والمستندات المهمة في البيت، يتردد السؤال: هل أستأجر صندوق أمانات في البنك، أم أشتري خزنة للبيت؟ لكل خيار مزاياه، والإجابة تعتمد على ما تحفظونه وكم مرة تحتاجون إليه.',
        },
        {
          h: 'صندوق الأمانات في البنك',
        },
        {
          ul: [
            'الميزة: يُحفظ داخل مبنى البنك المحمي.',
            'القيد: لا تصلون إليه إلا في أوقات عمل البنك، وليس في الإجازات أو في منتصف الليل.',
            'التكلفة: إيجار يتكرر كل عام، يختلف من بنك إلى آخر.',
            'التأمين: اسألوا البنك بوضوح عما يغطيه وما لا يغطيه، ولا تفترضوا أن المحتويات مؤمَّنة تلقائيًا.',
          ],
        },
        {
          h: 'الخزنة في البيت',
        },
        {
          ul: [
            'الميزة: ما تحفظونه في متناولكم في أي وقت، صباحًا أو ليلًا أو في يوم عطلة.',
            'التكلفة: تُدفع مرة واحدة، وتبقى الخزنة سنوات طويلة.',
            'الحماية: تختارون الخزنة المقاومة للحريق والقفل الذي يناسبكم، وتثبّتونها في الأرض أو الجدار.',
            'المسؤولية: مكان الخزنة وسرية الرقم عليكم أنتم.',
          ],
        },
        {
          h: 'متى يناسب كلٌّ منهما؟',
        },
        {
          p: 'صندوق البنك مناسب لما لا تحتاجونه إلا نادرًا: صكوك قديمة، أو مجوهرات موروثة لا تُلبس. أما الخزنة في البيت فمناسبة لما تستخدمونه باستمرار: ذهب المناسبات، والنقود، وجوازات السفر، والعقود التي تُطلب بين حين وآخر.',
        },
        {
          h: 'كثيرون يجمعون بينهما',
        },
        {
          p: 'الحل الذي يختاره كثير من العائلات: خزنة في البيت للاستخدام اليومي والمناسبات، وصندوق في البنك لما يُحفظ سنوات دون أن يُلمس. وفي الحالتين احتفظوا بنسخ مصوّرة من المستندات المهمة في مكان منفصل.',
        },
        {
          h: 'اختاروا خزنة البيت المناسبة',
        },
        {
          p: 'اطّلعوا على خزائننا المنزلية والمقاومة للحريق، أو زورونا في معرضنا بسوق العين لتجربتها. التوصيل مجاني داخل قطر.',
        },
      ],
      en: [
        {
          p: 'When the gold and important papers at home build up, the question comes up: should you rent a safe deposit box at the bank, or buy a safe for the house? Each has its strengths, and the answer depends on what you keep and how often you need it.',
        },
        {
          h: 'A bank safe deposit box',
        },
        {
          ul: [
            'Strength: it sits inside a protected bank building.',
            'Limit: you can reach it only during banking hours, not on holidays or late at night.',
            'Cost: a yearly rent that varies from bank to bank.',
            'Insurance: ask the bank clearly what is and is not covered, and do not assume the contents are insured automatically.',
          ],
        },
        {
          h: 'A safe at home',
        },
        {
          ul: [
            'Strength: what you keep is within reach at any time, morning, night or holiday.',
            'Cost: paid once, and the safe lasts for many years.',
            'Protection: you choose a fire-resistant safe and the lock that suits you, and anchor it to the floor or wall.',
            'Responsibility: where it stands and who knows the code are up to you.',
          ],
        },
        {
          h: 'When does each make sense?',
        },
        {
          p: 'A bank box suits things you rarely need: old title deeds, or heirloom jewellery that is never worn. A home safe suits what you use often: gold for occasions, cash, passports and contracts that are asked for from time to time.',
        },
        {
          h: 'Many people use both',
        },
        {
          p: 'Many families choose a safe at home for everyday use and occasions, and a bank box for things kept for years untouched. Either way, keep copies of important documents somewhere separate.',
        },
        {
          h: 'Choose the right home safe',
        },
        {
          p: 'Browse our home and fire-resistant safes, or visit our Souq Al Ein showroom to try them. Delivery is free across Qatar.',
        },
      ],
    },
    products: ['uchida-full-height-fire-resistant-safe', 'sakura-fingerprint-safe', 'kurogane-compact-wing-safe'],
    links: [
      {
        category: 'home-safes',
      },
      {
        category: 'fire-resistant-safes',
      },
      {
        article: 'choosing-a-home-safe',
      },
    ],
  },
  {
    slug: 'luxury-safes-as-furniture',
    date: '2027-04-21',
    title: {
      ar: 'الخزائن الفاخرة: حين تصبح الخزنة قطعة أثاث في البيت أو المكتب',
      en: 'Luxury Safes: When the Safe Becomes a Piece of Furniture',
    },
    description: {
      ar: 'خزائن فاخرة بواجهات خشبية ومحزّزة وملوّنة ومزخرفة، تُعرض في غرفة الملابس أو المجلس أو مكتب الإدارة بدل إخفائها. كيف تختارون التصميم المناسب لمكانه.',
      en: 'Luxury safes with wood-grain, fluted, coloured and floral fronts, made to be seen in a dressing room, majlis or office. How to match the design to the room.',
    },
    keywords: {
      ar: 'خزائن فاخرة، تجوري فاخر، خزنة ديكور، خزنة خشبية، خزنة ملونة في قطر',
      en: 'luxury safe Qatar, designer safe, decorative safe, wood finish safe',
    },
    body: {
      ar: [
        {
          p: 'اعتاد الناس إخفاء الخزنة في زاوية أو داخل خزانة. لكن في غرف الملابس الكبيرة ومكاتب الإدارة والمجالس، صار كثيرون يختارون خزنة تُرى: قطعة بتصميم يليق بالمكان، لا صندوقًا رماديًا يُخفى.',
        },
        {
          h: 'ما الذي يجعل الخزنة فاخرة؟',
        },
        {
          p: 'الحماية في الخزنة الفاخرة هي نفسها في أي خزنة جيدة: حديد متين وقفل موثوق. الفرق في الواجهة والتشطيب والتجهيز الداخلي، بحيث تنسجم مع الأثاث وتكون متعة عند فتحها.',
        },
        {
          h: 'تصاميم تناسب أماكن مختلفة',
        },
        {
          ul: [
            'الواجهة بلون خشب الجوز: لمكاتب الإدارة والمكتبات المنزلية ذات الأثاث الخشبي الداكن.',
            'الواجهة المحزّزة بلون الفحم: للتصاميم العصرية البسيطة.',
            'الأحمر الجريء: لغرفة ملابس تريدون أن تكون الخزنة فيها نقطة جذب.',
            'الواجهة المزخرفة بالزهور بالأسود أو الفضي المرآة: لمن يحب التفاصيل اللافتة.',
            'الأبيض مع رفوف حديدية: لغرف الملابس الفاتحة.',
          ],
        },
        {
          h: 'الداخل لا يقل أهمية',
        },
        {
          p: 'الخزنة الفاخرة تُجهّز من الداخل بحسب ما ستحفظونه: أدراج مبطّنة بالمخمل للمجوهرات، أو أدراج جلدية، أو دوّار للساعات، أو رفوف خشبية للمستندات والعلب.',
        },
        {
          h: 'قبل أن تختاروا',
        },
        {
          ul: [
            'صوّروا المكان الذي ستوضع فيه الخزنة وأحضروا الصورة معكم إلى المعرض.',
            'قيسوا العرض والعمق والارتفاع، ومساحة فتح الباب.',
            'فكّروا في الإضاءة: الواجهات اللامعة تظهر أجمل تحت ضوء مباشر.',
          ],
        },
        {
          h: 'شاهدوها بأنفسكم',
        },
        {
          p: 'الألوان والتشطيبات تظهر في الحقيقة أجمل مما في الصور. زورونا في معرضنا بسوق العين على طريق سلوى لمعاينة خزائننا الفاخرة.',
        },
      ],
      en: [
        {
          p: 'People used to hide the safe in a corner or inside a cupboard. In large dressing rooms, executive offices and majlis rooms, more and more choose a safe that is meant to be seen: a piece designed to suit the room, not a grey box tucked away.',
        },
        {
          h: 'What makes a safe a luxury safe?',
        },
        {
          p: 'The protection in a luxury safe is the same as in any good safe: solid steel and a dependable lock. The difference is the front, the finish and the interior, so it sits well with the furniture and is a pleasure to open.',
        },
        {
          h: 'Designs for different rooms',
        },
        {
          ul: [
            'A walnut-grain front: for executive offices and home libraries with dark wood furniture.',
            'A charcoal fluted front: for clean, contemporary interiors.',
            'Bold red: for a dressing room where the safe should be the centrepiece.',
            'A floral front in black or silver mirror: for those who love striking detail.',
            'White with steel shelves: for light dressing rooms.',
          ],
        },
        {
          h: 'The inside matters as much',
        },
        {
          p: 'A luxury safe is fitted inside for what you will keep: velvet-lined jewellery drawers, leather drawers, a watch winder, or wooden shelves for papers and boxes.',
        },
        {
          h: 'Before you choose',
        },
        {
          ul: [
            'Photograph the spot where the safe will go and bring the photo to the showroom.',
            'Measure the width, depth and height, and the space for the door to swing.',
            'Think about lighting: glossy fronts look their best under direct light.',
          ],
        },
        {
          h: 'See them for yourself',
        },
        {
          p: 'Colours and finishes look better in person than in photos. Visit our Souq Al Ein showroom on Salwa Road to see our luxury safes.',
        },
      ],
    },
    products: [
      'uchida-designer-fire-resistant-safe',
      'uchida-red-safe-with-leather-drawers',
      'sakura-floral-safe',
    ],
    links: [
      {
        category: 'luxury-safes',
      },
      {
        category: 'jewellery-watch-interiors',
      },
      {
        page: 'contact',
      },
    ],
  },
  {
    slug: 'fitting-out-the-inside-of-a-safe',
    date: '2027-05-01',
    title: {
      ar: 'التجهيز الداخلي للخزنة: أدراج المخمل والخشب والجلد وكيف تختارونها',
      en: 'Fitting Out the Inside of a Safe: Velvet, Wood and Leather Drawers, and How to Choose',
    },
    seoTitle: {
      en: 'Fitting Out a Safe: Velvet, Wood and Leather Drawers',
    },
    description: {
      ar: 'كيف يحوّل التجهيز الداخلي الخزنة إلى مكان مرتّب للمجوهرات والساعات والمستندات: أدراج المخمل، ورولات الخواتم، وحوامل العقود، وأدراج الخشب والنحاس.',
      en: 'How a fitted interior organises jewellery, watches and papers inside a safe: velvet drawers, ring rolls, necklace busts and wood-and-brass drawer stacks.',
    },
    keywords: {
      ar: 'تجهيز داخلي للخزنة، أدراج مجوهرات، أدراج مخمل، تنظيم المجوهرات داخل الخزنة',
      en: 'safe interior fittings, jewellery drawers, velvet drawers, organise jewellery in a safe',
    },
    body: {
      ar: [
        {
          p: 'خزنة بلا تجهيز داخلي تنتهي غالبًا إلى أكياس وعلب مكدّسة فوق بعضها: تبحثون عن قطعة فتُخرجون كل شيء، وتتشابك السلاسل وتُخدش الأحجار. التجهيز الداخلي يحل ذلك، ويجعل فتح الخزنة متعة.',
        },
        {
          h: 'ابدؤوا بما ستحفظونه',
        },
        {
          p: 'قبل اختيار الأدراج اكتبوا قائمة: كم عقدًا وطقمًا، وكم خاتمًا وأسورة، وكم ساعة، وهل هناك مستندات وعلب أصلية. هذه القائمة تحدد عدد الأدراج ونوعها.',
        },
        {
          h: 'أنواع التجهيز',
        },
        {
          ul: [
            'أدراج مبطّنة بالمخمل مع حامل للعقود، وحامل للأساور، ورولات للخواتم.',
            'أدراج للساعات بوسائد مخملية تحفظ شكل السوار.',
            'أدراج من خشب البلوط أو الزان بمقابض نحاسية، لمظهر فاخر ومرتّب.',
            'أدراج مبطّنة بجلد بملمس جلد التمساح.',
            'لوحة للأقراط خلف الباب، ورفوف لعرض الأطقم.',
          ],
        },
        {
          h: 'نصائح عند التصميم',
        },
        {
          ul: [
            'اجعلوا الأدراج الضحلة للخواتم والأقراط، والأعمق للأطقم والأساور.',
            'خصّصوا مكانًا للمستندات بعيدًا عن المجوهرات.',
            'اتركوا درجًا فارغًا للقطع التي ستضيفونها لاحقًا.',
            'اختاروا لون بطانة يُظهر الذهب أو الألماس بوضوح.',
          ],
        },
        {
          h: 'خزنة جديدة أم تجهيز لخزنة موجودة؟',
        },
        {
          p: 'يمكن اختيار خزنة مجهزة من البداية، كخزنة المجوهرات بتجهيز داخلي بلون الرخام، أو السؤال عن تجهيز خزنة تملكونها بحسب مقاساتها. أرسلوا لنا صورة الخزنة من الداخل ومقاساتها.',
        },
        {
          h: 'زورونا',
        },
        {
          p: 'شاهدوا الأدراج والتجهيزات بأنفسكم في معرضنا بسوق العين على طريق سلوى.',
        },
      ],
      en: [
        {
          p: 'A safe with no interior fittings usually ends up as a stack of pouches and boxes: you look for one piece and take everything out, chains tangle and stones get scratched. A fitted interior solves this, and makes opening the safe a pleasure.',
        },
        {
          h: 'Start with what you will keep',
        },
        {
          p: 'Before choosing drawers, make a list: how many necklaces and sets, how many rings and bangles, how many watches, and whether there are documents and original boxes. That list decides how many drawers you need and of what kind.',
        },
        {
          h: 'Types of fittings',
        },
        {
          ul: [
            'Velvet-lined drawers with a necklace bust, a bangle stand and ring rolls.',
            'Watch drawers with velvet cushions that keep the strap’s shape.',
            'Drawer stacks in oak or beech with brass handles, for a fine, orderly look.',
            'Drawers lined in crocodile-texture leather.',
            'An earring board inside the door, and shelves to display sets.',
          ],
        },
        {
          h: 'Design tips',
        },
        {
          ul: [
            'Use shallow drawers for rings and earrings, deeper ones for sets and bangles.',
            'Keep a place for documents away from the jewellery.',
            'Leave one drawer empty for pieces you will add later.',
            'Choose a lining colour that shows off gold or diamonds clearly.',
          ],
        },
        {
          h: 'A new safe, or fittings for one you own?',
        },
        {
          p: 'You can choose a safe that comes fitted, such as our jewellery safe with a marble-finish interior, or ask about fitting out a safe you already own to its measurements. Send us a photo of its interior and its dimensions.',
        },
        {
          h: 'Visit us',
        },
        {
          p: 'See the drawers and fittings for yourself at our Souq Al Ein showroom on Salwa Road.',
        },
      ],
    },
    products: [
      'jewellery-display-drawers',
      'wood-and-brass-drawer-interior',
      'marble-interior-jewellery-safe',
      'watch-drawers',
    ],
    links: [
      {
        category: 'jewellery-watch-interiors',
      },
      {
        category: 'luxury-safes',
      },
      {
        article: 'jewellery-and-watch-safes',
      },
    ],
  },
  {
    slug: 'a-safe-for-bridal-gold',
    date: '2027-05-11',
    title: {
      ar: 'خزنة لذهب العروس: كيف تحفظون الشبكة وأطقم الزفاف في البيت الجديد؟',
      en: 'A Safe for Bridal Gold: Keeping Wedding Sets Safe in Your New Home',
    },
    seoTitle: {
      en: 'A Safe for Bridal Gold: Keeping Wedding Sets Safe at Home',
    },
    description: {
      ar: 'نصائح للعروسين في قطر لحفظ الشبكة وأطقم الذهب والألماس في البيت الجديد: اختيار الخزنة ومكانها وتجهيزها، وحمل الأطقم يوم الزفاف.',
      en: 'Tips for newlyweds in Qatar on keeping bridal gold and diamond sets safe at home: choosing the safe, where to put it, fitting it out, and the wedding day.',
    },
    keywords: {
      ar: 'خزنة ذهب العروس، خزنة للعروسين، حفظ الشبكة، خزنة مجوهرات للبيت الجديد',
      en: 'bridal jewellery safe, safe for newlyweds, wedding gold storage, jewellery safe Qatar',
    },
    body: {
      ar: [
        {
          p: 'الشبكة وأطقم الزفاف من أغلى ما تملكه العروس، قيمةً وذكرى. ومع الانتقال إلى بيت جديد، يكون الوقت مناسبًا لاختيار مكان يليق بها من اليوم الأول، بدل العلب المتفرقة في الأدراج.',
        },
        {
          h: 'اختاروا الخزنة مع تجهيز البيت',
        },
        {
          p: 'أسهل وقت لتركيب الخزنة هو أثناء تجهيز البيت: قبل امتلاء غرفة الملابس، وحين يمكن تحديد مكانها وتثبيتها بسهولة. أضيفوها إلى قائمة التجهيز مع الأثاث.',
        },
        {
          h: 'المقاس: فكّروا في السنوات القادمة',
        },
        {
          p: 'الذهب يزيد مع المناسبات والهدايا عامًا بعد عام. اختاروا خزنة أكبر قليلًا مما تحتاجونه اليوم، بأدراج تتسع لأطقم إضافية.',
        },
        {
          h: 'التجهيز المناسب للأطقم',
        },
        {
          ul: [
            'حوامل للعقود تحفظها دون أن تلتف أو تنثني.',
            'أدراج مبطّنة بالمخمل بأقسام للأساور والخواتم والأقراط.',
            'مكان للعلب الأصلية والفواتير وشهادات الألماس.',
            'قفل بالبصمة لسهولة الفتح، مع مفتاح احتياطي محفوظ خارج الخزنة.',
          ],
        },
        {
          h: 'يوم الزفاف والمناسبات',
        },
        {
          p: 'تحتاج العروس إلى نقل أطقمها إلى الصالون وقاعة الزفاف ثم إعادتها. شنط المجوهرات المقسّمة من الداخل تحمل الأطقم مرتبة في مكان واحد، وتُعاد إلى الخزنة كاملة بعد الحفل.',
        },
        {
          h: 'هدية للعروسين',
        },
        {
          p: 'الخزنة المجهزة بأدراج المجوهرات، أو شنطة المجوهرات للسفر، هدية عملية تبقى سنوات. زورونا في معرضنا بسوق العين لاختيارها، والتوصيل مجاني داخل قطر.',
        },
      ],
      en: [
        {
          p: 'Bridal gold and wedding sets are among a bride’s most precious possessions, in value and in memory. Moving into a new home is the right moment to give them a proper place from day one, instead of boxes scattered across drawers.',
        },
        {
          h: 'Choose the safe while you furnish',
        },
        {
          p: 'The easiest time to install a safe is while the house is being furnished: before the dressing room fills up, when its spot can be chosen and it can be anchored easily. Put it on the list with the furniture.',
        },
        {
          h: 'Size: think about the years ahead',
        },
        {
          p: 'Gold grows with every occasion and gift. Choose a safe a little larger than you need today, with drawers that will take more sets.',
        },
        {
          h: 'Fittings for sets',
        },
        {
          ul: [
            'Necklace holders that keep pieces from twisting or bending.',
            'Velvet-lined drawers divided for bangles, rings and earrings.',
            'Space for original boxes, receipts and diamond certificates.',
            'A fingerprint lock for easy opening, with a backup key kept outside the safe.',
          ],
        },
        {
          h: 'The wedding day and other occasions',
        },
        {
          p: 'A bride needs to take her sets to the salon and the wedding hall and bring them back. Jewellery cases divided inside carry the sets neatly in one place, and go back into the safe complete after the party.',
        },
        {
          h: 'A gift for the couple',
        },
        {
          p: 'A safe fitted with jewellery drawers, or a travel jewellery case, is a practical gift that lasts for years. Visit our Souq Al Ein showroom to choose one; delivery is free across Qatar.',
        },
      ],
    },
    products: [
      'marble-interior-jewellery-safe',
      'travel-jewellery-cases',
      'sakura-fingerprint-safe',
      'jewellery-display-drawers',
    ],
    links: [
      {
        category: 'jewellery-watch-interiors',
      },
      {
        article: 'travel-jewellery-cases-for-weddings-and-travel',
      },
      {
        category: 'home-safes',
      },
    ],
  },
  {
    slug: 'setting-up-a-new-office',
    date: '2027-05-21',
    title: {
      ar: 'تجهيز مكتب جديد في قطر: الخزنة والدواليب الحديدية وخزائن الملفات واللوكرات',
      en: 'Setting Up a New Office in Qatar: Safes, Steel Cupboards, Filing Cabinets and Lockers',
    },
    seoTitle: {
      ar: 'تجهيز مكتب جديد في قطر: الخزنة والدواليب وخزائن الملفات واللوكرات',
      en: 'Setting Up a New Office in Qatar: Safes, Cupboards and Lockers',
    },
    description: {
      ar: 'قائمة عملية لتجهيز مكتب أو فرع جديد بوسائل الحفظ: خزنة للنقود والأختام، وخزائن ملفات، ودواليب حديدية، ولوكرات للموظفين، وخزانة مفاتيح.',
      en: 'A checklist for equipping a new office or branch: a safe for cash and stamps, filing cabinets, steel cupboards, staff lockers and a key cabinet.',
    },
    keywords: {
      ar: 'تجهيز مكتب، أثاث مكتبي حديد، خزائن مكتبية، دواليب حديد للمكاتب في قطر',
      en: 'office setup Qatar, office storage, steel office furniture, office safes',
    },
    body: {
      ar: [
        {
          p: 'عند افتتاح مكتب أو فرع جديد ينشغل الجميع بالمكاتب والكراسي والأجهزة، وتُترك وسائل الحفظ إلى النهاية. ثم تتكدس الملفات في الصناديق، وتبقى الأختام في الأدراج. هذه قائمة تساعدكم على التخطيط لها من البداية.',
        },
        {
          h: '1. خزنة للنقود والأختام والمستندات المهمة',
        },
        {
          p: 'كل مكتب يحتاج إلى خزنة واحدة على الأقل: للنقود النثرية، وأختام الشركة، والشيكات، والعقود الأصلية، والسجل التجاري. اختاروها مقاومة للحريق إن كانت ستحفظ مستندات.',
        },
        {
          h: '2. خزائن الملفات',
        },
        {
          p: 'قدّروا عدد الملفات النشطة وملفات الأرشيف. خزانة بدرجين بجوار كل مكتب، وخزائن بأربعة أو خمسة أدراج للأقسام والأرشيف، وخزانة ملفات مقاومة للحريق للسجلات التي لا يمكن تعويضها.',
        },
        {
          h: '3. الدواليب الحديدية',
        },
        {
          p: 'للأدوات المكتبية والمطبوعات والملفات الكبيرة. بباب واحد أو بابين، أو بأبواب زجاجية لما تريدون عرضه.',
        },
        {
          h: '4. لوكرات الموظفين',
        },
        {
          p: 'مكان خاص بقفل لكل موظف يحفظ فيه حقيبته وهاتفه. اختاروا عدد الأبواب بحسب عدد الموظفين وما يحتاجون إلى حفظه.',
        },
        {
          h: '5. خزانة المفاتيح',
        },
        {
          p: 'لمفاتيح الغرف والمخازن والسيارات والخزائن نفسها، في مكان واحد مرقّم ومقفل.',
        },
        {
          h: 'قبل الطلب',
        },
        {
          ul: [
            'ارسموا مخططًا بسيطًا للمكتب وحدّدوا مكان كل قطعة.',
            'قيسوا الأبواب والمصاعد، خصوصًا إن كان المكتب في طابق علوي.',
            'اسألوا عن عرض سعر شامل لكل القطع معًا.',
          ],
        },
        {
          h: 'عرض سعر واحد لكل ما تحتاجونه',
        },
        {
          p: 'نوفّر كل ما سبق من UCHIDA وSAKURA وGODREJ وKUROGANE. أرسلوا لنا القائمة أو مخطط المكتب، ونجهّز لكم عرض سعر شاملًا مع التوصيل المجاني داخل قطر.',
        },
      ],
      en: [
        {
          p: 'When a new office or branch opens, everyone is busy with desks, chairs and equipment, and storage is left until last. Then files pile up in boxes and company stamps sit in desk drawers. This checklist helps you plan storage from the start.',
        },
        {
          h: '1. A safe for cash, stamps and key documents',
        },
        {
          p: 'Every office needs at least one safe: for petty cash, company stamps, cheques, original contracts and the commercial registration. Choose a fire-resistant one if it will hold documents.',
        },
        {
          h: '2. Filing cabinets',
        },
        {
          p: 'Estimate your active files and your archive. A two-drawer cabinet beside each desk, four- or five-drawer cabinets for departments and the archive, and a fire-resistant filing cabinet for records that cannot be replaced.',
        },
        {
          h: '3. Steel cupboards',
        },
        {
          p: 'For office supplies, printed material and bulky files. One or two doors, or glass doors for anything you want on display.',
        },
        {
          h: '4. Staff lockers',
        },
        {
          p: 'A private, lockable place for each employee’s bag and phone. Choose the number of doors by headcount and what people need to store.',
        },
        {
          h: '5. A key cabinet',
        },
        {
          p: 'For the keys to rooms, stores, cars and the safes themselves, in one numbered, locked place.',
        },
        {
          h: 'Before you order',
        },
        {
          ul: [
            'Sketch a simple floor plan and mark where each piece goes.',
            'Measure doors and lifts, especially for an office on an upper floor.',
            'Ask for one quotation covering everything together.',
          ],
        },
        {
          h: 'One quotation for everything you need',
        },
        {
          p: 'We supply all of the above from UCHIDA, SAKURA, GODREJ and KUROGANE. Send us your list or floor plan, and we will prepare a full quotation with free delivery across Qatar.',
        },
      ],
    },
    products: [
      'uchida-double-door-safe',
      'godrej-four-tier-steel-locker',
      'godrej-three-drawer-filing-cabinet',
      'godrej-two-door-steel-cupboard',
    ],
    links: [
      {
        category: 'steel-cupboards',
      },
      {
        category: 'filing-cabinets',
      },
      {
        category: 'steel-lockers',
      },
      {
        page: 'request-quote',
      },
    ],
  },
  {
    slug: 'who-holds-the-company-safe-code',
    date: '2027-05-31',
    title: {
      ar: 'من يحمل الرقم السري لخزنة الشركة؟ قواعد بسيطة لإدارة الخزائن في العمل',
      en: 'Who Holds the Company Safe Code? Simple Rules for Managing Safes at Work',
    },
    seoTitle: {
      ar: 'من يحمل الرقم السري لخزنة الشركة؟ قواعد لإدارة الخزائن في العمل',
      en: 'Who Holds the Company Safe Code? Rules for Managing Safes at Work',
    },
    description: {
      ar: 'قواعد عملية للشركات والمحلات في قطر: من يعرف الرقم السري للخزنة، ومتى يُغيَّر، وأين يُحفظ المفتاح الاحتياطي، وماذا تفعلون عند مغادرة موظف.',
      en: 'Practical rules for companies and shops in Qatar: who knows the safe code, when to change it, where the backup key goes, and what to do when an employee leaves.',
    },
    keywords: {
      ar: 'الرقم السري للخزنة، تغيير رقم الخزنة، خزنة الشركة، إدارة الخزائن في العمل',
      en: 'safe code management, change safe code, company safe, office safe security',
    },
    body: {
      ar: [
        {
          p: 'أقوى خزنة لا تحمي شيئًا إن كان رقمها السري معروفًا لكل من مرّ على المكتب. ومع تغيّر الموظفين والمديرين تتسع دائرة من يعرف الرقم دون أن ينتبه أحد. هذه قواعد بسيطة نراها تنجح في الشركات والمحلات.',
        },
        {
          h: '1. أقل عدد ممكن',
        },
        {
          p: 'حدّدوا بالاسم من يعرف الرقم السري: شخص واحد أو اثنان على الأكثر. وإن احتاج آخرون إلى إيداع المال فقط، فخزنة الإيداع تسمح لهم بذلك دون معرفة الرقم.',
        },
        {
          h: '2. غيّروا الرقم في هذه الحالات',
        },
        {
          ul: [
            'عند مغادرة أي موظف كان يعرف الرقم أو انتقاله إلى قسم آخر.',
            'إذا شككتم أن أحدًا رأى الرقم أثناء إدخاله.',
            'بعد أعمال صيانة أو تركيب حضرها أشخاص من خارج الشركة.',
            'مرة كل فترة ثابتة حتى لو لم يحدث شيء.',
          ],
        },
        {
          h: '3. اختاروا رقمًا لا يُخمَّن',
        },
        {
          p: 'تجنّبوا تاريخ تأسيس الشركة، وأرقام الهاتف، والتسلسلات مثل 1234. ولا تكتبوا الرقم على ورقة داخل الدرج أو تحت لوحة المفاتيح.',
        },
        {
          h: '4. المفتاح الاحتياطي',
        },
        {
          p: 'احفظوه خارج الخزنة وخارج المكتب إن أمكن، مع صاحب الشركة أو في خزنة أخرى. واكتبوا من يحمله.',
        },
        {
          h: '5. البصمة للأشخاص المحددين',
        },
        {
          p: 'في الخزائن التي تقبل البصمة، سجّلوا بصمات الأشخاص المخوّلين فقط، واحذفوا بصمة من يغادر فورًا.',
        },
        {
          h: '6. سجل بسيط',
        },
        {
          p: 'دفتر بجوار الخزنة يُكتب فيه من فتحها ومتى ولماذا، يكفي لإيضاح أي خلاف لاحقًا.',
        },
        {
          h: 'نساعدكم',
        },
        {
          p: 'إن احتجتم إلى مساعدة في تغيير الرقم السري لخزنة اشتريتموها منا، أو إلى خزنة بقفل يناسب طريقة عملكم، تواصلوا معنا.',
        },
      ],
      en: [
        {
          p: 'The strongest safe protects nothing if its code is known to everyone who has passed through the office. As staff and managers change, the circle of people who know the code grows without anyone noticing. These simple rules work well in the companies and shops we serve.',
        },
        {
          h: '1. As few people as possible',
        },
        {
          p: 'Name the people who know the code: one, or two at most. If others only need to drop cash, a deposit safe lets them do it without the code.',
        },
        {
          h: '2. Change the code when',
        },
        {
          ul: [
            'Anyone who knew it leaves or moves to another department.',
            'You suspect someone saw it being entered.',
            'Maintenance or installation work took place with outsiders present.',
            'A fixed interval has passed, even if nothing happened.',
          ],
        },
        {
          h: '3. Choose a code nobody can guess',
        },
        {
          p: 'Avoid the company’s founding date, phone numbers and sequences like 1234. Never write the code on a note in a drawer or under the keyboard.',
        },
        {
          h: '4. The backup key',
        },
        {
          p: 'Keep it outside the safe, and outside the office if possible, with the owner or in another safe. Record who holds it.',
        },
        {
          h: '5. Fingerprints for named people only',
        },
        {
          p: 'On safes that take fingerprints, enrol only authorised people, and delete anyone who leaves straight away.',
        },
        {
          h: '6. A simple log',
        },
        {
          p: 'A book beside the safe recording who opened it, when and why is enough to settle any question later.',
        },
        {
          h: 'We can help',
        },
        {
          p: 'If you need help changing the code on a safe you bought from us, or a safe with a lock that suits how you work, get in touch.',
        },
      ],
    },
    products: ['uchida-full-height-fire-resistant-safe', 'uchida-deposit-safe', 'sakura-multi-lock-safe'],
    links: [
      {
        article: 'cash-safe-for-shops-and-offices',
      },
      {
        category: 'deposit-safes',
      },
      {
        page: 'contact',
      },
    ],
  },
  {
    slug: 'securing-valuables-before-summer-travel',
    date: '2027-06-10',
    title: {
      ar: 'قبل السفر في إجازة الصيف: كيف تؤمّنون مقتنيات البيت الثمينة؟',
      en: 'Before the Summer Holiday: How to Secure Your Valuables at Home',
    },
    description: {
      ar: 'قائمة مراجعة قبل السفر الطويل في الصيف: حفظ الذهب والنقود والمستندات في الخزنة، والمفتاح الاحتياطي، والبطاريات، وما تأخذونه معكم في السفر.',
      en: 'A checklist before a long summer trip: putting gold, cash and documents in the safe, the backup key, the batteries, and what to take with you.',
    },
    keywords: {
      ar: 'تأمين البيت قبل السفر، خزنة البيت في الإجازة، حفظ الذهب أثناء السفر، نصائح السفر في الصيف',
      en: 'secure home before travel, home safe while away, protect valuables on holiday',
    },
    body: {
      ar: [
        {
          p: 'مع بداية الصيف تسافر عائلات كثيرة في قطر لأسابيع طويلة، ويبقى البيت فارغًا. وقبل إغلاق الباب والانطلاق إلى المطار، تستحق المقتنيات الثمينة نصف ساعة من الترتيب.',
        },
        {
          h: 'ما يبقى في البيت يدخل الخزنة',
        },
        {
          ul: [
            'الذهب والمجوهرات التي لن تأخذوها معكم.',
            'النقود الزائدة عن حاجة السفر.',
            'العقود والصكوك والشهادات وجوازات السفر غير المستخدمة.',
            'الساعات الثمينة والأجهزة الصغيرة الغالية.',
          ],
        },
        {
          h: 'تحقّقوا من الخزنة نفسها',
        },
        {
          ul: [
            'غيّروا بطاريات القفل الرقمي قبل السفر حتى لا تنفد في غيابكم.',
            'تأكدوا أن المفتاح الاحتياطي ليس داخل الخزنة.',
            'أغلقوا الخزنة وتأكدوا من القفل بمحاولة فتحها مرة أخرى.',
          ],
        },
        {
          h: 'ما تأخذونه معكم',
        },
        {
          p: 'احملوا المجوهرات التي ستلبسونها في السفر في حقيبة اليد، لا في الحقائب المشحونة. وشنطة المجوهرات المقسّمة من الداخل تحفظها مرتبة، وتسهّل عليكم معرفة إن نقصت قطعة. وفي الفندق استخدموا خزنة الغرفة.',
        },
        {
          h: 'نسخ المستندات',
        },
        {
          p: 'احتفظوا بصور من جوازات السفر والهويات في هاتفكم أو بريدكم، ونسخة ورقية في مكان منفصل، تحسّبًا لضياع الأصل.',
        },
        {
          h: 'إن لم تكن لديكم خزنة بعد',
        },
        {
          p: 'اختاروا خزنة منزلية قبل موعد السفر بوقت كافٍ لتوصيلها وتثبيتها. التوصيل مجاني داخل قطر، ومعرضنا في سوق العين يستقبلكم لاختيارها.',
        },
      ],
      en: [
        {
          p: 'As summer begins, many families in Qatar travel for weeks at a time and the house stands empty. Before you lock the door and head to the airport, your valuables deserve half an hour of attention.',
        },
        {
          h: 'What stays at home goes in the safe',
        },
        {
          ul: [
            'Gold and jewellery you are not taking with you.',
            'Cash beyond what you need for the trip.',
            'Contracts, title deeds, certificates and passports you are not using.',
            'Fine watches and small, expensive devices.',
          ],
        },
        {
          h: 'Check the safe itself',
        },
        {
          ul: [
            'Change the digital lock’s batteries before you go so they do not die while you are away.',
            'Make sure the backup key is not inside the safe.',
            'Lock the safe and test it by trying to open it again.',
          ],
        },
        {
          h: 'What you take with you',
        },
        {
          p: 'Carry the jewellery you will wear on the trip in your hand luggage, never in checked bags. A jewellery case divided inside keeps it in order and shows at once if a piece is missing. At the hotel, use the room safe.',
        },
        {
          h: 'Copies of documents',
        },
        {
          p: 'Keep photos of passports and IDs on your phone or in your email, and a paper copy somewhere separate, in case the originals are lost.',
        },
        {
          h: 'If you do not have a safe yet',
        },
        {
          p: 'Choose a home safe early enough before you travel for it to be delivered and anchored. Delivery is free across Qatar, and our Souq Al Ein showroom is ready to help you choose.',
        },
      ],
    },
    products: ['travel-jewellery-cases', 'uchida-compact-digital-safe', 'sakura-fingerprint-safe'],
    links: [
      {
        category: 'home-safes',
      },
      {
        article: 'travel-jewellery-cases-for-weddings-and-travel',
      },
      {
        article: 'digital-safe-lock-battery',
      },
    ],
  },
  {
    slug: 'storing-exam-papers-and-school-records',
    date: '2027-06-20',
    title: {
      ar: 'حفظ أوراق الامتحانات وسجلات الطلاب في المدارس والجامعات',
      en: 'Storing Exam Papers and Student Records in Schools and Universities',
    },
    seoTitle: {
      en: 'Storing Exam Papers and Student Records in Schools',
    },
    description: {
      ar: 'كيف تحفظ المدارس والجامعات ومراكز التدريب في قطر أوراق الامتحانات والشهادات وملفات الطلاب: خزائن الملفات المقاومة للحريق، والخزائن، ولوكرات الطلاب.',
      en: 'How schools, universities and training centres in Qatar can store exam papers, certificates and student files: fire-resistant cabinets, safes and lockers.',
    },
    keywords: {
      ar: 'خزائن المدارس، حفظ أوراق الامتحانات، خزانة ملفات مقاومة للحريق، لوكرات مدارس في قطر',
      en: 'school safes Qatar, exam paper storage, fire-resistant filing cabinet, school lockers',
    },
    body: {
      ar: [
        {
          p: 'في موسم الامتحانات تصبح أوراق الأسئلة أثمن ما في المدرسة: تسرّب ورقة واحدة قد يلغي امتحانًا كاملًا. وطوال العام تحتفظ المدارس والجامعات بسجلات وشهادات لا يمكن تعويضها إن ضاعت أو احترقت.',
        },
        {
          h: 'أوراق الامتحانات قبل يوم الامتحان',
        },
        {
          ul: [
            'احفظوها في خزنة مقفلة لا في خزانة مكتب عادية.',
            'حدّدوا شخصين فقط يحملان الرقم السري أو المفتاح.',
            'سجّلوا كل فتح للخزنة: من فتحها ومتى.',
            'غيّروا الرقم السري قبل كل موسم امتحانات.',
          ],
        },
        {
          h: 'السجلات والشهادات',
        },
        {
          p: 'ملفات الطلاب ونتائجهم ونسخ الشهادات تُحفظ سنوات طويلة. خزائن الملفات المقاومة للحريق تحمي الورق من الحرارة، وتُقفل بمفتاح لكل درج، فيصل كل قسم إلى ملفاته فقط.',
        },
        {
          h: 'ملفات الإدارة اليومية',
        },
        {
          p: 'للملفات المستخدمة يوميًا، خزائن الملفات الحديدية العادية بدرجين إلى خمسة أدراج، مع قفل، توزّع على المكاتب والأقسام.',
        },
        {
          h: 'لوكرات الطلاب والمعلمين',
        },
        {
          p: 'لوكرات حديدية من باب واحد إلى ستة أبواب في العمود، يحفظ فيها الطلاب كتبهم وأغراضهم، والمعلمون أوراقهم وأجهزتهم.',
        },
        {
          h: 'عرض سعر للمدرسة كاملة',
        },
        {
          p: 'أرسلوا لنا عدد الطلاب والأقسام وحجم الأرشيف، ونجهّز لكم عرض سعر شاملًا للخزائن وخزائن الملفات واللوكرات، مع التوصيل المجاني داخل قطر.',
        },
      ],
      en: [
        {
          p: 'In exam season, question papers become the most valuable thing in a school: a single leaked paper can cancel a whole exam. All year round, schools and universities also keep records and certificates that cannot be replaced if they are lost or burnt.',
        },
        {
          h: 'Exam papers before exam day',
        },
        {
          ul: [
            'Keep them in a locked safe, not an ordinary office cupboard.',
            'Give the code or key to two people only.',
            'Log every opening of the safe: who and when.',
            'Change the code before every exam season.',
          ],
        },
        {
          h: 'Records and certificates',
        },
        {
          p: 'Student files, results and copies of certificates are kept for many years. Fire-resistant filing cabinets protect paper from heat, and lock with a key on every drawer, so each department reaches only its own files.',
        },
        {
          h: 'Day-to-day administration files',
        },
        {
          p: 'For files used every day, standard steel filing cabinets with two to five lockable drawers, spread across offices and departments.',
        },
        {
          h: 'Lockers for students and teachers',
        },
        {
          p: 'Steel lockers from one to six doors per column, where students keep books and belongings, and teachers their papers and devices.',
        },
        {
          h: 'A quotation for the whole school',
        },
        {
          p: 'Send us the number of students and departments and the size of your archive, and we will prepare a full quotation for safes, filing cabinets and lockers, with free delivery across Qatar.',
        },
      ],
    },
    products: [
      'uchida-fire-resistant-records-cabinet',
      'sakura-fire-resistant-filing-cabinet',
      'godrej-six-door-steel-locker',
    ],
    links: [
      {
        category: 'filing-cabinets',
      },
      {
        category: 'steel-lockers',
      },
      {
        article: 'filing-cabinets-for-offices',
      },
    ],
  },
  {
    slug: 'choosing-the-right-safe-size',
    date: '2027-06-30',
    title: {
      ar: 'ما مقاس الخزنة المناسب لكم؟ طريقة عملية لتقدير المساحة قبل الشراء',
      en: 'What Size Safe Do You Need? A Practical Way to Work It Out Before You Buy',
    },
    seoTitle: {
      en: 'What Size Safe Do You Need? Work It Out Before You Buy',
    },
    description: {
      ar: 'طريقة بسيطة لتقدير مقاس الخزنة المناسب للبيت أو المكتب: جمع ما ستحفظونه وقياسه، وترك مساحة للمستقبل، وقياس مكان الخزنة وطريق توصيلها.',
      en: 'Work out the right safe size for a home or office: gather and measure what you will keep, allow room to grow, and measure the spot and the delivery route.',
    },
    keywords: {
      ar: 'مقاس الخزنة، حجم الخزنة المناسب، خزنة صغيرة أم كبيرة، اختيار حجم التجوري',
      en: 'safe size guide, what size safe, small or large safe, choose safe size',
    },
    body: {
      ar: [
        {
          p: '«أي مقاس أحتاج؟» من أكثر الأسئلة التي تصلنا. والجواب لا يُعرف بالتخمين، بل بخطوات بسيطة تقومون بها في البيت أو المكتب قبل زيارة المعرض.',
        },
        {
          h: 'الخطوة 1: اجمعوا ما ستحفظونه',
        },
        {
          p: 'ضعوا على طاولة كل ما تنوون حفظه: علب المجوهرات، والنقود، وملفات المستندات، وجوازات السفر، والساعات. ولا تنسوا الأشياء التي تبقى عادة خارج الخزنة لأنها لا تتسع لها.',
        },
        {
          h: 'الخطوة 2: قيسوا المساحة',
        },
        {
          p: 'رتّبوها كما سترتّبونها داخل الخزنة، وقيسوا العرض والعمق والارتفاع. انتبهوا لملفات A4 والعلب الأصلية للساعات، فهي تحدد العمق والارتفاع الأدنى.',
        },
        {
          h: 'الخطوة 3: أضيفوا مساحة للمستقبل',
        },
        {
          p: 'ما تملكونه اليوم سيزيد. ننصح بخزنة أكبر بمقدار واضح مما قستموه، فتغيير الخزنة بعد عامين أكلف بكثير من اختيار مقاس أكبر قليلًا الآن.',
        },
        {
          h: 'الخطوة 4: قيسوا المكان',
        },
        {
          ul: [
            'عرض المكان وعمقه وارتفاعه، داخل خزانة الملابس أو في الغرفة.',
            'المساحة اللازمة لفتح الباب بالكامل.',
            'قدرة الأرضية على تحمّل الوزن، خصوصًا للخزائن الكبيرة.',
          ],
        },
        {
          h: 'الخطوة 5: قيسوا الطريق',
        },
        {
          p: 'الأبواب والممرات والدرج والمصعد التي ستمرّ منها الخزنة. وإن كان البيت أو المكتب في طابق علوي، أخبرونا قبل الشراء لنتأكد من إمكانية التوصيل.',
        },
        {
          h: 'أرسلوا لنا القياسات',
        },
        {
          p: 'أرسلوا لنا ما قستموه وصورة المكان على واتساب، ونرشّح لكم المقاس المناسب من الخزائن المتوفرة.',
        },
      ],
      en: [
        {
          p: '“What size do I need?” is one of the questions we hear most. The answer does not come from guessing, but from a few simple steps you can take at home or in the office before visiting the showroom.',
        },
        {
          h: 'Step 1: Gather what you will keep',
        },
        {
          p: 'Put everything you plan to store on a table: jewellery boxes, cash, document folders, passports, watches. Include the things that usually stay outside the safe because they do not fit.',
        },
        {
          h: 'Step 2: Measure it',
        },
        {
          p: 'Arrange it as you would inside the safe, and measure the width, depth and height. Watch out for A4 folders and original watch boxes, which set the minimum depth and height.',
        },
        {
          h: 'Step 3: Add room for the future',
        },
        {
          p: 'What you own today will grow. We recommend a safe clearly larger than what you measured: replacing a safe in two years costs far more than choosing a slightly larger one now.',
        },
        {
          h: 'Step 4: Measure the spot',
        },
        {
          ul: [
            'The width, depth and height of the space, in a wardrobe or the room.',
            'The space needed for the door to open fully.',
            'Whether the floor can take the weight, especially for large safes.',
          ],
        },
        {
          h: 'Step 5: Measure the route',
        },
        {
          p: 'The doors, corridors, stairs and lift the safe will pass through. If the home or office is on an upper floor, tell us before you buy so we can confirm delivery is possible.',
        },
        {
          h: 'Send us the measurements',
        },
        {
          p: 'Send us your measurements and a photo of the spot on WhatsApp, and we will recommend the right size from the safes we carry.',
        },
      ],
    },
    products: ['uchida-compact-digital-safe', 'uchida-black-digital-safe', 'uchida-full-height-fire-resistant-safe'],
    links: [
      {
        category: 'home-safes',
      },
      {
        article: 'upper-floor-safe-delivery',
      },
      {
        article: 'choosing-a-home-safe',
      },
    ],
  },
]
