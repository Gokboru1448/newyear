import type { TrilingualText } from './types.js';

export type SemanticRelationGroup =
  | 'brother'
  | 'sister'
  | 'mother'
  | 'father'
  | 'teacher'
  | 'work'
  | 'romance'
  | 'kinship'
  | 'dynamic';

export interface AnalyzedCategoryResult {
  group: SemanticRelationGroup;
  label: string;
  quotes: readonly TrilingualText[];
}

const KEYWORD_GROUPS: ReadonlyArray<{
  group: Exclude<SemanticRelationGroup, 'dynamic'>;
  tokens: readonly string[];
}> = [
  {
    group: 'brother',
    tokens: ['brother', 'bro', 'bhai', 'bhaiya', 'bhayya', 'broski', 'بھائی', 'بھیا'],
  },
  {
    group: 'sister',
    tokens: ['sister', 'sis', 'behan', 'behn', 'behna', 'baji', 'aapi', 'didi', 'بہن', 'باجی', 'آپی'],
  },
  {
    group: 'mother',
    tokens: ['mother', 'mom', 'mommy', 'mama', 'maa', 'ammi', 'ami', 'walida', 'ummi', 'امی', 'ماں', 'والدہ', 'ممی'],
  },
  {
    group: 'father',
    tokens: ['father', 'dad', 'daddy', 'papa', 'abbu', 'abu', 'baba', 'abba', 'walid', 'ابو', 'بابا', 'والد', 'ابا'],
  },
  {
    group: 'teacher',
    tokens: ['teacher', 'sir', 'madam', 'maam', 'ustad', 'ustaad', 'mentor', 'professor', 'prof', 'coach', 'tutor', 'استاد', 'معلم', 'سر', 'میم'],
  },
  {
    group: 'work',
    tokens: ['boss', 'manager', 'ceo', 'director', 'colleague', 'coworker', 'team', 'teammate', 'client', 'office', 'staff', 'employee', 'founder', 'business', 'باس', 'ٹیم', 'کولیگ', 'ساتھی'],
  },
  {
    group: 'romance',
    tokens: ['fiance', 'fiancee', 'crush', 'love', 'lover', 'soulmate', 'jaan', 'sweetheart', 'darling', 'beloved', 'mangetar', 'منگیتر', 'محبوب', 'جان'],
  },
  {
    group: 'kinship',
    tokens: [
      'cousin', 'uncle', 'aunt', 'aunty', 'chacha', 'chachu', 'mamu', 'mamoo',
      'khala', 'phupo', 'phupho', 'taya', 'taaya', 'son', 'daughter', 'beta',
      'beti', 'child', 'nephew', 'niece', 'grandpa', 'grandma', 'dada', 'dadi',
      'nana', 'nani', 'کزن', 'چچا', 'ماموں', 'خالہ', 'بیٹا', 'بیٹی',
    ],
  },
];

