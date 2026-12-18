// Single source of truth for entity data used by JSON-LD, llms.txt and visible text.
// EDIT the values marked CONFIRM before going live.

// CONFIRM: your real production domain (no trailing slash). Also update public/llms.txt, robots.txt, sitemap.xml.
export const SITE_URL = "https://codebuildacademy.com";

// Bump this whenever you actually update the page content.
export const LAST_UPDATED = "2026-12-18";

export const ORG = {
  name: "CodeBuild Academy",
  legalName: "CodeBuild Academy",
  url: SITE_URL,
  logo: SITE_URL + "/ll.png",
  telephone: "+92 328 4452954",
  email: "contact@codebuildacademy.com",
  // CONFIRM: street/city exactly as on Google Business Profile
  address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
  // Add every profile you really own: Google Maps, directories, etc.
  sameAs: [
    "https://www.facebook.com/profile.php?id=61563588339796",
    "https://www.linkedin.com/company/codebuild-academy",
    "https://www.youtube.com/@CodeBuildAcademy",
    "https://www.instagram.com/codebuild1",
  ],
};

// CONFIRM: real instructors only. Add { name, jobTitle, image, sameAs: [linkedin], knowsAbout: [] }.
// Muhammad Haroon is named by a student in a testimonial; confirm his title and add profile links.
export const INSTRUCTORS = [
  { name: "Muhammad Haroon", jobTitle: "Instructor", knowsAbout: ["Full Stack Web Development", "MERN Stack", "Artificial Intelligence"], sameAs: [] },
];

