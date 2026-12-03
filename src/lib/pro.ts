import type { Lang } from "../i18n";
import type { FaqItem } from "./faq";

/**
 * "Professionnels" page: furniture for hotels, riads and restaurants (confirmed by the client,
 * December 2026). No client names, quantities, lead times or guarantees: none were given.
 * Answers may link like articles: [label](shop), [label](category:fauteuils), [label](blog:slug).
 */
type ProCopy = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  lead: string;
  ctaWhatsapp: string;
  whatsappMessage: string;
  audiencesTitle: string;
  audiences: { id: "hotels" | "riads" | "restaurants"; title: string; text: string }[];
  offerTitle: string;
  offer: { title: string; text: string }[];
  productsTitle: string;
  productsText: string;
  processTitle: string;
  process: { title: string; text: string }[];
  faqTitle: string;
  faq: FaqItem[];
  ctaTitle: string;
  ctaText: string;
};

/** Pieces shown on the page (and in the hero): each can be adapted and made in series. */
export const PRO_PRODUCTS = ["chaise-accoudoirs-boucle", "fauteuil-scandinave", "lit-tete-capitonnee-beige", "table-basse-rectangulaire-travertin"];

export const PRO: Record<Lang, ProCopy> = {
  fr: {
    metaTitle: "Mobilier sur mesure pour hôtels, riads et restaurants à Marrakech",
    metaDescription:
      "Mobilier sur mesure pour hôtels, riads, maisons d’hôtes et restaurants à Marrakech : canapés, fauteuils, chaises, lits et tables, conception 3D, livraison et installation.",
    eyebrow: "Professionnels · Hôtellerie et restauration",
    title: "Mobilier sur mesure pour hôtels, riads et restaurants",
    lead: "Nous concevons et fabriquons le mobilier de votre établissement, en une pièce ou en série : canapés, fauteuils, chaises, lits et têtes de lit, tables basses, miroirs et rideaux. Vous voyez le projet en 3D, puis nous fabriquons, livrons et installons.",
    ctaWhatsapp: "Demander un devis sur WhatsApp",
    whatsappMessage: "Bonjour Dolce Vita Design, je souhaite un devis pour meubler un établissement (hôtel, riad ou restaurant).",
    audiencesTitle: "Pour qui nous travaillons",
    audiences: [
      {
        id: "hotels",
        title: "Hôtels et maisons d’hôtes",
        text: "Chambres, suites, lobby et lounge : lits et têtes de lit, fauteuils, tables de chevet, miroirs et rideaux, déclinés à l’identique d’une chambre à l’autre.",
      },
      {
        id: "riads",
        title: "Riads et locations saisonnières",
        text: "Salons, patios et chambres meublés dans un style contemporain qui respecte le caractère du lieu, avec des matières choisies avec vous pour un usage locatif.",
      },
      {
        id: "restaurants",
        title: "Restaurants, cafés et rooftops",
        text: "Chaises et fauteuils de salle, canapés de lounge, tables basses et miroirs, pensés pour le confort de vos clients et l’identité de votre adresse.",
      },
    ],
    offerTitle: "Ce que nous apportons",
    offer: [
      { title: "Fabrication en série", text: "Le même modèle fabriqué en plusieurs exemplaires, aux dimensions et dans les finitions de votre projet." },
      { title: "Conception 3D", text: "Vos espaces modélisés en 3D pour valider l’agencement, les matières et les couleurs avant la fabrication." },
      { title: "Matières choisies avec vous", text: "Tissus, bois et pierres sélectionnés selon l’usage de chaque espace : chambre, salon, salle de restaurant." },
      { title: "Un seul interlocuteur", text: "De la conception à l’installation, nous coordonnons la fabrication, la livraison et la mise en place." },
    ],
    productsTitle: "Quelques pièces de notre collection",
    productsText: "Chaque modèle peut être adapté et fabriqué en plusieurs exemplaires pour votre établissement.",
    processTitle: "Comment se déroule un projet",
    process: [
      { title: "Brief et visite", text: "Nous découvrons votre établissement, votre style et vos contraintes, et prenons les mesures." },
      { title: "3D et devis", text: "Nous vous présentons l’agencement en 3D, les matières retenues et un devis détaillé." },
      { title: "Fabrication", text: "Nous fabriquons le mobilier validé, dans les quantités et les finitions convenues." },
      { title: "Livraison et installation", text: "Nous livrons et installons chaque pièce, en coordination avec vous." },
    ],
    faqTitle: "Questions fréquentes des professionnels",
    faq: [
      [
        "Fabriquez-vous du mobilier en quantité pour un hôtel ou un restaurant ?",
        "Oui. Nous fabriquons le même modèle en plusieurs exemplaires, aux dimensions et dans les finitions de votre projet. Les quantités et les délais sont fixés ensemble dans le devis.",
      ],
      [
        "Pouvez-vous travailler avec notre architecte ou notre décorateur ?",
        "Oui. Envoyez-nous les plans, les références ou les croquis : nous vous disons ce que nous pouvons fabriquer et nous vous faisons un devis.",
      ],
      [
        "Peut-on adapter un modèle de votre collection ?",
        "Oui. Chaque modèle de la [boutique](shop) peut être adapté : dimensions, tissu, couleur et finition du bois. Les [fauteuils](category:fauteuils) et les [chaises](category:chaises) sont souvent déclinés pour les chambres et les salles de restaurant.",
      ],
      [
        "Intervenez-vous en dehors de Marrakech ?",
        "Notre showroom est à Marrakech, route de Safi. Pour un projet ailleurs au Maroc, [contactez-nous](contact) pour en parler.",
      ],
      [
        "Comment obtenir un devis ?",
        "Écrivez-nous sur WhatsApp en précisant le type d’établissement, les pièces souhaitées et les quantités, ou venez au showroom. Nous revenons vers vous avec une proposition.",
      ],
    ],
    ctaTitle: "Parlons de votre établissement",
    ctaText: "Hôtel, riad, maison d’hôtes, restaurant ou café : décrivez-nous votre projet et vos quantités, nous vous répondons rapidement.",
  },
  en: {
    metaTitle: "Custom furniture for hotels, riads and restaurants in Marrakech",
    metaDescription:
      "Custom furniture for hotels, riads, guest houses and restaurants in Marrakech: sofas, armchairs, chairs, beds and tables, 3D design, delivery and installation.",
    eyebrow: "Hospitality · Hotels and restaurants",
    title: "Custom furniture for hotels, riads and restaurants",
    lead: "We design and make the furniture for your venue, as a single piece or in series: sofas, armchairs, chairs, beds and headboards, coffee tables, mirrors and curtains. You see the project in 3D, then we make, deliver and install it.",
    ctaWhatsapp: "Ask for a quote on WhatsApp",
    whatsappMessage: "Hello Dolce Vita Design, I would like a quote to furnish a venue (hotel, riad or restaurant).",
    audiencesTitle: "Who we work with",
    audiences: [
      {
        id: "hotels",
        title: "Hotels and guest houses",
        text: "Rooms, suites, lobby and lounge: beds and headboards, armchairs, bedside tables, mirrors and curtains, matched identically from one room to the next.",
      },
      {
        id: "riads",
        title: "Riads and holiday rentals",
        text: "Living rooms, patios and bedrooms furnished in a contemporary style that respects the character of the place, with materials chosen with you for rental use.",
      },
      {
        id: "restaurants",
        title: "Restaurants, cafés and rooftops",
        text: "Dining chairs and armchairs, lounge sofas, coffee tables and mirrors, designed for your guests’ comfort and your venue’s identity.",
      },
    ],
    offerTitle: "What we bring",
    offer: [
      { title: "Series production", text: "The same design made in several pieces, to the dimensions and finishes of your project." },
      { title: "3D design", text: "Your spaces modelled in 3D to approve the layout, materials and colours before anything is made." },
      { title: "Materials chosen with you", text: "Fabrics, woods and stone selected for how each space is used: bedroom, lounge, dining room." },
      { title: "One partner", text: "From design to installation, we coordinate making, delivery and set-up." },
    ],
    productsTitle: "A few pieces from our collection",
    productsText: "Every design can be adapted and made in several pieces for your venue.",
    processTitle: "How a project works",
    process: [
      { title: "Brief and visit", text: "We get to know your venue, your style and your constraints, and take measurements." },
      { title: "3D and quote", text: "We present the layout in 3D, the chosen materials and a detailed quote." },
      { title: "Making", text: "We make the approved furniture in the agreed quantities and finishes." },
      { title: "Delivery and installation", text: "We deliver and install every piece, in coordination with you." },
    ],
    faqTitle: "Questions from professionals",
    faq: [
      [
        "Do you make furniture in quantity for a hotel or restaurant?",
        "Yes. We make the same design in several pieces, to the dimensions and finishes of your project. Quantities and lead times are agreed together in the quote.",
      ],
      [
        "Can you work with our architect or interior designer?",
        "Yes. Send us the plans, references or sketches: we will tell you what we can make and send you a quote.",
      ],
      [
        "Can you adapt a design from your collection?",
        "Yes. Every design in the [shop](shop) can be adapted: dimensions, fabric, colour and wood finish. [Armchairs](category:fauteuils) and [chairs](category:chaises) are often adapted for guest rooms and dining rooms.",
      ],
      [
        "Do you work outside Marrakech?",
        "Our showroom is in Marrakech, on the Route de Safi. For a project elsewhere in Morocco, [get in touch](contact) to talk it through.",
      ],
      [
        "How do I get a quote?",
        "Message us on WhatsApp with the type of venue, the pieces you need and the quantities, or visit the showroom. We will come back to you with a proposal.",
      ],
    ],
    ctaTitle: "Let’s talk about your venue",
    ctaText: "Hotel, riad, guest house, restaurant or café: tell us about your project and quantities, and we will get back to you quickly.",
  },
  ar: {
    metaTitle: "أثاث حسب المقاس للفنادق والرياضات والمطاعم في مراكش",
    metaDescription:
      "أثاث حسب المقاس للفنادق والرياضات ودور الضيافة والمطاعم في مراكش: كنبات وكراسي وأسرّة وطاولات، مع التصميم ثلاثي الأبعاد والتوصيل والتركيب.",
    eyebrow: "للمهنيين · الفندقة والمطاعم",
    title: "أثاث حسب المقاس للفنادق والرياضات والمطاعم",
    lead: "نصمم ونصنع أثاث مؤسستك، قطعة واحدة أو بالجملة: كنبات وكراسي بذراعين وكراسي وأسرّة ورؤوس أسرّة وطاولات قهوة ومرايا وستائر. ترى المشروع أولًا بتقنية ثلاثية الأبعاد، ثم نصنعه ونوصله ونركّبه.",
    ctaWhatsapp: "اطلب عرض سعر عبر واتساب",
    whatsappMessage: "مرحبًا دولتشي فيتا ديزاين، أرغب في عرض سعر لتأثيث مؤسسة (فندق أو رياض أو مطعم).",
    audiencesTitle: "لمن نعمل",
    audiences: [
      {
        id: "hotels",
        title: "الفنادق ودور الضيافة",
        text: "الغرف والأجنحة وبهو الاستقبال والصالات: أسرّة ورؤوس أسرّة وكراسي بذراعين وطاولات سرير ومرايا وستائر، متطابقة من غرفة إلى أخرى.",
      },
      {
        id: "riads",
        title: "الرياضات وشقق الكراء الموسمي",
        text: "صالونات وفناءات وغرف مؤثثة بأسلوب عصري يحترم طابع المكان، بخامات نختارها معك لتناسب الكراء.",
      },
      {
        id: "restaurants",
        title: "المطاعم والمقاهي والأسطح",
        text: "كراسي وكراسي بذراعين للقاعة، وكنبات للصالة، وطاولات قهوة ومرايا، مصممة لراحة زبائنك وهوية مكانك.",
      },
    ],
    offerTitle: "ما نقدمه",
    offer: [
      { title: "التصنيع بالجملة", text: "النموذج نفسه مصنوع بعدة نسخ، وفق مقاسات مشروعك وتشطيباته." },
      { title: "التصميم ثلاثي الأبعاد", text: "مساحاتك مجسّمة بتقنية ثلاثية الأبعاد للموافقة على التوزيع والخامات والألوان قبل التصنيع." },
      { title: "خامات نختارها معك", text: "أقمشة وأخشاب وأحجار مختارة حسب استعمال كل مساحة: غرفة أو صالون أو قاعة مطعم." },
      { title: "جهة واحدة", text: "من التصميم إلى التركيب، ننسق التصنيع والتوصيل والتثبيت." },
    ],
    productsTitle: "بعض القطع من تشكيلتنا",
    productsText: "يمكن تكييف كل نموذج وصنعه بعدة نسخ لمؤسستك.",
    processTitle: "كيف يسير المشروع",
    process: [
      { title: "الطلب والزيارة", text: "نتعرف على مؤسستك وأسلوبك وقيودك، ونأخذ القياسات." },
      { title: "التصميم وعرض السعر", text: "نعرض عليك التوزيع بتقنية ثلاثية الأبعاد والخامات المختارة وعرض سعر مفصلًا." },
      { title: "التصنيع", text: "نصنع الأثاث الموافق عليه بالكميات والتشطيبات المتفق عليها." },
      { title: "التوصيل والتركيب", text: "نوصل كل قطعة ونركّبها بالتنسيق معك." },
    ],
    faqTitle: "أسئلة المهنيين",
    faq: [
      [
        "هل تصنعون الأثاث بكميات لفندق أو مطعم؟",
        "نعم. نصنع النموذج نفسه بعدة نسخ، وفق مقاسات مشروعك وتشطيباته. نحدد الكميات والآجال معًا في عرض السعر.",
      ],
      [
        "هل يمكنكم العمل مع مهندسنا المعماري أو مصمم الديكور؟",
        "نعم. أرسل لنا المخططات أو المراجع أو الرسومات، وسنخبرك بما يمكننا صنعه ونرسل لك عرض سعر.",
      ],
      [
        "هل يمكن تكييف نموذج من تشكيلتكم؟",
        "نعم. يمكن تكييف كل نموذج في [المتجر](shop): المقاسات والقماش واللون وتشطيب الخشب. وغالبًا ما نكيّف [الكراسي بذراعين](category:fauteuils) و[الكراسي](category:chaises) لغرف النزلاء وقاعات المطاعم.",
      ],
      [
        "هل تعملون خارج مراكش؟",
        "صالة عرضنا في مراكش، على طريق آسفي. لمشروع في مدينة أخرى بالمغرب، [تواصل معنا](contact) لنتحدث عنه.",
      ],
      [
        "كيف أحصل على عرض سعر؟",
        "راسلنا عبر واتساب مع ذكر نوع المؤسسة والقطع المطلوبة والكميات، أو زر صالة العرض. سنعود إليك باقتراح.",
      ],
    ],
    ctaTitle: "لنتحدث عن مؤسستك",
    ctaText: "فندق أو رياض أو دار ضيافة أو مطعم أو مقهى: صف لنا مشروعك والكميات، وسنرد عليك بسرعة.",
  },
};
