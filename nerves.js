/* nerves.js — peripheral nerve lesion map: pick a nerve → muscles that weaken, sensory loss area, typical sign; shown on the 3D model.
   Draft educational content from standard anatomy/neurology texts; review by a licensed physiotherapist/physician. Loaded by study.js. */
'use strict';
(function () {
  if (window.__nervesLoaded) return; window.__nervesLoaded = true;
  const R = (s) => new RegExp(s);
  /* [id, region, en, ar, roots, siteEn, siteAr, trunkRx, [muscleRx...], [cutaneousRx...], motorEN, motorAR, sensEN, sensAR] */
  const N = [
    ['axillary', 'ul', 'Axillary nerve', 'العصب الإبطي', 'C5–C6', 'Surgical neck of humerus fracture, shoulder dislocation', 'كسر عنق العضد الجراحي أو خلع الكتف',
      '^Axillary nerve', ['^Deltoid', '^Teres minor'], ['^Superior lateral brachial cutaneous'],
      'Weak abduction (≈15–90°) and external rotation; flattened shoulder contour from deltoid wasting.', 'ضعف تبعيد الذراع (من حوالي 15° لـ 90°) والتدوير الخارجي؛ وتسطّح شكل الكتف من ضمور الدالية.',
      'Loss over a patch on the lateral upper arm ("regimental badge" area).', 'فقدان إحساس في بقعة على جانب أعلى الذراع (منطقة «شارة الجندي»).'],
    ['musculocutaneous', 'ul', 'Musculocutaneous nerve', 'العصب العضلي الجلدي', 'C5–C7', 'Rare; anterior shoulder dislocation, humeral injuries', 'نادر؛ خلع الكتف الأمامي وإصابات العضد',
      '^Musculocutaneous nerve', ['^Biceps brachii', '^Brachialis', '^Coracobrachialis'], ['^Lateral antebrachial cutaneous'],
      'Weak elbow flexion (especially supinated) and supination; biceps reflex lost.', 'ضعف ثني المرفق (خصوصًا والساعد متسطّح) وضعف التسطيح؛ وفقدان منعكس ذات الرأسين.',
      'Loss on the lateral (radial) side of the forearm.', 'فقدان إحساس على الجانب الوحشي (الكعبري) من الساعد.'],
    ['radial_groove', 'ul', 'Radial nerve (humeral shaft / spiral groove)', 'العصب الكعبري (جسم العضد / الميزاب الحلزوني)', 'C5–T1', 'Mid-shaft humeral fracture; "Saturday-night palsy"', 'كسر منتصف عظمة العضد؛ شلل «ليلة السبت» (الضغط على الذراع)',
      '^Radial nerve', ['^Brachioradialis', '^Extensor carpi radialis', '^Extensor carpi ulnaris', '^Extensor digitorum$', '^Extensor digiti minimi', '^Extensor pollicis', '^Abductor pollicis longus', '^Extensor indicis', '^Supinator', '^Anconeus'], ['^Radial nerve – superficial', '^Radial nerve – dorsal digital', '^Posterior antebrachial cutaneous', '^Inferior lateral brachial cutaneous'],
      'Wrist drop and finger drop (cannot extend wrist/MCP joints); triceps is spared because its branches leave before the groove; grip is weak because the wrist cannot stabilise.', 'سقوط الرسغ والأصابع (مش قادر يفرد الرسغ ولا مفاصل الأصابع)؛ العضلة ثلاثية الرؤوس سليمة لأن فروعها بتنزل قبل الميزاب؛ والقبضة ضعيفة لأن الرسغ مش ثابت.',
      'Loss over the dorsum of the hand (lateral side, first web space) and posterior forearm.', 'فقدان إحساس على ضهر اليد (الجانب الوحشي ومنطقة بين الإبهام والسبابة) وخلف الساعد.'],
    ['radial_axilla', 'ul', 'Radial nerve (high / axilla)', 'العصب الكعبري (عالي / الإبط)', 'C5–T1', 'Crutch palsy, shoulder dislocation', 'ضغط العكاز أو خلع الكتف',
      '^Radial nerve', ['^Triceps brachii', '^Anconeus', '^Brachioradialis', '^Extensor carpi radialis', '^Extensor carpi ulnaris', '^Extensor digitorum$', '^Supinator', '^Extensor pollicis'], ['^Radial nerve – superficial', '^Posterior antebrachial cutaneous', '^Inferior lateral brachial cutaneous'],
      'Everything in the spiral-groove lesion plus triceps weakness (weak elbow extension, triceps reflex lost).', 'كل ضعف إصابة الميزاب الحلزوني، ويضاف عليه ضعف ثلاثية الرؤوس (ضعف فرد المرفق وفقدان منعكسها).',
      'Posterior arm and forearm, and the dorsum of the lateral hand.', 'خلف الذراع والساعد وضهر اليد من الجهة الوحشية.'],
    ['pin', 'ul', 'Posterior interosseous nerve (deep radial)', 'العصب بين العظمين الخلفي', 'C7–C8', 'Supinator (arcade of Frohse) entrapment, proximal radius fracture', 'انحباس عند عضلة التسطيح أو كسر رأس الكعبرة',
      '^(Posterior interosseous nerve|Radial nerve – deep)', ['^Extensor digitorum$', '^Extensor digiti minimi', '^Extensor carpi ulnaris', '^Extensor pollicis', '^Abductor pollicis longus', '^Extensor indicis', '^Supinator'], [],
      'Finger drop without wrist drop: the wrist still extends but deviates radially (ECRL spared).', 'سقوط الأصابع من غير سقوط الرسغ: الرسغ بيتفرد بس بيميل ناحية الكعبرة (الباسطة الكعبرية الطويلة سليمة).',
      'No sensory loss (purely motor nerve).', 'مفيش فقدان إحساس (عصب حركي بحت).'],
    ['median_wrist', 'ul', 'Median nerve (wrist / carpal tunnel)', 'العصب الأوسط (الرسغ / النفق الرسغي)', 'C6–T1', 'Carpal tunnel syndrome, wrist lacerations', 'متلازمة النفق الرسغي وجروح الرسغ',
      '^Median nerve', ['^Abductor pollicis brevis', '^Opponens pollicis', '^Flexor pollicis brevis', '^Lumbricals of hand'], ['^Median nerve – (proper|common) palmar digital'],
      'Thenar wasting ("ape hand"), weak thumb opposition and abduction (LOAF muscles: lumbricals 1–2, opponens, abductor pollicis brevis, flexor pollicis brevis).', 'ضمور عضلات الإبهام («يد القرد») وضعف التقابل وتبعيد الإبهام (عضلات LOAF: الدودية 1–2 والمقابلة والمبعدة القصيرة والثانية القصيرة).',
      'Palmar thumb, index, middle and lateral half of ring finger (plus their fingertips dorsally); the thenar skin is spared in carpal tunnel (palmar branch leaves before the tunnel).', 'راحة الإبهام والسبابة والوسطى ونص البنصر الوحشي (وأطرافها من ضهر اليد)؛ وجلد منطقة الإبهام بيفضل سليم في النفق الرسغي لأن الفرع الراحي بيخرج قبل النفق.'],
    ['median_elbow', 'ul', 'Median nerve (elbow / proximal forearm)', 'العصب الأوسط (المرفق / أعلى الساعد)', 'C6–T1', 'Supracondylar humeral fracture, pronator teres entrapment', 'كسر ما فوق لقيمة العضد أو انحباس عند الكابّة المستديرة',
      '^Median nerve', ['^Pronator teres', '^Flexor carpi radialis', '^Palmaris longus', '^Flexor digitorum superficialis', '^Flexor pollicis longus', '^Pronator quadratus', '^Abductor pollicis brevis', '^Opponens pollicis', '^Flexor pollicis brevis', '^Lumbricals of hand'], ['^Median nerve – (proper|common) palmar digital', '^Median nerve – palmar'],
      'All wrist-lesion deficits plus weak pronation and wrist flexion (ulnar deviation); trying to make a fist gives the "hand of benediction" (index and middle fingers stay straight).', 'كل ضعف إصابة الرسغ، ويضاف عليه ضعف الكبّ وثني الرسغ (بيميل زندي)؛ ولما يحاول يقفل إيده تظهر «يد البركة» (السبابة والوسطى بتفضل مفرودة).',
      'Palm (including the thenar eminence), palmar thumb, index, middle and lateral half of ring finger.', 'راحة اليد (بما فيها منطقة الإبهام) وراحة الإبهام والسبابة والوسطى ونص البنصر الوحشي.'],
    ['aint', 'ul', 'Anterior interosseous nerve', 'العصب بين العظمين الأمامي', 'C8–T1', 'Forearm fracture, Kiloh–Nevin syndrome', 'كسور الساعد أو متلازمة كيلوه-نيفن',
      '^(Anterior interosseous nerve|Median nerve)', ['^Flexor pollicis longus', '^Flexor digitorum profundus', '^Pronator quadratus'], [],
      'Cannot form an "OK" sign (pulp-to-pulp pinch lost: IP of thumb and DIP of index stay extended); weak pronation in flexion.', 'مش قادر يعمل علامة «OK» (القرصة بين أطراف الإبهام والسبابة بتضيع)؛ وضعف الكبّ.',
      'No sensory loss (purely motor branch).', 'مفيش فقدان إحساس (فرع حركي بحت).'],
    ['ulnar_elbow', 'ul', 'Ulnar nerve (elbow)', 'العصب الزندي (المرفق)', 'C8–T1', 'Medial epicondyle fracture, cubital tunnel syndrome', 'كسر اللقيمة الإنسية أو متلازمة النفق المرفقي',
      '^Ulnar nerve', ['^Flexor carpi ulnaris', '^Flexor digitorum profundus', '^Abductor digiti minimi of hand', '^Flexor digiti minimi brevis of hand', '^Opponens digiti minimi of hand', '^Adductor pollicis', '^Palmar interossei', '^Dorsal interossei of hand', '^Lumbricals of hand'], ['^Ulnar nerve – (dorsal|proper palmar|common palmar|palmar|superficial)'],
      'Weak finger abduction/adduction and grip; Froment sign (thumb IP flexes to hold paper); claw hand of ring and little fingers (less marked than at the wrist — "ulnar paradox" because FDP is also weak).', 'ضعف فتح وضم الأصابع والقبضة؛ علامة فرومنت (مفصل الإبهام بينثني وهو ماسك ورقة)؛ ويد مخلبية في البنصر والخنصر (أقل وضوحًا من إصابة الرسغ لأن FDP ضعيفة كمان).',
      'Medial 1½ fingers (little and medial half of ring), palmar and dorsal, and the ulnar border of the hand.', 'الخنصر ونص البنصر الإنسي (من الراحة والضهر) والحافة الزندية لليد.'],
    ['ulnar_wrist', 'ul', 'Ulnar nerve (wrist / Guyon canal)', 'العصب الزندي (الرسغ / قناة غيون)', 'C8–T1', 'Wrist lacerations, Guyon canal compression (cyclists)', 'جروح الرسغ أو ضغط قناة غيون (راكبي الدراجات)',
      '^Ulnar nerve', ['^Abductor digiti minimi of hand', '^Flexor digiti minimi brevis of hand', '^Opponens digiti minimi of hand', '^Adductor pollicis', '^Palmar interossei', '^Dorsal interossei of hand', '^Lumbricals of hand'], ['^Ulnar nerve – (proper palmar|common palmar|superficial)'],
      'Marked claw hand (ring and little fingers: MCP hyperextended, IPs flexed), hypothenar and interosseous wasting, Froment sign positive.', 'يد مخلبية واضحة (مفصل البنصر والخنصر المشطي منفرد والسلاميات مثنية)، وضمور عضلات الخنصر والبينية، وعلامة فرومنت إيجابية.',
      'Palmar side of the little finger and medial ring finger; the dorsal ulnar hand is spared (dorsal branch leaves before the wrist).', 'راحة الخنصر والبنصر الإنسي؛ وضهر اليد الزندي سليم لأن الفرع الظهري بيخرج قبل الرسغ.'],
    ['long_thoracic', 'ul', 'Long thoracic nerve', 'العصب الصدري الطويل', 'C5–C7', 'Mastectomy / axillary surgery, backpack palsy', 'جراحات الثدي والإبط أو ضغط الشنطة',
      '^Long thoracic nerve', ['^Serratus anterior'], [],
      'Winged scapula (medial border lifts off the chest wall when pushing against a wall); cannot raise the arm above ~90°.', 'لوح مجنّح (الحافة الإنسية تطلع من الصدر لما يدفع حيطة)؛ ومش قادر يرفع الذراع فوق حوالي 90°.',
      'No sensory loss (purely motor).', 'مفيش فقدان إحساس (حركي بحت).'],
    ['suprascapular', 'ul', 'Suprascapular nerve', 'العصب فوق اللوح', 'C5–C6', 'Suprascapular notch entrapment, overhead athletes', 'انحباس عند الثلمة فوق اللوح أو رياضيي الرمي',
      '^Suprascapular nerve', ['^Supraspinatus', '^Infraspinatus'], [],
      'Weak initiation of abduction and weak external rotation; wasting of the supra/infraspinous fossae.', 'ضعف بداية التبعيد وضعف التدوير الخارجي؛ وضمور في الحفرتين فوق وتحت الشوكة.',
      'No true cutaneous area (deep shoulder pain only).', 'مفيش منطقة جلدية (ألم عميق في الكتف بس).'],
    ['accessory', 'ul', 'Accessory nerve (XI)', 'العصب الإضافي (XI)', 'CN XI (C3–C4)', 'Posterior triangle neck surgery / lymph-node biopsy', 'جراحات المثلث الخلفي للرقبة أو أخذ عينة غدة',
      '^Accessory nerve', ['^Trapezius', '^Sternocleidomastoid'], [],
      'Drooping shoulder, weak shrug and arm abduction above 90°, mild scapular winging; weak head rotation to the opposite side.', 'كتف واقع، وضعف رفع الكتف وتبعيد الذراع فوق 90°، وتجنّح خفيف للوح؛ وضعف لف الرأس للجهة المقابلة.',
      'No sensory loss (motor only).', 'مفيش فقدان إحساس (حركي بس).'],
    ['femoral', 'll', 'Femoral nerve', 'العصب الفخذي', 'L2–L4', 'Pelvic fracture, hip surgery, retroperitoneal haematoma', 'كسر الحوض أو جراحات الورك أو نزيف خلف البريتوان',
      '^Femoral nerve', ['^Iliacus', '^Psoas major', '^Pectineus', '^Sartorius', '^Rectus femoris', '^Vastus'], ['^Femoral nerve – anterior cutaneous', '^Saphenous nerve'],
      'Weak knee extension (knee gives way, difficulty on stairs) and hip flexion; quadriceps wasting; patellar reflex lost.', 'ضعف فرد الركبة (الركبة بتخون ويتعب في السلم) وثني الورك؛ وضمور الفخذية الرباعية؛ وفقدان منعكس الرضفة.',
      'Anterior thigh and medial leg/foot (saphenous branch).', 'مقدمة الفخذ والجانب الإنسي من الساق والقدم (فرع الصافن).'],
    ['obturator', 'll', 'Obturator nerve', 'العصب السدادي', 'L2–L4', 'Pelvic surgery, obturator hernia, pelvic fracture', 'جراحات الحوض أو فتق سدادي أو كسر الحوض',
      '^Obturator nerve', ['^Adductor longus', '^Adductor brevis', '^Adductor magnus', '^Gracilis', '^Obturator externus', '^Pectineus'], ['^Obturator nerve'],
      'Weak hip adduction; the leg tends to swing outward (circumducting gait).', 'ضعف تقريب الورك؛ والرجل بتميل لبرا (مشية دائرية).',
      'Small patch on the medial thigh.', 'بقعة صغيرة على الجانب الإنسي من الفخذ.'],
    ['sup_gluteal', 'll', 'Superior gluteal nerve', 'العصب الأليوي العلوي', 'L4–S1', 'Misplaced gluteal injection, hip surgery', 'حقنة غلط في الإلية أو جراحات الورك',
      '^Superior gluteal nerve', ['^Gluteus medius', '^Gluteus minimus', '^Tensor fasciae latae'], [],
      'Trendelenburg sign: standing on the affected leg, the pelvis drops on the opposite side (waddling gait if bilateral).', 'علامة ترندلنبرج: لما يقف على الرجل المصابة الحوض بينزل في الجهة التانية (مشية متمايلة لو الاتنين).',
      'No sensory loss (motor only).', 'مفيش فقدان إحساس (حركي بس).'],
    ['sciatic', 'll', 'Sciatic nerve', 'العصب الوركي', 'L4–S3', 'Posterior hip dislocation, acetabular fracture, injection injury', 'خلع الورك الخلفي أو كسر الحُق أو إصابة حقنة',
      '^(Sciatic nerve|Tibial nerve|Common fibular)', ['^Semitendinosus', '^Semimembranosus', '^Biceps femoris', '^Adductor magnus', '^Tibialis', '^Extensor digitorum longus', '^Extensor hallucis longus', '^Fibularis', '^Gastrocnemius', '^Soleus', '^Plantaris', '^Popliteus', '^Flexor digitorum longus', '^Flexor hallucis longus'], ['^(Superficial fibular|Deep fibular|Sural|Medial plantar|Lateral plantar)'],
      'Weak knee flexion (hamstrings) and loss of all movement below the knee: foot drop plus no plantarflexion; ankle reflex lost.', 'ضعف ثني الركبة (الخلفية) وفقدان كل حركات تحت الركبة: سقوط القدم وعدم تحريك القدم لتحت؛ وفقدان منعكس الكاحل.',
      'Whole leg and foot except the medial side (saphenous nerve is from the femoral).', 'الساق والقدم كلها ما عدا الجانب الإنسي (الصافن من الفخذي).'],
    ['common_fibular', 'll', 'Common fibular (peroneal) nerve', 'العصب الشظوي المشترك', 'L4–S2', 'Fibular-neck fracture, tight cast, crossing legs', 'كسر عنق الشظية أو جبس ضيق أو تربيع الرجلين',
      '^(Common fibular|Deep fibular nerve$|Superficial fibular nerve$)', ['^Tibialis anterior', '^Extensor digitorum longus', '^Extensor hallucis longus', '^Fibularis', '^Extensor digitorum brevis'], ['^(Superficial fibular|Deep fibular – dorsal|Medial dorsal cutaneous|Intermediate dorsal cutaneous|Sural communicating)'],
      'Foot drop (cannot dorsiflex or evert), steppage gait with high-knee lifting.', 'سقوط القدم (مش قادر يثني القدم لفوق ولا يقلبها لبرا) ومشية عالية بيرفع فيها ركبته.',
      'Lateral leg and dorsum of the foot; web space between the 1st and 2nd toes (deep fibular).', 'الجانب الوحشي من الساق وضهر القدم؛ والمسافة بين الإبهام والتانية (الشظوي العميق).'],
    ['tibial', 'll', 'Tibial nerve', 'العصب الظنبوبي', 'L4–S3', 'Popliteal injury, tarsal tunnel syndrome', 'إصابة المأبض أو متلازمة النفق الرصغي',
      '^(Tibial nerve|Medial plantar nerve|Lateral plantar nerve)', ['^Gastrocnemius', '^Soleus', '^Plantaris', '^Popliteus', '^Tibialis posterior', '^Flexor digitorum longus', '^Flexor hallucis longus', '^Flexor digitorum brevis', '^Abductor hallucis', '^Flexor hallucis brevis', '^Flexor accessorius', '^Lumbricals of foot'], ['^(Medial plantar|Lateral plantar|Sural nerve|Medial sural)'],
      'Cannot plantarflex or invert, cannot stand on tiptoe; toes cannot flex (claw toes); ankle reflex lost.', 'مش قادر يثني القدم لتحت ولا يقلبها لجوه ولا يقف على أطراف صوابعه؛ والصوابع مش بتتثني (صوابع مخلبية)؛ وفقدان منعكس الكاحل.',
      'Sole of the foot and heel (and the lateral foot via the sural nerve).', 'باطن القدم والكعب (والجانب الوحشي للقدم عن طريق العصب الربلي).'],
    ['facial', 'hd', 'Facial nerve (VII)', 'العصب الوجهي (VII)', 'CN VII', 'Bell\'s palsy, parotid surgery, temporal bone fracture', 'شلل بيل أو جراحة النكفية أو كسر العظم الصدغي',
      '^(Facial nerve|Chorda tympani)', ['^Orbicularis oculi', '^Frontalis', '^Corrugator', '^Orbicularis oris', '^Zygomaticus', '^Buccinator', '^Risorius', '^Depressor anguli oris', '^Mentalis', '^Platysma', '^Occipitalis'], [],
      'Lower-motor-neuron lesion: whole half of the face droops, forehead cannot wrinkle, eye cannot close, mouth deviates to the healthy side (an upper-motor-neuron lesion spares the forehead).', 'إصابة العصب الحركي السفلي: نص الوجه كله بيقع والجبهة مش بتتجعد والعين مش بتتقفل والفم بيميل للجهة السليمة (إصابة العصب العلوي بتسيب الجبهة سليمة).',
      'Loss of taste on the anterior two-thirds of the tongue (chorda tympani); no facial skin sensory loss (that is the trigeminal nerve).', 'فقدان التذوق في ثلثي اللسان الأماميين (الحبل الطبلي)؛ مفيش فقدان إحساس جلد الوجه (ده للتوأمي).'],
    ['erb', 'ul', 'Brachial plexus – upper trunk (Erb palsy)', 'الضفيرة العضدية – الجذع العلوي (شلل إرب)', 'C5–C6', 'Birth injury (shoulder dystocia), fall on the shoulder, or forced side-flexion of the neck (e.g. motorcycle accident)', 'إصابة الولادة (عسر ولادة الكتف) أو سقطة على الكتف أو ميل الرقبة بالقوة (زي حوادث الموتوسيكل)',
      '^(Brachial plexus – superior trunk|Superior trunk)', ['^Deltoid', '^Supraspinatus', '^Infraspinatus', '^Biceps brachii', '^Brachialis', '^Brachioradialis', '^Supinator'], ['^Superior lateral brachial cutaneous', '^Lateral antebrachial cutaneous'],
      '"Waiter\'s tip" posture: the arm hangs by the side, adducted and internally rotated, elbow extended, forearm pronated. Cannot abduct or externally rotate the shoulder, flex the elbow or supinate; biceps and brachioradialis reflexes are reduced.', 'وضعية «يد الجرسون»: الذراع نازلة جنب الجسم مقرّبة ومدوّرة للداخل والمرفق مفرود والساعد مكبوب. مش قادر يبعّد الكتف أو يدوّره للخارج أو يثني المرفق أو يسطّح الساعد؛ ومنعكسا ذات الرأسين والعضدية الكعبرية بيقلوا.',
      'Loss over the lateral arm and forearm and the thumb side of the hand (C5–C6).', 'فقدان إحساس في جانب الذراع والساعد وناحية الإبهام من اليد (C5–C6).'],
    ['klumpke', 'ul', 'Brachial plexus – lower trunk (Klumpke palsy)', 'الضفيرة العضدية – الجذع السفلي (شلل كلومبكه)', 'C8–T1', 'Hyperabduction of the arm (grabbing a branch while falling), breech delivery, cervical rib or apical lung (Pancoast) tumour', 'فرد الذراع لفوق بقوة (مسك فرع شجرة أثناء السقوط)، الولادة المقعدية، ضلع عنقي أو ورم قمة الرئة (Pancoast)',
      '^(Brachial plexus – inferior trunk|Inferior trunk)', ['^Lumbricals of hand', '^Dorsal interossei of hand', '^Palmar interossei of hand', '^Adductor pollicis', '^Abductor pollicis brevis', '^Flexor pollicis brevis', '^Opponens pollicis', '^Abductor digiti minimi of hand', '^Flexor digiti minimi brevis of hand', '^Opponens digiti minimi of hand', '^Flexor digitorum profundus'], ['^Medial antebrachial cutaneous', '^Medial brachial cutaneous'],
      'Weak small muscles of the hand and finger flexors: "claw hand" (MCP hyperextension with IP flexion); cannot grip or spread/close the fingers. If the T1 sympathetic fibres are involved: Horner syndrome (ptosis, miosis, reduced sweating).', 'ضعف العضلات الصغيرة لليد ومثنيات الأصابع: «يد مخلبية» (بسط مبالغ في المشطي السلامي مع ثني السلاميات)؛ مش قادر يمسك أو يبعّد ويقرّب الأصابع. ولو الألياف السمبثاوية T1 اتصابت: متلازمة هورنر (تدلي الجفن وضيق الحدقة وقلة العرق).',
      'Loss over the medial arm and forearm and the ulnar side of the hand (C8–T1).', 'فقدان إحساس في الجانب الإنسي من الذراع والساعد وناحية الخنصر من اليد (C8–T1).'],
    ['posterior_cord', 'ul', 'Brachial plexus – posterior cord', 'الضفيرة العضدية – الحبل الخلفي', 'C5–C8', 'Crutch palsy, anterior shoulder dislocation, proximal humeral fracture', 'شلل العكاز، خلع الكتف الأمامي، كسر أعلى العضد',
      '^Brachial plexus – posterior cord', ['^Deltoid', '^Teres minor', '^Triceps brachii', '^Brachioradialis', '^Supinator', '^Extensor carpi', '^Extensor digitorum$', '^Latissimus dorsi', '^Teres major'], ['^Superior lateral brachial cutaneous', '^Posterior antebrachial cutaneous'],
      'Combined axillary and radial nerve loss: weak shoulder abduction, extension and internal rotation, and no elbow, wrist or finger extension (wrist drop).', 'فقدان العصبين الإبطي والكعبري مع بعض: ضعف تبعيد الكتف وبسطه وتدويره للداخل، ومفيش بسط للمرفق أو الرسغ أو الأصابع (سقوط الرسغ).',
      'Loss over the lateral shoulder, the back of the arm and forearm and the dorsum of the hand (radial side).', 'فقدان إحساس في جانب الكتف وخلف الذراع والساعد وضهر اليد (الناحية الكعبرية).'],
    ['lfcn', 'll', 'Lateral femoral cutaneous nerve (meralgia paraesthetica)', 'العصب الفخذي الجلدي الوحشي (ميرالجيا باريستيتيكا)', 'L2–L3', 'Compression under the inguinal ligament: tight belts or trousers, obesity, pregnancy, prolonged sitting', 'ضغط تحت الرباط الإربي: حزام أو بنطلون ضيق، سمنة، حمل، قعدة طويلة',
      '^Lateral femoral cutaneous nerve', [], [],
      'No weakness: this is a purely sensory nerve.', 'مفيش ضعف: ده عصب إحساس بس.',
      'Burning pain, tingling or numbness over the anterolateral thigh; worse on standing or walking, eased by sitting.', 'حرقان أو تنميل أو خدر في الجانب الأمامي الوحشي من الفخذ؛ بيزيد مع الوقوف أو المشي ويقل مع القعدة.'],
    ['saphenous', 'll', 'Saphenous nerve', 'العصب الصافن', 'L3–L4', 'Compression in the adductor canal, injury during vein harvesting or knee surgery (infrapatellar branch)', 'ضغط في القناة المقربة، أو إصابة أثناء أخذ الوريد أو جراحات الركبة (الفرع تحت الرضفة)',
      '^Saphenous nerve', [], ['^Saphenous nerve – medial crural cutaneous', '^Saphenous nerve – infrapatellar'],
      'No weakness: this is a purely sensory branch of the femoral nerve.', 'مفيش ضعف: ده فرع إحساس بس من العصب الفخذي.',
      'Pain or numbness on the medial side of the leg, ankle and foot (and the skin below the patella if the infrapatellar branch is injured).', 'ألم أو خدر في الجانب الإنسي من الساق والكاحل والقدم (والجلد تحت الرضفة لو الفرع تحت الرضفة اتصاب).'],
    ['superficial_fibular', 'll', 'Superficial fibular (peroneal) nerve', 'العصب الشظوي السطحي', 'L5–S1', 'Entrapment where it pierces the deep fascia of the lateral leg, ankle sprain traction, lateral compartment syndrome', 'انحباس عند خروجه من اللفافة العميقة في الجانب الوحشي للساق، أو شد في التواء الكاحل، أو متلازمة الحيز الوحشي',
      '^Superficial fibular nerve$', ['^Fibularis longus', '^Fibularis brevis'], ['^Superficial fibular – dorsal digital', '^Intermediate dorsal cutaneous', '^Medial dorsal cutaneous'],
      'Weak foot eversion (the foot tends to turn inward); dorsiflexion is preserved, so there is no foot drop.', 'ضعف قلب القدم لبرا (القدم بتميل لجوه)؛ وثني القدم لفوق سليم يعني مفيش سقوط قدم.',
      'Numbness over the lower lateral leg and the dorsum of the foot and toes, except the web space between the 1st and 2nd toes.', 'خدر في أسفل الجانب الوحشي للساق وضهر القدم والصوابع، ما عدا المسافة بين الإبهام والتانية.'],
    ['deep_fibular', 'll', 'Deep fibular (peroneal) nerve (anterior tarsal tunnel)', 'العصب الشظوي العميق (النفق الرصغي الأمامي)', 'L4–L5', 'Anterior compartment syndrome, tight shoes or straps at the ankle, ankle fractures', 'متلازمة الحيز الأمامي، حذاء أو رباط ضيق عند الكاحل، كسور الكاحل',
      '^Deep fibular nerve', ['^Tibialis anterior', '^Extensor hallucis longus', '^Extensor digitorum longus', '^Extensor digitorum brevis', '^Fibularis tertius'], ['^Deep fibular – dorsal digital'],
      'Foot drop (weak dorsiflexion) and weak toe extension with a steppage gait; eversion is preserved because the superficial fibular nerve is intact.', 'سقوط القدم (ضعف ثني القدم لفوق) وضعف بسط الصوابع مع مشية عالية؛ وقلب القدم لبرا سليم لأن الشظوي السطحي سليم.',
      'A small patch of skin in the web space between the 1st and 2nd toes.', 'بقعة صغيرة من الجلد في المسافة بين الإبهام والتانية.'],
    ['tarsal_tunnel', 'll', 'Posterior tibial nerve (tarsal tunnel syndrome)', 'العصب الظنبوبي الخلفي (متلازمة النفق الرصغي)', 'L4–S3', 'Compression under the flexor retinaculum behind the medial malleolus: ankle fracture, flat foot, ganglion, tenosynovitis', 'ضغط تحت الشبكية القابضة وراء الكعب الإنسي: كسر الكاحل، القدم المسطحة، كيس زلالي، التهاب غمد الأوتار',
      '^(Medial plantar nerve|Lateral plantar nerve)', ['^Abductor hallucis', '^Flexor digitorum brevis', '^Flexor hallucis brevis', '^Flexor accessorius', '^Lumbricals of foot', '^Abductor digiti minimi of foot', '^Plantar interossei of foot', '^Dorsal interossei of foot'], ['^(Medial plantar|Lateral plantar)'],
      'Weakness and wasting of the small muscles of the foot (toe flexion and spreading), with claw toes late; the calf muscles are spared because the lesion is distal.', 'ضعف وضمور العضلات الصغيرة في القدم (ثني الصوابع وتفريقها) مع صوابع مخلبية متأخرًا؛ وعضلات السمانة سليمة لأن الإصابة تحت.',
      'Burning pain, tingling or numbness of the sole and toes, worse at night or after standing; Tinel sign behind the medial malleolus.', 'حرقان أو تنميل أو خدر في باطن القدم والصوابع، وبيزيد بالليل أو بعد الوقوف؛ وعلامة تينل إيجابية ورا الكعب الإنسي.'],
    ['inf_gluteal', 'll', 'Inferior gluteal nerve', 'العصب الأليوي السفلي', 'L5–S2', 'Posterior hip dislocation, acetabular fracture, hip surgery through the posterior approach', 'خلع الورك الخلفي، كسر الحُق، جراحة الورك من المدخل الخلفي',
      '^Inferior gluteal nerve', ['^Gluteus maximus'], [],
      'Weak hip extension and external rotation: difficulty rising from a chair, climbing stairs or running; the trunk leans backward in walking (gluteus maximus gait).', 'ضعف بسط الفخذ وتدويرها للخارج: صعوبة في القيام من الكرسي وطلوع السلم والجري؛ والجذع بيميل للخلف أثناء المشي (مشية الأليوية الكبرى).',
      'No sensory loss: this is a motor nerve.', 'مفيش فقدان إحساس: ده عصب حركي.'],
    ['pudendal', 'll', 'Pudendal nerve (Alcock canal)', 'العصب الفرجي (قناة ألكوك)', 'S2–S4', 'Compression in Alcock canal or between the sacrospinous and sacrotuberous ligaments: cycling, prolonged sitting, childbirth, pelvic surgery', 'ضغط في قناة ألكوك أو بين الرباطين العجزي الشوكي والعجزي الحدبي: ركوب العجل، قعدة طويلة، الولادة، جراحات الحوض',
      '^Pudendal nerve', ['^External anal sphincter'], [],
      'Weak external anal and urethral sphincters (incontinence) and perineal muscles.', 'ضعف العضلتين العاصرتين الشرجية والإحليلية الخارجيتين (سلس) وعضلات العجان.',
      'Pain, burning or numbness of the perineum and genitalia, worse when sitting and eased by standing or lying down.', 'ألم أو حرقان أو خدر في العجان والأعضاء التناسلية، وبيزيد مع القعدة ويقل مع الوقوف أو الرقاد.'],
    ['sural', 'll', 'Sural nerve', 'العصب الربلي', 'S1–S2', 'Achilles tendon or ankle surgery, ankle sprain or 5th metatarsal base fracture, ganglion, tight boots', 'جراحة وتر أخيل أو الكاحل، التواء الكاحل أو كسر قاعدة المشط الخامس، كيس زلالي، بوت ضيق',
      '^Sural nerve$', [], ['^(Sural communicating|Medial sural)'],
      'No weakness: this is a purely sensory nerve.', 'مفيش ضعف: ده عصب إحساس بس.',
      'Numbness or pain along the lateral border of the foot, the lateral ankle and the little toe.', 'خدر أو ألم على الحافة الوحشية للقدم والكاحل الوحشي والخنصر.'],
  ];
  /* lesion simulator: nerve id → [movement id, resting offset k0 (outside 0..1 = the "drop" posture), twitch amplitude] */
  const SIM = { axillary: ['shoulder_abd', 0, .1], musculocutaneous: ['elbow_flex', 0, .1], radial_groove: ['wrist_ext', -0.9, .1], radial_axilla: ['wrist_ext', -0.9, .1], pin: ['finger_ext', 0.03, .06], median_wrist: ['thumb_opp', 0, .1], median_elbow: ['forearm_pro', 0, .1], long_thoracic: ['scap_pro', 0, .1], suprascapular: ['shoulder_er', 0, .1], femoral: ['knee_ext', 0.03, .08], obturator: ['hip_add', 0, .1], sup_gluteal: ['hip_abd', 0, .1], sciatic: ['ankle_df', -1.4, .1], common_fibular: ['ankle_df', -1.4, .1], tibial: ['ankle_pf', 0, .1], accessory: ['scap_elev', -0.7, .1], ulnar_elbow: ['claw_ulnar', 0.85, .04, /interossei of hand|digiti minimi of hand|Lumbricals of hand/, 0], ulnar_wrist: ['claw_ulnar', 1, .04, /interossei of hand|digiti minimi of hand|Lumbricals of hand/, 0], facial: ['face'], erb: ['shoulder_abd', 0, .1], klumpke: ['claw_ulnar', 1, .04, /interossei of hand|digiti minimi of hand|Lumbricals of hand/, 0], posterior_cord: ['wrist_ext', -0.9, .1], deep_fibular: ['ankle_df', -1.4, .1], superficial_fibular: ['foot_ev', 0, .1], inf_gluteal: ['hip_ext', 0, .1, /^Gluteus maximus/] };
  const REG = { ul: ['Upper limb & neck', 'الطرف العلوي والرقبة'], ll: ['Lower limb', 'الطرف السفلي'], hd: ['Face', 'الوجه'] };
  const NERVES = N.map((a) => ({ id: a[0], reg: a[1], en: a[2], ar: a[3], roots: a[4], siteEn: a[5], siteAr: a[6], trunk: R(a[7]), mus: a[8].map(R), cut: a[9].map(R), mEn: a[10], mAr: a[11], sEn: a[12], sAr: a[13] }));
  window.NERVE_MAP = NERVES;

  /* ───────────── UI ───────────── */
  const { S, P, esc, name1 } = A;
  const ar = () => S.lang === 'ar';
  const T = (en, a) => (ar() ? a : en);
  const sideOK = (e) => e.side !== 'l';
  const uniq = (arr) => { const s = new Set(); return arr.filter((e) => (s.has(e.baseEn) ? false : (s.add(e.baseEn), true))); };
  const pick = (sys, rxs) => rxs.flatMap((rx) => P.filter((e) => e.sys === sys && sideOK(e) && rx.test(e.baseEn)));
  const parts = (n) => ({ trunk: pick('nerve', [n.trunk]), mus: uniq(pick('muscle', n.mus)), cut: pick('nerve', n.cut) });
  function list() {
    A.modal(() => {
      let h = `<h2>🗺️ ${T('Peripheral nerve map', 'خريطة الأعصاب المحيطية')}</h2><p class="lead">${T('Pick a nerve to see what weakens and where sensation is lost if it is cut', 'اختار عصب وشوف إيه اللي يضعف ومكان فقدان الإحساس لو اتقطع')}</p>`;
      for (const g of Object.keys(REG)) h += `<div class="mgroup">${esc(T(...REG[g]))}</div><div class="row">` + NERVES.filter((n) => n.reg === g).map((n) => `<button class="opt" data-act="nopen" data-id="${n.id}">${!A.isPremium() && n.id !== A.FREE_NERVE ? '🔒 ' : ''}${esc(T(n.en, n.ar))}</button>`).join('') + '</div>';
      return h + `<p class="tiny">${T('Draft educational content – confirm with your supervisor / current textbooks.', 'محتوى تعليمي مبدئي — راجعه مع المشرف أو المراجع الحديثة.')}</p>`;
    });
  }
  A.acts.nopen = (el) => {
    const n = NERVES.find((x) => x.id === el.dataset.id); if (!n) return;
    if (!A.isPremium() && n.id !== A.FREE_NERVE) return A.paywall('The full nerve map is part of Premium. Free sample: the median nerve at the wrist.', 'خريطة الأعصاب كاملة ضمن النسخة المميزة. العينة المجانية: العصب الأوسط عند الرسغ.');
    const pt = parts(n);
    A.modal(() => `<h2>⚡ ${esc(T(n.en, n.ar))}</h2><p class="lead">${esc(n.roots)} · ${T('Injury', 'سبب الإصابة')}: ${esc(T(n.siteEn, n.siteAr))}</p>` +
      `<h4>💪 ${T('If cut — muscles that weaken', 'لو اتقطع — العضلات اللي تضعف')}</h4>` +
      (pt.mus.length ? `<div class="pills">${pt.mus.map((e) => `<span class="pill2" data-act="goto" data-i="${e.i}">${esc(name1(e))}</span>`).join('')}</div>` : `<p class="tiny">${T('No muscle in the model.', 'مفيش عضلات في المجسم.')}</p>`) +
      `<div class="tpos"><b>${T('What you see', 'اللي بيظهر')}</b><div>${esc(T(n.mEn, n.mAr))}</div></div>` +
      `<h4>🖐️ ${T('Sensory loss', 'فقدان الإحساس')}</h4><div class="tpos" style="background:rgba(255,80,200,.1);border-color:rgba(255,80,200,.4)"><div>${esc(T(n.sEn, n.sAr))}</div></div>` +
      `<p class="tiny">🟦 ${T('Nerve', 'العصب')} · 🟨 ${T('weak muscles', 'عضلات ضعيفة')} · 🟪 ${T('sensory branches', 'فروع الإحساس')}</p>` +
      (SIM[n.id] ? `<button type="button" class="btn primary wide" style="margin-bottom:8px" data-act="nsim" data-id="${n.id}">🧪 ${T('Simulate the lesion on the patient', 'جرّب الإصابة على المريض')}</button>` : '') +
      `<button type="button" class="btn primary wide" data-act="nshow" data-id="${n.id}">🔍 ${T('Show on the 3D model', 'اعرضه على المجسم')}</button>` +
      `<button type="button" class="btn wide" style="margin-top:8px" data-act="nlist">‹ ${T('Back', 'رجوع')}</button>`);
  };
  A.acts.nsim = async (el) => {
    const n = NERVES.find((x) => x.id === el.dataset.id), sm = n && SIM[n.id]; if (!sm) return;
    if (!A.isPremium()) return A.paywall('The lesion simulator is part of Premium.', 'محاكي الإصابة ضمن النسخة المميزة.');
    if (sm[0] === 'face') return faceSim(n);
    const pt = parts(n), mv = sm[0];
    const e = pt.mus.map((q) => P.find((x) => x.baseEn === q.baseEn && x.side === 'r') || q).find((q) => sm[3] ? sm[3].test(q.baseEn) : (q.mv || []).includes(mv));
    if (!e) { A.toast(T('This muscle has no animation yet', 'العضلة دي لسه من غير أنيميشن'), 3000); return; }
    A.closeModal(); S.sel = -1; A.deselect();
    await A.ensure('nerve');
    const ok = await A.movSim(mv, e, { k0: sm[1], amp: sm[2], hk: sm[4], title: '⚡ ' + T(n.en, n.ar) + ' — ' + T('patient tries to move', 'المريض بيحاول يحرّك') });
    if (!ok) return;
    S.layers.nerve = 'on';
    const hl = new Map(S.hl || []); pt.trunk.forEach((q) => hl.set(q.i, [0.2, 0.85, 1, 0.95])); pt.cut.forEach((q) => hl.set(q.i, [1, 0.25, 0.85, 0.9]));
    S.hl = hl; S.focus = new Set([...(S.focus || []), ...hl.keys()]); A.apply();
    if (A.toast) A.toast(T('Grey = paralysed muscle · tap 🩺 to compare with a healthy side', 'الرمادي = عضلة مشلولة · دوس 🩺 تقارن بالسليم'), 4800);
  };
  /* facial-nerve lesion: no per-muscle animation exists for the face, so the patient is shown as a healthy/lesion comparison (affected side grey) with the signs listed */
  const GREY = [0.72, 0.72, 0.74, 0.92], WARM = [1, 0.78, 0.18, 0.85];
  async function faceSim(n) {
    A.closeModal(); S.sel = -1; A.deselect();
    await A.ensure('nerve'); await A.ensure('muscle'); try { await A.ensure('bone'); } catch (e) { /* ignore */ }
    const rx = n.mus.map((r) => new RegExp(r, 'i')), isM = (q) => q.sys === 'muscle' && rx.some((r) => r.test(q.baseEn || q.en));
    const bad = P.filter((q) => isM(q) && q.side !== 'l'), good = P.filter((q) => isM(q) && q.side === 'l'), tr = P.filter((q) => q.sys === 'nerve' && q.side !== 'l' && new RegExp(n.trunk, 'i').test(q.baseEn));
    if (!bad.length) { A.toast(T('Facial muscles are not available', 'عضلات الوجه مش متاحة'), 3000); return; }
    S.layers.nerve = 'on'; S.layers.muscle = 'on'; S.layers.bone = 'ghost'; S.region = null; S.iso = -1; S.moveSet = null;
    const paint = (lesion) => { const hl = new Map(); good.forEach((q) => hl.set(q.i, WARM)); bad.forEach((q) => hl.set(q.i, lesion ? GREY : WARM)); tr.forEach((q) => hl.set(q.i, [0.2, 0.85, 1, 0.95])); S.hl = hl; S.focus = new Set(hl.keys()); A.apply(); };
    paint(true);
    const cs = bad.map((q) => q.c), cen = [0, 1, 2].map((k) => cs.reduce((a, c) => a + c[k], 0) / cs.length);
    try { window.__anat.cam.flyTo([0, cen[1] + 0.07, cen[2]], 0.85, null, 0.1); } catch (e) { /* ignore */ }
    const old = document.getElementById('hntbar'); if (old) old.remove();
    const b = document.createElement('div'); b.id = 'hntbar'; b.dataset.face = '1'; let les = true;
    b.innerHTML = `<div class="hq">⚡ ${esc(T(n.en, n.ar))} — ${T('patient\'s right side (lower-motor-neuron lesion)', 'الناحية اليمين للمريض (إصابة عصب حركي سفلي)')}</div><div class="hmsg" id="fcmsg"></div><div class="hs">${T('Grey = paralysed muscles · gold = healthy side · cyan = nerve', 'رمادي = عضلات مشلولة · دهبي = السليم · أزرق = العصب')}</div><div class="hr"><button class="p" data-act="fctoggle">🩺 ${T('Lesion / healthy', 'مصاب / سليم')}</button><button data-act="fcend">✕</button></div>`;
    document.getElementById('app').appendChild(b);
    const msg = () => { const m = document.getElementById('fcmsg'); if (m) m.textContent = les ? T('Cannot wrinkle the forehead · cannot close the eye (Bell phenomenon) · mouth droops and deviates to the healthy side · cannot whistle or puff the cheek.', 'مش بيعرف يجعّد الجبهة · العين مش بتتقفل (علامة بيل) · الفم بيقع وبيميل للناحية السليمة · مش بيعرف يصفّر ولا ينفخ الخد.') : T('Healthy comparison: symmetric face – both sides contract.', 'مقارنة سليمة: وش متماثل – الناحيتين بيتحركوا.'); };
    msg(); A._fc = { toggle() { les = !les; paint(les); msg(); } };
    if (A.toast) A.toast(T('Tap 🩺 to switch between lesion and healthy', 'دوس 🩺 تبدّل بين المصاب والسليم'), 4200);
  }
  A.acts.fctoggle = () => { if (A._fc) A._fc.toggle(); };
  A.acts.fcend = () => { const b = document.getElementById('hntbar'); if (b) b.remove(); A._fc = null; S.hl = null; S.focus = null; A.apply(); };
  A.acts.nlist = list;
  A.acts.nshow = async (el) => {
    const n = NERVES.find((x) => x.id === el.dataset.id); if (!n) return;
    if (!A.isPremium()) return A.paywall('Showing the nerve and its muscles on the 3D model is part of Premium.', 'عرض العصب وعضلاته على المجسم ضمن النسخة المميزة.');
    const pt = parts(n); A.closeModal(); S.sel = -1; A.deselect();
    const need = new Set(['nerve', pt.mus.length ? 'muscle' : null].filter(Boolean));
    for (const s of SYSTEMS) S.layers[s] = need.has(s) ? 'on' : (s === 'bone' ? 'ghost' : 'off');
    for (const s of need) await A.ensure(s); await A.ensure('bone');
    S.region = null; S.iso = -1; S.moveSet = null;
    const hl = new Map();
    pt.trunk.forEach((e) => hl.set(e.i, [0.2, 0.85, 1, 0.9])); pt.mus.forEach((e) => hl.set(e.i, [1, 0.78, 0.18, 0.8])); pt.cut.forEach((e) => hl.set(e.i, [1, 0.25, 0.85, 0.9]));
    S.hl = hl; S.focus = new Set(hl.keys()); A.apply();
    const first = pt.trunk[0] || pt.mus[0]; if (first) A.flyToPart(first);
    if (A.toast) A.toast('⚡ ' + T(n.en, n.ar));
  };
  A.hubExtra = A.hubExtra || {}; A.hubExtra.nmap = list;
})();
