import { href } from '@/i18n/config'
import type { Locale } from './types'

type CategoryCopy = {
  /** Page heading, phrased the way people search ("… in Qatar"). */
  heading: string
  metaTitle: string
  description: string
  intro: string[]
  /** A sentence near the intro that links one article, so the category and the article do not compete. */
  articleLine?: { article: string; before: string; anchor: string; after: string }
}

/** Landing-page copy for each product category, keyed by category slug. */
export const categoryContent: Record<string, Record<Locale, CategoryCopy>> = {
  'fire-resistant-safes': {
    ar: {
      heading: 'خزنة مقاومة للحريق وخزائن نقود في قطر',
      metaTitle: 'خزنة مقاومة للحريق في قطر — خزائن نقود وتجوري بالبصمة',
      description:
        'خزنة مقاومة للحريق وخزائن نقود حديدية في قطر من UCHIDA وSAKURA وKUROGANE: أقفال بالبصمة والأرقام والمفتاح، بمقاسات للبيت والمحل والمؤسسة، مع توصيل مجاني.',
      intro: [
        'لحفظ النقود والمستندات والمقتنيات الثمينة من السرقة والحريق معًا. نوفّر خزائن حديدية بأقفال رقمية وبالبصمة ومفاتيح احتياطية، من الخزنة الصغيرة التي توضع في خزانة الملابس إلى الخزائن ببابين للبنوك والمؤسسات.',
        'من علامات UCHIDA وSAKURA، ومن KUROGANE اليابانية بخزائن Wing Safe ذات القفل الرقمي الدوّار. زورونا في معرضنا بسوق العين لتجربة الأقفال بأنفسكم، والتوصيل مجاني.',
      ],
    },
    en: {
      heading: 'Fireproof Safes and Cash Safes in Qatar',
      metaTitle: 'Fireproof Safes in Qatar — Cash Safes, Fingerprint & Keypad',
      description:
        'Fireproof and cash safes in Qatar from UCHIDA, SAKURA and KUROGANE: fire-rated steel safes with fingerprint, keypad and key locks. Free delivery.',
      intro: [
        'For keeping cash, documents and valuables safe from both theft and fire. We carry steel safes with digital and fingerprint locks and backup keys, from compact safes that fit in a wardrobe to double-door safes for banks and institutions.',
        'Choose from UCHIDA and SAKURA, and from KUROGANE of Japan with its Wing Safe range and combination dials. Visit our Souq Al Ein showroom to try the locks yourself; delivery is free.',
      ],
    },
  },
  'deposit-safes': {
    ar: {
      heading: 'خزنة إيداع وخزائن الإيداع الليلي في قطر',
      metaTitle: 'خزنة إيداع وإيداع ليلي في قطر للمحلات والمطاعم والمحطات',
      description:
        'خزائن إيداع UCHIDA في قطر: يودع الموظفون النقود عبر درج علوي دون فتح الخزنة، وتبقى الخزنة مقفلة بالرقم السري والمفتاح. للمحلات والمطاعم والفروع، مع توصيل مجاني.',
      intro: [
        'في المحلات والمطاعم ومحطات الوقود تُستلم النقود طوال اليوم، ولا ينبغي أن يعرف كل موظف الرقم السري. خزنة الإيداع تحل ذلك: تُودع النقود والأظرف عبر درج علوي، وتسقط داخل الخزنة المقفلة التي لا يفتحها إلا صاحب العمل.',
        'نوفّر خزائن إيداع من UCHIDA بأقفال رقمية ومفاتيح، منها خزنة الإيداع الليلي بدرج يُسحب للخارج لإيداع إيراد آخر اليوم.',
      ],
    },
    en: {
      heading: 'Deposit and Night Deposit Safes in Qatar',
      metaTitle: 'Deposit & Night Deposit Safes in Qatar for Shops',
      description:
        'UCHIDA deposit safes in Qatar: staff drop cash through a top drawer without opening the safe. For shops, restaurants and branches, with free delivery.',
      intro: [
        'Shops, restaurants and fuel stations take cash all day, and not every member of staff should know the code. A deposit safe solves that: cash and envelopes go in through a top drawer and drop into the locked body of the safe, which only the owner opens.',
        'We carry UCHIDA deposit safes with digital locks and keys, including a night deposit safe with a pull-out drawer for end-of-day takings.',
      ],
    },
  },
  'hotel-safes': {
    ar: {
      heading: 'مورد خزن فندقية للغرف في قطر',
      metaTitle: 'مورد خزن فندقية للغرف في قطر — بقفل رقمي أو مفتاح',
      description:
        'مورد خزنة فندقية في قطر: خزن SAKURA وUCHIDA لغرف الفنادق والشقق الفندقية وسكن الموظفين، بقفل رقمي بشاشة أو بمفتاح، مع توريد بالكميات وتوصيل مجاني.',
      intro: [
        'خزنة الغرفة من أول ما يبحث عنه النزيل: مكان صغير آمن لجواز السفر والنقود والهاتف والمجوهرات. نوفّر خزائن فندقية صغيرة توضع داخل خزانة الملابس أو أسفل المكتب، بقفل رقمي بشاشة من SAKURA حاصل على شهادة CE، أو بقفل مفتاح بسيط من UCHIDA باللون الأسود أو البيج.',
        'نورّد الخزن الفندقية بالكميات للفنادق والشقق الفندقية، وتناسب أيضًا المجمعات السكنية وسكن الموظفين والبيوت لمن يريد خزنة صغيرة. أخبرونا بعدد الغرف، ونجهّز عرض سعر لتجهيز فندق أو مبنى كامل، والتوصيل مجاني داخل قطر.',
      ],
    },
    en: {
      heading: 'Hotel Room Safes Supplier in Qatar',
      metaTitle: 'Hotel Room Safes Supplier in Qatar — Digital or Key Lock',
      description:
        'Hotel room safes supplier in Qatar: SAKURA and UCHIDA safes for hotels, serviced apartments and staff housing, digital or key lock, bulk supply, free delivery.',
      intro: [
        'An in-room safe is one of the first things guests look for: a small, secure place for passports, cash, phones and jewellery. We carry compact hotel safes that sit inside a wardrobe or under a desk, with a CE-approved SAKURA digital lock and display, or a simple UCHIDA key lock in black or beige.',
        'We supply hotel safes in bulk to hotels and serviced apartments, and they also suit residential compounds, staff housing and homes that need a small safe. Tell us the number of rooms and we will quote to equip a whole hotel or building, with free delivery across Qatar.',
      ],
    },
  },
  'luxury-safes': {
    ar: {
      heading: 'خزنة فاخرة وتجوري فخم في قطر',
      metaTitle: 'خزنة فاخرة وتجوري فخم في قطر — تصاميم خشبية ودوّار ساعات',
      description:
        'خزنة فاخرة وتجوري فخم في قطر للبيت والمجلس ومكاتب الإدارة: تشطيبات خشب الجوز وواجهات مضلّعة ومزخرفة، وخزائن مجوهرات بنقشة الرخام، وخزائن بدوّار ساعات.',
      intro: [
        'خزائن صُمّمت لتبقى ظاهرة: تشطيبات خشب الجوز، وأبواب بنقشة الرخام الأسود والأبيض، وواجهات مضلّعة، وأبواب مزخرفة بالزهور من SAKURA، وخزنة UCHIDA الحمراء بأدراج جلدية. حماية جادة بمظهر قطعة أثاث راقية.',
        'ومنها خزائن المجوهرات بتجهيز داخلي بنقشة الرخام، وخزائن بدوّار ساعات مدمج يُبقي الساعات الأوتوماتيكية تعمل وهي في أمان.',
      ],
    },
    en: {
      heading: 'Luxury Safes in Qatar',
      metaTitle: 'Luxury Safes in Qatar — Wood, Colour and Watch Winder Safes',
      description:
        'Luxury safes in Qatar for homes, majlis and offices: walnut finishes, fluted and floral fronts, marble-finish jewellery safes and watch winder safes.',
      intro: [
        'Safes made to be seen: walnut finishes, black and white marble-effect doors, fluted fronts, SAKURA floral doors and the red UCHIDA safe with leather drawers. Serious protection that looks like fine furniture.',
        'The range includes jewellery safes with marble-finish interiors and safes with a built-in watch winder that keeps automatic watches running while they are locked away.',
      ],
    },
  },
  'jewellery-watch-interiors': {
    ar: {
      heading: 'خزنة مجوهرات وساعات في قطر',
      metaTitle: 'خزائن وتجوري مجوهرات للبيع في قطر — أدراج مخملية وشنط سفر',
      description:
        'خزنة مجوهرات للبيع في قطر بتجهيز داخلي حسب الطلب: أدراج مبطّنة بالمخمل للعقود والخواتم والساعات، وشنط مجوهرات للسفر، مع توصيل مجاني لكل قطر.',
      intro: [
        'المجوهرات تحتاج إلى أكثر من الحماية: أدراج مبطّنة بالمخمل، ومجسّمات للعقود، وبكرات للخواتم، ووسائد للساعات، حتى لا تتلامس القطع أو تُخدش. نصمّم التجهيز الداخلي لكل عميل بحسب مقتنياته، ولا نبدأ العمل إلا بعد موافقته على التصميم.',
        'ولحمل المجوهرات خارج البيت نقدّم شنط مجوهرات مقسّمة من الداخل للسفر والفنادق والحفلات والأعراس، بتصميم خاص لا تجدونه في مكان آخر في قطر.',
        'لشراء خزنة مجوهرات في قطر زورونا في معرضنا بسوق العين على طريق سلوى في الدوحة، أو راسلونا على واتساب واطلبوا عرض سعر. التوصيل مجاني إلى كل مناطق قطر: الدوحة والريان والوكرة ولوسيل والخور وأم صلال وغيرها.',
      ],
    },
    en: {
      heading: 'Jewellery and Watch Safes in Qatar',
      metaTitle: 'Jewellery Safes for Sale in Qatar — Velvet-Lined Drawers',
      description:
        'Jewellery safes for sale in Qatar with made-to-order interiors: velvet-lined drawers for necklaces, rings and watches, travel cases, and free delivery.',
      intro: [
        'Jewellery needs more than protection: velvet-lined drawers, necklace busts, ring rolls and watch cushions keep pieces from touching or scratching. We design each interior around the owner’s collection and start work only once the design is approved.',
        'For taking jewellery out of the house, our travel cases are divided inside for trips, hotels, parties and weddings, a design of our own you will not find anywhere else in Qatar.',
        'To buy a jewellery safe in Qatar, visit our showroom at Souq Al Ein on Salwa Road, Doha, or message us on WhatsApp for a quotation. Delivery is free anywhere in Qatar, including Doha, Al Rayyan, Al Wakrah, Lusail, Al Khor and Umm Salal.',
      ],
    },
  },
  'filing-cabinets': {
    ar: {
      heading: 'دواليب ملفات مقاومة للحريق وخزانة ملفات حديد في قطر للمكاتب والشركات',
      metaTitle: 'دواليب ملفات مقاومة للحريق في قطر للمكاتب والشركات',
      description:
        'دواليب ملفات مقاومة للحريق وخزانة ملفات حديد في قطر للمكاتب والشركات: UCHIDA وSAKURA وGODREJ من درجين إلى خمسة أدراج، مع عروض أسعار للكميات.',
      intro: [
        'لحفظ الملفات والعقود والسجلات بترتيب وأمان. نوفّر خزائن ملفات حديدية من GODREJ بدرجين وثلاثة وخمسة أدراج للعمل اليومي، وخزائن سجلات مقاومة للحريق من UCHIDA وSAKURA للمستندات الأصلية التي لا يمكن تعويضها.',
        'أقفال بمفتاح لكل درج أو بلوحة أرقام رقمية، بألوان تناسب أي مكتب. ونجهّز عروض أسعار شاملة لتجهيز الأرشيف الكامل مع التوصيل المجاني.',
        'وللطلبات الكبيرة من الشركات والمكاتب والجهات الحكومية، أرسلوا لنا عدد الخزائن والأدراج المطلوبة، وهل تحتاجون خزائن مقاومة للحريق، عبر نموذج طلب عرض السعر أو واتساب، ونرسل عرض سعر شاملًا. ويخضع توصيل الخزائن التي يزيد وزنها على 50 كجم للتقييد طبقًا للموقع الداخلي للعميل.',
      ],
    },
    en: {
      heading: 'Fire-Resistant and Steel Filing Cabinets in Qatar for Offices and Companies',
      metaTitle: 'Fire-Resistant Filing Cabinets in Qatar for Offices & Companies',
      description:
        'Fire-resistant filing cabinets in Qatar for offices and companies from UCHIDA and SAKURA, plus GODREJ steel filing cabinets with two to five drawers.',
      intro: [
        'For keeping files, contracts and records organised and secure. We carry GODREJ steel filing cabinets with two, three and five drawers for everyday work, and fire-resistant records cabinets from UCHIDA and SAKURA for originals that cannot be replaced.',
        'Choose a key lock on every drawer or a digital keypad, in finishes that suit any office. We prepare full quotations for equipping a whole archive, with free delivery.',
        'For larger orders from companies, offices and government bodies, send us the number of cabinets and drawers you need, and whether they must be fire-resistant, through the quote form or WhatsApp, and we will send a full quotation. Delivery of cabinets over 50 kg is subject to restrictions depending on access at the customer’s site.',
      ],
    },
  },
  'key-cabinets': {
    ar: {
      heading: 'خزانة مفاتيح في قطر للفنادق والشركات',
      metaTitle: 'خزانة مفاتيح في قطر للفنادق والشركات والمجمعات السكنية',
      description:
        'خزانة مفاتيح UCHIDA في قطر تُعلّق على الجدار، بخطافات مرقّمة وميداليات ملوّنة وقفل بمفتاح، للفنادق والمجمعات السكنية والشركات ومعارض السيارات.',
      intro: [
        'حين تكثر المفاتيح يصبح ترتيبها ضرورة: خزانة المفاتيح تمنح كل مفتاح خطافًا مرقّمًا، وتُقفل بمفتاح حتى لا يصل إليها إلا المسؤول.',
        'نوفّر خزائن مفاتيح UCHIDA بخطافات مرقّمة وميداليات صفراء وزرقاء لتصنيف المفاتيح حسب المبنى أو الطابق أو السيارة، مناسبة للفنادق والمجمعات السكنية والشركات ومعارض السيارات وفرق الصيانة.',
      ],
    },
    en: {
      heading: 'Key Cabinets in Qatar',
      metaTitle: 'Key Cabinets in Qatar for Hotels, Companies and Compounds',
      description:
        'UCHIDA wall-mounted key cabinets in Qatar with numbered hooks, colour-coded tags and a key lock, for hotels, residential compounds, companies and car showrooms.',
      intro: [
        'When keys multiply, order becomes essential: a key cabinet gives every key a numbered hook and locks so only the person in charge can reach them.',
        'We carry UCHIDA key cabinets with numbered hooks and yellow and blue tags to sort keys by building, floor or vehicle, ideal for hotels, compounds, companies, car showrooms and maintenance teams.',
      ],
    },
  },
  'cash-boxes': {
    ar: {
      heading: 'صندوق نقود بقفل في قطر',
      metaTitle: 'صندوق نقود بقفل في قطر — صندوق كاش للمحلات والكاشير',
      description:
        'صندوق نقود بقفل من UCHIDA في قطر للمحلات والكاشير: أقفال رقمية دوّارة أو لوحة أرقام، ودرج نقود أمامي، ومنها صندوق محمول بمقبض لنقل النقود.',
      intro: [
        'لحفظ نقود اليوم عند الكاونتر أو نقلها بأمان. صناديق النقود أصغر من الخزنة وأسرع في الاستخدام، وتُقفل بأقفال رقمية دوّارة أو بلوحة أرقام مع مفتاح احتياطي.',
        'نوفّر صناديق UCHIDA بدرج أمامي للكاشير، وصندوقًا رقميًا يُفتح درجه بزر، وصندوقًا محمولًا بمقبض لنقل النقود بين المحل والمكتب والبنك.',
      ],
    },
    en: {
      heading: 'Cash Boxes with Locks in Qatar',
      metaTitle: 'Cash Box with Lock in Qatar — Cashier Boxes, Dial & Keypad',
      description:
        'UCHIDA cash boxes with locks in Qatar for shops and cashiers: combination dials or a keypad, a front cash drawer, and a portable box with a handle.',
      intro: [
        'For keeping the day’s cash at the counter or moving it safely. Cash boxes are smaller and quicker to use than a safe, locked by combination dials or a keypad with a backup key.',
        'We carry UCHIDA cash boxes with a front cashier drawer, a digital box whose drawer opens at the push of a button, and a portable box with a handle for carrying cash between the shop, the office and the bank.',
      ],
    },
  },
  'steel-cupboards': {
    ar: {
      heading: 'دولاب حديد وخزائن حديدية مكتبية في قطر',
      metaTitle: 'دولاب حديد وخزائن حديدية مكتبية في قطر — GODREJ',
      description:
        'دولاب حديد وخزائن حديدية مكتبية من GODREJ في قطر: بباب واحد أو بابين أو بأبواب زجاجية، لحفظ الملفات والأدوات في المكاتب والمدارس والمؤسسات، مع توصيل مجاني.',
      intro: [
        'الخزانة الحديدية أساس كل مكتب منظّم: تحفظ الملفات والأدوات والمستلزمات خلف باب متين يُقفل. نوفّرها من GODREJ، الاسم الذي يصنع الخزائن في الهند منذ عام 1902.',
        'بباب واحد أو بابين، وبأبواب زجاجية لعرض المحتوى، وخزانة مكتبية خشبية بواجهة زجاجية، بألوان الرمادي والبيج والأبيض.',
      ],
    },
    en: {
      heading: 'Steel and Office Cupboards in Qatar',
      metaTitle: 'Steel & Metal Cupboards in Qatar — GODREJ Office Cabinets',
      description:
        'GODREJ steel cupboards and office cabinets in Qatar: one door, two doors or glass doors, for offices, schools and institutions, with free delivery.',
      intro: [
        'A steel cupboard is the backbone of an organised office: files, tools and supplies behind a sturdy locking door. We carry them from GODREJ, a name that has made safes in India since 1902.',
        'Choose one or two doors, glass doors to display the contents, or a wooden office cabinet with a glass front, in grey, beige and white.',
      ],
    },
  },
  'steel-lockers': {
    ar: {
      heading: 'مورد لوكرات حديد في قطر للموظفين والمدارس والنوادي',
      metaTitle: 'مورد لوكرات حديد في قطر للموظفين والمدارس والنوادي',
      description:
        'مورد لوكرات حديد في قطر للشركات والمكاتب والمدارس والمصانع والنوادي: لوكرات GODREJ من باب إلى ستة أبواب، مع عروض أسعار للكميات وتوصيل مجاني.',
      articleLine: { article: 'rust-resistant-steel-lockers-in-qatar', before: 'تختارون لوكرات لمكان رطب؟ اقرؤوا دليلنا عن ', anchor: 'لوكرات حديد مقاومة للصدأ في قطر', after: '.' },
      intro: [
        'اللوكر يمنح كل موظف أو طالب مكانًا خاصًا بقفل لحفظ أغراضه. نوفّر لوكرات GODREJ الحديدية من باب واحد لتعليق الملابس وزيّ العمل إلى ستة أبواب للهواتف والمحافظ.',
        'أخبرونا بعدد الأشخاص وما يحتاج كل منهم إلى حفظه، ونرشّح لكم التوزيع المناسب مع عرض سعر شامل.',
        'نورّد اللوكرات بالكميات للشركات والمكاتب والمدارس والمصانع والنوادي الرياضية وسكن العمال: أرسلوا لنا عدد الموظفين أو الطلاب وعدد المواقع عبر نموذج طلب عرض السعر أو واتساب، ونرسل لكم عرض سعر شاملًا بعدد الأعمدة والأبواب والألوان، والتوصيل مجاني داخل قطر.',
      ],
    },
    en: {
      heading: 'Steel Lockers Supplier in Qatar',
      metaTitle: 'Steel Lockers Supplier in Qatar — Staff, School & Gym Lockers',
      description:
        'Steel lockers supplier in Qatar for companies, offices, schools, factories and gyms: GODREJ lockers with one to six doors, bulk quotes and free delivery.',
      articleLine: { article: 'rust-resistant-steel-lockers-in-qatar', before: 'Choosing lockers for a humid space? Read our guide to ', anchor: 'rust-proof steel lockers in Qatar', after: '.' },
      intro: [
        'A locker gives every employee or student a private, lockable place for their belongings. We carry GODREJ steel lockers from a single door for hanging uniforms to six doors for phones and wallets.',
        'Tell us how many people need lockers and what each needs to store, and we will recommend the right layout with a full quotation.',
        'We supply lockers in bulk to companies, offices, schools, factories, gyms and labour accommodation: send us the number of staff or students and sites through the quote form or WhatsApp, and we will send a full quotation with the number of columns, doors and colours, with free delivery within Qatar.',
      ],
    },
  },
  'home-safes': {
    ar: {
      heading: 'خزنة منزلية وخزائن للبيت في قطر',
      metaTitle: 'خزنة منزلية وتجوري للبيت في قطر — خزائن صغيرة ونقود ومجوهرات',
      description:
        'خزائن منزلية في قطر: خزنة منزلية صغيرة لخزانة الملابس، وخزائن نقود منزلية بالبصمة والأرقام، وخزائن مجوهرات للبيت، من UCHIDA وSAKURA وKUROGANE، مع توصيل مجاني.',
      intro: [
        'الخزنة المنزلية تحفظ النقود والذهب وجوازات السفر والعقود في مكان واحد آمن داخل البيت. جمعنا هنا الخزائن التي تناسب البيوت: خزائن صغيرة توضع داخل خزانة الملابس، وخزائن نقود بالبصمة والأرقام والمفتاح، وخزائن للمجوهرات والساعات بتجهيز داخلي.',
        'لا توجد خزنة واحدة هي أفضل خزنة منزلية للجميع: الأفضل هي التي تناسب ما ستحفظونه والمكان الذي ستوضع فيه. لاختيار المقاس والقفل المناسبين اقرؤوا دليلنا «كيف تختارون خزنة البيت المناسبة»، أو زورونا في معرضنا بسوق العين لتجربة الأقفال بأنفسكم. التوصيل مجاني داخل قطر.',
      ],
    },
    en: {
      heading: 'Home Safes in Qatar',
      metaTitle: 'Home Safes in Qatar — Small, Cash and Jewellery Safes',
      description:
        'Home safes in Qatar: small wardrobe safes, cash safes with fingerprint and keypad locks, and jewellery safes from UCHIDA, SAKURA and KUROGANE.',
      intro: [
        'A home safe keeps cash, gold, passports and contracts together in one secure place at home. Here are the safes that suit a house: compact safes that fit inside a wardrobe, cash safes with fingerprint, keypad and key locks, and jewellery and watch safes with fitted interiors.',
        'There is no single best home safe for everyone: the best one fits what you will keep in it and where it will stand. To choose the right size and lock, read our guide on choosing a home safe, or visit our Souq Al Ein showroom to try the locks yourself. Delivery is free across Qatar.',
      ],
    },
  },
}

/** Landing pages that gather products from several categories, keyed like categoryContent. */
export const collections: Record<string, { label: Record<Locale, string>; products: string[]; article?: string }> = {
  'home-safes': {
    label: { ar: 'الخزائن المنزلية', en: 'Home Safes' },
    article: 'choosing-a-home-safe',
    products: [
      'uchida-compact-digital-safe',
      'sakura-compact-digital-hotel-safe',
      'uchida-fingerprint-safe',
      'sakura-fingerprint-safe',
      'sakura-multi-lock-safe',
      'kurogane-compact-wing-safe',
      'uchida-black-digital-safe',
      'uchida-white-safe-with-steel-shelves',
      'sakura-floral-safe',
      'uchida-red-safe-with-leather-drawers',
      'uchida-fire-resistant-jewellery-and-watch-safe',
      'marble-interior-jewellery-safe',
      'watch-winder-safe',
    ],
  },
}

/** A category's landing page, or the filtered catalogue for a category without one. */
export const categoryHref = (locale: Locale, slug: string) =>
  categoryContent[slug] ? href(locale, `categories/${slug}`) : `${href(locale, 'products')}?category=${slug}`