const STATIC_GROUP_QUOTES: Record<Exclude<SemanticRelationGroup, 'kinship' | 'dynamic'>, readonly TrilingualText[]> = {
  brother: [
    {
      en: 'Having a brother like you is a lifelong shield of strength. May 2027 bring you bold victories, steady health, and pride in every step!',
      roman: 'Tum jaisa bhai hona zindagi bhar ki taaqat aur fakhar hai. Dua hai 2027 tumhare liye badi kamyabiyan, sehat aur khushiyan lekar aaye!',
      ur: 'تم جیسا بھائی ہونا زندگی بھر کا سہارا اور فخر ہے۔ دعا ہے کہ 2027 تمہارے لیے شاندار کامیابیاں، صحت اور بے شمار خوشیاں لے کر آئے!',
    },
    {
      en: 'From childhood mischief to grown-up battles, thank you for always having my back, brother. Wishing you an unstoppable 2027!',
      roman: 'Bachpan ki shararton se lekar aaj tak har mushkil mein mera sath dene ka shukriya bhai. Tumhein 2027 ki har jeet mubarak ho!',
      ur: 'بچپن کی شرارتوں سے لے کر آج تک ہر موڑ پر میرا ساتھ دینے کا شکریہ بھائی۔ تمہیں سال 2027 کی ہر کامیابی مبارک ہو!',
    },
    {
      en: 'May Allah protect your smile, elevate your career, and bless every path you walk throughout 2027, dear brother.',
      roman: 'Allah kare 2027 mein mere pyare bhai ki muskurahat hamesha salamat rahe, taraqqi ho aur har raasta aasaan ho.',
      ur: 'اللہ کرے 2027 میں میرے پیارے بھائی کی مسکراہٹ ہمیشہ سلامت رہے، ترقی عطا ہو اور ہر راستہ آسان ہو جائے۔',
    },
    {
      en: 'A brother is a friend given by nature and a protector chosen by heart—may 2027 reward your hard work tenfold!',
      roman: 'Bhai qudrat ki taraf se diya gaya sab se sacha dost hota hai — dua hai 2027 tumhari mehnat ka sab se behtareen phal de!',
      ur: 'بھائی قدرت کا عطا کردہ سب سے سچا دوست اور محافظ ہوتا ہے — دعا ہے 2027 تمہاری محنت کو دس گنا کامیابیوں سے نوازے!',
    },
    {
      en: 'Here is to more late-night talks, shared laughs, and celebrating your biggest milestones together in 2027, bro!',
      roman: 'Dua hai ke 2027 mein hamari gap-shap, qahqahay aur tumhari badi kamyabiyon ke jashn yunhi jaari rahein, bhai!',
      ur: 'دعا ہے کہ 2027 میں ہماری محفلیں، قہقہے اور تمہاری بڑی کامیابیوں کا جشن یونہی جاری رہے، میرے بھائی!',
    },
    {
      en: 'No matter how far life takes us, you will always be my proudest support. Happy New Year 2027 to the best brother!',
      roman: 'Zindagi hamein kahin bhi le jaye, tum hamesha mera sab se bada sahara rahoge. Duniya ke behtareen bhai ko 2027 mubarak!',
      ur: 'زندگی ہمیں کہیں بھی لے جائے، تم ہمیشہ میرا سب سے بڑا سہارا رہو گے۔ دنیا کے بہترین بھائی کو نیا سال 2027 مبارک!',
    },
    {
      en: 'Step into 2027 with fearless confidence, brother—you were built for greatness, and your brightest year is just beginning.',
      roman: 'Bhai, bekhauf hauslay ke sath 2027 mein qadam rakho — tumhara sab se roshan aur kamyab saal ab shuru ho raha hai!',
      ur: 'بھائی، بلند حوصلے کے ساتھ 2027 میں قدم رکھو — تمہارا سب سے روشن اور کامیاب سال اب شروع ہونے جا رہا ہے!',
    },
  ],
  sister: [
    {
      en: 'A sister fills every corner of life with warmth and grace. Wishing my dear sister a glowing 2027 full of peace, love, and smiles!',
      roman: 'Behan zindagi ke har goshe ko muhabbat aur raunak se bhar deti hai. Meri pyari behan ko 2027 sukoon aur khushiyon ke sath mubarak!',
      ur: 'بہن زندگی کے ہر گوشے کو محبت اور رونق سے بھر دیتی ہے۔ میری پیاری بہن کو 2027 سکون، صحت اور مسکراہٹوں کے ساتھ مبارک!',
    },
    {
      en: 'Thank you for being my confidante, my cheerleader, and my blessing, sis. May 2027 answer every prayer in your heart!',
      roman: 'Har baat samajhne aur har waqt duaon mein yaad rakhne ka shukriya behna. Dua hai 2027 tumhari har tamanna poori kare!',
      ur: 'میری ہر بات سمجھنے اور ہمیشہ دعاؤں میں یاد رکھنے کا شکریہ بہنا۔ دعا ہے 2027 تمہارے دل کی ہر دعا قبول فرمائے!',
    },
    {
      en: 'May 2027 bring my wonderful sister gentle mornings, proud achievements, radiant health, and happiness that never fades.',
      roman: 'Dua hai ke 2027 meri pyari behan ke liye roshan subhein, kamyabiyan, achi sehat aur hamesha ki khushiyan lekar aaye.',
      ur: 'دعا ہے کہ 2027 میری پیاری بہن کے لیے روشن صبحیں، شاندار کامیابیاں، بہترین صحت اور لازوال خوشیاں لے کر آئے۔',
    },
    {
      en: 'Having a sister like you makes every season brighter—cheers to making unforgettable memories together in 2027!',
      roman: 'Tum jaisi behan ka sath har mausam ko khubsurat bana deta hai — chalo 2027 mein aur bhi pyari yaadein banate hain!',
      ur: 'تم جیسی بہن کا ساتھ ہر موسم کو خوبصورت بنا دیتا ہے — دعا ہے 2027 میں ہم مزید یادگار لمحات ساتھ گزاریں!',
    },
    {
      en: 'No gift shines brighter than a sister’s unconditional care. Wishing you endless barakah, safety, and joy throughout 2027!',
      roman: 'Behan ke khuloos aur pyar se badh kar koi tohfa nahi. Dua hai 2027 mein tum par Allah ki rehmat aur barkat barasti rahe!',
      ur: 'بہن کے خلوص اور محبت سے بڑھ کر کوئی تحفہ نہیں۔ دعا ہے 2027 میں تم پر اللہ کی بے شمار رحمتیں اور برکتیں نازل ہوں!',
    },
    {
      en: 'May every dream you carry quietly into 2027 blossom into something breathtaking, dearest sister.',
      roman: 'Meri pyari behan, jo khwab tum ne dil mein sajaye hain, dua hai ke 2027 mein wo sab khubsurat haqeeqat ban jayein.',
      ur: 'میری پیاری بہن، جو خواب تم نے دل میں سجائے ہیں، دعا ہے کہ 2027 میں وہ سب خوبصورت حقیقت بن جائیں۔',
    },
    {
      en: 'Happy New Year 2027, sis! Keep shining with your kind heart—this year belongs to your happiness and growth.',
      roman: 'Naya saal 2027 mubarak behna! Apne naram dil aur muskurahat ke sath yunhi chamakti raho — ye saal tumhari khushiyon ka hai.',
      ur: 'نیا سال 2027 مبارک ہو بہنا! اپنے نرم دل اور مسکراہٹ کے ساتھ یونہی چمکتی رہو — یہ سال تمہاری خوشیوں کا سال ہے۔',
    },
  ],
  mother: [
    {
      en: 'Everything I am rests upon your prayers, Mom. May 2027 bless you with glowing health, quiet peace, and endless reasons to smile.',
      roman: 'Ammi, aaj main jo kuch bhi hoon aap ki duaon ki badaulat hoon. Dua hai 2027 aap ko sehat, sukoon aur hamesha ki muskurahat de.',
      ur: 'امی جان، آج میں جو کچھ بھی ہوں آپ کی دعاؤں کی بدولت ہوں۔ دعا ہے کہ 2027 آپ کو صحت، سکون اور لازوال خوشیاں عطا فرمائے۔',
    },
    {
      en: 'No blessing in this universe compares to a mother’s love. Wishing you a deeply serene, healthy, and joyful 2027, dearest Mom!',
      roman: 'Kainat ki koi nemat maa ki muhabbat ka muqabla nahi kar sakti. Pyari Ammi ko 2027 mein sehat, barkat aur khushiyan mubarak!',
      ur: 'کائنات کی کوئی نعمت ماں کی محبت کا مقابلہ نہیں کر سکتی۔ پیاری امی کو نیا سال 2027 صحت، برکت اور خوشیوں کے ساتھ مبارک!',
    },
    {
      en: 'May Allah lengthen your shadow of warmth over our family and fill every day of 2027 with comfort and ease for you, Mom.',
      roman: 'Allah aap ka saya hamesha hamare saron par salamat rakhe aur 2027 ka har din aap ke liye aasani aur sukoon lekar aaye, Ammi.',
      ur: 'اللہ آپ کا سایہ ہمیشہ ہمارے سروں پر سلامت رکھے اور 2027 کا ہر دن آپ کے لیے راحت، عافیت اور سکون لے کر آئے، امی۔',
    },
    {
      en: 'Your patience turned our home into paradise—may 2027 return a fraction of the happiness you have given us all your life.',
      roman: 'Aap ke sabar aur pyar ne hamare ghar ko jannat banaya — dua hai 2027 aap ki zindagi ko har khushi aur aaram se bhar de.',
      ur: 'آپ کے صبر اور محبت نے ہمارے گھر کو جنت بنایا — دعا ہے 2027 آپ کی زندگی کو بے شمار خوشیوں اور راحتوں سے بھر دے۔',
    },
    {
      en: 'Happy New Year 2027, Mom! May every morning greet you gently, and may your heart always stay proud and worry-free.',
      roman: 'Naya saal 2027 mubarak Ammi! Dua hai aap ki har subah khushgawar ho aur aap ka dil hamesha mutmain aur khush rahe.',
      ur: 'نیا سال 2027 مبارک ہو امی! دعا ہے آپ کی ہر صبح خوشگوار ہو اور آپ کا دل ہمیشہ مطمئن اور فکر سے آزاد رہے۔',
    },
    {
      en: 'Thank you for every silent sacrifice and midnight prayer. Wishing the queen of our home a blessed and radiant 2027!',
      roman: 'Aap ki har qurbani aur raat ki duaon ka shukriya. Hamare ghar ki raunak ko barkaton bhara 2027 mubarak!',
      ur: 'آپ کی ہر قربانی اور خاموش دعا کا شکریہ۔ ہمارے گھر کی رونق کو برکتوں اور رحمتوں بھرا نیا سال 2027 مبارک!',
    },
    {
      en: 'As 2027 begins, my biggest prayer is your safety, wellness, and constant joy beside us, Mom.',
      roman: '2027 ke aaghaz par meri sab se badi dua yahi hai ke Ammi hamesha sehatmand, salamat aur hamare sath khush rahein.',
      ur: '2027 کے آغاز پر میری سب سے بڑی دعا یہی ہے کہ امی جان ہمیشہ صحت مند، سلامت اور ہمارے ساتھ خوش رہیں۔',
    },
  ],
  father: [
    {
      en: 'Your quiet strength has always been our greatest shelter, Dad. Wishing you glowing health, honor, and peace throughout 2027.',
      roman: 'Abbu, aap ki himmat aur mehnat hamesha hamara sab se bada sahara rahi hai. Dua hai 2027 aap ko sehat, izzat aur sukoon de.',
      ur: 'ابو جان، آپ کا حوصلہ اور محنت ہمیشہ ہمارا سب سے بڑا سہارا رہی ہے۔ دعا ہے 2027 آپ کو صحت، عزت اور سکون عطا فرمائے۔',
    },
    {
      en: 'Thank you for teaching me integrity by living it every day, Dad. May 2027 bring proud smiles and restful days your way!',
      roman: 'Zindagi ko imaandari aur waqar se jeena sikhane ka shukriya Baba. Dua hai 2027 aap ke liye fakhar aur sukoon ke din laye!',
      ur: 'زندگی کو دیانتداری اور وقار سے جینا سکھانے کا شکریہ بابا۔ دعا ہے 2027 آپ کے لیے فخر اور راحت کے دن لے کر آئے!',
    },
    {
      en: 'May Allah protect your health, bless your wisdom, and keep you smiling beside us in every month of 2027, dear Father.',
      roman: 'Allah kare 2027 ke har mahine Abbu ki sehat achi rahe, unka saya salamat rahe aur ghar mein khushiyan barasti rahein.',
      ur: 'اللہ کرے 2027 کے ہر مہینے والدِ محترم کی صحت اچھی رہے، ان کا سایہ سلامت رہے اور خوشیاں یونہی برستی رہیں۔',
    },
    {
      en: 'No words can repay a father’s silent sacrifices—wishing the pillar of our family a peaceful, prosperous 2027!',
      roman: 'Baap ki khamosh qurbaniyon ka badla lafzon mein nahi diya ja sakta — hamari family ke satoon ko khushiyon bhara 2027 mubarak!',
      ur: 'باپ کی خاموش قربانیوں کا حق الفاظ میں ادا نہیں ہو سکتا — ہمارے خاندان کے ستون کو خوشیوں بھرا 2027 مبارک!',
    },
    {
      en: 'Here is to making you even prouder in 2027, Dad. May ease, joy, and good health follow every step you take.',
      roman: 'Dua hai ke 2027 mein hum aap ka naam aur roshan karein, Abbu — aur aap ki zindagi mein hamesha aasani aur khushi rahe.',
      ur: 'دعا ہے کہ 2027 میں ہم آپ کا نام مزید روشن کریں، ابو — اور آپ کی زندگی میں ہمیشہ آسانی و عافیت رہے۔',
    },
    {
      en: 'Happy New Year 2027, Dad! Your guidance is my compass, and your prayers are my greatest treasure.',
      roman: 'Naya saal 2027 mubarak Baba! Aap ki naseehat meri rehnuma hai aur aap ki duayein meri sab se badi daulat hain.',
      ur: 'نیا سال 2027 مبارک ہو بابا! آپ کی نصیحت میری رہنما ہے اور آپ کی دعائیں میری سب سے بڑی دولت ہیں۔',
    },
    {
      en: 'Wishing my role model a calm, bright, and deeply fulfilling 2027—thank you for standing tall for all of us.',
      roman: 'Mere hero aur role model ko 2027 dil se mubarak — har mushkil mein chattan ki tarah kharay rehne ka shukriya.',
      ur: 'میرے رول ماڈل کو نیا سال 2027 دل سے مبارک — ہر مشکل میں چٹان کی طرح ہمارے ساتھ کھڑے رہنے کا شکریہ۔',
    },
  ],
  teacher: [
    {
      en: 'A great teacher lights candles that shine for a lifetime. Thank you for your wisdom—wishing you a deeply rewarding 2027!',
      roman: 'Ek behtareen ustad wo chiragh jalata hai jo umar bhar roshni deta hai. Aap ki rehnumai ka shukriya — shandar 2027 mubarak!',
      ur: 'ایک عظیم استاد وہ چراغ روشن کرتا ہے جو عمر بھر راہ دکھاتا ہے۔ آپ کی رہنمائی کا شکریہ — شاندار سال 2027 مبارک!',
    },
    {
      en: 'Your patience and encouragement shaped more futures than you know. May 2027 bring you immense respect, health, and happiness.',
      roman: 'Aap ke sabar aur hosla afzai ne beshumar zindagiyan sanwari hain. Dua hai 2027 aap ke liye izzat, sehat aur sukoon laye.',
      ur: 'آپ کے صبر اور حوصلہ افزائی نے بے شمار مستقبل سنوارے ہیں۔ دعا ہے 2027 آپ کے لیے بے پناہ عزت، صحت اور خوشیاں لائے۔',
    },
    {
      en: 'Grateful to walk into 2027 carrying the lessons and values you taught with such grace. Happy New Year!',
      roman: 'Aap ki sikhayi hui taleem aur aqdaar ke sath 2027 mein qadam rakhne par fakhar hai. Naya saal dil se mubarak!',
      ur: 'آپ کی سکھائی ہوئی تعلیم اور اقدار کے ساتھ 2027 میں قدم رکھنے پر فخر ہے۔ نیا سال دل کی گہرائیوں سے مبارک!',
    },
    {
      en: 'May 2027 honor your dedication with joyful moments, thriving students, and peace that warms your heart every day.',
      roman: 'Dua hai ke 2027 mein aap ki mehnat ko izzat mile, shaagirdon ki kamyabiyon se dil khush ho aur sehat salamat rahe.',
      ur: 'دعا ہے کہ 2027 آپ کی محنت کو مزید وقار بخشے، شاگردوں کی کامیابیوں سے دل شاد ہو اور صحت ہمیشہ اچھی رہے۔',
    },
    {
      en: 'Not every hero wears a cape—some stand in classrooms and change lives. Wishing you an extraordinary 2027!',
      roman: 'Har hero sirf kahaniyon mein nahi hota, kuch ustad ban kar hamari taqdeer badal dete hain. Aap ko 2027 dil se mubarak!',
      ur: 'ہر ہیرو صرف کہانیوں میں نہیں ہوتا، کچھ استاد بن کر زندگیاں بدل دیتے ہیں۔ آپ کو نیا سال 2027 دلی احترام کے ساتھ مبارک!',
    },
    {
      en: 'Thank you for believing in our potential even when we doubted ourselves. Wishing you bright horizons throughout 2027!',
      roman: 'Hamari qabliyat par bharosa rakhne ka shukriya jab hamein khud bhi yaqeen nahi tha. Aap ke liye 2027 roshan aur kamyab ho!',
      ur: 'ہماری صلاحیتوں پر یقین رکھنے کا شکریہ۔ دعا ہے سال 2027 آپ کے لیے روشن مستقبل اور بے شمار برکتیں لے کر آئے!',
    },
    {
      en: 'May every seed of knowledge you planted continue to bloom with barakah and pride across 2027.',
      roman: 'Ilm ka jo pauda aap ne lagaya hai, dua hai ke 2027 mein wo mazeed phoolay phalay aur aap ke liye sadqa-e-jariya bane.',
      ur: 'علم کا جو پودا آپ نے لگایا ہے، دعا ہے کہ 2027 میں وہ مزید پھولے پھلے اور آپ کے لیے باعثِ فخر و برکت بنے۔',
    },
  ],
  work: [
    {
      en: 'Great milestones come from great people working together. Wishing you bold breakthroughs, smooth projects, and proud wins in 2027!',
      roman: 'Badi kamyabiyan hamesha behtareen team aur mehnat se milti hain. Dua hai 2027 mein aap ko naye goals aur shandar taraqqi mile!',
      ur: 'بڑی کامیابیاں ہمیشہ بہترین تعاون اور محنت سے حاصل ہوتی ہیں۔ دعا ہے 2027 آپ کے لیے نئی بلندیوں اور شاندار ترقی کا سال ہو!',
    },
    {
      en: 'Thank you for the professionalism, energy, and teamwork you brought throughout the year—here is to an exceptional 2027!',
      roman: 'Saal bhar ke behtareen taawun aur professionalism ka shukriya — umeed hai 2027 hum sab ke liye kamyabiyan lekar aaye!',
      ur: 'سال بھر کے بہترین تعاون اور پیشہ ورانہ جذبے کا شکریہ — دعا ہے 2027 میں ہماری کامیابیاں مزید نکھر کر سامنے آئیں!',
    },
    {
      en: 'May 2027 bring clear vision, rewarding opportunities, balanced days, and steady prosperity across every endeavor.',
      roman: 'Dua hai ke 2027 mein aap ko nayi opportunities, behtareen taraqqi, kaam mein barkat aur zindagi mein sukoon naseeb ho.',
      ur: 'دعا ہے کہ 2027 میں آپ کو نئے مواقع، بہترین پیشہ ورانہ ترقی، کام میں برکت اور زندگی میں توازن نصیب ہو۔',
    },
    {
      en: 'Working alongside someone as dedicated as you makes every challenge lighter. Wishing you tremendous success in 2027!',
      roman: 'Aap jaise mehanti aur mukhlis sathiyon ke sath har mushkil kaam aasaan lagta hai. Aap ko 2027 ki har kamyabi mubarak!',
      ur: 'آپ جیسے مخلص اور محنتی ساتھیوں کے ساتھ ہر بڑا ہدف آسان لگتا ہے۔ آپ کو سال 2027 کی تمام کامیابیاں مبارک!',
    },
    {
      en: 'Here is to sharper ideas, proud launches, and celebrations worth remembering throughout all twelve months of 2027.',
      roman: 'Dua hai ke 2027 ke barah mahine naye ideas, kamyab projects aur khushiyan manane ke mauqon se bhare rahein.',
      ur: 'دعا ہے کہ 2027 کے بارہ مہینے نئے خیالات، کامیاب منصوبوں اور جشن منانے کے خوبصورت مواقع سے بھرے رہیں۔',
    },
    {
      en: 'May your leadership and consistency continue to inspire excellence—wishing you growth, health, and abundance in 2027.',
      roman: 'Aap ki leadership aur mustaqil mizaji hamesha behtari ki misaal rahe — 2027 mein sehat, izzat aur taraqqi aap ka muqaddar ho.',
      ur: 'آپ کی رہنمائی اور محنت ہمیشہ معیار کی علامت رہے — دعا ہے 2027 آپ کے لیے صحت، عزت اور فراوانی لے کر آئے۔',
    },
    {
      en: 'Happy New Year 2027! May every deadline turn into a proud achievement and every goal open new doors.',
      roman: 'Naya saal 2027 mubarak! Dua hai aap ka har target ek shandar kamyabi bane aur har koshish naye darwaze khole.',
      ur: 'نیا سال 2027 مبارک! دعا ہے آپ کا ہر ہدف ایک شاندار کامیابی میں بدلے اور ہر کوشش ترقی کے نئے دروازے کھولے۔',
    },
  ],
  romance: [
    {
      en: 'Every beat of my heart welcomes 2027 with gratitude for having you in my life—may this year bring us closer than ever.',
      roman: 'Dil ki har dhadkan 2027 ka istaqbal aap ke naam ke sath karti hai — dua hai ye naya saal hamein aur qareeb le aaye.',
      ur: 'دل کی ہر دھڑکن 2027 کا استقبال آپ کے شکرانے کے ساتھ کرتی ہے — دعا ہے یہ نیا سال ہمیں مزید قریب لے آئے۔',
    },
    {
      en: 'Out of all the constellations in the midnight sky, you remain my brightest star. Happy New Year 2027, my love!',
      roman: 'Raat ke aasmaan mein hazaron sitaray sahi, magar meri duniya ka sab se roshan sitara sirf tum ho. Happy New Year 2027!',
      ur: 'رات کے آسمان میں ہزاروں ستارے سہی، مگر میری دنیا کا سب سے روشن ستارہ صرف تم ہو۔ نیا سال 2027 مبارک، میری جان!',
    },
    {
      en: 'May 2027 weave our dreams into reality, fill our days with gentle laughter, and keep your hand forever warm in mine.',
      roman: 'Dua hai 2027 hamare khwabon ko haqeeqat banaye, dinon ko muskurahaton se sajaye aur hamara sath hamesha salamat rakhe.',
      ur: 'دعا ہے 2027 ہمارے خوابوں کو حقیقت بنائے، دنوں کو ہنسی سے سجائے اور ہمارا پیارا ساتھ ہمیشہ سلامت رکھے۔',
    },
    {
      en: 'With you, every ordinary day feels like a celebration—wishing you a radiant, unforgettable 2027 filled with endless love.',
      roman: 'Tumhare sath har aam din bhi eid lagta hai — tumhein pyar, sukoon aur khushiyon se bhara 2027 dil se mubarak!',
      ur: 'تمہارے ساتھ ہر عام دن بھی جشن لگتا ہے — تمہیں محبت، سکون اور خوشیوں سے بھرا 2027 دل سے مبارک!',
    },
    {
      en: 'Here is to 365 new sunrises, quiet promises, and loving you even deeper across every chapter of 2027.',
      roman: '2027 ki 365 nayi subhein, meethay waday aur har guzarte din ke sath barhti hui muhabbat tumhare naam!',
      ur: '2027 کی 365 نئی صبحیں، خوبصورت وعدے اور ہر گزرتے دن کے ساتھ بڑھتی ہوئی محبت صرف تمہارے نام!',
    },
    {
      en: 'May Allah bless our bond with barakah, understanding, and lifetimes of happiness starting this 2027.',
      roman: 'Allah kare 2027 ke aaghaz ke sath hamare rishte mein barkat, samajh aur zindagi bhar ki khushiyan shamil hon.',
      ur: 'اللہ کرے 2027 کے آغاز کے ساتھ ہمارے رشتے میں برکت، فہم اور عمر بھر کی خوشیاں شامل ہو جائیں۔',
    },
    {
      en: 'You are my favorite prayer answered—wishing you a soft, magical, and joy-filled New Year 2027!',
      roman: 'Tum meri sab se pyari qabool hui dua ho — tumhein sukoon, roshni aur khushiyon bhara Naya Saal 2027 mubarak!',
      ur: 'تم میری سب سے پیاری قبول ہوئی دعا ہو — تمہیں سکون، روشنی اور خوشیوں بھرا نیا سال 2027 مبارک!',
    },
  ],
};

