import type { Lang } from "../i18n";
import type { FaqItem } from "./faq";

/** Turnkey ("clé en main") interior design offer, from the client meeting. */
export type Service = {
  id: string;
  image: string;
  title: string;
  text: string;
  points: string[];
};

type ServicesCopy = {
  eyebrow: string;
  title: string;
  lead: string;
  services: Service[];
  processTitle: string;
  process: { title: string; text: string }[];
  ctaTitle: string;
  ctaText: string;
  ctaWhatsapp: string;
  whatsappMessage: string;
  /** "Fabricant de mobilier sur mesure à Marrakech": what we make, what the client chooses, FAQ. */
  madeToMeasure: {
    eyebrow: string;
    title: string;
    text: string;
    categoriesTitle: string;
    optionsTitle: string;
    options: { title: string; text: string }[];
    proTitle: string;
    proText: string;
    faqTitle: string;
    /** Answers may link like articles: [label](shop), [label](pro), [label](blog:slug). */
    faq: FaqItem[];
  };
};

const IMAGES = {
  "conception-3d": "service-conception-3d.webp",
  amenagement: "2025-04-modern-banner2.jpg",
  "ameublement-decoration": "2025-04-modern-banner5.jpg",
};

export const SERVICES: Record<Lang, ServicesCopy> = {
  fr: {
    eyebrow: "Service clé en main",
    title: "De l’idée à la dernière touche, on s’occupe de tout.",
    lead: "Un seul interlocuteur pour concevoir, aménager, meubler et décorer votre intérieur. Vous découvrez votre projet en 3D, puis nous le réalisons jusqu’au moindre détail.",
    services: [
      {
        id: "conception-3d",
        image: IMAGES["conception-3d"],
        title: "Conception 3D",
        text: "Visualisez votre intérieur avant de vous engager. Nous modélisons chaque pièce en 3D : volumes, matières, couleurs et lumière.",
        points: ["Plans et rendus 3D réalistes", "Choix des matières et des couleurs", "Ajustements jusqu’à validation"],
      },
      {
        id: "amenagement",
        image: IMAGES.amenagement,
        title: "Aménagement",
        text: "Nous optimisons chaque mètre carré : circulation, rangements et mobilier sur mesure pensés pour votre façon de vivre.",
        points: ["Organisation et circulation des espaces", "Rangements et meubles sur mesure", "Suivi de la réalisation"],
      },
      {
        id: "ameublement-decoration",
        image: IMAGES["ameublement-decoration"],
        title: "Ameublement & décoration d’intérieur",
        text: "Nous sélectionnons ou fabriquons le mobilier, les rideaux, les textiles et les objets qui donnent vie à votre intérieur, puis nous installons tout.",
        points: ["Mobilier de notre atelier ou sur mesure", "Rideaux, textiles et luminaires", "Livraison et installation"],
      },
    ],
    processTitle: "Comment ça se passe",
    process: [
      { title: "Rencontre", text: "Nous écoutons vos envies, votre budget et prenons les mesures." },
      { title: "Conception 3D", text: "Vous découvrez votre futur intérieur en 3D et le validez avec nous." },
      { title: "Réalisation", text: "Aménagement, fabrication et sélection du mobilier et de la décoration." },
      { title: "Installation", text: "Nous livrons et installons tout : vous n’avez plus qu’à profiter." },
    ],
    ctaTitle: "Parlons de votre projet",
    ctaText: "Appartement, villa, riad ou local professionnel : décrivez-nous votre projet, nous vous répondons rapidement.",
    ctaWhatsapp: "Demander un devis sur WhatsApp",
    whatsappMessage: "Bonjour Dolce Vita Design, je souhaite un devis pour un projet clé en main.",
    madeToMeasure: {
      eyebrow: "Fabrication sur mesure",
      title: "Fabricant de mobilier sur mesure à Marrakech",
      text: "Canapés, lits, fauteuils, tables basses en travertin, miroirs ou rideaux : nous fabriquons vos meubles à vos dimensions, dans les tissus, les bois et les finitions que vous choisissez. Pour une seule pièce comme pour un intérieur complet, vous voyez les modèles au showroom de la route de Safi, puis nous vous envoyons un devis.",
      categoriesTitle: "Ce que nous fabriquons",
      optionsTitle: "Ce que vous choisissez",
      options: [
        { title: "Les dimensions", text: "Longueur, profondeur, hauteur d’assise : chaque pièce est dessinée pour votre espace et votre usage." },
        { title: "Le tissu et la couleur", text: "Bouclé, velours, tissus texturés ou unis, dans la couleur de votre choix." },
        { title: "Le bois et les finitions", text: "Bois naturel, noyer, teck ou bois teinté noir, pour les pieds, les cadres et les accoudoirs." },
        { title: "La pierre et les plateaux", text: "Travertin, marbre, bois ou verre pour les tables basses et les tables gigognes." },
      ],
      proTitle: "Hôtels, riads et restaurants",
      proText: "Vous équipez un établissement ? Nous fabriquons aussi le mobilier en plusieurs exemplaires pour les professionnels.",
      faqTitle: "Mobilier sur mesure : vos questions",
      faq: [
        [
          "Combien coûte un meuble sur mesure à Marrakech ?",
          "Le prix dépend des dimensions, des matières et des finitions. Envoyez-nous une photo ou une idée sur WhatsApp, ou passez au showroom : nous vous faisons un devis détaillé.",
        ],
        ["Quel est le délai de fabrication ?", "Il dépend de la pièce et de la quantité. Nous vous donnons un délai précis avec le devis, avant toute commande."],
        [
          "Peut-on modifier un modèle de la boutique ?",
          "Oui. Chaque modèle de la [boutique](shop) peut être adapté : dimensions, tissu, couleur ou finition du bois.",
        ],
        [
          "Peut-on voir les modèles avant de commander ?",
          "Oui, au showroom de la route de Safi, à Marrakech : vous y voyez les pièces, les tissus et les finitions. Adresse et horaires sur la [page contact](contact).",
        ],
        ["Faites-vous les plans en 3D ?", "Oui. La conception 3D fait partie de notre service : vous voyez votre pièce et vos meubles en 3D avant la fabrication."],
        [
          "Travaillez-vous pour les hôtels et les restaurants ?",
          "Oui, nous fabriquons le mobilier des hôtels, riads, maisons d’hôtes et restaurants, en une pièce ou en série. Voir notre page [professionnels](pro).",
        ],
      ],
    },
  },
  en: {
    eyebrow: "Turnkey service",
    title: "From the first idea to the final touch, we take care of everything.",
    lead: "One partner to design, lay out, furnish and decorate your home. You see your project in 3D first, then we bring it to life down to the last detail.",
    services: [
      {
        id: "conception-3d",
        image: IMAGES["conception-3d"],
        title: "3D design",
        text: "See your interior before you commit. We model every room in 3D: volumes, materials, colours and light.",
        points: ["Plans and realistic 3D renders", "Choice of materials and colours", "Revisions until you approve"],
      },
      {
        id: "amenagement",
        image: IMAGES.amenagement,
        title: "Space planning",
        text: "We make the most of every square metre: flow, storage and made-to-measure furniture designed around the way you live.",
        points: ["Layout and flow of each space", "Built-in storage and custom furniture", "Supervision of the works"],
      },
      {
        id: "ameublement-decoration",
        image: IMAGES["ameublement-decoration"],
        title: "Furnishing & interior decoration",
        text: "We select or make the furniture, curtains, textiles and objects that bring your home to life, then install everything.",
        points: ["Furniture from our workshop or made to measure", "Curtains, textiles and lighting", "Delivery and installation"],
      },
    ],
    processTitle: "How it works",
    process: [
      { title: "Meeting", text: "We listen to your ideas and budget, and take measurements." },
      { title: "3D design", text: "You discover your future interior in 3D and approve it with us." },
      { title: "Making it real", text: "Space planning, furniture making and selection of furniture and decor." },
      { title: "Installation", text: "We deliver and install everything: all that's left is to enjoy it." },
    ],
    ctaTitle: "Let’s talk about your project",
    ctaText: "Apartment, villa, riad or business premises: tell us about your project and we will get back to you quickly.",
    ctaWhatsapp: "Ask for a quote on WhatsApp",
    whatsappMessage: "Hello Dolce Vita Design, I would like a quote for a turnkey project.",
    madeToMeasure: {
      eyebrow: "Made to measure",
      title: "Custom furniture maker in Marrakech",
      text: "Sofas, beds, armchairs, travertine coffee tables, mirrors or curtains: we make your furniture to your dimensions, in the fabrics, woods and finishes you choose. For a single piece or a whole home, you see the designs in our showroom on the Route de Safi, then we send you a quote.",
      categoriesTitle: "What we make",
      optionsTitle: "What you choose",
      options: [
        { title: "Dimensions", text: "Length, depth, seat height: every piece is drawn for your space and the way you use it." },
        { title: "Fabric and colour", text: "Bouclé, velvet, textured or plain fabrics, in the colour of your choice." },
        { title: "Wood and finishes", text: "Natural wood, walnut, teak or black-stained wood for legs, frames and armrests." },
        { title: "Stone and tops", text: "Travertine, marble, wood or glass for coffee tables and nesting tables." },
      ],
      proTitle: "Hotels, riads and restaurants",
      proText: "Furnishing a venue? We also make furniture in series for professionals.",
      faqTitle: "Made-to-measure furniture: your questions",
      faq: [
        [
          "How much does custom furniture cost in Marrakech?",
          "The price depends on the dimensions, materials and finishes. Send us a photo or an idea on WhatsApp, or visit the showroom: we will prepare a detailed quote.",
        ],
        ["How long does it take to make?", "It depends on the piece and the quantity. We give you a precise lead time with the quote, before you order."],
        ["Can I change a design from the shop?", "Yes. Every design in the [shop](shop) can be adapted: dimensions, fabric, colour or wood finish."],
        [
          "Can I see the pieces before ordering?",
          "Yes, in our showroom on the Route de Safi in Marrakech, where you can see the pieces, fabrics and finishes. Address and opening hours are on the [contact page](contact).",
        ],
        ["Do you provide 3D plans?", "Yes. 3D design is part of our service: you see your room and your furniture in 3D before anything is made."],
        [
          "Do you work for hotels and restaurants?",
          "Yes, we make furniture for hotels, riads, guest houses and restaurants, as single pieces or in series. See our [hospitality page](pro).",
        ],
      ],
    },
  },
  ar: {
    eyebrow: "خدمة متكاملة",
    title: "من الفكرة الأولى إلى اللمسة الأخيرة، نتكفل بكل شيء.",
    lead: "جهة واحدة لتصميم بيتك وتهيئته وتأثيثه وتزيينه. ترى مشروعك أولًا بتقنية ثلاثية الأبعاد، ثم ننفذه بأدق التفاصيل.",
    services: [
      {
        id: "conception-3d",
        image: IMAGES["conception-3d"],
        title: "التصميم ثلاثي الأبعاد",
        text: "شاهد ديكور بيتك قبل أن تلتزم. نصمم كل غرفة بتقنية ثلاثية الأبعاد: الأحجام والخامات والألوان والإضاءة.",
        points: ["مخططات وصور ثلاثية الأبعاد واقعية", "اختيار الخامات والألوان", "تعديلات حتى موافقتك"],
      },
      {
        id: "amenagement",
        image: IMAGES.amenagement,
        title: "تهيئة المساحات",
        text: "نستغل كل متر مربع: الحركة والتخزين وأثاث حسب المقاس مصمَّم وفق أسلوب حياتك.",
        points: ["تنظيم المساحات وسهولة الحركة", "خزائن وأثاث حسب المقاس", "متابعة التنفيذ"],
      },
      {
        id: "ameublement-decoration",
        image: IMAGES["ameublement-decoration"],
        title: "التأثيث والديكور الداخلي",
        text: "نختار أو نصنع الأثاث والستائر والأقمشة والقطع التي تمنح بيتك الحياة، ثم نتكفل بتركيب كل شيء.",
        points: ["أثاث من ورشتنا أو حسب الطلب", "ستائر وأقمشة وإنارة", "التوصيل والتركيب"],
      },
    ],
    processTitle: "كيف نعمل",
    process: [
      { title: "اللقاء", text: "نستمع إلى رغباتك وميزانيتك ونأخذ القياسات." },
      { title: "التصميم ثلاثي الأبعاد", text: "تكتشف بيتك المستقبلي بتقنية ثلاثية الأبعاد وتوافق عليه معنا." },
      { title: "التنفيذ", text: "تهيئة المساحات وصناعة الأثاث واختيار قطع الديكور." },
      { title: "التركيب", text: "نوصل ونركّب كل شيء، وما عليك إلا الاستمتاع." },
    ],
    ctaTitle: "لنتحدث عن مشروعك",
    ctaText: "شقة أو فيلا أو رياض أو محل مهني: أخبرنا عن مشروعك وسنرد عليك بسرعة.",
    ctaWhatsapp: "اطلب عرض سعر عبر واتساب",
    whatsappMessage: "مرحبًا دولتشي فيتا ديزاين، أرغب في عرض سعر لمشروع متكامل.",
    madeToMeasure: {
      eyebrow: "صناعة حسب المقاس",
      title: "صانع أثاث حسب المقاس في مراكش",
      text: "كنبات وأسرّة وكراسي بذراعين وطاولات قهوة من الترافرتين ومرايا وستائر: نصنع أثاثك وفق مقاساتك، بالأقمشة والأخشاب والتشطيبات التي تختارها. لقطعة واحدة أو لبيت كامل، تشاهد النماذج في صالة العرض على طريق آسفي، ثم نرسل لك عرض سعر.",
      categoriesTitle: "ما نصنعه",
      optionsTitle: "ما تختاره",
      options: [
        { title: "المقاسات", text: "الطول والعمق وارتفاع المقعد: كل قطعة مرسومة لمساحتك ولطريقة استعمالك." },
        { title: "القماش واللون", text: "بوكليه أو مخمل أو أقمشة بملمس بارز أو سادة، باللون الذي تختاره." },
        { title: "الخشب والتشطيبات", text: "خشب طبيعي أو جوز أو تيك أو خشب مصبوغ بالأسود، للأرجل والإطارات والمساند." },
        { title: "الحجر والأسطح", text: "ترافرتين أو رخام أو خشب أو زجاج لطاولات القهوة والطاولات المتداخلة." },
      ],
      proTitle: "الفنادق والرياضات والمطاعم",
      proText: "تجهّز مؤسسة؟ نصنع الأثاث أيضًا بعدة نسخ للمهنيين.",
      faqTitle: "الأثاث حسب المقاس: أسئلتكم",
      faq: [
        [
          "كم يكلف الأثاث حسب المقاس في مراكش؟",
          "يتوقف السعر على المقاسات والخامات والتشطيبات. أرسل لنا صورة أو فكرة عبر واتساب، أو زر صالة العرض، وسنعدّ لك عرض سعر مفصلًا.",
        ],
        ["ما هي مدة التصنيع؟", "تتوقف على القطعة والكمية. نحدد لك أجلًا دقيقًا مع عرض السعر، قبل أي طلب."],
        ["هل يمكن تعديل نموذج من المتجر؟", "نعم. يمكن تكييف كل نموذج في [المتجر](shop): المقاسات أو القماش أو اللون أو تشطيب الخشب."],
        [
          "هل يمكن رؤية القطع قبل الطلب؟",
          "نعم، في صالة العرض على طريق آسفي بمراكش، حيث ترى القطع والأقمشة والتشطيبات. العنوان والمواعيد في [صفحة الاتصال](contact).",
        ],
        ["هل تقدمون مخططات ثلاثية الأبعاد؟", "نعم. التصميم ثلاثي الأبعاد جزء من خدمتنا: ترى غرفتك وأثاثك بتقنية ثلاثية الأبعاد قبل التصنيع."],
        [
          "هل تعملون مع الفنادق والمطاعم؟",
          "نعم، نصنع أثاث الفنادق والرياضات ودور الضيافة والمطاعم، قطعة واحدة أو بالجملة. اطلع على [صفحة المهنيين](pro).",
        ],
      ],
    },
  },
};