// Real testimonials already shown on the site (src/components/Reviews.js). Remove any you can't verify.
// `tr` holds the translations shown on the cards and published in the Review schema. Have native speakers check them
// (especially the Irish), and keep this order if you add or remove reviews.
export const REVIEWS = [
  {
    "text": "I recently complete my Mern Stack course from this platform and learn lots of topics so I highly recommend this course for anyone.",
    "name": "Asad amin (FSWD-Ai)",
    "tr": {
      "ur": "میں نے حال ہی میں اس پلیٹ فارم سے اپنا MERN Stack کورس مکمل کیا ہے اور بہت سے موضوعات سیکھے ہیں، اس لیے میں یہ کورس ہر کسی کو تجویز کرتا ہوں۔",
      "ar": "لقد أكملت مؤخرًا دورة MERN Stack من هذه المنصة وتعلمت الكثير من المواضيع، لذلك أوصي بهذه الدورة بشدة لأي شخص.",
      "ga": "Chríochnaigh mé mo chúrsa MERN Stack ón ardán seo le déanaí agus d'fhoghlaim mé a lán topaicí, mar sin molaim an cúrsa seo go mór d'aon duine."
    }
  },
  {
    "text": "Really enjoying the AI Web Dev Full Stack. Mr Muhammad Haroon teaches in a way that makes everything easy to understand, even the tricky parts. The course is hands-on and definitely worth it.",
    "name": "Hassan tanveer (FSWD-Ai)",
    "tr": {
      "ur": "مجھے AI ویب ڈویلپمنٹ فل اسٹیک کورس بہت پسند آ رہا ہے۔ محمد ہارون صاحب اس انداز سے پڑھاتے ہیں کہ مشکل حصے بھی آسانی سے سمجھ آ جاتے ہیں۔ کورس عملی کام پر مبنی ہے اور یقیناً اس کے قابل ہے۔",
      "ar": "أستمتع حقًا بدورة تطوير الويب الشامل مع الذكاء الاصطناعي. يشرح الأستاذ محمد هارون بطريقة تجعل كل شيء سهل الفهم، حتى الأجزاء الصعبة. الدورة عملية وتستحق بالتأكيد.",
      "ga": "Tá an-sásamh agam as an gcúrsa AI Web Dev Full Stack. Múineann an tUasal Muhammad Haroon ar bhealach a fhágann gach rud éasca le tuiscint, fiú na codanna deacra. Tá an cúrsa praiticiúil agus is cinnte go bhfuil sé fiúntach."
    }
  },
  {
    "text": "such a wonderful journey with code build academy. I learned a lot and  work on many real time projects that help me in gaining a job. highly recommend",
    "name": "Mania malik",
    "tr": {
      "ur": "کوڈ بلڈ اکیڈمی کے ساتھ ایک شاندار سفر رہا۔ میں نے بہت کچھ سیکھا اور کئی حقیقی پراجیکٹس پر کام کیا، جس سے مجھے نوکری حاصل کرنے میں مدد ملی۔ میں اسے بھرپور تجویز کرتی ہوں۔",
      "ar": "كانت رحلة رائعة مع أكاديمية كود بيلد. تعلمت الكثير وعملت على العديد من المشاريع الواقعية التي ساعدتني في الحصول على وظيفة. أوصي بها بشدة.",
      "ga": "Turas iontach le CodeBuild Academy. D'fhoghlaim mé a lán agus d'oibrigh mé ar go leor tionscadal réadaimseartha a chabhraigh liom post a fháil. Molaim go mór é."
    }
  },
  {
    "text": "Outstanding course and knowledgeable Mentor highly recommended",
    "name": "Furqan shiekh (FSWD-AI)",
    "tr": {
      "ur": "شاندار کورس اور بہت قابل مینٹر۔ انتہائی قابلِ سفارش۔",
      "ar": "دورة ممتازة ومرشد واسع المعرفة. أوصي بها بشدة.",
      "ga": "Cúrsa den scoth agus meantóir fíor-eolach. Molta go mór."
    }
  },
  {
    "text": "Honestly Codebuild academy is really a passionate and amazing institute. Instructors are knowledgeable and professional also they offer some amazing courses in which they cover topics in a excellant way . Their Basic to advance courses are from scratch thats why everyone can learn from it even if you a begineer or have a NON-IT background",
    "name": "Mansha (FSWD-AI)",
    "tr": {
      "ur": "سچ یہ ہے کہ کوڈ بلڈ اکیڈمی ایک جذبے سے بھرپور اور شاندار ادارہ ہے۔ انسٹرکٹرز قابل اور پیشہ ور ہیں، اور وہ بہت اچھے کورسز پیش کرتے ہیں جن میں موضوعات کو بہترین انداز میں سکھایا جاتا ہے۔ ان کے بنیادی سے ایڈوانس کورسز بالکل شروع سے ہوتے ہیں، اسی لیے ہر کوئی ان سے سیکھ سکتا ہے، چاہے وہ مبتدی ہو یا اس کا تعلق غیر آئی ٹی پس منظر سے ہو۔",
      "ar": "بصراحة، أكاديمية كود بيلد معهد رائع ومليء بالشغف. المدربون ذوو معرفة واحترافية، كما يقدمون دورات مذهلة يغطون فيها المواضيع بطريقة ممتازة. دوراتهم من المستوى الأساسي إلى المتقدم تبدأ من الصفر، ولذلك يستطيع الجميع التعلم منها حتى لو كنت مبتدئًا أو من خلفية غير تقنية.",
      "ga": "Go hionraic, is institiúid dhíograiseach iontach í CodeBuild Academy. Tá eolas agus gairmiúlacht ag na teagascóirí agus cuireann siad cúrsaí iontacha ar fáil ina gclúdaíonn siad topaicí ar bhealach den scoth. Tosaíonn a gcúrsaí, ón mbunleibhéal go dtí an leibhéal ardleibhéil, ón tús, agus is é sin an fáth gur féidir le gach duine foghlaim uathu, fiú má tá tú i do thosaitheoir nó gan cúlra TF."
    }
  },
  {
    "text": "I am currently learning the Full-Stack Developer course at CodeBuild Academy, and I could be happier with my experience! The course is well-structured, covering everything from frontend to backend development in a way that is easy to understand. The instructors are knowledgeable and supportive, always ready to help with any doubts. The hands-on projects and real-world applications make learning even more engaging. If you're looking for a great place to learn full-stack development, I highly recommend CodeBuild Academy!",
    "name": "Zohaib ahmad (FSWD-AI)",
    "tr": {
      "ur": "میں اس وقت کوڈ بلڈ اکیڈمی میں فل اسٹیک ڈویلپر کورس کر رہا ہوں اور اپنے تجربے سے بہت خوش ہوں! کورس بہت منظم ہے اور فرنٹ اینڈ سے بیک اینڈ تک سب کچھ آسان انداز میں سکھاتا ہے۔ انسٹرکٹرز قابل اور مددگار ہیں اور ہر سوال کے لیے ہمیشہ تیار رہتے ہیں۔ عملی پراجیکٹس اور حقیقی دنیا کی ایپلیکیشنز سیکھنے کو مزید دلچسپ بناتی ہیں۔ اگر آپ فل اسٹیک ڈویلپمنٹ سیکھنے کے لیے بہترین جگہ تلاش کر رہے ہیں تو میں کوڈ بلڈ اکیڈمی کی بھرپور سفارش کرتا ہوں!",
      "ar": "أتعلم حاليًا دورة المطور الشامل (Full-Stack) في أكاديمية كود بيلد، وأنا سعيد جدًا بتجربتي! الدورة منظمة بشكل جيد وتغطي كل شيء من الواجهة الأمامية إلى الخلفية بطريقة سهلة الفهم. المدربون ذوو معرفة وداعمون ومستعدون دائمًا للإجابة عن أي أسئلة. المشاريع العملية والتطبيقات الواقعية تجعل التعلم أكثر تشويقًا. إذا كنت تبحث عن مكان رائع لتعلم تطوير الويب الشامل، فأنا أوصي بأكاديمية كود بيلد بشدة!",
      "ga": "Táim ag foghlaim an chúrsa Full-Stack Developer i CodeBuild Academy faoi láthair, agus tá an-áthas orm le mo thaithí! Tá struchtúr maith ar an gcúrsa agus clúdaíonn sé gach rud ón frontend go dtí an backend ar bhealach atá éasca le tuiscint. Tá eolas ag na teagascóirí agus tugann siad tacaíocht, agus bíonn siad i gcónaí réidh le cabhrú le haon cheisteanna. Tá an foghlaim níos tarraingtí fós mar gheall ar na tionscadail phraiticiúla agus na feidhmchláir fíorshaoil. Má tá tú ag lorg áite iontach chun forbairt full-stack a fhoghlaim, molaim go mór CodeBuild Academy!"
    }
  }
];

// Languages offered on the review cards. `code` is the BCP-47 tag used in lang="" and in the schema.
export const REVIEW_LANGS = [
  { key: "en", code: "en", short: "EN", label: "English", dir: "ltr" },
  { key: "ur", code: "ur-PK", short: "اردو", label: "Urdu", dir: "rtl" },
  { key: "ar", code: "ar-SA", short: "عربي", label: "Arabic (Saudi Arabia)", dir: "rtl" },
  { key: "ga", code: "ga-IE", short: "GA", label: "Irish (Gaeilge)", dir: "ltr" },
];

// CONFIRM: countries your online classes are really open to (used as areaServed in the Organization schema).
export const AREA_SERVED = ["Pakistan", "Saudi Arabia", "Ireland"];