function buildKinshipQuotes(label: string): readonly TrilingualText[] {
  return [
    {
      en: `A special blessing for my dearest ${label}: may 2027 fill your home with laughter, steady health, and moments worth treasuring forever.`,
      roman: `Mere pyare ${label} ke liye khaas dua: Allah kare 2027 aap ke ghar ko hansi, sehat aur hamesha yaad rehne wali khushiyon se bhar de.`,
      ur: `میرے پیارے ${label} کے لیے خاص دعا: اللہ کرے 2027 آپ کے گھر کو مسکراہٹوں، صحت اور یادگار خوشیوں سے بھر دے۔`,
    },
    {
      en: `Family ties like ours make life endlessly richer—wishing you a peaceful, bright, and deeply joyful 2027, dear ${label}!`,
      roman: `Aap jaise pyare ${label} ka sath zindagi ko anmol bana deta hai — aap ko aman aur khushiyon bhara 2027 dil se mubarak!`,
      ur: `آپ جیسے پیارے ${label} کا ساتھ زندگی کو انمول بنا دیتا ہے — آپ کو سکون اور خوشیوں بھرا 2027 دل سے مبارک!`,
    },
    {
      en: `May every prayer in your heart find its answer in 2027, dear ${label}, and may happiness never leave your doorstep.`,
      roman: `Dua hai mere aziz ${label} ke dil ki har dua 2027 mein qabool ho aur khushiyan hamesha aap ke ghar aati rahein.`,
      ur: `دعا ہے کہ میرے عزیز ${label} کے دل کی ہر دعا 2027 میں قبول ہو اور خوشیاں ہمیشہ آپ کے گھر آتی رہیں۔`,
    },
    {
      en: `Thank you for bringing warmth and wisdom into our family—wishing my wonderful ${label} a truly blessed 2027!`,
      roman: `Hamare khandan mein pyar aur raunak rakhne ka shukriya — mere behtareen ${label} ko barkaton bhara 2027 mubarak!`,
      ur: `خاندان میں محبت اور رونق برقرار رکھنے کا شکریہ — میرے پیارے ${label} کو برکتوں بھرا 2027 مبارک!`,
    },
    {
      en: `No distance can lessen the warmth I hold for you, ${label}. Here is to health, success, and shared smiles in 2027!`,
      roman: `Chahe jitna bhi faasla ho, mere ${label} ke liye izzat aur pyar hamesha rehta hai — 2027 mein sehat aur kamyabi mubarak!`,
      ur: `چاہے جتنا بھی فاصلہ ہو، میرے ${label} کے لیے محبت اور احترام ہمیشہ رہتا ہے — 2027 میں صحت اور کامیابی مبارک!`,
    },
    {
      en: `May 2027 protect your loved ones, ease every worry, and shower endless barakah upon you, dearest ${label}.`,
      roman: `Allah kare 2027 aap ke pyaron ki hifazat kare, har fikar door kare aur mere ${label} par beshumar rehmat nazil farmaye.`,
      ur: `اللہ کرے 2027 آپ کے پیاروں کی حفاظت فرمائے، ہر فکر دور کرے اور میرے ${label} پر بے شمار رحمتیں نازل فرمائے۔`,
    },
    {
      en: `Happy New Year 2027, ${label}! May this fresh chapter bring proud milestones and gentle days to remember.`,
      roman: `Naya saal 2027 mubarak, ${label}! Dua hai ye naya baab aap ke liye badi kamyabiyan aur sukoon bhare din laye.`,
      ur: `نیا سال 2027 مبارک، ${label}! دعا ہے یہ نیا سال آپ کے لیے بڑی کامیابیاں اور سکون بھرے دن لے کر آئے۔`,
    },
  ];
}

