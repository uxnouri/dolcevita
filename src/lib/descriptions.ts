import type { Lang } from "../i18n";

/**
 * Product descriptions, keyed by product slug. Kept apart from products.json so re-running the
 * photo import never wipes them. A product without an entry falls back to the generic text in
 * the dictionaries ("product.descriptionText").
 * Describe only what the photo and the name show: no invented dimensions or materials.
 */
export const DESCRIPTIONS: Record<string, Record<Lang, string>> = {
  // ---- Canapés
  "canape-banana": {
    fr: "Une silhouette tout en courbes qui rappelle la forme d’une banane. Ses lignes enveloppantes en font la pièce maîtresse d’un salon contemporain. Disponible en beige, blanc, bleu, gris et marron.",
    en: "A flowing, curved silhouette shaped like a banana. Its wraparound lines make it the centrepiece of a contemporary living room. Available in beige, white, blue, grey and brown.",
    ar: "تصميم منحني بالكامل يذكّر بشكل حبة الموز. خطوطه الانسيابية تجعل منه القطعة الأبرز في صالون عصري. متوفرة بالبيج والأبيض والأزرق والرمادي والبني.",
  },
  "canape-angle-boucle-creme": {
    fr: "Un grand canapé d’angle en bouclé crème, aux assises matelassées posées sur un socle en bois clair. Ses coussins à motifs graphiques apportent du caractère à un intérieur lumineux.",
    en: "A generous cream bouclé corner sofa, with quilted seats resting on a light wood base. Its graphic-print cushions add character to a bright interior.",
    ar: "كنبة زاوية واسعة من قماش البوكليه الكريمي، بمقاعد مبطنة ترتكز على قاعدة من الخشب الفاتح. وسائدها ذات النقوش الهندسية تضفي طابعًا مميزًا على الفضاءات المضيئة.",
  },
  "canape-angle-boucle-terracotta": {
    fr: "Un canapé d’angle en bouclé terracotta, à l’assise touffetée et aux coussins généreux. Sa couleur chaude et sa matière douce créent un coin salon accueillant où l’on aime s’installer.",
    en: "A terracotta bouclé corner sofa with a tufted seat and generous cushions. Its warm colour and soft texture create an inviting corner you will want to sink into.",
    ar: "كنبة زاوية من قماش البوكليه بلون التيراكوتا، بمقعد مبطّن ووسائد سخية. لونها الدافئ وملمسها الناعم يصنعان ركن جلوس مريحًا تحب الاسترخاء فيه.",
  },
  "canape-angle-coussins-colores": {
    fr: "Un canapé d’angle crème aux lignes nettes, posé sur des pieds en bois. Ses coussins rouges et jaune moutarde réveillent l’ensemble et apportent une touche de couleur à votre salon.",
    en: "A cream corner sofa with clean lines, raised on wooden feet. Its red and mustard cushions liven it up and bring a touch of colour to your living room.",
    ar: "كنبة زاوية كريمية بخطوط واضحة، ترتكز على أرجل خشبية. وسائدها الحمراء والصفراء الخردلية تمنح المجموعة حيوية ولمسة لون لصالونك.",
  },
  "canape-angle-modulable": {
    fr: "Un canapé d’angle bas et modulable, composé d’éléments que l’on agence selon la pièce. Son tissu beige, ses assises surpiquées et ses grands coussins de dossier invitent à la détente.",
    en: "A low, modular corner sofa made of sections you arrange to suit the room. Its beige fabric, top-stitched seats and large back cushions are made for lounging.",
    ar: "كنبة زاوية منخفضة ومعيارية، تتكون من وحدات يمكن ترتيبها حسب مساحة الغرفة. قماشها البيج ومقاعدها المخيطة ووسائد ظهرها الكبيرة تدعو إلى الاسترخاء.",
  },
  "canape-capitonne-vert-emeraude": {
    fr: "Un canapé capitonné en velours vert émeraude, aux formes rondes et moelleuses. Une pièce affirmée qui apporte profondeur et élégance à un salon.",
    en: "A tufted sofa in emerald green velvet, with soft, rounded shapes. A bold piece that brings depth and elegance to a living room.",
    ar: "كنبة مبطنة من المخمل الأخضر الزمردي، بأشكال دائرية وناعمة. قطعة جريئة تمنح الصالون عمقًا وأناقة.",
  },
  // ---- Fauteuils
  "fauteuil-bulle": {
    fr: "Un fauteuil bas aux volumes ronds et capitonnés, aussi confortable qu’il en a l’air. Il se décline en bleu marine, jaune moutarde, vert et bordeaux pour s’accorder à votre intérieur.",
    en: "A low armchair with rounded, padded volumes, as comfortable as it looks. It comes in navy, mustard, green and burgundy to suit your interior.",
    ar: "كرسي منخفض بأحجام دائرية ومبطنة، مريح بقدر ما يبدو. متوفر بالأزرق الداكن والأصفر الخردلي والأخضر والعنابي ليتناسب مع ديكورك.",
  },
  "fauteuil-lounge-boucle": {
    fr: "Un fauteuil lounge en bouclé crème, à l’assise ronde et au dossier cylindrique porté par une structure en bois. Disponible en bois sombre ou en bois naturel.",
    en: "A cream bouclé lounge chair with a round seat and a cylindrical backrest held by a wooden frame. Available in dark wood or natural wood.",
    ar: "كرسي استرخاء من البوكليه الكريمي، بمقعد دائري ومسند أسطواني يحمله هيكل خشبي. متوفر بالخشب الداكن أو الخشب الطبيعي.",
  },
  "fauteuil-sculptural-boucle-ivoire": {
    fr: "Un fauteuil en bouclé ivoire à la forme sculpturale : une assise ronde et un dossier enveloppant d’un seul geste. Parfait dans une chambre, un dressing ou un coin lecture.",
    en: "An ivory bouclé chair with a sculptural form: a round seat and a backrest that wraps around in one sweep. Perfect in a bedroom, dressing room or reading corner.",
    ar: "كرسي من البوكليه العاجي بتصميم منحوت: مقعد دائري ومسند يلتف حوله في حركة واحدة. مثالي لغرفة النوم أو غرفة الملابس أو ركن القراءة.",
  },
  "fauteuil-scandinave": {
    fr: "Un fauteuil d’inspiration scandinave, à la structure en bois apparente et à l’assise rembourrée. Trois finitions : blanc et noir, beige et noyer, ou bleu marine et teck.",
    en: "A Scandinavian-inspired armchair with an exposed wooden frame and an upholstered seat. Three finishes: white and black, beige and walnut, or navy and teak.",
    ar: "كرسي مستوحى من الطراز الإسكندنافي، بهيكل خشبي ظاهر ومقعد مبطن. ثلاثة اختيارات: أبيض وأسود، بيج وجوز، أو أزرق داكن وخشب الساج.",
  },
  // ---- Chaises
  "chaise-accoudoirs-boucle": {
    fr: "Une chaise à accoudoirs en bouclé crème, au piètement en bois fin et graphique. Confortable autour d’une table à manger comme dans un bureau. Disponible avec un bois noir ou noyer.",
    en: "A cream bouclé armchair-style dining chair on a slim, graphic wooden frame. Comfortable at a dining table or a desk. Available with black or walnut wood.",
    ar: "كرسي بمساند ذراعين من البوكليه الكريمي، بهيكل خشبي رفيع وأنيق. مريح حول طاولة الطعام أو في المكتب. متوفر بالخشب الأسود أو خشب الجوز.",
  },
  "chaise-dossier-rond-boucle": {
    fr: "Une chaise en bouclé crème au dossier arrondi, encadrée d’une structure en bois sombre aux lignes franches. Le contraste des matières lui donne une allure moderne et chaleureuse.",
    en: "A cream bouclé chair with a rounded backrest, framed in dark wood with strong, simple lines. The contrast of materials gives it a modern yet warm look.",
    ar: "كرسي من البوكليه الكريمي بمسند ظهر دائري، يحيط به هيكل من الخشب الداكن بخطوط واضحة. تباين الخامات يمنحه مظهرًا عصريًا ودافئًا.",
  },
  // ---- Lits
  "lit-bulle-ivoire": {
    fr: "Un lit en tissu ivoire entièrement habillé de boudins moelleux, de la tête de lit au cadre. Une pièce douce et enveloppante qui transforme la chambre en cocon.",
    en: "A bed in ivory fabric wrapped in soft, puffy rolls, from the headboard to the frame. A soft, enveloping piece that turns the bedroom into a cocoon.",
    ar: "سرير من القماش العاجي مكسو بالكامل بوسائد منتفخة وناعمة، من اللوح الأمامي إلى الإطار. قطعة ناعمة تحوّل غرفة النوم إلى ملاذ دافئ.",
  },
  "lit-tete-capitonnee-beige": {
    fr: "Un lit en tissu beige à la haute tête de lit rainurée, posé sur des pieds en bois. Ses lignes verticales donnent de la hauteur et de l’élégance à la chambre.",
    en: "A beige fabric bed with a tall channel-tufted headboard, on wooden feet. Its vertical lines bring height and elegance to the bedroom.",
    ar: "سرير من القماش البيج بلوح أمامي عالٍ بخطوط عمودية، يرتكز على أرجل خشبية. خطوطه العمودية تمنح غرفة النوم ارتفاعًا وأناقة.",
  },
  "lit-capitonne-gris": {
    fr: "Un lit capitonné gris dont la tête de lit et le cadre reprennent les mêmes rainures verticales. Une ligne sobre et structurée pour une chambre élégante.",
    en: "A grey upholstered bed whose headboard and frame share the same vertical channels. A clean, structured design for an elegant bedroom.",
    ar: "سرير رمادي مبطن يتكرر فيه نفس التضليع العمودي على اللوح الأمامي والإطار. تصميم بسيط ومتناسق لغرفة نوم أنيقة.",
  },
  "lit-capitonne-beige-texture": {
    fr: "Un lit en tissu beige texturé, à la tête de lit capitonnée en carrés et au cadre matelassé. Un style doux et contemporain qui réchauffe la chambre.",
    en: "A bed in textured beige fabric, with a square-tufted headboard and a quilted frame. A soft, contemporary style that warms up the bedroom.",
    ar: "سرير من القماش البيج ذي الملمس البارز، بلوح أمامي مبطن بمربعات وإطار مبطن. أسلوب ناعم وعصري يمنح غرفة النوم دفئًا.",
  },
  "lit-rembourre-creme": {
    fr: "Un lit rembourré crème aux formes arrondies, avec une tête de lit capitonnée et un cadre généreusement matelassé. Douceur et confort pour une chambre apaisante.",
    en: "A cream upholstered bed with rounded shapes, a tufted headboard and a generously padded frame. Softness and comfort for a calm bedroom.",
    ar: "سرير كريمي مبطن بأشكال دائرية، بلوح أمامي منجّد وإطار مبطن بسخاء. نعومة وراحة لغرفة نوم هادئة.",
  },
  // ---- Miroirs
  "miroir-organique": {
    fr: "Un grand miroir à la forme organique, encadré d’un épais boudin de tissu. Posé au sol ou fixé au mur, il adoucit la pièce et agrandit l’espace. En bouclé ivoire ou velours beige.",
    en: "A large organic-shaped mirror framed by a thick roll of fabric. Leaning on the floor or hung on the wall, it softens the room and opens up the space. In ivory bouclé or beige velvet.",
    ar: "مرآة كبيرة بشكل عضوي، محاطة بإطار سميك من القماش. سواء وُضعت على الأرض أو عُلّقت على الحائط، تمنح الغرفة نعومة وتوسّع المساحة. متوفرة بالبوكليه العاجي أو المخمل البيج.",
  },
  "cadre-miroir-festonne-boucle": {
    fr: "Un miroir encadré de bouclé blanc, découpé en arche festonnée qui évoque l’architecture marocaine. Une pièce élégante et contemporaine pour une entrée, un salon ou une chambre.",
    en: "A mirror framed in white bouclé, cut into a scalloped arch that recalls Moroccan architecture. An elegant, contemporary piece for an entrance, living room or bedroom.",
    ar: "مرآة بإطار من البوكليه الأبيض، على شكل قوس مزخرف الحواف يستحضر العمارة المغربية. قطعة أنيقة وعصرية للمدخل أو الصالون أو غرفة النوم.",
  },
  "cadre-miroir-organique-boucle": {
    fr: "Un miroir aux contours ondulés, encadré d’un épais boudin de bouclé. Sa forme libre et sa matière douce apportent une touche ludique et chaleureuse au mur.",
    en: "A mirror with wavy outlines, framed by a thick roll of bouclé. Its free-flowing shape and soft texture bring a playful, warm touch to the wall.",
    ar: "مرآة بحواف متموجة، محاطة بإطار سميك من البوكليه. شكلها الحر وملمسها الناعم يضفيان لمسة مرحة ودافئة على الجدار.",
  },
  "cadre-miroir-ovale-boucle": {
    fr: "Un miroir ovale allongé, encadré d’un boudin de bouclé crème. Une forme intemporelle, adoucie par la matière, qui trouve sa place partout dans la maison.",
    en: "An elongated oval mirror framed by a roll of cream bouclé. A timeless shape, softened by the fabric, that fits anywhere in the home.",
    ar: "مرآة بيضاوية مستطيلة، بإطار من البوكليه الكريمي. شكل خالد تزيده الخامة نعومة، ويجد مكانه في أي ركن من البيت.",
  },
  "cadre-miroir-asymetrique-boucle": {
    fr: "Un miroir à la forme asymétrique, comme un galet, encadré de bouclé crème. Il apporte du mouvement et une note organique à un mur trop sage.",
    en: "A pebble-like asymmetric mirror framed in cream bouclé. It adds movement and an organic note to a plain wall.",
    ar: "مرآة غير متماثلة تشبه الحصاة، بإطار من البوكليه الكريمي. تضيف حركة ولمسة طبيعية إلى جدار بسيط.",
  },
  "cadre-miroir-arche-classique": {
    fr: "Un miroir en arche, encadré de bouclé crème. La forme classique de l’arche, rendue plus douce par la matière, pour une entrée ou une chambre.",
    en: "An arched mirror framed in cream bouclé. The classic arch shape, softened by the fabric, for an entrance or a bedroom.",
    ar: "مرآة على شكل قوس، بإطار من البوكليه الكريمي. شكل القوس الكلاسيكي بلمسة أنعم بفضل الخامة، للمدخل أو غرفة النوم.",
  },
  "cadre-miroir-carre-arrondi": {
    fr: "Un miroir carré aux angles arrondis, encadré d’un épais bouclé crème. Une forme simple et généreuse, idéale au-dessus d’une console ou d’une commode.",
    en: "A square mirror with rounded corners, framed in thick cream bouclé. A simple, generous shape, ideal above a console or a chest of drawers.",
    ar: "مرآة مربعة بزوايا مستديرة، بإطار سميك من البوكليه الكريمي. شكل بسيط وسخي، مثالي فوق طاولة جانبية أو خزانة أدراج.",
  },
  "cadre-miroir-double-arche": {
    fr: "Un miroir à double arche, encadré de bouclé crème. Sa silhouette rappelle les ouvertures de l’architecture marocaine et apporte du caractère à une pièce.",
    en: "A double-arch mirror framed in cream bouclé. Its silhouette recalls the openings of Moroccan architecture and gives character to a room.",
    ar: "مرآة بقوس مزدوج، بإطار من البوكليه الكريمي. شكلها يستحضر أقواس العمارة المغربية ويمنح الغرفة طابعًا مميزًا.",
  },
  // ---- Poufs
  "pouf-geometrique-noir-ivoire": {
    fr: "Un pouf cylindrique habillé d’un tissu à motif géométrique noir et ivoire. Assise d’appoint ou repose-pieds, il ajoute une touche graphique au salon ou à la chambre.",
    en: "A cylindrical pouf covered in a black and ivory geometric-pattern fabric. As an extra seat or a footrest, it adds a graphic touch to a living room or bedroom.",
    ar: "بوف أسطواني مكسو بقماش بنقوش هندسية بالأسود والعاجي. مقعد إضافي أو مسند للقدمين، يضيف لمسة جرافيكية إلى الصالون أو غرفة النوم.",
  },
  "pouf-geometrique": {
    fr: "Un petit pouf rond au motif géométrique, en rouge et crème ou en terracotta et crème. Pratique et coloré, il se glisse partout comme assise d’appoint.",
    en: "A small round pouf with a geometric pattern, in red and cream or terracotta and cream. Handy and colourful, it slips in anywhere as an extra seat.",
    ar: "بوف دائري صغير بنقوش هندسية، بالأحمر والكريمي أو التيراكوتا والكريمي. عملي وملوّن، يمكن وضعه في أي مكان كمقعد إضافي.",
  },
  "pouf-boucle-trois-niveaux": {
    fr: "Un pouf rond en bouclé crème, formé de trois boudins superposés. Doux au toucher et tout en rondeur, il sert d’assise d’appoint ou de repose-pieds.",
    en: "A round cream bouclé pouf made of three stacked rolls. Soft to the touch and fully rounded, it works as an extra seat or a footrest.",
    ar: "بوف دائري من البوكليه الكريمي، يتكون من ثلاث طبقات منتفخة فوق بعضها. ناعم الملمس ودائري الشكل، يُستعمل كمقعد إضافي أو مسند للقدمين.",
  },
  "pouf-rond-beige": {
    fr: "Un pouf rond en tissu beige texturé, légèrement évasé vers le haut. Une pièce simple et douce qui complète un salon ou une chambre.",
    en: "A round pouf in textured beige fabric, gently flared towards the top. A simple, soft piece that completes a living room or bedroom.",
    ar: "بوف دائري من القماش البيج ذي الملمس البارز، يتسع قليلًا نحو الأعلى. قطعة بسيطة وناعمة تكمل الصالون أو غرفة النوم.",
  },
  // ---- Tables basses
  "table-basse-bloc-travertin": {
    fr: "Une table basse monolithique en travertin, taillée comme un bloc aux lignes pures. Les veines naturelles de la pierre rendent chaque pièce unique.",
    en: "A monolithic travertine coffee table, cut like a block with pure lines. The natural veining of the stone makes every piece unique.",
    ar: "طاولة قهوة من الترافرتين على شكل كتلة واحدة بخطوط نقية. عروق الحجر الطبيعية تجعل كل قطعة فريدة.",
  },
  "table-basse-pieds-canneles": {
    fr: "Une table basse ovale au plateau beige, portée par deux pieds cylindriques cannelés. Une ligne douce et architecturale pour un salon lumineux.",
    en: "An oval coffee table with a beige top, carried by two fluted cylindrical legs. A soft, architectural design for a bright living room.",
    ar: "طاولة قهوة بيضاوية بسطح بيج، يحملها عمودان أسطوانيان مضلّعان. تصميم ناعم ومعماري لصالون مضيء.",
  },
  "table-basse-travertin-pieds-noirs": {
    fr: "Une table basse ovale au plateau en travertin, posée sur deux piédestaux cannelés noirs. Le contraste entre la pierre claire et le noir lui donne beaucoup de présence.",
    en: "An oval coffee table with a travertine top, on two black fluted pedestals. The contrast between the pale stone and the black gives it real presence.",
    ar: "طاولة قهوة بيضاوية بسطح من الترافرتين، ترتكز على قاعدتين سوداوين مضلّعتين. التباين بين الحجر الفاتح والأسود يمنحها حضورًا قويًا.",
  },
  "table-basse-sculpturale-travertin": {
    fr: "Une table basse sculpturale en travertin, faite de deux plateaux décalés à des hauteurs différentes. Son design architectural en fait une véritable pièce d’art au centre du salon.",
    en: "A sculptural travertine coffee table made of two offset tops at different heights. Its architectural design makes it a true work of art at the heart of the living room.",
    ar: "طاولة قهوة منحوتة من الترافرتين، تتكون من سطحين متداخلين على ارتفاعين مختلفين. تصميمها المعماري يجعل منها تحفة فنية في قلب الصالون.",
  },
  "table-basse-rectangulaire-travertin": {
    fr: "Une table basse rectangulaire en travertin beige naturel, au plateau épais posé sur un socle massif. Une pièce sobre et généreuse, où chaque veine de la pierre est unique.",
    en: "A rectangular coffee table in natural beige travertine, with a thick top on a solid base. A simple, generous piece in which every vein of the stone is unique.",
    ar: "طاولة قهوة مستطيلة من الترافرتين البيج الطبيعي، بسطح سميك يرتكز على قاعدة ضخمة. قطعة بسيطة وسخية، كل عرق من عروق حجرها فريد.",
  },
  "table-basse-ovale-travertin-cannele": {
    fr: "Une table basse ovale entièrement en travertin, au plateau porté par deux pieds cylindriques cannelés. La pierre naturelle et les cannelures créent un jeu de lumière tout en douceur.",
    en: "An oval coffee table made entirely of travertine, its top carried by two fluted cylindrical legs. The natural stone and the fluting create a soft play of light.",
    ar: "طاولة قهوة بيضاوية من الترافرتين بالكامل، يحمل سطحها عمودان أسطوانيان مضلّعان. الحجر الطبيعي والتضليع يصنعان لعبة ضوء ناعمة.",
  },
  "table-basse-ovale-travertin-beige": {
    fr: "Une table basse ovale en travertin beige naturel, au plateau posé sur deux pieds en croix. Une ligne douce et architecturale, sublimée par les veines naturelles de la pierre.",
    en: "An oval coffee table in natural beige travertine, its top resting on two cross-shaped legs. A soft, architectural line, enhanced by the natural veining of the stone.",
    ar: "طاولة قهوة بيضاوية من الترافرتين البيج الطبيعي، يرتكز سطحها على قاعدتين متقاطعتين. خط ناعم ومعماري تزيده عروق الحجر الطبيعية جمالًا.",
  },
  "table-basse-bois-verre": {
    fr: "Une table basse au plateau rond en verre, posée sur un piètement sculptural en bois fait d’anneaux entrelacés. La transparence du verre met en valeur la forme du bois.",
    en: "A coffee table with a round glass top on a sculptural wooden base of interlaced rings. The transparent glass shows off the shape of the wood.",
    ar: "طاولة قهوة بسطح دائري من الزجاج، ترتكز على قاعدة خشبية منحوتة من حلقات متشابكة. شفافية الزجاج تُبرز جمال شكل الخشب.",
  },
  "tables-gigognes-marbre-creme": {
    fr: "Un ensemble de trois tables gigognes rondes, aux plateaux en marbre crème et aux pieds cannelés en bois. On les rassemble ou on les disperse selon les besoins du salon.",
    en: "A set of three round nesting tables with cream marble tops and fluted wooden bases. Group them together or spread them around the living room as needed.",
    ar: "مجموعة من ثلاث طاولات متداخلة دائرية، بأسطح من الرخام الكريمي وقواعد خشبية مضلّعة. يمكن جمعها أو توزيعها حسب حاجة الصالون.",
  },
  "tables-gigognes-rondes-noyer": {
    fr: "Deux tables gigognes rondes en noyer naturel, aux plateaux marquetés et aux pieds coniques. Le veinage du noyer apporte chaleur et raffinement au salon.",
    en: "Two round nesting tables in natural walnut, with inlaid tops and conical bases. The rich walnut grain adds warmth and refinement to the living room.",
    ar: "طاولتان متداخلتان دائريتان من خشب الجوز الطبيعي، بأسطح مطعّمة وقواعد مخروطية. عروق الخشب الدافئة تمنح الصالون دفئًا ورقيًا.",
  },
  "tables-gigognes-marbre-noir": {
    fr: "Deux tables gigognes en marbre noir veiné de blanc, aux lignes droites et épurées. Elles s’emboîtent pour gagner de la place et servent de bout de canapé ou de table de chevet.",
    en: "Two nesting tables in black marble veined with white, with straight, clean lines. They slide into each other to save space and work as side tables or bedside tables.",
    ar: "طاولتان متداخلتان من الرخام الأسود بعروق بيضاء، بخطوط مستقيمة وبسيطة. تدخل إحداهما في الأخرى لتوفير المساحة، وتُستعملان كطاولة جانبية أو طاولة بجانب السرير.",
  },
  // ---- Added December 2026
  "chaise-boucle-pieds-pleins": {
    fr: "Une chaise en bouclé au dossier rond qui se prolonge en accoudoirs, posée sur trois pieds pleins en bois. Une silhouette graphique pour la salle à manger ou le bureau. Disponible en beige et noyer ou en crème et noir.",
    en: "A bouclé dining chair whose rounded back flows into the armrests, set on three solid slab legs. A graphic silhouette for the dining room or the study. Available in beige and walnut or cream and black.",
    ar: "كرسي من البوكليه بظهر دائري يمتد ليشكّل مسندي الذراعين، يرتكز على ثلاث أرجل خشبية عريضة. تصميم لافت لغرفة الطعام أو المكتب. متوفر بالبيج والجوز أو بالكريمي والأسود.",
  },
  "fauteuil-rond-boucle": {
    fr: "Un fauteuil à l’assise ronde et généreuse en bouclé, au dossier enveloppant qui s’enroule sur un côté, sur des pieds fuselés en bois. Parfait pour une chambre ou un coin lecture. Disponible en crème et noyer ou en blanc et noir.",
    en: "An armchair with a generous round bouclé seat and a wraparound back that curls over one side, on tapered wooden legs. Perfect for a bedroom or a reading corner. Available in cream and walnut or white and black.",
    ar: "كرسي بمقعد دائري واسع من البوكليه وظهر ملتف ينحني على أحد الجانبين، يرتكز على أرجل خشبية مستدقة. مثالي لغرفة النوم أو ركن القراءة. متوفر بالكريمي والجوز أو بالأبيض والأسود.",
  },
  "table-chevet-chene-poignees-noires": {
    fr: "Une table de chevet à deux tiroirs en finition chêne, aux poignées noires fines et posée sur un socle en retrait. Simple, chaleureuse et pratique.",
    en: "A two-drawer bedside table in an oak finish, with slim black handles and a recessed plinth. Simple, warm and practical.",
    ar: "طاولة سرير بدرجين بلون البلوط، بمقابض سوداء رفيعة وقاعدة غائرة. بسيطة ودافئة وعملية.",
  },
  "table-chevet-chene-fonce": {
    fr: "Une table de chevet à deux tiroirs en chêne foncé, sans poignées : une rainure entre les tiroirs permet de les ouvrir. Des lignes nettes pour une chambre épurée.",
    en: "A two-drawer bedside table in dark oak, without handles: a groove between the drawers lets you open them. Clean lines for a minimal bedroom.",
    ar: "طاولة سرير بدرجين بلون البلوط الداكن، بدون مقابض: شق بين الدرجين يتيح فتحهما. خطوط واضحة لغرفة نوم بسيطة.",
  },
  "table-chevet-noyer-laque-creme": {
    fr: "Une table de chevet au cadre en noyer aux angles arrondis, avec deux tiroirs laqués crème et un plateau bordé d’un rebord. Un contraste doux et élégant.",
    en: "A bedside table with a rounded walnut frame, two cream lacquered drawers and a top framed by a raised edge. A soft, elegant contrast.",
    ar: "طاولة سرير بإطار من الجوز بزوايا مستديرة، مع درجين مطليين بالكريمي وسطح تحيط به حافة. تباين ناعم وأنيق.",
  },
  "table-chevet-noyer-pieds": {
    fr: "Une table de chevet à deux tiroirs en finition noyer, sans poignées, posée sur de petits pieds carrés. Le veinage du bois fait tout son charme.",
    en: "A two-drawer bedside table in a walnut finish, without handles, on small square feet. The wood grain is all its charm.",
    ar: "طاولة سرير بدرجين بلون الجوز، بدون مقابض، ترتكز على أرجل مربعة صغيرة. عروق الخشب هي سرّ جمالها.",
  },
  "table-chevet-noyer-rebord": {
    fr: "Une table de chevet en finition noyer, au plateau entouré d’un rebord qui retient livres et objets, avec deux tiroirs et un socle en retrait.",
    en: "A bedside table in a walnut finish, with a raised edge around the top to keep books and objects in place, two drawers and a recessed plinth.",
    ar: "طاولة سرير بلون الجوز، بسطح تحيط به حافة مرتفعة تحفظ الكتب والأغراض، مع درجين وقاعدة غائرة.",
  },
  "table-chevet-laquee-taupe": {
    fr: "Une table de chevet laquée taupe, à deux tiroirs encadrés et posée sur un socle. Une teinte douce qui s’accorde aux tissus clairs et au bois.",
    en: "A taupe lacquered bedside table with two framed drawers on a plinth. A soft shade that pairs with light fabrics and wood.",
    ar: "طاولة سرير مطلية باللون الرمادي البني، بدرجين داخل إطار وقاعدة. لون هادئ يتناسق مع الأقمشة الفاتحة والخشب.",
  },
  "table-chevet-creme-poignees-noires": {
    fr: "Une table de chevet crème à deux tiroirs, aux poignées noires arrondies. Compacte et lumineuse, elle s’adapte aux petites chambres.",
    en: "A cream two-drawer bedside table with rounded black handles. Compact and bright, it suits small bedrooms.",
    ar: "طاولة سرير كريمية بدرجين ومقابض سوداء مستديرة. صغيرة ومضيئة، تناسب غرف النوم الصغيرة.",
  },
  "table-chevet-suspendue": {
    fr: "Une table de chevet suspendue à deux tiroirs, fixée au mur pour libérer le sol. Disponible en noyer et blanc ou en noir et chêne clair.",
    en: "A wall-mounted floating bedside table with two drawers, leaving the floor clear. Available in walnut and white or black and light oak.",
    ar: "طاولة سرير معلّقة على الحائط بدرجين، تترك الأرضية حرة. متوفرة بالجوز والأبيض أو بالأسود والبلوط الفاتح.",
  },
  "table-a-manger-ovale-cannelee": {
    fr: "Une grande table à manger ovale posée sur deux piètements cannelés, pour huit convives. Plateau au choix : noyer, onyx vert, marbre calacatta, travertin ou marbre noir. Présentée avec des chaises en bouclé ou avec notre fauteuil scandinave.",
    en: "A large oval dining table on two fluted bases, seating eight. Choice of top: walnut, green onyx, calacatta marble, travertine or black marble. Shown with bouclé chairs or with our Scandinavian armchair.",
    ar: "طاولة طعام بيضاوية كبيرة ترتكز على قاعدتين مضلعتين، تتسع لثمانية أشخاص. السطح حسب اختيارك: جوز أو أونيكس أخضر أو رخام كالاكاتا أو ترافرتين أو رخام أسود. معروضة مع كراسي من البوكليه أو مع كرسينا الإسكندنافي.",
  },
  "canape-bulles-capitonne": {
    fr: "Un canapé tout en rondeurs, dont l’assise, le dossier et les accoudoirs sont capitonnés de bulles moelleuses. Habillé d’un tissu bouclé, il existe en beige, terracotta, vert et bleu ardoise.",
    en: "A sofa made of curves, its seat, back and arms tufted into soft bubbles. Upholstered in bouclé fabric, it comes in beige, terracotta, green and slate blue.",
    ar: "كنبة بخطوط دائرية بالكامل، مقعدها وظهرها وذراعاها منجدة على شكل فقاعات ناعمة. مكسوة بقماش البوكليه، ومتوفرة بالبيج والتيراكوتا والأخضر والأزرق الأردوازي.",
  },
  "canape-courbe-boudins": {
    fr: "Un canapé courbé en tissu bouclé, à l’assise lisse et à la façade en boudins arrondis, livré avec ses coussins. Il existe en ivoire, crème, taupe, terracotta, vert et bleu marine.",
    en: "A curved sofa in bouclé fabric, with a smooth seat and a front of rounded channels, shown with its cushions. It comes in ivory, cream, taupe, terracotta, green and navy.",
    ar: "كنبة منحنية من قماش البوكليه، بمقعد أملس وواجهة بتنجيد عمودي مستدير، تُعرض مع وسائدها. متوفرة بالعاجي والكريمي والرمادي البني والتيراكوتا والأخضر والكحلي.",
  },
  "lit-boudins-motif-graphique": {
    fr: "Un lit aux boudins généreux, habillé d’un tissu clair parcouru de fines lignes sombres. Son motif graphique en fait la pièce forte de la chambre.",
    en: "A bed with generous padded channels, upholstered in a light fabric crossed by fine dark lines. Its graphic pattern makes it the centrepiece of the bedroom.",
    ar: "سرير بتنجيد منتفخ وسخي، مكسو بقماش فاتح تتخلله خطوط داكنة رفيعة. نقشته الهندسية تجعله القطعة الأبرز في غرفة النوم.",
  },
  "lit-boudins-boucle-beige": {
    fr: "Un lit en tissu bouclé beige, à la haute tête de lit en boudins verticaux repris sur tout le cadre. Présenté avec un sommier à lattes en bois.",
    en: "A bed in beige bouclé fabric, with a tall headboard of vertical channels repeated all around the frame. Shown with a wooden slatted base.",
    ar: "سرير من قماش البوكليه البيج، بلوح رأس عالٍ بتنجيد عمودي يتكرر على كامل الإطار. يظهر في الصورة مع قاعدة من الشرائح الخشبية.",
  },
  "lit-capitonne-taupe": {
    fr: "Un lit taupe à la tête de lit capitonnée sur deux rangées de coussins arrondis, avec un cadre large et moelleux. Présenté avec un sommier à lattes en bois.",
    en: "A taupe bed with a headboard tufted in two rows of rounded cushions and a wide, soft frame. Shown with a wooden slatted base.",
    ar: "سرير باللون الرمادي البني، بلوح رأس منجد بصفين من الوسائد المستديرة وإطار عريض وناعم. يظهر في الصورة مع قاعدة من الشرائح الخشبية.",
  },
  "lit-capitonne-velours-beige": {
    fr: "Un lit beige à l’aspect velouté, dont la tête de lit à deux rangées et le cadre sont capitonnés de formes rondes. Une présence douce et enveloppante.",
    en: "A beige bed with a velvet look, its two-row headboard and frame tufted in rounded shapes. A soft, enveloping presence.",
    ar: "سرير بيج بمظهر مخملي، لوح رأسه بصفين وإطاره منجدان بأشكال مستديرة. حضور ناعم ودافئ في غرفة النوم.",
  },
  "lit-tete-vague-beige": {
    fr: "Un lit en tissu beige chiné, à la tête de lit lisse dessinée en vague et au cadre arrondi. Une ligne épurée pour une chambre apaisante. Présenté avec linge de lit et coussins.",
    en: "A bed in mottled beige fabric, with a smooth wave-shaped headboard and a rounded frame. A clean line for a calm bedroom. Shown with bedding and cushions.",
    ar: "سرير من القماش البيج، بلوح رأس أملس على شكل موجة وإطار مستدير. خطوط بسيطة لغرفة نوم هادئة. يظهر في الصورة مع المفارش والوسائد.",
  },
  "fauteuil-sans-accoudoirs-tisse": {
    fr: "Un fauteuil bas sans accoudoirs, en tissu tissé brun chiné, posé sur un piètement en bois foncé en V inversé. Compact, il trouve sa place dans un salon ou un coin lecture.",
    en: "A low armless chair in mottled brown woven fabric, on a dark wooden base shaped like an inverted V. Compact, it fits a living room or a reading corner.",
    ar: "كرسي منخفض بدون ذراعين، من قماش منسوج بدرجات البني، يرتكز على قاعدة من الخشب الداكن على شكل V مقلوب. حجمه الصغير يناسب الصالون أو ركن القراءة.",
  },
  "fauteuil-bois-tissu-ecru": {
    fr: "Un fauteuil à la structure en bois foncé apparente, avec de larges accoudoirs droits et des pieds en V inversé. L’assise et le dossier rembourrés sont habillés d’un tissu écru.",
    en: "An armchair with an exposed dark wooden frame, wide straight arms and inverted V legs. The padded seat and back are upholstered in ecru fabric.",
    ar: "كرسي بهيكل ظاهر من الخشب الداكن، بذراعين عريضتين مستقيمتين وأرجل على شكل V مقلوب. المقعد والظهر مبطنان بقماش عاجي.",
  },
  "fauteuil-enveloppant-creme": {
    fr: "Un fauteuil tout en rondeurs, au dossier enveloppant et à l’assise généreuse en tissu crème texturé. Une structure en bois courbée souligne le dossier et se prolonge jusqu’aux pieds.",
    en: "A rounded armchair with a wraparound back and a generous seat in textured cream fabric. A curved wooden frame follows the back and runs down into the legs.",
    ar: "كرسي بخطوط دائرية، بظهر محتضن ومقعد واسع من القماش الكريمي البارز. هيكل خشبي منحنٍ يحيط بالظهر ويمتد حتى الأرجل.",
  },
  "fauteuil-tisse-anthracite": {
    fr: "Un fauteuil au dossier arrondi et à l’assise épaisse, en tissu tissé anthracite. Ses accoudoirs en bois aux bords arrondis reposent sur des pieds en V inversé.",
    en: "An armchair with a rounded back and a thick seat in charcoal woven fabric. Its wooden arms with rounded edges rest on inverted V legs.",
    ar: "كرسي بظهر مستدير ومقعد سميك من قماش منسوج رمادي داكن. ذراعاه الخشبيتان بحواف مستديرة ترتكزان على أرجل على شكل V مقلوب.",
  },
  "lits-jumeaux-tete-cannelee-beige": {
    fr: "Deux lits simples en tissu beige, réunis par une grande tête de lit commune à cannelures verticales. Une solution élégante pour une chambre d’amis, d’enfants ou d’hôtel.",
    en: "Two single beds in beige fabric, joined by one large shared headboard with vertical channels. An elegant solution for a guest, children’s or hotel bedroom.",
    ar: "سريران مفردان من القماش البيج، يجمعهما لوح رأس كبير مشترك بتضليع عمودي. حل أنيق لغرفة الضيوف أو الأطفال أو غرف الفنادق.",
  },
  "lit-tete-arrondie-beige": {
    fr: "Un lit en tissu beige texturé, dont la tête de lit aux angles arrondis est encadrée d’un large boudin. Une forme simple et douce, posée sur de petits pieds noirs.",
    en: "A bed in textured beige fabric, its round-cornered headboard framed by a wide padded border. A simple, soft shape on small black feet.",
    ar: "سرير من القماش البيج البارز، بلوح رأس بزوايا مستديرة يحيط به إطار مبطن عريض. شكل بسيط وناعم يرتكز على أرجل سوداء صغيرة.",
  },
  "lit-bicolore-beige-anthracite": {
    fr: "Un lit en tissu beige à la tête de lit bicolore : deux panneaux rembourrés beiges posés sur un fond anthracite. Un contraste net pour une chambre contemporaine.",
    en: "A beige fabric bed with a two-tone headboard: two padded beige panels set against a charcoal back. A crisp contrast for a contemporary bedroom.",
    ar: "سرير من القماش البيج بلوح رأس بلونين: لوحان مبطنان باللون البيج على خلفية رمادية داكنة. تباين واضح لغرفة نوم عصرية.",
  },
  "lit-tissu-marron": {
    fr: "Un lit en tissu marron, à la tête de lit rembourrée divisée par une couture horizontale. Des lignes basses et une teinte chaude pour une chambre chaleureuse.",
    en: "A brown fabric bed with a padded headboard divided by a horizontal seam. Low lines and a warm shade for a cosy bedroom.",
    ar: "سرير من القماش البني، بلوح رأس مبطن تقسمه خياطة أفقية. خطوط منخفضة ولون دافئ لغرفة نوم مريحة.",
  },
  "lit-simple-capitonne-boutons-marron": {
    fr: "Un lit simple en tissu marron, à la haute tête de lit capitonnée en losanges et ornée de boutons. Un style classique pour une chambre d’amis ou d’enfant.",
    en: "A single bed in brown fabric, with a tall diamond-tufted headboard finished with buttons. A classic style for a guest or child’s bedroom.",
    ar: "سرير مفرد من القماش البني، بلوح رأس عالٍ منجد على شكل معينات ومزين بالأزرار. أسلوب كلاسيكي لغرفة الضيوف أو الأطفال.",
  },
  "lit-tete-panoramique-beige": {
    fr: "Un lit en tissu beige à la tête de lit panoramique, bien plus large que le couchage et bordée d’un boudin arrondi. Elle habille le mur et donne de l’ampleur à la chambre.",
    en: "A beige fabric bed with an extra-wide headboard that extends well beyond the mattress, edged with a rounded padded border. It dresses the wall and makes the bedroom feel larger.",
    ar: "سرير من القماش البيج بلوح رأس ممتد أعرض بكثير من المرتبة، يحيط به إطار مبطن مستدير. يزين الجدار ويمنح غرفة النوم رحابة.",
  },
};
