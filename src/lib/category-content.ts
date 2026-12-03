import type { Lang } from "../i18n";
import type { FaqItem } from "./faq";

/**
 * Extra text for the category pages people search for most ("canapé sur mesure Marrakech",
 * "table basse travertin Maroc"…): a search description, an intro under the title and a FAQ
 * (published as schema.org FAQPage). Categories without an entry keep the generic text.
 * Answers may link like articles: [label](shop), [label](product:slug), [label](blog:slug), [label](pro).
 */
type CategoryContent = {
  description: Record<Lang, string>;
  intro: Record<Lang, string>;
  faqTitle: Record<Lang, string>;
  faq: Record<Lang, FaqItem[]>;
};

export const CATEGORY_CONTENT: Record<string, CategoryContent> = {
  canapes: {
    description: {
      fr: "Canapés sur mesure à Marrakech : d’angle, modulables, capitonnés ou en bouclé, fabriqués à vos dimensions et dans le tissu de votre choix. Devis sur WhatsApp ou au showroom.",
      en: "Made-to-measure sofas in Marrakech: corner, modular, tufted or bouclé, made to your dimensions in the fabric of your choice. Quotes on WhatsApp or in our showroom.",
      ar: "كنبات حسب المقاس في مراكش: زاوية أو معيارية أو مبطنة أو بوكليه، مصنوعة وفق مقاساتك وبالقماش الذي تختاره. عرض السعر عبر واتساب أو في صالة العرض.",
    },
    intro: {
      fr: "Canapés d’angle, modulables, capitonnés ou en bouclé : chaque modèle est fabriqué à vos dimensions, dans le tissu et la couleur de votre choix. Venez les essayer au showroom de la route de Safi, à Marrakech.",
      en: "Corner, modular, tufted or bouclé sofas: every design is made to your dimensions, in the fabric and colour of your choice. Come and try them in our showroom on the Route de Safi in Marrakech.",
      ar: "كنبات زاوية أو معيارية أو مبطنة أو بوكليه: كل نموذج يُصنع وفق مقاساتك وبالقماش واللون الذي تختاره. تعال وجربها في صالة العرض على طريق آسفي بمراكش.",
    },
    faqTitle: {
      fr: "Canapé sur mesure à Marrakech : vos questions",
      en: "Made-to-measure sofas in Marrakech: your questions",
      ar: "كنبة حسب المقاس في مراكش: أسئلتكم",
    },
    faq: {
      fr: [
        [
          "Peut-on commander un canapé à ses dimensions ?",
          "Oui. Longueur, profondeur, hauteur d’assise et forme (droit, d’angle ou modulable) sont adaptées à votre pièce. Envoyez-nous vos mesures sur WhatsApp ou venez au showroom. Pour préparer votre projet, lisez notre [guide du canapé sur mesure à Marrakech](blog:canape-sur-mesure-marrakech).",
        ],
        [
          "Quels tissus proposez-vous ?",
          "Bouclé, velours, tissus texturés ou unis, dans de nombreuses couleurs. Nous vous aidons à choisir selon l’usage : salon familial, location saisonnière ou établissement.",
        ],
        ["Combien de temps faut-il pour fabriquer un canapé ?", "Le délai dépend du modèle et du tissu. Nous vous le donnons avec le devis, avant la commande."],
        ["Quel est le prix d’un canapé sur mesure ?", "Il dépend des dimensions, du tissu et des finitions. Nos prix sont sur demande : nous vous envoyons un devis détaillé sur WhatsApp."],
      ],
      en: [
        [
          "Can I order a sofa to my own dimensions?",
          "Yes. Length, depth, seat height and shape (straight, corner or modular) are adapted to your room. Send us your measurements on WhatsApp or visit the showroom. To prepare your project, read our [guide to made-to-measure sofas in Marrakech](blog:canape-sur-mesure-marrakech).",
        ],
        [
          "Which fabrics do you offer?",
          "Bouclé, velvet, textured or plain fabrics, in many colours. We help you choose for how the sofa will be used: family living room, holiday rental or hospitality venue.",
        ],
        ["How long does it take to make a sofa?", "It depends on the design and the fabric. We give you the lead time with the quote, before you order."],
        ["How much does a made-to-measure sofa cost?", "It depends on the dimensions, fabric and finishes. Our prices are on request: we send you a detailed quote on WhatsApp."],
      ],
      ar: [
        [
          "هل يمكن طلب كنبة وفق مقاساتي؟",
          "نعم. الطول والعمق وارتفاع المقعد والشكل (مستقيمة أو زاوية أو معيارية) تُكيَّف مع غرفتك. أرسل لنا مقاساتك عبر واتساب أو زر صالة العرض. ولتحضير مشروعك، اقرأ [دليل الكنبة حسب المقاس في مراكش](blog:canape-sur-mesure-marrakech).",
        ],
        [
          "ما الأقمشة التي تقترحونها؟",
          "بوكليه أو مخمل أو أقمشة بملمس بارز أو سادة، بألوان كثيرة. نساعدك على الاختيار حسب الاستعمال: صالون عائلي أو كراء موسمي أو مؤسسة.",
        ],
        ["كم يستغرق صنع كنبة؟", "تتوقف المدة على النموذج والقماش. نحددها لك مع عرض السعر، قبل الطلب."],
        ["كم سعر الكنبة حسب المقاس؟", "يتوقف على المقاسات والقماش والتشطيبات. أسعارنا عند الطلب: نرسل لك عرض سعر مفصلًا عبر واتساب."],
      ],
    },
  },
  fauteuils: {
    description: {
      fr: "Fauteuils sur mesure à Marrakech : scandinaves, lounge, bulle ou en bouclé, dans le tissu et le bois de votre choix, à l’unité ou en série. Devis sur WhatsApp ou au showroom.",
      en: "Made-to-measure armchairs in Marrakech: Scandinavian, lounge, bubble or bouclé, in the fabric and wood of your choice, single or in series. Quotes on WhatsApp or in our showroom.",
      ar: "كراسي بذراعين حسب المقاس في مراكش: إسكندنافية أو للاسترخاء أو بابل أو بوكليه، بالقماش والخشب الذي تختاره، قطعة واحدة أو بالجملة. عرض السعر عبر واتساب أو في صالة العرض.",
    },
    intro: {
      fr: "Fauteuils scandinaves, lounge, bulle ou sculpturaux en bouclé : chaque modèle peut être réalisé dans le tissu, la couleur et la finition de bois de votre choix, pour un salon, une chambre ou un établissement.",
      en: "Scandinavian, lounge, bubble or sculptural bouclé armchairs: every design can be made in the fabric, colour and wood finish of your choice, for a living room, a bedroom or a hospitality venue.",
      ar: "كراسي بذراعين إسكندنافية أو للاسترخاء أو بابل أو منحوتة من البوكليه: يمكن صنع كل نموذج بالقماش واللون وتشطيب الخشب الذي تختاره، لصالون أو غرفة نوم أو مؤسسة.",
    },
    faqTitle: {
      fr: "Fauteuils sur mesure : vos questions",
      en: "Made-to-measure armchairs: your questions",
      ar: "الكراسي بذراعين حسب المقاس: أسئلتكم",
    },
    faq: {
      fr: [
        [
          "Peut-on choisir le tissu et le bois d’un fauteuil ?",
          "Oui. Le [fauteuil scandinave](product:fauteuil-scandinave), par exemple, existe en blanc et noir, beige et noyer ou marine et teck ; d’autres associations sont possibles sur demande.",
        ],
        [
          "Fabriquez-vous des fauteuils en série pour un hôtel ou un restaurant ?",
          "Oui, nous fabriquons le même modèle en plusieurs exemplaires. Voir notre page [hôtels, riads et restaurants](pro).",
        ],
        ["Quel est le prix d’un fauteuil ?", "Nos prix sont sur demande : ils dépendent du modèle, du tissu et des finitions. Demandez un devis sur WhatsApp."],
      ],
      en: [
        [
          "Can I choose the fabric and wood of an armchair?",
          "Yes. The [Scandinavian armchair](product:fauteuil-scandinave), for example, comes in white and black, beige and walnut, or navy and teak; other combinations are possible on request.",
        ],
        [
          "Do you make armchairs in series for a hotel or restaurant?",
          "Yes, we make the same design in several pieces. See our [hotels, riads and restaurants page](pro).",
        ],
        ["How much does an armchair cost?", "Our prices are on request: they depend on the design, fabric and finishes. Ask for a quote on WhatsApp."],
      ],
      ar: [
        [
          "هل يمكن اختيار قماش الكرسي وخشبه؟",
          "نعم. [الكرسي الإسكندنافي](product:fauteuil-scandinave) مثلًا متوفر بالأبيض والأسود، أو البيج والجوز، أو الكحلي والتيك، وتركيبات أخرى ممكنة عند الطلب.",
        ],
        ["هل تصنعون الكراسي بذراعين بالجملة لفندق أو مطعم؟", "نعم، نصنع النموذج نفسه بعدة نسخ. اطلع على [صفحة الفنادق والرياضات والمطاعم](pro)."],
        ["كم سعر الكرسي بذراعين؟", "أسعارنا عند الطلب: تتوقف على النموذج والقماش والتشطيبات. اطلب عرض سعر عبر واتساب."],
      ],
    },
  },
  "tables-basses": {
    description: {
      fr: "Tables basses en travertin à Marrakech : ovales, rectangulaires, cannelées ou sculpturales, en travertin, marbre ou bois, sur mesure. Devis sur WhatsApp ou au showroom.",
      en: "Travertine coffee tables in Marrakech: oval, rectangular, fluted or sculptural, in travertine, marble or wood, made to measure. Quotes on WhatsApp or in our showroom.",
      ar: "طاولات قهوة من الترافرتين في مراكش: بيضاوية أو مستطيلة أو مضلعة أو منحوتة، من الترافرتين أو الرخام أو الخشب، حسب المقاس. عرض السعر عبر واتساب أو في صالة العرض.",
    },
    intro: {
      fr: "Tables basses en travertin, en marbre, en bois et verre, et tables gigognes : des pièces sculpturales réalisées aux dimensions de votre salon. Le travertin, pierre naturelle, donne à chaque table un veinage unique.",
      en: "Travertine, marble, and wood-and-glass coffee tables, and nesting tables: sculptural pieces made to the size of your living room. Travertine is a natural stone, so every table has its own unique veining.",
      ar: "طاولات قهوة من الترافرتين أو الرخام أو الخشب والزجاج، وطاولات متداخلة: قطع منحوتة تُصنع وفق مقاسات صالونك. الترافرتين حجر طبيعي، لذا لكل طاولة عروقها الفريدة.",
    },
    faqTitle: {
      fr: "Tables basses en travertin : vos questions",
      en: "Travertine coffee tables: your questions",
      ar: "طاولات القهوة من الترافرتين: أسئلتكم",
    },
    faq: {
      fr: [
        [
          "Peut-on commander une table basse en travertin sur mesure ?",
          "Oui : forme (ovale, rectangulaire, bloc), dimensions et finition sont adaptées à votre salon. Envoyez-nous vos mesures sur WhatsApp.",
        ],
        [
          "Comment entretenir une table en travertin ?",
          "Le travertin est une pierre naturelle poreuse : on l’essuie avec un chiffon doux et un produit au pH neutre, en évitant les produits acides. Nos conseils détaillés sont dans notre [guide d’entretien](blog:entretien-meubles-bois-tissu-travertin).",
        ],
        [
          "Quel est le prix d’une table basse en travertin ?",
          "Il dépend de la taille, de la forme et de la finition. Nos prix sont sur demande ; pour bien choisir, lisez notre [guide de la table basse en travertin](blog:table-basse-travertin-maroc).",
        ],
      ],
      en: [
        [
          "Can I order a made-to-measure travertine coffee table?",
          "Yes: shape (oval, rectangular, block), dimensions and finish are adapted to your living room. Send us your measurements on WhatsApp.",
        ],
        [
          "How do I care for a travertine table?",
          "Travertine is a porous natural stone: wipe it with a soft cloth and a pH-neutral cleaner, and avoid acidic products. Our detailed advice is in our [care guide](blog:entretien-meubles-bois-tissu-travertin).",
        ],
        [
          "How much does a travertine coffee table cost?",
          "It depends on the size, shape and finish. Our prices are on request; to choose well, read our [travertine coffee table guide](blog:table-basse-travertin-maroc).",
        ],
      ],
      ar: [
        [
          "هل يمكن طلب طاولة قهوة من الترافرتين حسب المقاس؟",
          "نعم: الشكل (بيضاوي أو مستطيل أو كتلة) والمقاسات والتشطيب تُكيَّف مع صالونك. أرسل لنا مقاساتك عبر واتساب.",
        ],
        [
          "كيف أعتني بطاولة من الترافرتين؟",
          "الترافرتين حجر طبيعي مسامي: يُمسح بقطعة قماش ناعمة ومنظف متعادل الحموضة، مع تجنب المنتجات الحمضية. نصائحنا المفصلة في [دليل العناية](blog:entretien-meubles-bois-tissu-travertin).",
        ],
        [
          "كم سعر طاولة القهوة من الترافرتين؟",
          "يتوقف على الحجم والشكل والتشطيب. أسعارنا عند الطلب، ولتحسن الاختيار اقرأ [دليل طاولة القهوة من الترافرتين](blog:table-basse-travertin-maroc).",
        ],
      ],
    },
  },
};