function buildDynamicQuotes(label: string): readonly TrilingualText[] {
  return [
    {
      en: `Wishing an extraordinary 2027 to a truly special ${label}—may this year open bright new doors and reward every effort you make!`,
      roman: `Ek behad khaas ${label} ko 2027 dil se mubarak — dua hai ye saal naye darwaze khole aur aap ki har koshish ko kamyab banaye!`,
      ur: `ایک نہایت خاص ${label} کو نیا سال 2027 دل سے مبارک — دعا ہے یہ سال نئے دروازے کھولے اور آپ کی ہر کوشش کامیاب بنائے!`,
    },
    {
      en: `To an unforgettable ${label}: thank you for adding light to the journey. May 2027 bring you peace, strength, and endless joy!`,
      roman: `Mere yaadgar ${label} ke naam: safar ko khubsurat banane ka shukriya. Dua hai 2027 aap ko sukoon, sehat aur khushiyan de!`,
      ur: `میرے یادگار ${label} کے نام: زندگی کے سفر کو خوبصورت بنانے کا شکریہ۔ دعا ہے 2027 آپ کو سکون، طاقت اور خوشیاں عطا کرے!`,
    },
    {
      en: `May all twelve chapters of 2027 greet you as a valued ${label} with calm mornings, proud wins, and moments worth celebrating.`,
      roman: `Dua hai ke 2027 ke barah mahine aap jaise qabil-e-izzat ${label} ke liye roshan subhein, badi jeet aur khushiyan lekar aayein.`,
      ur: `دعا ہے کہ 2027 کے بارہ مہینے آپ جیسے قابلِ احترام ${label} کے لیے روشن صبحیں، بڑی کامیابیاں اور خوشیاں لے کر آئیں۔`,
    },
    {
      en: `Cheers to stepping into 2027 with fresh dreams and quiet confidence—stay blessed and radiant, dear ${label}!`,
      roman: `Naye khwabon aur buland hauslay ke sath 2027 mein qadam rakhne par mubarakbad — hamesha khush aur salamat rahein, ${label}!`,
      ur: `نئے خوابوں اور بلند حوصلے کے ساتھ 2027 میں قدم رکھنے پر مبارکباد — ہمیشہ خوش اور سلامت رہیں، ${label}!`,
    },
    {
      en: `May 2027 turn your quietest hopes into proud milestones and surround you with genuine warmth, ${label}.`,
      roman: `Dua hai 2027 aap ki har khamosh umeed ko shandar kamyabi mein badal de aur aap ke ird-gird hamesha khuloos rahe, ${label}.`,
      ur: `دعا ہے 2027 آپ کی ہر خاموش امید کو شاندار کامیابی میں بدل دے اور آپ کے گرد ہمیشہ خلوص و محبت رہے، ${label}۔`,
    },
    {
      en: `Wishing you good health, effortless growth, and smiles that never run out throughout 2027, wonderful ${label}!`,
      roman: `2027 mein behtareen sehat, lagatar taraqqi aur kabhi na khatam hone wali muskurahat aap ka muqaddar ho, ${label}!`,
      ur: `سال 2027 میں بہترین صحت، مسلسل ترقی اور کبھی نہ ختم ہونے والی مسکراہٹ آپ کا مقدر بنے، پیارے ${label}!`,
    },
    {
      en: `Happy New Year 2027, ${label}! May every day ahead carry a quiet blessing and a reason to celebrate.`,
      roman: `Naya saal 2027 mubarak, ${label}! Dua hai aane wala har din aap ke liye barkat aur jashn ki nayi wajah lekar aaye.`,
      ur: `نیا سال 2027 مبارک، ${label}! دعا ہے آنے والا ہر دن آپ کے لیے برکت اور خوشی منانے کی نئی وجہ لے کر آئے۔`,
    },
  ];
}

export function analyzeCustomCategory(rawLabel: string): AnalyzedCategoryResult {
  const cleaned = rawLabel.replace(/\s+/g, ' ').trim();
  const displayLabel = cleaned || 'Special';
  const normalized = displayLabel
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .normalize('NFC')
    .replace(/['’]/g, '');

  const words = normalized.split(/[^a-z0-9\u0600-\u06FF]+/).filter(Boolean);

  for (const entry of KEYWORD_GROUPS) {
    const matched = entry.tokens.some((token) => words.includes(token));
    if (matched) {
      if (entry.group === 'kinship') {
        return {
          group: 'kinship',
          label: displayLabel,
          quotes: buildKinshipQuotes(displayLabel),
        };
      }
      return {
        group: entry.group,
        label: displayLabel,
        quotes: STATIC_GROUP_QUOTES[entry.group],
      };
    }
  }

  return {
    group: 'dynamic',
    label: displayLabel,
    quotes: buildDynamicQuotes(displayLabel),
  };
}
