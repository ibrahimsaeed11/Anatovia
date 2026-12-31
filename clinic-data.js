/* clinic-data.js — assessment (ROM / MMT / special tests) and exercise data.
   DRAFT educational content compiled from standard textbook values (AAOS / Norkin & White ROM, Kendall/Oxford MMT, common orthopaedic tests).
   Values vary between sources and individuals; every entry must be reviewed by a licensed physiotherapist before clinical use. */
'use strict';

/* MMT scale (Oxford / Kendall) */
window.MMT_SCALE = [
  ['5', 'Normal', 'طبيعية', 'Full ROM against gravity with maximal resistance.', 'مدى حركة كامل ضد الجاذبية مع مقاومة قصوى.'],
  ['4', 'Good', 'جيدة', 'Full ROM against gravity with moderate resistance.', 'مدى كامل ضد الجاذبية مع مقاومة متوسطة.'],
  ['3', 'Fair', 'مقبولة', 'Full ROM against gravity only, no added resistance.', 'مدى كامل ضد الجاذبية فقط بدون مقاومة.'],
  ['2', 'Poor', 'ضعيفة', 'Full ROM with gravity eliminated.', 'مدى كامل مع إلغاء الجاذبية.'],
  ['1', 'Trace', 'أثر', 'Visible or palpable contraction, no movement.', 'انقباض ملموس أو مرئي بدون حركة.'],
  ['0', 'Zero', 'صفر', 'No contraction.', 'لا يوجد انقباض.'],
];

/* Joints: rom = [en, ar, normal]; mmt = [movement en, ar, muscles en, ar, root, muscleRegex]; tests = [en, ar, tests en, ar, positive en, ar, ref?]
   ref = ['ligament'|'bone'|'muscle', regex on base name] -> "show in 3D" link */
window.JOINTS = [
  {
    id: 'shoulder', en: 'Shoulder', ar: 'الكتف', reg: 'upper', bones: /^(Scapula|Clavicle|Humerus)/i,
    rom: [['Flexion', 'ثني (أمام)', '0–180°'], ['Extension', 'بسط (خلف)', '0–60°'], ['Abduction', 'تبعيد', '0–180°'], ['Adduction', 'تقريب', '0–50°'], ['External rotation', 'تدوير خارجي', '0–90°'], ['Internal rotation', 'تدوير داخلي', '0–70°'], ['Horizontal abduction', 'تبعيد أفقي', '0–45°'], ['Horizontal adduction', 'تقريب أفقي', '0–130°']],
    mmt: [
      ['Flexion', 'ثني', 'Anterior deltoid, coracobrachialis', 'الدالية الأمامية، الغرابية العضدية', 'C5–C6', /^(Deltoid \(Clavicular|Coracobrachialis)/],
      ['Extension', 'بسط', 'Latissimus dorsi, teres major', 'العريضة الظهرية، المدورة الكبرى', 'C6–C8', /^(Latissimus|Teres major)/],
      ['Abduction', 'تبعيد', 'Deltoid (middle), supraspinatus', 'الدالية (الوسطى)، فوق الشوكة', 'C5–C6', /^(Deltoid \(Acromial|Supraspinatus)/],
      ['External rotation', 'تدوير خارجي', 'Infraspinatus, teres minor', 'تحت الشوكة، المدورة الصغرى', 'C5–C6', /^(Infraspinatus|Teres minor)/],
      ['Internal rotation', 'تدوير داخلي', 'Subscapularis, pectoralis major', 'تحت الكتف، الصدرية الكبرى', 'C5–C7', /^(Subscapularis|Pectoralis major)/],
      ['Scapular protraction', 'دفع الكتف للأمام', 'Serratus anterior', 'المنشارية الأمامية', 'C5–C7', /^Serratus anterior/],
      ['Scapular retraction', 'سحب الكتف للخلف', 'Rhomboids, middle trapezius', 'المعينيتان، شبه المنحرفة الوسطى', 'C4–C5 / CN XI', /^(Rhomboid|Trapezius \(Transverse)/],
      ['Horizontal adduction', 'تقريب أفقي', 'Pectoralis major, anterior deltoid', 'الصدرية الكبرى، الدالية الأمامية', 'C5–T1', /^(Pectoralis major|Deltoid \(Clavicular)/],
      ['Horizontal abduction', 'تبعيد أفقي', 'Posterior deltoid, infraspinatus, middle trapezius', 'الدالية الخلفية، تحت الشوكة، شبه المنحرفة الوسطى', 'C5–C6', /^(Deltoid \(Spinal|Infraspinatus|Trapezius \(Transverse)/],
      ['Scapular elevation', 'رفع اللوح', 'Upper trapezius, levator scapulae', 'شبه المنحرفة العليا، الرافعة للوح', 'CN XI, C3–C4', /^(Trapezius \(Descending|Levator scapulae)/],
      ['Scapular depression', 'خفض اللوح', 'Lower trapezius', 'شبه المنحرفة السفلى', 'CN XI', /^Trapezius \(Ascending/],
      ['Scapular upward rotation', 'تدوير اللوح لأعلى', 'Serratus anterior, upper and lower trapezius', 'المنشارية الأمامية، شبه المنحرفة العليا والسفلى', 'C5–C7, CN XI', /^(Serratus anterior|Trapezius \((Descending|Ascending))/],
    ],
    tests: [
      ['Neer impingement', 'اختبار نير للاحتكاك', 'Subacromial impingement', 'احتكاك تحت الأخرم', 'Pain when the arm is passively flexed overhead.', 'ألم عند رفع الذراع للأعلى بشكل سلبي.', ['ligament', /Coraco-acromial/]],
      ['Hawkins–Kennedy', 'هوكنز–كينيدي', 'Subacromial impingement', 'احتكاك تحت الأخرم', 'Pain on passive internal rotation with 90° flexion.', 'ألم عند التدوير الداخلي السلبي مع ثني 90°.'],
      ['Empty can (Jobe)', 'اختبار الكوب الفارغ', 'Supraspinatus tear / tendinopathy', 'تمزق أو التهاب فوق الشوكة', 'Pain or weakness resisting elevation in scaption with thumbs down.', 'ألم أو ضعف عند مقاومة رفع الذراع والإبهام للأسفل.', ['muscle', /^Supraspinatus/]],
      ['Drop arm', 'اختبار سقوط الذراع', 'Rotator cuff tear', 'تمزق الكفة المدورة', 'Cannot lower the arm slowly from 90° abduction.', 'عدم القدرة على إنزال الذراع ببطء من 90° تبعيد.'],
      ['Lift-off (Gerber)', 'اختبار الرفع (جربر)', 'Subscapularis', 'العضلة تحت الكتف', 'Cannot lift the hand off the lower back.', 'عدم القدرة على رفع اليد عن أسفل الظهر.', ['muscle', /^Subscapularis/]],
      ['Apprehension / relocation', 'اختبار الخوف / إعادة التموضع', 'Anterior glenohumeral instability', 'عدم ثبات الكتف الأمامي', 'Apprehension in abduction + external rotation; relieved by posterior pressure.', 'خوف من الخلع عند التبعيد والتدوير الخارجي ويزول بالضغط الخلفي.', ['ligament', /Inferior glenohumeral/]],
      ['Sulcus sign', 'علامة الأخدود', 'Inferior instability', 'عدم ثبات سفلي', 'A sulcus appears below the acromion with downward traction.', 'ظهور أخدود تحت الأخرم عند شد الذراع للأسفل.', ['ligament', /^Glenohumeral joint capsule/]],
      ["Speed's", 'اختبار سبيد', 'Biceps long-head tendinopathy', 'التهاب وتر الرأس الطويل للعضلة ذات الرأسين', 'Pain in the bicipital groove on resisted shoulder flexion with supination.', 'ألم في الميزاب الثنائي عند مقاومة الثني مع التسطيح.', ['ligament', /Tendon sheath of long head/]],
      ['Cross-body adduction', 'التقريب عبر الجسم', 'AC joint pathology', 'مشكلة المفصل الأخرمي الترقوي', 'Pain over the AC joint.', 'ألم فوق المفصل الأخرمي الترقوي.', ['ligament', /Acromioclavicular ligament/]],
      ['Apley scratch', 'اختبار أبلي للحك', 'Shoulder range of motion (rotator cuff / capsular tightness)', 'مدى حركة الكتف (شد الكفة المدورة أو المحفظة)', 'Cannot reach the opposite scapula, or reaching is painful or clearly limited compared with the other side.', 'عدم القدرة على الوصول للوح الكتف المقابل، أو الوصول مؤلم أو محدود بوضوح مقارنة بالجهة التانية.', ['muscle', /Infraspinatus/]],
      ['O\'Brien (active compression)', 'اختبار أوبراين (الضغط النشط)', 'SLAP lesion / acromioclavicular joint pathology', 'إصابة SLAP أو مشاكل المفصل الأخرمي الترقوي', 'Deep "inside" shoulder pain with the thumb down that eases with the palm up suggests a SLAP lesion; pain on top of the shoulder suggests the AC joint.', 'ألم عميق «جوه» الكتف مع الإبهام لتحت بيقل مع الكف لفوق = إصابة SLAP؛ والألم فوق الكتف = المفصل الأخرمي الترقوي.', ['ligament', /Glenoid labrum/]],
      ['Yergason', 'اختبار يرجاسون', 'Biceps long-head tendinopathy / bicipital groove (transverse humeral ligament) instability', 'التهاب وتر الرأس الطويل للعضلة ذات الرأسين أو عدم ثبات الوتر في الميزاب', 'Pain in the bicipital groove, or the tendon "pops" out of the groove.', 'ألم في الميزاب الثنائي، أو الوتر «بيطلع» من الميزاب.', ['muscle', /Biceps brachii/]],
      ['Painful arc', 'القوس المؤلم', 'Subacromial impingement / supraspinatus tendinopathy (AC joint if pain is near end range)', 'احتكاك تحت الأخرم أو التهاب فوق الشوكة (المفصل الأخرمي الترقوي لو الألم قرب نهاية المدى)', 'Pain during roughly 60–120° of active abduction that eases above and below that range; pain near end range (about 160–180°) suggests the AC joint.', 'ألم أثناء تقريبًا 60–120° من التبعيد النشط ويقل فوق وتحت المدى ده؛ والألم قرب نهاية المدى (حوالي 160–180°) يدل على المفصل الأخرمي الترقوي.', ['ligament', /Coraco-acromial/]],
      ['External rotation lag sign', 'علامة تأخر التدوير الخارجي', 'Infraspinatus / supraspinatus tear', 'تمزق تحت الشوكة أو فوق الشوكة', 'The forearm drifts back (lags) toward internal rotation when you release it.', 'الساعد بيرجع (يتأخر) ناحية التدوير الداخلي لما تسيبه.', ['muscle', /Infraspinatus/]],
    ],
  },
  {
    id: 'elbow', en: 'Elbow & forearm', ar: 'المرفق والساعد', reg: 'upper', bones: /^(Humerus|Radius|Ulna)/i,
    rom: [['Flexion', 'ثني', '0–150°'], ['Extension', 'بسط', '0° (up to ~5–10° hyperextension in some people)'], ['Supination', 'تسطيح (كب للأعلى)', '0–80°'], ['Pronation', 'كب', '0–80°']],
    mmt: [
      ['Flexion', 'ثني', 'Biceps brachii, brachialis, brachioradialis', 'ذات الرأسين، العضدية، العضدية الكعبرية', 'C5–C6', /^(Biceps brachii|Brachialis|Brachioradialis)/],
      ['Extension', 'بسط', 'Triceps brachii', 'ثلاثية الرؤوس', 'C7–C8', /^Triceps brachii/],
      ['Supination', 'تسطيح', 'Supinator, biceps brachii', 'الكابة، ذات الرأسين', 'C5–C6', /^(Supinator|Biceps brachii)/],
      ['Pronation', 'كب', 'Pronator teres, pronator quadratus', 'الكابة المدورة، الكابة المربعة', 'C6–C7', /^Pronator/],
    ],
    tests: [
      ["Cozen's / Mill's", 'كوزن / ميل', 'Lateral epicondylitis (tennis elbow)', 'التهاب اللقيمة الوحشية (مرفق التنس)', 'Pain at the lateral epicondyle on resisted wrist extension.', 'ألم عند اللقيمة الوحشية عند مقاومة بسط الرسغ.', ['muscle', /^Extensor carpi radialis brevis/]],
      ["Golfer's elbow test", 'اختبار مرفق الغولف', 'Medial epicondylitis', 'التهاب اللقيمة الإنسية', 'Pain at the medial epicondyle on resisted wrist flexion / pronation.', 'ألم عند اللقيمة الإنسية عند مقاومة ثني الرسغ والكب.', ['muscle', /^Flexor carpi radialis/]],
      ['Valgus stress', 'إجهاد الأروح', 'Ulnar (medial) collateral ligament', 'الرباط الجانبي الزندي (الإنسي)', 'Pain or excessive gapping at 20–30° flexion.', 'ألم أو فتحة زائدة عند 20–30° ثني.', ['ligament', /^Ulnar collateral ligament \(elbow\)/]],
      ['Varus stress', 'إجهاد الأفحج', 'Radial (lateral) collateral ligament', 'الرباط الجانبي الكعبري (الوحشي)', 'Pain or excessive gapping at 20–30° flexion.', 'ألم أو فتحة زائدة عند 20–30° ثني.', ['ligament', /^Radial collateral ligament \(elbow\)/]],
      ['Elbow flexion test / Tinel (cubital tunnel)', 'اختبار ثني المرفق / تينل', 'Ulnar nerve entrapment', 'انضغاط العصب الزندي', 'Tingling in the ring and little finger after 60 s of full flexion.', 'تنميل البنصر والخنصر بعد 60 ثانية ثني كامل.'],
    ],
  },
  {
    id: 'wrist', en: 'Wrist & hand', ar: 'الرسغ واليد', reg: 'upper', bones: /^(Radius|Ulna|Scaphoid|Lunate|Triquetrum|Pisiform|Trapezium|Trapezoid|Capitate|Hamate|Metacarpal)/i,
    rom: [['Flexion', 'ثني', '0–80°'], ['Extension', 'بسط', '0–70°'], ['Radial deviation', 'انحراف كعبري', '0–20°'], ['Ulnar deviation', 'انحراف زندي', '0–30°']],
    mmt: [
      ['Flexion', 'ثني', 'Flexor carpi radialis & ulnaris', 'المثنية الكعبرية والزندية للرسغ', 'C6–C8', /^Flexor carpi/],
      ['Extension', 'بسط', 'Extensor carpi radialis longus/brevis, ulnaris', 'الباسطات الكعبرية الطويلة والقصيرة والزندية', 'C6–C8', /^Extensor carpi/],
      ['Thumb abduction', 'تبعيد الإبهام', 'Abductor pollicis longus / brevis', 'المبعدة الطويلة والقصيرة للإبهام', 'C7–T1', /^Abductor pollicis/],
      ['Radial deviation', 'انحراف كعبري', 'Extensor carpi radialis longus & brevis, flexor carpi radialis, abductor pollicis longus', 'الباسطتان الكعبريتان للرسغ، المثنية الكعبرية، المبعدة الطويلة للإبهام', 'C6–C7', /^(Extensor carpi radialis|Flexor carpi radialis|Abductor pollicis longus)/],
      ['Ulnar deviation', 'انحراف زندي', 'Extensor carpi ulnaris, flexor carpi ulnaris', 'الباسطة الزندية للرسغ، المثنية الزندية للرسغ', 'C7–C8', /^(Extensor carpi ulnaris|Flexor carpi ulnaris)/],
    ],
    tests: [
      ["Phalen's", 'اختبار فالن', 'Carpal tunnel syndrome', 'متلازمة النفق الرسغي', 'Tingling in median-nerve fingers within 60 s of wrist flexion.', 'تنميل في أصابع العصب الأوسط خلال 60 ثانية من ثني الرسغ.', ['muscle', /^Flexor retinaculum/]],
      ['Tinel (wrist)', 'تينل عند الرسغ', 'Carpal tunnel syndrome', 'متلازمة النفق الرسغي', 'Tingling on tapping over the median nerve at the wrist.', 'تنميل عند النقر على العصب الأوسط عند الرسغ.'],
      ['Finkelstein', 'اختبار فينكلشتاين', 'De Quervain tenosynovitis', 'التهاب غمد أوتار الإبهام', 'Sharp pain at the radial styloid on ulnar deviation with thumb tucked in.', 'ألم حاد عند الناتئ الإبري الكعبري عند الانحراف الزندي مع طي الإبهام.', ['muscle', /^Abductor pollicis longus/]],
      ['Watson scaphoid shift', 'اختبار واتسون', 'Scapholunate instability', 'عدم ثبات الزورقي-الهلالي', 'Painful clunk at the dorsal scaphoid.', 'طقطقة مؤلمة عند الزورقي الظهري.', ['bone', /^Scaphoid/]],
      ['Allen\'s test', 'اختبار ألين', 'Radial and ulnar artery patency (collateral circulation to the hand)', 'سالكية الشريان الكعبري والزندي (الدورة الدموية البديلة لليد)', 'Slow return of colour (more than about 5 seconds) after releasing one artery indicates inadequate flow through the released artery.', 'بطء رجوع اللون (أكتر من حوالي 5 ثواني) بعد تحرير شريان واحد يدل على ضعف التدفق في الشريان المحرَّر.', ['vessel', /Radial artery/]],
      ['Thumb CMC grind test', 'اختبار طحن مفصل قاعدة الإبهام', 'Thumb carpometacarpal (CMC) osteoarthritis', 'خشونة المفصل الرسغي المشطي للإبهام', 'Pain and/or crepitus at the base of the thumb.', 'ألم و/أو صوت احتكاك عند قاعدة الإبهام.', ['bone', /Trapezium/]],
      ['Froment\'s sign', 'علامة فرومان', 'Ulnar nerve palsy (weak adductor pollicis)', 'شلل العصب الزندي (ضعف المقربة للإبهام)', 'The thumb IP joint flexes (flexor pollicis longus substituting) while holding the paper.', 'مفصل الإبهام الطرفي بينثني (العضلة المثنية الطويلة للإبهام بتعوّض) وهو ماسك الورقة.', ['muscle', /Adductor pollicis/]],
      ['Bunnell–Littler test', 'اختبار بونيل–ليتلر', 'Tight intrinsic muscles vs capsular tightness at the PIP joint', 'شد العضلات الداخلية مقابل شد محفظة المفصل بين السلاميات القريب', 'PIP flexion is limited when the MCP joint is extended but improves when the MCP is flexed (intrinsic tightness); limited in both positions suggests capsular tightness.', 'انثناء المفصل القريب محدود لما مفصل المشط-السلامي مفرود ويتحسن لما يتثني (شد في العضلات الداخلية)؛ ولو محدود في الوضعين يبقى شد في المحفظة.', ['muscle', /Lumbricals of hand/]],
    ],
  },
  {
    id: 'fingers', en: 'Fingers & thumb', ar: 'الأصابع والإبهام', reg: 'upper', bones: /^(Metacarpal|(Proximal|Middle|Distal) phalanx – (Thumb|Index finger|Middle finger|Ring finger|Little finger))/i,
    rom: [['Finger MCP flexion', 'ثني المشطي السلامي (أصابع)', '0–90°'], ['Finger MCP extension', 'بسط المشطي السلامي (أصابع)', '0–45°'], ['Finger MCP abduction', 'تبعيد الأصابع', '0–20°'], ['Finger PIP flexion', 'ثني المفصل القريب (PIP)', '0–100°'], ['Finger DIP flexion', 'ثني المفصل البعيد (DIP)', '0–90°'], ['Thumb MCP flexion', 'ثني المشطي السلامي (إبهام)', '0–50°'], ['Thumb IP flexion', 'ثني السلامي الطرفي (إبهام)', '0–80°'], ['Thumb palmar abduction', 'تبعيد راحي للإبهام', '0–70°'], ['Thumb CMC extension', 'بسط الرسغي المشطي (إبهام)', '0–20°']],
    mmt: [
      ['Finger flexion (PIP/DIP)', 'ثني الأصابع (PIP/DIP)', 'Flexor digitorum superficialis & profundus', 'المثنية السطحية والعميقة للأصابع', 'C7–T1', /^Flexor digitorum (superficialis|profundus)/],
      ['MCP flexion with IP extension', 'ثني المشطي السلامي مع بسط السلاميات', 'Lumbricals, interossei', 'الدودية، والعضلات بين العظام', 'C8–T1', /^(Lumbricals of hand|Dorsal interossei of hand|Palmar interossei of hand)/],
      ['Finger extension', 'بسط الأصابع', 'Extensor digitorum, extensor indicis, extensor digiti minimi', 'الباسطة للأصابع، الباسطة للسبابة، الباسطة للخنصر', 'C7–C8', /^(Extensor digitorum$|Extensor indicis|Extensor digiti minimi)/],
      ['Finger abduction', 'تبعيد الأصابع', 'Dorsal interossei, abductor digiti minimi', 'الظهرية بين العظام، المبعدة للخنصر', 'C8–T1', /^(Dorsal interossei of hand|Abductor digiti minimi of hand)/],
      ['Finger adduction', 'تقريب الأصابع', 'Palmar interossei', 'الراحية بين العظام', 'C8–T1', /^Palmar interossei of hand/],
      ['Thumb flexion', 'ثني الإبهام', 'Flexor pollicis longus & brevis', 'المثنية الطويلة والقصيرة للإبهام', 'C8–T1', /^Flexor pollicis (longus|brevis)/],
      ['Thumb extension', 'بسط الإبهام', 'Extensor pollicis longus & brevis', 'الباسطة الطويلة والقصيرة للإبهام', 'C7–C8', /^Extensor pollicis/],
      ['Thumb adduction', 'تقريب الإبهام', 'Adductor pollicis', 'المقربة للإبهام', 'C8–T1', /^Adductor pollicis/],
      ['Thumb opposition', 'مقابلة الإبهام', 'Opponens pollicis', 'المقابلة للإبهام', 'C8–T1', /^Opponens pollicis/],
      ['Grip strength (dynamometer)', 'قوة القبضة (دينامومتر)', 'Finger flexors and thumb muscles (compare with the other side and age/sex norms)', 'مثنيات الأصابع وعضلات الإبهام (قارن بالجهة التانية وبالمعدلات حسب السن والجنس)', 'C7–T1', /^(Flexor digitorum (superficialis|profundus)|Flexor pollicis)/],
    ],
    tests: [],
  },
  {
    id: 'hip', en: 'Hip', ar: 'الورك', reg: 'lower', bones: /^(Femur|Hip bone|Pelvis|Os coxae)/i,
    rom: [['Flexion', 'ثني', '0–120°'], ['Extension', 'بسط', '0–30°'], ['Abduction', 'تبعيد', '0–45°'], ['Adduction', 'تقريب', '0–30°'], ['Internal rotation', 'تدوير داخلي', '0–45°'], ['External rotation', 'تدوير خارجي', '0–45°']],
    mmt: [
      ['Flexion', 'ثني', 'Iliopsoas (psoas major + iliacus), rectus femoris', 'الحرقفية القطنية، المستقيمة الفخذية', 'L1–L3', /^(Psoas major|Iliacus|Rectus femoris)/],
      ['Extension', 'بسط', 'Gluteus maximus, hamstrings', 'الألوية الكبرى، أوتار الركبة', 'L5–S2', /^(Gluteus maximus|Biceps femoris|Semi)/],
      ['Abduction', 'تبعيد', 'Gluteus medius, gluteus minimus, TFL', 'الألوية الوسطى والصغرى، الموترة للفافة العريضة', 'L4–S1', /^(Gluteus medius|Gluteus minimus|Tensor fasciae)/],
      ['Adduction', 'تقريب', 'Adductor magnus / longus / brevis, gracilis, pectineus', 'المقربات، الرشيقة، الناشزة', 'L2–L4', /^(Adductor|Gracilis|Pectineus)/],
      ['External rotation', 'تدوير خارجي', 'Piriformis, obturators, gemelli, quadratus femoris', 'الكمثرية، السدادات، التوأميتان، المربعة الفخذية', 'L5–S2', /^(Piriformis|Obturator|Gemellus|Quadratus femoris)/],
      ['Internal rotation', 'تدوير داخلي', 'Gluteus minimus, TFL', 'الألوية الصغرى، الموترة للفافة العريضة', 'L4–S1', /^(Gluteus minimus|Tensor fasciae)/],
    ],
    tests: [
      ['FABER (Patrick)', 'فابر (باتريك)', 'Hip joint / sacroiliac pathology', 'مشكلة بمفصل الورك أو العجزي الحرقفي', 'Groin pain (hip) or posterior pain (SIJ) with the knee falling poorly toward the table.', 'ألم بالأربية (الورك) أو بالخلف (العجزي) مع عدم نزول الركبة.'],
      ['FADIR', 'فادير', 'Femoroacetabular impingement / labral tear', 'اصطدام الفخذ بالحُقّ / تمزق الشفا', 'Groin pain with flexion, adduction, internal rotation.', 'ألم بالأربية مع الثني والتقريب والتدوير الداخلي.', ['ligament', /Acetabular labrum/]],
      ['Thomas test', 'اختبار توماس', 'Hip flexor tightness', 'قِصَر عضلات ثني الورك', 'The straight thigh lifts off the table when the other knee is hugged.', 'ارتفاع الفخذ الممدود عن الطاولة عند ضم الركبة الأخرى.', ['muscle', /^Psoas major/]],
      ['Trendelenburg', 'علامة ترندلنبرغ', 'Gluteus medius weakness', 'ضعف الألوية الوسطى', 'The pelvis drops on the side opposite the stance leg.', 'هبوط الحوض في الجانب المقابل لقدم الارتكاز.', ['muscle', /^Gluteus medius/]],
      ["Ober's", 'اختبار أوبر', 'Iliotibial band tightness', 'قِصَر الشريط الحرقفي الظنبوبي', 'The top leg does not drop below horizontal.', 'عدم نزول الساق العلوية تحت المستوى الأفقي.', ['muscle', /^Tensor fasciae/]],
      ['Scour (quadrant)', 'اختبار الحك', 'Intra-articular hip pathology', 'مرض داخل مفصل الورك', 'Pain, catching or crepitus on a compressive arc.', 'ألم أو تعلّق أو خشخشة عند الحركة الدائرية مع الضغط.'],
      ['Craig\'s test', 'اختبار كريغ', 'Femoral anteversion', 'زيادة الالتواء الأمامي لعنق الفخذ', 'Anteversion greater than about 15° (e.g. in-toeing gait).', 'زاوية أكبر من حوالي 15° (زي المشي بالقدمين للداخل).', ['bone', /Femur/]],
      ['Piriformis test (FAIR)', 'اختبار الكمثري (FAIR)', 'Piriformis syndrome (sciatic nerve irritation)', 'متلازمة العضلة الكمثرية (تهيّج العصب الوركي)', 'Reproduction of buttock pain, with or without sciatic-type leg symptoms.', 'ظهور ألم في الإلية، مع أعراض زي عرق النسا أو من غيرها.', ['muscle', /Piriformis/]],
      ['Log roll', 'اختبار التدحرج', 'Intra-articular hip pathology / capsular laxity', 'مشاكل داخل مفصل الورك أو ارتخاء المحفظة', 'Groin pain on rolling the leg suggests an intra-articular problem; excessive external rotation suggests capsular laxity.', 'ألم في الأربية عند تدحرج الرجل يدل على مشكلة داخل المفصل؛ وزيادة التدوير الخارجي تدل على ارتخاء المحفظة.', ['ligament', /Iliofemoral/]],
    ],
  },
  {
    id: 'knee', en: 'Knee', ar: 'الركبة', reg: 'lower', bones: /^(Femur|Tibia|Fibula|Patella)/i,
    rom: [['Flexion', 'ثني', '0–135°'], ['Extension', 'بسط', '0° (hyperextension up to ~5° may be normal)'], ['Tibial internal rotation (knee at 90°, approx.)', 'تدوير الظنبوب للداخل (الركبة 90°، تقريبًا)', '0–30°'], ['Tibial external rotation (knee at 90°, approx.)', 'تدوير الظنبوب للخارج (الركبة 90°، تقريبًا)', '0–40°']],
    mmt: [
      ['Extension', 'بسط', 'Quadriceps (rectus femoris + vasti)', 'الرباعية (المستقيمة الفخذية + الوحشية والإنسية والمتوسطة)', 'L2–L4', /^(Rectus femoris|Vastus)/],
      ['Flexion', 'ثني', 'Hamstrings (biceps femoris, semitendinosus, semimembranosus)', 'أوتار الركبة', 'L5–S2', /^(Biceps femoris|Semitendinosus|Semimembranosus)/],
    ],
    tests: [
      ['Lachman', 'لاكمان', 'ACL tear', 'تمزق الرباط الصليبي الأمامي', 'Excessive anterior tibial translation with a soft end-feel at 20–30° flexion.', 'انزلاق أمامي زائد للظنبوب بنهاية لينة عند 20–30° ثني.', ['ligament', /Anterior cruciate/]],
      ['Anterior drawer', 'الدرج الأمامي', 'ACL tear', 'تمزق الرباط الصليبي الأمامي', 'Anterior tibial translation at 90° flexion.', 'انزلاق أمامي للظنبوب عند 90° ثني.', ['ligament', /Anterior cruciate/]],
      ['Posterior drawer / sag sign', 'الدرج الخلفي / علامة الترهل', 'PCL tear', 'تمزق الرباط الصليبي الخلفي', 'Posterior tibial translation / tibia sags back.', 'انزلاق خلفي للظنبوب أو ترهله للخلف.', ['ligament', /Posterior cruciate/]],
      ['Valgus stress', 'إجهاد الأروح', 'MCL sprain', 'التواء الرباط الجانبي الإنسي', 'Pain or laxity at 0° and 30° flexion.', 'ألم أو ارتخاء عند 0° و30° ثني.', ['ligament', /^Medial collateral ligament – superficial/]],
      ['Varus stress', 'إجهاد الأفحج', 'LCL sprain', 'التواء الرباط الجانبي الوحشي', 'Pain or laxity at 0° and 30° flexion.', 'ألم أو ارتخاء عند 0° و30° ثني.', ['ligament', /^Lateral collateral ligament/]],
      ['McMurray', 'ماك موري', 'Meniscal tear', 'تمزق الغضروف الهلالي', 'Painful click or catch on flexion with rotation and extension.', 'طقطقة أو تعلّق مؤلم عند الثني مع التدوير ثم البسط.', ['ligament', /meniscus/]],
      ['Apley grind', 'اختبار أبلي', 'Meniscal injury', 'إصابة الغضروف الهلالي', 'Pain on compression with rotation (prone, knee 90°).', 'ألم عند الضغط مع التدوير (وضع الانبطاح، ركبة 90°).', ['ligament', /meniscus/]],
      ['Patellar apprehension', 'خوف الرضفة', 'Patellar instability', 'عدم ثبات الرضفة', 'Apprehension / quadriceps guarding on lateral glide.', 'خوف أو انقباض دفاعي عند إزاحة الرضفة للخارج.', ['ligament', /patellar retinaculum/]],
      ['Ballottement (patellar tap)', 'اختبار الرضفة الطافية', 'Knee effusion', 'انصباب الركبة', 'The patella floats and taps back on the femur.', 'تطفو الرضفة وتصطدم بالفخذ عند الضغط.'],
      ['Thessaly test', 'اختبار ثيسالي', 'Meniscal tear', 'تمزق الغضروف الهلالي', 'Medial or lateral joint-line pain, with catching or a feeling of locking.', 'ألم عند خط المفصل الإنسي أو الوحشي، مع إحساس بالتعلّق أو القفل.', ['ligament', /meniscus/]],
      ['Pivot shift', 'اختبار المحور المنزلق', 'Anterolateral rotatory instability (ACL deficiency)', 'عدم الثبات الدوراني الأمامي الوحشي (قصور الرباط الصليبي الأمامي)', 'A sudden "clunk" as the subluxed lateral tibial plateau reduces at about 20–40° of flexion.', '«طقة» مفاجئة لما هضبة الظنبوب الوحشية المنخلعة جزئيًا ترجع مكانها عند حوالي 20–40° ثني.', ['ligament', /Anterior cruciate/]],
      ['Noble\'s compression test', 'اختبار نوبل للضغط', 'Iliotibial band friction syndrome', 'متلازمة احتكاك الشريط الحرقفي الظنبوبي', 'Pain over the lateral femoral epicondyle at about 30° of flexion.', 'ألم فوق لقيمة الفخذ الوحشية عند حوالي 30° ثني.', ['muscle', /Iliotibial tract/]],
      ['Clarke\'s (patellar grind)', 'اختبار كلارك (طحن الرضفة)', 'Patellofemoral pain syndrome', 'متلازمة ألم المفصل الرضفي الفخذي', 'Pain or inability to hold the quadriceps contraction against the pressure. (Low specificity: may be painful in healthy knees.)', 'ألم أو عدم القدرة على الاستمرار في انقباض العضلة الرباعية ضد الضغط. (دقته قليلة: ممكن يوجع حتى في ركبة سليمة.)', ['bone', /Patella/]],
    ],
  },
  {
    id: 'ankle', en: 'Ankle & foot', ar: 'الكاحل والقدم', reg: 'lower', bones: /^(Tibia|Fibula|Talus|Calcaneus|Navicular|Cuboid|Cuneiform|Metatarsal)/i,
    rom: [['Dorsiflexion', 'ثني ظهري', '0–20°'], ['Plantarflexion', 'ثني أخمصي', '0–50°'], ['Inversion', 'قلب للداخل', '0–35°'], ['Eversion', 'قلب للخارج', '0–15°']],
    mmt: [
      ['Dorsiflexion', 'ثني ظهري', 'Tibialis anterior', 'الظنبوبية الأمامية', 'L4–L5', /^Tibialis anterior/],
      ['Plantarflexion', 'ثني أخمصي', 'Gastrocnemius, soleus', 'التوأمية، النعلية', 'S1–S2', /^(Gastrocnemius|Soleus)/],
      ['Inversion', 'قلب للداخل', 'Tibialis posterior (+ tibialis anterior)', 'الظنبوبية الخلفية', 'L4–L5', /^Tibialis posterior/],
      ['Eversion', 'قلب للخارج', 'Fibularis longus & brevis', 'الشظوية الطويلة والقصيرة', 'L5–S1', /^Fibularis (longus|brevis)/],
      ['Great-toe extension', 'بسط الإبهام', 'Extensor hallucis longus', 'الباسطة الطويلة للإبهام', 'L5', /^Extensor hallucis longus/],
    ],
    tests: [
      ['Anterior drawer (ankle)', 'الدرج الأمامي للكاحل', 'ATFL sprain', 'التواء الرباط الظنبوبي الشظوي الأمامي', 'Anterior talar translation / suction sign.', 'انزلاق أمامي للكاحل أو علامة الشفط.', ['ligament', /Anterior talofibular/]],
      ['Talar tilt', 'ميل الكاحل', 'Calcaneofibular ligament (CFL)', 'الرباط العقبي الشظوي', 'Excessive inversion tilt compared to the other side.', 'ميل قلب زائد مقارنة بالجانب الآخر.', ['ligament', /Calcaneofibular/]],
      ['Thompson (calf squeeze)', 'اختبار طومسون', 'Achilles tendon rupture', 'تمزق وتر أخيل', 'No plantarflexion when the calf is squeezed.', 'غياب الثني الأخمصي عند عصر السمانة.', ['muscle', /^Soleus/]],
      ['Squeeze test', 'اختبار العصر', 'Syndesmosis (high ankle) sprain', 'التواء الرباط الداخلي العلوي للكاحل', 'Pain at the ankle when squeezing tibia and fibula mid-calf.', 'ألم بالكاحل عند عصر الظنبوب والشظية في منتصف الساق.', ['ligament', /Anterior tibiofibular/]],
      ['External rotation (Kleiger)', 'التدوير الخارجي (كلايجر)', 'Deltoid / syndesmosis injury', 'إصابة الرباط الدالي أو الارتباط الشظوي', 'Pain on external rotation of the foot with the knee at 90°.', 'ألم عند التدوير الخارجي للقدم مع ركبة 90°.', ['ligament', /^Deltoid ligament/]],
      ['Homans sign', 'علامة هومانز', 'Deep vein thrombosis (screening only; poor accuracy)', 'الجلطة الوريدية العميقة (للفحص المبدئي فقط؛ دقته ضعيفة)', 'Calf pain on passive dorsiflexion. This sign is unreliable: use a clinical score (e.g. Wells) and refer for imaging if DVT is suspected.', 'ألم في السمانة عند ثني الكاحل للأعلى بشكل سلبي. العلامة دي مش موثوقة: استخدم مقياس إكلينيكي (زي Wells) واحول لفحص تصوير لو في شك في الجلطة.', ['muscle', /Gastrocnemius/]],
      ['Windlass test', 'اختبار الونش (Windlass)', 'Plantar fasciitis', 'التهاب اللفافة الأخمصية', 'Reproduction of the heel or arch pain during passive dorsiflexion of the big toe.', 'ظهور ألم الكعب أو القوس عند ثني الإصبع الكبير لفوق بشكل سلبي.', ['ligament', /Plantar aponeurosis/]],
      ['Morton\'s squeeze test', 'اختبار مورتون للضغط', 'Morton\'s neuroma / interdigital neuritis', 'ورم مورتون العصبي أو التهاب العصب بين الأصابع', 'Sharp pain or tingling in the forefoot or between the toes (usually the 3rd–4th space); a palpable click (Mulder) may be felt.', 'ألم حاد أو تنميل في مقدمة القدم أو بين الأصابع (غالبًا بين الثالث والرابع)، وممكن تحس بـ «طقة» (Mulder).', ['bone', /Metatarsal/]],
    ],
  },
  {
    id: 'toes', en: 'Toes (forefoot)', ar: 'أصابع القدم', reg: 'lower', bones: /^(Metatarsal|(Proximal|Middle|Distal) phalanx – (Big toe|2nd toe|3rd toe|4th toe|Little toe)|Sesamoid)/i,
    rom: [['Great toe MTP flexion', 'ثني المشطي السلامي (الإصبع الكبير)', '0–45°'], ['Great toe MTP extension', 'بسط المشطي السلامي (الإصبع الكبير)', '0–70°'], ['Great toe IP flexion', 'ثني السلامي الطرفي (الإصبع الكبير)', '0–90°'], ['Lesser toes MTP flexion', 'ثني المشطي السلامي (الأصابع الصغيرة)', '0–40°'], ['Lesser toes MTP extension', 'بسط المشطي السلامي (الأصابع الصغيرة)', '0–40°'], ['Lesser toes PIP flexion', 'ثني المفصل القريب (أصابع القدم)', '0–35°'], ['Lesser toes DIP flexion', 'ثني المفصل البعيد (أصابع القدم)', '0–60°']],
    mmt: [
      ['Great-toe flexion', 'ثني الإصبع الكبير', 'Flexor hallucis longus & brevis', 'المثنية الطويلة والقصيرة للإصبع الكبير', 'L5–S2', /^Flexor hallucis/],
      ['Lesser-toe flexion', 'ثني الأصابع الصغيرة', 'Flexor digitorum longus & brevis', 'المثنية الطويلة والقصيرة للأصابع', 'L5–S2', /^Flexor digitorum (longus|brevis)/],
      ['Lesser-toe extension', 'بسط الأصابع الصغيرة', 'Extensor digitorum longus & brevis', 'الباسطة الطويلة والقصيرة للأصابع', 'L5–S1', /^Extensor digitorum (longus|brevis)/],
      ['Toe abduction / adduction', 'تبعيد وتقريب أصابع القدم', 'Dorsal & plantar interossei, abductor hallucis', 'الظهرية والأخمصية بين العظام، المبعدة للإصبع الكبير', 'S1–S2', /^(Dorsal interossei of foot|Plantar interossei of foot|Abductor hallucis)/],
    ],
    tests: [],
  },
  {
    id: 'cervical', en: 'Cervical spine', ar: 'العمود الفقري العنقي', reg: 'spine', bones: /^(Atlas|Axis|Cervical|Vertebra prominens)/i,
    rom: [['Flexion', 'ثني', '0–45°'], ['Extension', 'بسط', '0–45°'], ['Lateral flexion', 'ميل جانبي', '0–45°'], ['Rotation', 'دوران', '0–80°']],
    mmt: [
      ['Flexion', 'ثني', 'Sternocleidomastoid, longus colli', 'القترائية الترقوية الخشائية، الطويلة العنقية', 'CN XI, C1–C6', /^(Sternocleidomastoid|Longus colli)/],
      ['Extension', 'بسط', 'Splenius, semispinalis, upper trapezius', 'الصفيحية، نصف الشوكية، شبه المنحرفة العلوية', 'C1–T1 / CN XI', /^(Splenius|Semispinalis|Trapezius \(Descending)/],
      ['Shoulder elevation', 'رفع الكتف', 'Upper trapezius, levator scapulae', 'شبه المنحرفة العلوية، رافعة الكتف', 'CN XI, C3–C5', /^(Trapezius \(Descending|Levator scapulae)/],
      ['Lateral flexion', 'ميل جانبي', 'Scalenes, sternocleidomastoid, upper trapezius', 'الأخمعية، القترائية الترقوية الخشائية، شبه المنحرفة العليا', 'C3–C8, CN XI', /^(Scalenus|Sternocleidomastoid|Trapezius \(Descending)/],
      ['Rotation', 'تدوير', 'Sternocleidomastoid (rotates to the opposite side), splenius capitis (same side)', 'القترائية الترقوية الخشائية (تدور للجهة المقابلة)، الصفيحية الرأسية (نفس الجهة)', 'CN XI, C2–C6', /^(Sternocleidomastoid|Splenius capitis)/],
    ],
    tests: [
      ["Spurling's", 'اختبار سبيرلنغ', 'Cervical radiculopathy', 'اعتلال جذر عصبي عنقي', 'Arm pain / paraesthesia on extension + side-flexion + axial compression.', 'ألم أو تنميل بالذراع عند البسط والميل الجانبي مع ضغط محوري.'],
      ['Distraction test', 'اختبار الشد', 'Cervical radiculopathy', 'اعتلال جذر عصبي عنقي', 'Symptoms relieved by manual traction.', 'تخفّ الأعراض بالشد اليدوي للرقبة.'],
      ['ULNT 1 (median nerve)', 'شد العصب الأوسط', 'Neural tension / radiculopathy', 'شد عصبي أو اعتلال جذر', 'Reproduction of arm symptoms that change with neck side-flexion.', 'ظهور أعراض الذراع وتغيّرها مع الميل الجانبي للرقبة.'],
      ['Cervical flexion–rotation test', 'اختبار الثني والدوران', 'C1–C2 hypomobility (cervicogenic headache)', 'نقص حركة C1–C2 (صداع عنقي المنشأ)', 'Rotation range < ~32° or restricted compared to the other side.', 'مدى دوران أقل من حوالي 32° أو أقل من الجانب الآخر.'],
      ['Sharp–Purser', 'شارب–بورسر', 'Atlantoaxial instability', 'عدم ثبات المفصل الأطلسي المحوري', 'Posterior shift / clunk of the atlas; symptoms relieved.', 'إزاحة خلفية للأطلس مع طقطقة وتخفّ الأعراض.'],
      ['ULNT 2 (radial nerve)', 'اختبار شد العصب الكعبري (ULNT 2)', 'Radial nerve neural mechanosensitivity (tension)', 'حساسية العصب الكعبري للشد', 'Reproduction of arm/hand symptoms that changes with neck side-flexion (sensitising), or a clear difference from the other side.', 'ظهور أعراض في الذراع أو اليد وتتغير مع إمالة الرقبة (تحسيس)، أو فرق واضح عن الجهة التانية.', ['nerve', /Radial nerve/]],
      ['ULNT 3 (ulnar nerve)', 'اختبار شد العصب الزندي (ULNT 3)', 'Ulnar nerve neural mechanosensitivity (tension)', 'حساسية العصب الزندي للشد', 'Reproduction of symptoms in the ulnar side of the forearm/hand that changes with neck side-flexion.', 'ظهور أعراض في الناحية الزندية من الساعد واليد وتتغير مع إمالة الرقبة.', ['nerve', /Ulnar nerve/]],
    ],
  },
  {
    id: 'thoracic', en: 'Thoracic spine & chest', ar: 'العمود الصدري والصدر', reg: 'spine', bones: /^(Thoracic vertebra|Rib \d|Sternum)/i,
    rom: [['Flexion', 'ثني', '0–45°'], ['Extension', 'بسط', '0–25°'], ['Lateral flexion', 'ميل جانبي', '0–40°'], ['Rotation', 'تدوير', '0–35°'], ['Chest expansion (axillary / xiphoid level)', 'توسع الصدر (عند الإبط / الناتئ الخنجري)', '≥ 2.5 cm']],
    mmt: [
      ['Trunk rotation', 'تدوير الجذع', 'External and internal obliques', 'المائلة الخارجية والداخلية', 'T7–L1', /^(External oblique|Internal oblique)/],
      ['Thoracic extension', 'بسط الصدر', 'Thoracic erector spinae (iliocostalis, longissimus, spinalis)', 'الناصبة للفقار الصدرية (الحرقفية الضلعية، الأطول، الشوكية)', 'T1–T12', /^(Iliocostalis thoracis|Longissimus thoracis|Spinalis thoracis|Semispinalis thoracis)/],
    ],
    tests: [],
  },
  {
    id: 'lumbar', en: 'Lumbar spine & SIJ', ar: 'القطنية والمفصل العجزي الحرقفي', reg: 'spine', bones: /^(Lumbar|Sacrum|Hip bone)/i,
    rom: [['Flexion', 'ثني', '0–60° (Schober ≥ 5 cm increase)'], ['Extension', 'بسط', '0–25°'], ['Lateral flexion', 'ميل جانبي', '0–25°'], ['Rotation', 'دوران', '0–30°']],
    mmt: [
      ['Trunk flexion', 'ثني الجذع', 'Rectus abdominis, obliques', 'المستقيمة البطنية، المائلتان', 'T5–L1', /^(Rectus abdominis|External oblique|Internal oblique)/],
      ['Trunk extension', 'بسط الجذع', 'Erector spinae, multifidus', 'الناصبة للفقار، المتعددة الشقوق', 'Dorsal rami', /^(Iliocostalis|Longissimus|Spinalis|Multifidus)/],
      ['Hip hiking', 'رفع الحوض', 'Quadratus lumborum', 'المربعة القطنية', 'T12–L3', /^Quadratus lumborum/],
      ['Trunk rotation', 'تدوير الجذع', 'External and internal obliques', 'المائلة الخارجية والداخلية', 'T7–L1', /^(External oblique|Internal oblique)/],
      ['Trunk lateral flexion', 'ميل الجذع جانبيًا', 'Quadratus lumborum, obliques', 'المربعة القطنية، المائلتان', 'T12–L3', /^(Quadratus lumborum|External oblique|Internal oblique)/],
    ],
    tests: [
      ['Straight leg raise (Lasègue)', 'رفع الساق المستقيمة', 'L5/S1 radiculopathy / disc herniation', 'اعتلال جذر L5/S1 / انزلاق غضروفي', 'Leg pain below the knee between 30–70° of hip flexion.', 'ألم بالساق تحت الركبة بين 30 و70° ثني ورك.'],
      ['Crossed SLR', 'الرفع المتقاطع', 'Disc herniation (high specificity)', 'انزلاق غضروفي (نوعية عالية)', 'Raising the healthy leg reproduces symptoms in the painful leg.', 'رفع الساق السليمة يسبب ألماً في الساق المصابة.'],
      ['Slump test', 'اختبار الانحناء', 'Neural tension (sciatic)', 'شد عصبي (الوركي)', 'Reproduction of leg symptoms that ease with neck extension.', 'ظهور أعراض الساق وتخف مع بسط الرقبة.'],
      ['Femoral nerve stretch', 'شد العصب الفخذي', 'L2–L4 radiculopathy', 'اعتلال جذر L2–L4', 'Anterior thigh pain on prone knee flexion.', 'ألم بالفخذ الأمامي عند ثني الركبة في الانبطاح.'],
      ['SIJ provocation cluster', 'مجموعة اختبارات العجزي الحرقفي', 'Sacroiliac joint pain', 'ألم المفصل العجزي الحرقفي', '≥ 3 of 5 positive: distraction, thigh thrust, compression, Gaenslen, sacral thrust.', '3 من 5 اختبارات إيجابية أو أكثر: الشد، دفع الفخذ، الضغط، غاينسلن، دفع العجز.', ['ligament', /sacro-iliac/i]],
      ['Modified Schober', 'شوبر المعدل', 'Lumbar flexion mobility (e.g. ankylosing spondylitis)', 'حركة القطنية (مثل التهاب الفقار اللاصق)', 'Increase < 5 cm over a 10-cm line on forward bending.', 'زيادة أقل من 5 سم على خط 10 سم عند الانحناء.'],
      ['Valsalva manoeuvre', 'مناورة فالسالفا', 'Raised intrathecal pressure (e.g. disc herniation, space-occupying lesion)', 'زيادة الضغط داخل القناة الشوكية (زي الانزلاق الغضروفي أو كتلة)', 'Reproduction or increase of back or radicular leg pain while bearing down.', 'ظهور أو زيادة ألم الضهر أو ألم الرجل الجذري أثناء الشد (الزَّفر المقفول).', ['bone', /Lumbar vertebra/]],
      ['Prone instability test', 'اختبار عدم الثبات في وضع الانبطاح', 'Lumbar segmental instability', 'عدم الثبات القطني القطاعي', 'Pain with posterior–anterior pressure while the legs are down that decreases or disappears when the legs are lifted.', 'ألم مع الضغط الخلفي الأمامي والرجلين نازلين، وبيقل أو يختفي لما الرجلين ترتفع.', ['muscle', /Multifidus/]],
    ],
  },
  {
    id: 'tmj', en: 'Temporomandibular joint (TMJ)', ar: 'مفصل الفك (TMJ)', reg: 'head', bones: /^(Mandible|Temporal bone)/i,
    rom: [['Mouth opening (depression)', 'فتح الفم', '35–50 mm'], ['Lateral excursion (each side)', 'الحركة الجانبية (كل جهة)', '8–12 mm'], ['Protrusion', 'البروز للأمام', '6–9 mm']],
    mmt: [
      ['Mouth closing (elevation)', 'إغلاق الفم', 'Masseter, temporalis, medial pterygoid', 'الماضغة، الصدغية، الجناحية الإنسية', 'CN V (mandibular)', /^(Masseter|Temporalis|Medial pterygoid)/],
      ['Mouth opening (depression)', 'فتح الفم', 'Lateral pterygoid, digastric, suprahyoids', 'الجناحية الوحشية، ذات البطنين، العضلات فوق اللامية', 'CN V, CN VII', /^(Lateral pterygoid|Digastric|Mylohyoid|Geniohyoid)/],
      ['Protrusion & lateral deviation', 'البروز والحركة الجانبية', 'Lateral pterygoid (opposite side), medial pterygoid', 'الجناحية الوحشية (الجهة المقابلة)، الجناحية الإنسية', 'CN V', /^(Lateral pterygoid|Medial pterygoid)/],
    ],
    tests: [],
  },
];

/* Exercises: regex on muscle base name -> {s: strengthening, t: stretch}. [en, ar] pairs. */
window.EXERCISES = [
  [/^Biceps brachii|^Brachialis|^Brachioradialis/, { s: [['Dumbbell biceps curl', 'ثني المرفق بالدمبل'], ['Hammer curl (brachialis / brachioradialis)', 'هامر كيرل']], t: [['Wall biceps stretch: arm extended behind, palm on wall, turn away', 'إطالة ذات الرأسين على الحائط']] }],
  [/^Triceps brachii|^Anconeus/, { s: [['Triceps push-down / overhead dumbbell extension', 'بسط المرفق بالكيبل أو فوق الرأس'], ['Close-grip push-up', 'ضغط بقبضة ضيقة']], t: [['Overhead triceps stretch: elbow up, hand behind neck, gently press the elbow', 'إطالة الثلاثية فوق الرأس']] }],
  [/^Deltoid/, { s: [['Lateral raise to 90°', 'رفع جانبي حتى 90°'], ['Front raise / bent-over reverse fly (posterior fibres)', 'رفع أمامي / فلاي عكسي للألياف الخلفية']], t: [['Cross-body arm stretch', 'إطالة الذراع عبر الجسم']] }],
  [/^Supraspinatus/, { s: [['Scaption raise ("full can") in the scapular plane, light weight', 'رفع بمستوى اللوح (كوب ممتلئ) بوزن خفيف'], ['Side-lying abduction 0–30°', 'تبعيد جانبي مستلقياً 0–30°']], t: [['Gentle sleeper-type stretch only if tolerated; avoid forceful stretch in impingement', 'إطالة لطيفة فقط إن لم تسبب ألماً (تجنّب الشد القوي عند الاحتكاك)']] }],
  [/^Infraspinatus|^Teres minor/, { s: [['External rotation with elastic band, elbow at the side', 'تدوير خارجي بشريط مطاطي والمرفق بجانب الجسم'], ['Side-lying external rotation with light dumbbell', 'تدوير خارجي مستلقياً على الجانب بدمبل خفيف']], t: [['Cross-body / sleeper stretch (posterior capsule)', 'إطالة عبر الجسم (المحفظة الخلفية)']] }],
  [/^Subscapularis/, { s: [['Internal rotation with elastic band, elbow at the side', 'تدوير داخلي بشريط مطاطي'], ['Belly-press / lift-off exercise', 'ضغط البطن / تمرين الرفع']], t: [['Doorway external-rotation stretch at 45° abduction', 'إطالة بالتدوير الخارجي عند الباب']] }],
  [/^Pectoralis major|^Pectoralis minor/, { s: [['Push-up / chest press', 'ضغط / ضغط صدر'], ['Cable or band fly', 'فلاي بالكيبل أو الشريط']], t: [['Doorway pectoral stretch at 90° and 120° elbow height', 'إطالة الصدر عند الباب']] }],
  [/^Latissimus dorsi|^Teres major/, { s: [['Lat pull-down / assisted pull-up', 'سحب علوي / عقلة بمساعدة'], ['Straight-arm pull-down', 'سحب بذراع مستقيمة']], t: [['Overhead side-bend stretch / child\'s pose with arms reaching forward', 'إطالة الجانب فوق الرأس / وضعية الطفل']] }],
  [/^Trapezius \((Descending)/, { s: [['Shoulder shrugs with dumbbells', 'رفع الكتفين بالدمبل'], ['Upright row (light, pain-free range)', 'سحب عمودي خفيف']], t: [['Upper-trapezius stretch: tilt ear to shoulder with gentle overpressure', 'إطالة شبه المنحرفة العلوية بميل الرأس جانباً']] }],
  [/^Trapezius \((Transverse|Ascending)/, { s: [['Prone "Y" and "T" raises', 'رفع على شكل Y وT منبطحاً'], ['Seated row with scapular retraction', 'سحب جلوس مع ضم اللوحين']], t: [['Hug-yourself scapular protraction stretch', 'إطالة بعناق الذات (إبعاد اللوحين)']] }],
  [/^Rhomboid/, { s: [['Scapular retraction squeezes / band rows', 'ضم اللوحين / سحب بشريط'], ['Prone horizontal abduction', 'تبعيد أفقي منبطحاً']], t: [['Cross-arm hug stretch between the shoulder blades', 'إطالة بين اللوحين بتشبيك الذراعين']] }],
  [/^Serratus anterior/, { s: [['Push-up plus (extra protraction at the top)', 'ضغط بلس (دفع إضافي للوح)'], ['Wall slide with band / punch-out', 'انزلاق على الحائط مع شريط']], t: [['Doorway stretch of the thoracic spine and lateral chest wall', 'إطالة جدار الصدر الجانبي']] }],
  [/^Levator scapulae/, { s: [['Shoulder shrugs with scapular retraction', 'رفع الكتف مع ضم اللوح']], t: [['Look toward the armpit and gently press the head down', 'النظر نحو الإبط مع ضغط خفيف للرأس']] }],
  [/^Sternocleidomastoid|^Scalenus/, { s: [['Chin tuck (deep neck flexor activation)', 'سحب الذقن للداخل (تنشيط الثانيات العميقة)'], ['Isometric neck flexion / side-flexion against hand', 'انقباض ثابت ضد اليد']], t: [['Ear-to-shoulder with opposite shoulder depressed; add slight rotation for SCM', 'ميل الأذن للكتف مع خفض الكتف الآخر']] }],
  [/^Rectus abdominis|^Transversus abdominis|^Pyramidalis/, { s: [['Curl-up (crunch) / dead-bug', 'كرنش / ديد باغ'], ['Plank with abdominal drawing-in', 'بلانك مع شد البطن للداخل']], t: [['Cobra / prone press-up stretch', 'إطالة الكوبرا']] }],
  [/^External oblique|^Internal oblique/, { s: [['Side plank', 'بلانك جانبي'], ['Pallof press / bicycle crunch', 'بالوف برس / كرنش الدراجة']], t: [['Standing side-bend with arm overhead', 'ميل جانبي واقفاً مع رفع الذراع']] }],
  [/^Iliocostalis|^Longissimus|^Spinalis|^Multifidus|^Semispinalis/, { s: [['Bird-dog', 'بيرد دوغ'], ['Prone back extension (Superman)', 'بسط الظهر منبطحاً']], t: [['Child\'s pose / knees-to-chest', 'وضعية الطفل / الركبتان للصدر']] }],
  [/^Quadratus lumborum/, { s: [['Side plank', 'بلانك جانبي'], ['Hip hikes (standing)', 'رفع الحوض واقفاً']], t: [['Standing side-bend over the opposite side or side-lying over a roll', 'ميل جانبي واقفاً أو فوق وسادة']] }],
  [/^Gluteus maximus/, { s: [['Glute bridge / hip thrust', 'جسر الألوية / هيب ثراست'], ['Squat and deadlift', 'سكوات وديدلفت']], t: [['Knee-to-opposite-shoulder stretch (supine)', 'ضم الركبة للكتف المقابل']] }],
  [/^Gluteus medius|^Gluteus minimus/, { s: [['Side-lying hip abduction / clamshell', 'تبعيد جانبي مستلقياً / كلام شل'], ['Banded lateral walk', 'مشي جانبي بشريط']], t: [['Figure-4 stretch', 'إطالة الرقم 4']] }],
  [/^Piriformis|^Gemellus|^Obturator|^Quadratus femoris/, { s: [['Hip external rotation with band (seated / side-lying)', 'تدوير خارجي بشريط']], t: [['Figure-4 (supine piriformis) stretch', 'إطالة الكمثرية (رقم 4)']] }],
  [/^Psoas major|^Iliacus/, { s: [['Standing or seated resisted hip flexion (march)', 'ثني الورك بمقاومة (مشي ثابت)'], ['Hanging knee raise', 'رفع الركبة معلقاً']], t: [['Half-kneeling hip-flexor stretch with posterior pelvic tilt', 'إطالة ثانيات الورك من وضع نصف الركوع']] }],
  [/^Rectus femoris|^Vastus/, { s: [['Seated knee extension / leg press', 'بسط الركبة جلوساً / ليج برس'], ['Terminal knee extension and mini-squats (VMO)', 'بسط نهائي للركبة وسكوات صغير']], t: [['Standing quadriceps stretch (heel to buttock, hips neutral)', 'إطالة الرباعية واقفاً (الكعب نحو المؤخرة)']] }],
  [/^Biceps femoris|^Semitendinosus|^Semimembranosus/, { s: [['Prone hamstring curl / Nordic curl (advanced)', 'ثني الركبة منبطحاً / نوردك كيرل'], ['Romanian deadlift', 'رومانيان ديدلفت']], t: [['Supine hamstring stretch with strap, knee extended', 'إطالة الأوتار مستلقياً بحبل']] }],
  [/^Adductor|^Gracilis|^Pectineus/, { s: [['Ball squeeze between knees', 'ضغط كرة بين الركبتين'], ['Side-lying hip adduction', 'تقريب جانبي مستلقياً']], t: [['Butterfly / seated straddle stretch', 'إطالة الفراشة']] }],
  [/^Tensor fasciae/, { s: [['Standing hip abduction with slight internal rotation', 'تبعيد الورك واقفاً']], t: [['Standing cross-leg side-bend / foam-roll IT band (gentle)', 'إطالة بتقاطع الساقين مع ميل جانبي']] }],
  [/^Sartorius/, { s: [['Hip flexion with external rotation (heel slide along shin)', 'ثني الورك مع تدوير خارجي']], t: [['Half-kneeling hip-flexor stretch with slight adduction', 'إطالة ثانيات الورك مع تقريب بسيط']] }],
  [/^Gastrocnemius|^Soleus|^Plantaris/, { s: [['Standing calf raise (knee straight = gastrocnemius; knee bent = soleus)', 'رفع الكعبين واقفاً (ركبة مستقيمة = التوأمية، مثنية = النعلية)'], ['Single-leg heel raise', 'رفع الكعب على ساق واحدة']], t: [['Wall calf stretch: back knee straight (gastrocnemius), then bent (soleus), 30 s', 'إطالة السمانة على الحائط: ركبة مستقيمة ثم مثنية']] }],
  [/^Tibialis anterior|^Extensor/, { s: [['Heel walking / band dorsiflexion', 'المشي على الكعبين / ثني ظهري بشريط']], t: [['Kneeling toes-pointed stretch', 'إطالة القدم من وضع الركوع']] }],
  [/^Tibialis posterior|^Flexor digitorum longus|^Flexor hallucis longus/, { s: [['Band inversion; short-foot exercise', 'قلب القدم للداخل بشريط؛ تمرين القدم القصيرة']], t: [['Calf stretch with foot slightly everted', 'إطالة السمانة مع قلب القدم للخارج قليلاً']] }],
  [/^Fibularis/, { s: [['Band eversion', 'قلب القدم للخارج بشريط'], ['Single-leg balance on an unstable surface', 'توازن على ساق واحدة على سطح غير ثابت']], t: [['Seated ankle inversion stretch', 'إطالة بقلب الكاحل للداخل']] }],
  [/^Flexor carpi|^Palmaris|^Flexor digitorum (superficialis|profundus)|^Pronator/, { s: [['Wrist curl (palm up) with light dumbbell', 'ثني الرسغ بدمبل خفيف'], ['Pronation / supination with hammer', 'كب وتسطيح بمطرقة']], t: [['Wrist flexor stretch: arm straight, palm up, gently pull the fingers back', 'إطالة مثنيات الرسغ']] }],
  [/^Extensor carpi|^Extensor digitorum$|^Supinator/, { s: [['Reverse wrist curl with light dumbbell', 'بسط الرسغ بدمبل خفيف'], ['Eccentric wrist extension (tennis elbow)', 'بسط الرسغ بالانقباض اللامركزي']], t: [['Wrist extensor stretch: arm straight, palm down, gently flex the wrist', 'إطالة باسطات الرسغ']] }],
  [/^Longus colli|^Longus capitis|^Rectus capitis anterior/, { s: [['Chin tuck (supine, hold 10 s)', 'سحب الذقن مستلقياً مع ثبات 10 ثوانٍ']], t: [['Gentle upper-cervical flexion stretch', 'إطالة لطيفة لأعلى الرقبة']] }],
  [/^Splenius|^Semispinalis (capitis|cervicis)/, { s: [['Prone neck extension (head lift)', 'رفع الرأس منبطحاً']], t: [['Chin-to-chest stretch with hands behind the head', 'إطالة بسحب الذقن للصدر']] }],
];
window.EX_NOTE = ['Strengthening: usually 2–4 sets × 8–12 reps, 2–3 days/week, progressing load gradually. Stretching: hold 20–30 s × 2–4, to mild tension without pain. Adjust to the patient and consult the supervising physiotherapist.',
  'التقوية: غالباً 2–4 مجموعات × 8–12 تكراراً، 2–3 أيام أسبوعياً مع زيادة الحمل تدريجياً. الإطالة: ثبات 20–30 ثانية × 2–4 حتى شد خفيف بدون ألم. يُعدَّل حسب المريض وبمراجعة أخصائي العلاج الطبيعي المشرف.'];
/* Exercise dosing, progression and cautions: parallel to EXERCISES by index. s = dose per strengthening exercise, t = stretch dose, p = progression, w = caution. Draft - pending physiotherapist review. */
window.EX_DOSE = [
{
"s": [
[
"3 sets × 10–12 reps, 2–3 days/week, rest 60 s",
"3 مجموعات × 10–12 تكراراً، 2–3 أيام أسبوعياً، راحة 60 s"
],
[
"3 sets × 10–12 reps, 2–3 days/week, rest 60 s",
"3 مجموعات × 10–12 تكراراً، 2–3 أيام أسبوعياً، راحة 60 s"
]
],
"t": [
"Hold 30 s × 3, 1–2×/day, to mild tension only",
"ثبات 30 ثانية × 3، مرة أو مرتين يومياً، حتى شد خفيف فقط"
],
"p": [
"Start: light band / 1–2 kg, full range → Then: moderate dumbbell, slow 3 s lowering → Advanced: heavier load, chin-ups",
"البداية: شريط خفيف أو 1–2 كجم بمدى كامل ← بعدها: دمبل متوسط مع نزول بطيء 3 ثوانٍ ← متقدم: حمل أثقل وعقلة بقبضة معكوسة"
],
"w": [
"Avoid in the first weeks after biceps tendon repair or acute distal biceps rupture; stop for sharp elbow pain.",
"تجنّب في الأسابيع الأولى بعد إصلاح وتر ذات الرأسين أو تمزقه الحاد؛ توقف عند ألم حاد بالمرفق."
]
},
{
"s": [
[
"3 sets × 10–12 reps, 2–3 days/week, rest 60 s",
"3 مجموعات × 10–12 تكراراً، 2–3 أيام أسبوعياً، راحة 60 s"
],
[
"3 sets × 8–12 reps, 2–3 days/week, rest 60–90 s",
"3 مجموعات × 8–12 تكراراً، 2–3 أيام أسبوعياً، راحة 60–90 s"
]
],
"t": [
"Hold 30 s × 3, 1–2×/day, to mild tension only",
"ثبات 30 ثانية × 3، مرة أو مرتين يومياً، حتى شد خفيف فقط"
],
"p": [
"Start: band push-down / wall push-up → Then: cable push-down, incline push-up → Advanced: close-grip push-up, dips",
"البداية: سحب بشريط أو ضغط على الحائط ← بعدها: كيبل وضغط مائل ← متقدم: ضغط بقبضة ضيقة ومتوازي"
],
"w": [
"Keep elbows stable; avoid heavy overhead loading with shoulder pain or elbow tendinopathy flare.",
"ثبّت المرفقين؛ تجنّب الأحمال الثقيلة فوق الرأس مع ألم الكتف أو التهاب وتر المرفق."
]
},
{
"s": [
[
"3 sets × 10–12 reps, 2–3 days/week, rest 60 s; light weight, stop at 90°",
"3 مجموعات × 10–12 تكراراً، 2–3 أيام أسبوعياً، راحة 60 s؛ وزن خفيف وتوقف عند 90°"
],
[
"3 sets × 10–12 reps, 2–3 days/week, rest 60 s",
"3 مجموعات × 10–12 تكراراً، 2–3 أيام أسبوعياً، راحة 60 s"
]
],
"t": [
"Hold 20–30 s × 2–3, 1–2×/day, to mild tension only",
"ثبات 20–30 ثانية × 2–3، مرة أو مرتين يومياً، حتى شد خفيف فقط"
],
"p": [
"Start: no weight, pain-free arc → Then: 0.5–2 kg or light band → Advanced: heavier load, slow tempo",
"البداية: بدون وزن في قوس بلا ألم ← بعدها: 0.5–2 كجم أو شريط خفيف ← متقدم: حمل أكبر وإيقاع بطيء"
],
"w": [
"Painful arc between 60–120° suggests impingement: keep the range below pain and avoid raising with internal rotation.",
"ألم بين 60–120° يوحي بالاصطدام: ابقَ تحت حد الألم وتجنّب الرفع مع تدوير داخلي."
]
},
{
"s": [
[
"2 sets × 10–15 reps, 2–3 days/week, rest 60 s; very light weight 0.5–1 kg",
"2 مجموعات × 10–15 تكراراً، 2–3 أيام أسبوعياً، راحة 60 s؛ وزن خفيف جداً 0.5–1 كجم"
],
[
"2 sets × 10–15 reps, daily days/week",
"2 مجموعات × 10–15 تكراراً، daily أيام أسبوعياً"
]
],
"t": [
"Hold 20 s × 2, 1–2×/day, to mild tension only; only if pain-free",
"ثبات 20 ثانية × 2، مرة أو مرتين يومياً، حتى شد خفيف فقط؛ فقط إن كان بلا ألم"
],
"p": [
"Start: isometric abduction at 0–30° → Then: light scaption with band → Advanced: weighted scaption, overhead work",
"البداية: انقباض ثابت للتبعيد عند 0–30° ← بعدها: رفع بمستوى اللوح بشريط خفيف ← متقدم: رفع بوزن وعمل فوق الرأس"
],
"w": [
"Avoid forceful stretching and loaded overhead work in acute impingement or after rotator cuff repair unless the surgeon allows.",
"تجنّب الإطالة القوية والأحمال فوق الرأس في الاصطدام الحاد أو بعد إصلاح الكفة إلا بإذن الجراح."
]
},
{
"s": [
[
"3 sets × 12–15 reps, 2–3 days/week, rest 45–60 s",
"3 مجموعات × 12–15 تكراراً، 2–3 أيام أسبوعياً، راحة 45–60 s"
],
[
"3 sets × 10–12 reps, 2–3 days/week, rest 60 s; 0.5–3 kg",
"3 مجموعات × 10–12 تكراراً، 2–3 أيام أسبوعياً، راحة 60 s؛ 0.5–3 كجم"
]
],
"t": [
"Hold 30 s × 3, 1–2×/day, to mild tension only",
"ثبات 30 ثانية × 3، مرة أو مرتين يومياً، حتى شد خفيف فقط"
],
"p": [
"Start: isometric against wall → Then: light band, elbow at side with towel roll → Advanced: 90/90 external rotation, plyometric catch",
"البداية: انقباض ثابت ضد الحائط ← بعدها: شريط خفيف والمرفق بجانب الجسم مع منشفة ← متقدم: تدوير 90/90 وتمارين مرتدة"
],
"w": [
"Keep a towel roll under the arm; stop if there is a pinching pain at the front of the shoulder.",
"ضع منشفة مطوية تحت الذراع؛ توقف عند ألم قرص أمام الكتف."
]
},
{
"s": [
[
"3 sets × 12–15 reps, 2–3 days/week, rest 45–60 s",
"3 مجموعات × 12–15 تكراراً، 2–3 أيام أسبوعياً، راحة 45–60 s"
],
[
"3 sets × 8–10 reps, 2–3 days/week, rest 60 s",
"3 مجموعات × 8–10 تكراراً، 2–3 أيام أسبوعياً، راحة 60 s"
]
],
"t": [
"Hold 20–30 s × 3, 1–2×/day, to mild tension only; avoid in anterior instability",
"ثبات 20–30 ثانية × 3، مرة أو مرتين يومياً، حتى شد خفيف فقط؛ تجنّب مع عدم ثبات الكتف الأمامي"
],
"p": [
"Start: isometric internal rotation → Then: light band at the side → Advanced: band at 90° abduction, push-up variations",
"البداية: انقباض ثابت للتدوير الداخلي ← بعدها: شريط خفيف بجانب الجسم ← متقدم: شريط عند تبعيد 90° وتنويعات الضغط"
],
"w": [
"Avoid end-range external-rotation stretching after anterior dislocation or subscapularis repair.",
"تجنّب إطالة نهاية التدوير الخارجي بعد خلع الكتف الأمامي أو إصلاح تحت الكتف."
]
},
{
"s": [
[
"3 sets × 8–12 reps, 2–3 days/week, rest 60–90 s",
"3 مجموعات × 8–12 تكراراً، 2–3 أيام أسبوعياً، راحة 60–90 s"
],
[
"3 sets × 10–12 reps, 2–3 days/week, rest 60 s",
"3 مجموعات × 10–12 تكراراً، 2–3 أيام أسبوعياً، راحة 60 s"
]
],
"t": [
"Hold 30 s × 2–3, 1–2×/day, to mild tension only; both heights",
"ثبات 30 ثانية × 2–3، مرة أو مرتين يومياً، حتى شد خفيف فقط؛ على الارتفاعين"
],
"p": [
"Start: wall push-up / light band → Then: knee or incline push-up, dumbbell press → Advanced: full push-up, bench press",
"البداية: ضغط على الحائط أو شريط خفيف ← بعدها: ضغط على الركبة أو مائل ودمبل ← متقدم: ضغط كامل وبنش برس"
],
"w": [
"Take care in the first 6–12 weeks after pectoralis tendon repair or anterior shoulder instability.",
"احذر في أول 6–12 أسبوعاً بعد إصلاح وتر الصدرية أو عدم ثبات الكتف الأمامي."
]
},
{
"s": [
[
"3 sets × 8–12 reps, 2–3 days/week, rest 60–90 s",
"3 مجموعات × 8–12 تكراراً، 2–3 أيام أسبوعياً، راحة 60–90 s"
],
[
"3 sets × 10–12 reps, 2–3 days/week, rest 60 s",
"3 مجموعات × 10–12 تكراراً، 2–3 أيام أسبوعياً، راحة 60 s"
]
],
"t": [
"Hold 20–30 s × 3, 1–2×/day, to mild tension only",
"ثبات 20–30 ثانية × 3، مرة أو مرتين يومياً، حتى شد خفيف فقط"
],
"p": [
"Start: band pull-down → Then: lat pull-down, assisted pull-up → Advanced: bodyweight pull-up",
"البداية: سحب بشريط ← بعدها: سحب علوي وعقلة بمساعدة ← متقدم: عقلة بوزن الجسم"
],
"w": [
"Avoid end-range overhead stretching if the shoulder is unstable or painful at the top.",
"تجنّب الإطالة فوق الرأس في نهاية المدى مع عدم الثبات أو الألم."
]
},
{
"s": [
[
"3 sets × 12–15 reps, 2–3 days/week, rest 60 s",
"3 مجموعات × 12–15 تكراراً، 2–3 أيام أسبوعياً، راحة 60 s"
],
[
"3 sets × 10–12 reps, 2–3 days/week, rest 60 s; below shoulder height",
"3 مجموعات × 10–12 تكراراً، 2–3 أيام أسبوعياً، راحة 60 s؛ تحت مستوى الكتف"
]
],
"t": [
"Hold 30 s × 2–3, 1–2×/day, to mild tension only",
"ثبات 30 ثانية × 2–3، مرة أو مرتين يومياً، حتى شد خفيف فقط"
],
"p": [
"Start: shrug without weight → Then: 3–8 kg dumbbells → Advanced: heavier load, farmer carry",
"البداية: رفع الكتفين بدون وزن ← بعدها: دمبل 3–8 كجم ← متقدم: حمل أثقل ومشي بالأوزان"
],
"w": [
"Avoid upright row above shoulder height if impingement is present; do not force the neck stretch.",
"تجنّب السحب العمودي فوق الكتف مع الاصطدام؛ لا تجبر إطالة الرقبة."
]
},
{
"s": [
[
"3 sets × 10–12 reps, 2–3 days/week, rest 45–60 s; no weight to 1–2 kg",
"3 مجموعات × 10–12 تكراراً، 2–3 أيام أسبوعياً، راحة 45–60 s؛ بدون وزن حتى 1–2 كجم"
],
[
"3 sets × 12–15 reps, 2–3 days/week, rest 60 s",
"3 مجموعات × 12–15 تكراراً، 2–3 أيام أسبوعياً، راحة 60 s"
]
],
"t": [
"Hold 20–30 s × 2, 1–2×/day, to mild tension only",
"ثبات 20–30 ثانية × 2، مرة أو مرتين يومياً، حتى شد خفيف فقط"
],
"p": [
"Start: prone T/Y without weight → Then: 1–2 kg or band → Advanced: single-arm rows, face pulls",
"البداية: T وY منبطحاً بدون وزن ← بعدها: 1–2 كجم أو شريط ← متقدم: سحب بذراع واحدة وface pull"
],
"w": [
"Stop if neck or upper-trapezius takes over (shoulder shrug); keep chin tucked.",
"توقف إن سيطرت الرقبة أو المنحرفة العلوية (رفع الكتف)؛ ابقِ الذقن للداخل."
]
},
{
"s": [
[
"3 sets × 12–15 reps, 2–3 days/week, rest 45 s; hold squeeze 3–5 s",
"3 مجموعات × 12–15 تكراراً، 2–3 أيام أسبوعياً، راحة 45 s؛ ثبات الضم 3–5 ثوانٍ"
],
[
"3 sets × 10–12 reps, 2–3 days/week, rest 45–60 s",
"3 مجموعات × 10–12 تكراراً، 2–3 أيام أسبوعياً، راحة 45–60 s"
]
],
"t": [
"Hold 20–30 s × 2–3, 1–2×/day, to mild tension only",
"ثبات 20–30 ثانية × 2–3، مرة أو مرتين يومياً، حتى شد خفيف فقط"
],
"p": [
"Start: squeezes without load → Then: light band rows → Advanced: heavy band / cable rows",
"البداية: ضم بدون حمل ← بعدها: سحب بشريط خفيف ← متقدم: سحب بشريط أقوى أو كيبل"
],
"w": [
"Avoid over-stretching the interscapular region in the presence of scapular winging or thoracic pain.",
"تجنّب فرط الإطالة بين اللوحين مع بروز اللوح أو ألم الصدر."
]
},
{
"s": [
[
"3 sets × 10–15 reps, 2–3 days/week, rest 45–60 s",
"3 مجموعات × 10–15 تكراراً، 2–3 أيام أسبوعياً، راحة 45–60 s"
],
[
"3 sets × 10–12 reps, 2–3 days/week, rest 60 s",
"3 مجموعات × 10–12 تكراراً، 2–3 أيام أسبوعياً، راحة 60 s"
]
],
"t": [
"Hold 20–30 s × 2–3, 1–2×/day, to mild tension only",
"ثبات 20–30 ثانية × 2–3، مرة أو مرتين يومياً، حتى شد خفيف فقط"
],
"p": [
"Start: wall push-up plus → Then: knee push-up plus → Advanced: full push-up plus, overhead press",
"البداية: ضغط بلس على الحائط ← بعدها: ضغط بلس على الركبة ← متقدم: ضغط بلس كامل وضغط فوق الرأس"
],
"w": [
"In a long-thoracic-nerve palsy begin only after reinnervation signs; avoid overhead loading early.",
"في شلل العصب الصدري الطويل ابدأ بعد ظهور علامات عودة التعصيب؛ تجنّب الأحمال فوق الرأس مبكراً."
]
},
{
"s": [
[
"3 sets × 10–12 reps, 2–3 days/week, rest 60 s",
"3 مجموعات × 10–12 تكراراً، 2–3 أيام أسبوعياً، راحة 60 s"
]
],
"t": [
"Hold 20–30 s × 3, 1–2×/day, to mild tension only; gentle; do not pull the head",
"ثبات 20–30 ثانية × 3، مرة أو مرتين يومياً، حتى شد خفيف فقط؛ بلطف؛ لا تسحب الرأس بقوة"
],
"p": [
"Start: no weight → Then: light dumbbell 2–4 kg → Advanced: moderate load with scapular control",
"البداية: بدون وزن ← بعدها: دمبل خفيف 2–4 كجم ← متقدم: حمل متوسط مع تحكم باللوح"
],
"w": [
"Avoid forceful neck stretching with radicular arm symptoms, dizziness or neck instability.",
"تجنّب الإطالة القوية للرقبة مع أعراض جذرية بالذراع أو دوخة أو عدم ثبات."
]
},
{
"s": [
[
"3 sets × 10 reps, 2–3 days/week, rest 30 s; hold 10 s each",
"3 مجموعات × 10 تكراراً، 2–3 أيام أسبوعياً، راحة 30 s؛ ثبات 10 ثوانٍ لكل مرة"
],
[
"3 × hold 5–10 s, daily; light hand pressure, no movement",
"3 × ثبات 5–10 ثانية، يومياً؛ ضغط يد خفيف بدون حركة"
]
],
"t": [
"Hold 20–30 s × 2, 1–2×/day, to mild tension only; very gentle",
"ثبات 20–30 ثانية × 2، مرة أو مرتين يومياً، حتى شد خفيف فقط؛ بلطف شديد"
],
"p": [
"Start: chin tuck supine → Then: chin tuck with head lift → Advanced: upright chin tuck against band",
"البداية: سحب الذقن مستلقياً ← بعدها: سحب الذقن مع رفع الرأس ← متقدم: سحب الذقن واقفاً ضد شريط"
],
"w": [
"Avoid neck stretching in acute whiplash, suspected instability, vertebral artery symptoms or arm radiculopathy.",
"تجنّب إطالة الرقبة في إصابة السوط الحادة أو الشك بعدم الثبات أو أعراض الشريان الفقري أو اعتلال الجذور."
]
},
{
"s": [
[
"3 sets × 10–15 reps, 2–3 days/week, rest 45 s",
"3 مجموعات × 10–15 تكراراً، 2–3 أيام أسبوعياً، راحة 45 s"
],
[
"3 × hold 20–45 s, 3–4 days/week",
"3 × ثبات 20–45 ثانية، 3–4 أيام أسبوعياً"
]
],
"t": [
"Hold 20–30 s × 2–3, 1–2×/day, to mild tension only; pain-free only",
"ثبات 20–30 ثانية × 2–3، مرة أو مرتين يومياً، حتى شد خفيف فقط؛ بلا ألم فقط"
],
"p": [
"Start: dead-bug, drawing-in → Then: forearm plank, curl-up → Advanced: plank with arm/leg lift, roll-out",
"البداية: ديد باغ وشد البطن ← بعدها: بلانك على الساعدين وكرنش ← متقدم: بلانك مع رفع ذراع/ساق وroll-out"
],
"w": [
"Avoid sit-ups and forced flexion in acute disc pain and after abdominal surgery or with diastasis recti.",
"تجنّب الجلوس من الرقود والثني القسري مع ألم الغضروف الحاد أو بعد جراحة البطن أو انفصال المستقيمتين."
]
},
{
"s": [
[
"3 × hold 20–45 s, 3–4 days/week; each side",
"3 × ثبات 20–45 ثانية، 3–4 أيام أسبوعياً؛ لكل جانب"
],
[
"3 sets × 10–12 reps, 2–3 days/week, rest 45–60 s",
"3 مجموعات × 10–12 تكراراً، 2–3 أيام أسبوعياً، راحة 45–60 s"
]
],
"t": [
"Hold 20–30 s × 2, 1–2×/day, to mild tension only",
"ثبات 20–30 ثانية × 2، مرة أو مرتين يومياً، حتى شد خفيف فقط"
],
"p": [
"Start: side plank from knees → Then: full side plank, Pallof press → Advanced: side plank with leg lift, cable chops",
"البداية: بلانك جانبي من الركبتين ← بعدها: بلانك جانبي كامل وبالوف ← متقدم: بلانك جانبي مع رفع الساق وقطع كيبل"
],
"w": [
"Avoid loaded trunk rotation in acute lumbar pain or recent disc injury.",
"تجنّب لف الجذع بحمل مع الألم القطني الحاد أو إصابة الغضروف الحديثة."
]
},
{
"s": [
[
"3 sets × 8–10 reps, daily days/week; hold 5–10 s, alternate sides",
"3 مجموعات × 8–10 تكراراً، daily أيام أسبوعياً؛ ثبات 5–10 ثوانٍ مع تبديل الجانبين"
],
[
"3 sets × 10–12 reps, 2–3 days/week, rest 45 s",
"3 مجموعات × 10–12 تكراراً، 2–3 أيام أسبوعياً، راحة 45 s"
]
],
"t": [
"Hold 30 s × 2–3, 1–2×/day, to mild tension only; breathe slowly",
"ثبات 30 ثانية × 2–3، مرة أو مرتين يومياً، حتى شد خفيف فقط؛ تنفس ببطء"
],
"p": [
"Start: bird-dog with arms only or legs only → Then: full bird-dog, Superman holds → Advanced: back extension bench, deadlift pattern",
"البداية: بيرد دوغ بالذراعين أو الساقين فقط ← بعدها: بيرد دوغ كامل وثبات السوبرمان ← متقدم: بنش بسط الظهر ونمط الديدلفت"
],
"w": [
"Keep the spine neutral; avoid end-range extension with facet or stenosis pain.",
"حافظ على العمود في وضع محايد؛ تجنّب نهاية البسط مع ألم المفاصل الخلفية أو الضيق."
]
},
{
"s": [
[
"3 × hold 20–45 s, 3–4 days/week; each side",
"3 × ثبات 20–45 ثانية، 3–4 أيام أسبوعياً؛ لكل جانب"
],
[
"3 sets × 10–15 reps, 2–3 days/week, rest 45 s",
"3 مجموعات × 10–15 تكراراً، 2–3 أيام أسبوعياً، راحة 45 s"
]
],
"t": [
"Hold 20–30 s × 2–3, 1–2×/day, to mild tension only",
"ثبات 20–30 ثانية × 2–3، مرة أو مرتين يومياً، حتى شد خفيف فقط"
],
"p": [
"Start: side plank from knees → Then: full side plank → Advanced: side plank with weight / suitcase carry",
"البداية: بلانك جانبي من الركبتين ← بعدها: بلانك جانبي كامل ← متقدم: بلانك جانبي بوزن ومشي بحقيبة"
],
"w": [
"Avoid sharp side-bending stretch when lumbar pain is acute or radiating into the leg.",
"تجنّب الميل الجانبي الحاد مع ألم قطني حاد أو ممتد للساق."
]
},
{
"s": [
[
"3 sets × 10–15 reps, 2–3 days/week, rest 60 s",
"3 مجموعات × 10–15 تكراراً، 2–3 أيام أسبوعياً، راحة 60 s"
],
[
"3 sets × 6–10 reps, 2–3 days/week, rest 90 s",
"3 مجموعات × 6–10 تكراراً، 2–3 أيام أسبوعياً، راحة 90 s"
]
],
"t": [
"Hold 30 s × 2–3, 1–2×/day, to mild tension only",
"ثبات 30 ثانية × 2–3، مرة أو مرتين يومياً، حتى شد خفيف فقط"
],
"p": [
"Start: double-leg bridge → Then: single-leg bridge, hip thrust → Advanced: barbell hip thrust, squat, deadlift",
"البداية: جسر بالساقين ← بعدها: جسر بساق واحدة وهيب ثراست ← متقدم: هيب ثراست بالبار وسكوات وديدلفت"
],
"w": [
"Respect hip precautions after hip replacement (avoid deep flexion/adduction) until cleared by the surgeon.",
"اتبع احتياطات الورك بعد تغيير المفصل (تجنّب الثني العميق والتقريب) حتى يسمح الجراح."
]
},
{
"s": [
[
"3 sets × 12–15 reps, 2–3 days/week, rest 45–60 s",
"3 مجموعات × 12–15 تكراراً، 2–3 أيام أسبوعياً، راحة 45–60 s"
],
[
"3 sets × 10 steps each way reps, 2–3 days/week, rest 60 s",
"3 مجموعات × 10 steps each way تكراراً، 2–3 أيام أسبوعياً، راحة 60 s"
]
],
"t": [
"Hold 30 s × 2–3, 1–2×/day, to mild tension only",
"ثبات 30 ثانية × 2–3، مرة أو مرتين يومياً، حتى شد خفيف فقط"
],
"p": [
"Start: side-lying abduction, clamshell → Then: banded lateral walk, single-leg stance → Advanced: step-down, single-leg squat",
"البداية: تبعيد جانبي وكلام شل ← بعدها: مشي جانبي بشريط ووقوف على ساق ← متقدم: هبوط درجة وسكوات على ساق"
],
"w": [
"Keep the pelvis level; stop if lateral hip pain (greater trochanter) increases.",
"ابقِ الحوض مستوياً؛ توقف إن زاد ألم الجانب الخارجي للورك."
]
},
{
"s": [
[
"3 sets × 12–15 reps, 2–3 days/week, rest 45 s",
"3 مجموعات × 12–15 تكراراً، 2–3 أيام أسبوعياً، راحة 45 s"
]
],
"t": [
"Hold 30 s × 2–3, 1–2×/day, to mild tension only; stop if buttock pain radiates down the leg",
"ثبات 30 ثانية × 2–3، مرة أو مرتين يومياً، حتى شد خفيف فقط؛ توقف إن امتد ألم الإلية للساق"
],
"p": [
"Start: isometric against the wall → Then: seated band rotation → Advanced: side-lying / standing banded rotation",
"البداية: انقباض ثابت ضد الحائط ← بعدها: تدوير جلوساً بشريط ← متقدم: تدوير مستلقياً أو واقفاً بشريط"
],
"w": [
"Avoid deep stretching after hip replacement or labral repair; sciatic symptoms need assessment first.",
"تجنّب الإطالة العميقة بعد تغيير المفصل أو إصلاح الشفا؛ أعراض الوركي تحتاج تقييماً أولاً."
]
},
{
"s": [
[
"3 sets × 10–12 reps, 2–3 days/week, rest 60 s",
"3 مجموعات × 10–12 تكراراً، 2–3 أيام أسبوعياً، راحة 60 s"
],
[
"3 sets × 8–12 reps, 2–3 days/week, rest 60 s",
"3 مجموعات × 8–12 تكراراً، 2–3 أيام أسبوعياً، راحة 60 s"
]
],
"t": [
"Hold 30 s × 3, 1–2×/day, to mild tension only; keep pelvis tilted back",
"ثبات 30 ثانية × 3، مرة أو مرتين يومياً، حتى شد خفيف فقط؛ أبقِ الحوض مائلاً للخلف"
],
"p": [
"Start: supine heel slide / seated march → Then: standing march with band → Advanced: hanging knee raise",
"البداية: انزلاق الكعب مستلقياً أو مشي جلوساً ← بعدها: مشي ثابت بشريط ← متقدم: رفع الركبة معلقاً"
],
"w": [
"Avoid forced hip flexion against resistance in anterior hip pain or after hip-flexor strain.",
"تجنّب ثني الورك بمقاومة مع ألم أمامي أو بعد شد ثانيات الورك."
]
},
{
"s": [
[
"3 sets × 10–12 reps, 2–3 days/week, rest 60 s",
"3 مجموعات × 10–12 تكراراً، 2–3 أيام أسبوعياً، راحة 60 s"
],
[
"3 sets × 10–15 reps, 2–3 days/week, rest 60 s",
"3 مجموعات × 10–15 تكراراً، 2–3 أيام أسبوعياً، راحة 60 s"
]
],
"t": [
"Hold 30 s × 2–3, 1–2×/day, to mild tension only",
"ثبات 30 ثانية × 2–3، مرة أو مرتين يومياً، حتى شد خفيف فقط"
],
"p": [
"Start: quad sets, straight-leg raise, 0–45° mini-squat → Then: leg press, step-up → Advanced: full squat, lunges, single-leg squat",
"البداية: انقباض الرباعية ورفع الساق المستقيمة وسكوات 0–45° ← بعدها: ليج برس وصعود درجة ← متقدم: سكوات كامل ولانج وسكوات بساق"
],
"w": [
"Keep knee-extension arc pain-free; limit 90–45° open-chain loading in patellofemoral pain and follow ACL/meniscus protocols.",
"ابقَ ضمن مدى بلا ألم؛ قلّل التقوية المفتوحة من 90 إلى 45° مع ألم الرضفة، واتبع بروتوكول الرباط الصليبي أو الغضروف."
]
},
{
"s": [
[
"3 sets × 10–12 reps, 2–3 days/week, rest 60 s",
"3 مجموعات × 10–12 تكراراً، 2–3 أيام أسبوعياً، راحة 60 s"
],
[
"3 sets × 8–10 reps, 2–3 days/week, rest 90 s",
"3 مجموعات × 8–10 تكراراً، 2–3 أيام أسبوعياً، راحة 90 s"
]
],
"t": [
"Hold 30 s × 3, 1–2×/day, to mild tension only; knee extended",
"ثبات 30 ثانية × 3، مرة أو مرتين يومياً، حتى شد خفيف فقط؛ الركبة مستقيمة"
],
"p": [
"Start: bridge, light band curl → Then: prone curl with ankle weight, Romanian deadlift → Advanced: Nordic curl, sprint drills",
"البداية: جسر وثني بشريط خفيف ← بعدها: ثني منبطحاً بوزن وRDL ← متقدم: نوردك وتمارين العدو"
],
"w": [
"After a hamstring strain avoid aggressive stretching early; progress eccentric load gradually.",
"بعد شد الأوتار تجنّب الإطالة العنيفة مبكراً؛ زد الحمل اللامركزي تدريجياً."
]
},
{
"s": [
[
"3 sets × 10 reps, 2–3 days/week, rest 45 s; squeeze 5 s each",
"3 مجموعات × 10 تكراراً، 2–3 أيام أسبوعياً، راحة 45 s؛ ضغط 5 ثوانٍ لكل تكرار"
],
[
"3 sets × 10–15 reps, 2–3 days/week, rest 45–60 s",
"3 مجموعات × 10–15 تكراراً، 2–3 أيام أسبوعياً، راحة 45–60 s"
]
],
"t": [
"Hold 30 s × 2–3, 1–2×/day, to mild tension only",
"ثبات 30 ثانية × 2–3، مرة أو مرتين يومياً، حتى شد خفيف فقط"
],
"p": [
"Start: ball squeeze with hips/knees bent → Then: side-lying adduction → Advanced: Copenhagen plank",
"البداية: ضغط كرة والورك والركبة مثنيان ← بعدها: تقريب جانبي مستلقياً ← متقدم: بلانك كوبنهاجن"
],
"w": [
"Avoid sudden or end-range stretching after a groin strain.",
"تجنّب الإطالة المفاجئة أو في نهاية المدى بعد شد الأربية."
]
},
{
"s": [
[
"3 sets × 12–15 reps, 2–3 days/week, rest 45 s",
"3 مجموعات × 12–15 تكراراً، 2–3 أيام أسبوعياً، راحة 45 s"
]
],
"t": [
"Hold 30 s × 2–3, 1–2×/day, to mild tension only; gentle; foam rolling 30–60 s, not on the bony side",
"ثبات 30 ثانية × 2–3، مرة أو مرتين يومياً، حتى شد خفيف فقط؛ بلطف؛ الأسطوانة 30–60 ثانية دون الضغط على العظم"
],
"p": [
"Start: standing abduction without band → Then: with light band → Advanced: banded walks, single-leg work",
"البداية: تبعيد واقفاً بدون شريط ← بعدها: بشريط خفيف ← متقدم: مشي بشريط وتمارين على ساق"
],
"w": [
"Avoid aggressive foam rolling over the lateral thigh if painful or bruised.",
"تجنّب الأسطوانة العنيفة على الفخذ الجانبي عند الألم أو الكدمات."
]
},
{
"s": [
[
"3 sets × 10–12 reps, 2–3 days/week, rest 45 s",
"3 مجموعات × 10–12 تكراراً، 2–3 أيام أسبوعياً، راحة 45 s"
]
],
"t": [
"Hold 30 s × 2–3, 1–2×/day, to mild tension only",
"ثبات 30 ثانية × 2–3، مرة أو مرتين يومياً، حتى شد خفيف فقط"
],
"p": [
"Start: heel slide supine → Then: seated hip flexion + external rotation → Advanced: standing version with band",
"البداية: انزلاق الكعب مستلقياً ← بعدها: ثني وتدوير خارجي جلوساً ← متقدم: واقفاً بشريط"
],
"w": [
"Stop if pain at the anterior-superior iliac spine or medial knee (pes anserinus) increases.",
"توقف إن زاد الألم عند الشوكة الحرقفية الأمامية أو الجانب الداخلي للركبة."
]
},
{
"s": [
[
"3 sets × 12–15 reps, 2–3 days/week, rest 60 s; slow 3 s up / 3 s down",
"3 مجموعات × 12–15 تكراراً، 2–3 أيام أسبوعياً، راحة 60 s؛ 3 ثوانٍ صعود و3 نزول"
],
[
"3 sets × 8–12 reps, 2–3 days/week, rest 60–90 s",
"3 مجموعات × 8–12 تكراراً، 2–3 أيام أسبوعياً، راحة 60–90 s"
]
],
"t": [
"Hold 30 s × 3, 1–2×/day, to mild tension only; straight knee then bent knee",
"ثبات 30 ثانية × 3، مرة أو مرتين يومياً، حتى شد خفيف فقط؛ بركبة مستقيمة ثم مثنية"
],
"p": [
"Start: double-leg raise → Then: single-leg raise on floor → Advanced: single-leg raise on step with weight",
"البداية: رفع بالساقين ← بعدها: رفع على ساق واحدة على الأرض ← متقدم: رفع على درجة بوزن"
],
"w": [
"Avoid aggressive loading/stretching in acute Achilles rupture or tendinopathy flare; follow the staged protocol.",
"تجنّب الأحمال أو الإطالة العنيفة في تمزق أو التهاب وتر أخيل الحاد؛ اتبع البروتوكول المرحلي."
]
},
{
"s": [
[
"3 sets × 15–20 reps, 2–3 days/week, rest 45 s; or walk 10–20 steps on heels",
"3 مجموعات × 15–20 تكراراً، 2–3 أيام أسبوعياً، راحة 45 s؛ أو مشي 10–20 خطوة على الكعبين"
]
],
"t": [
"Hold 20–30 s × 2–3, 1–2×/day, to mild tension only",
"ثبات 20–30 ثانية × 2–3، مرة أو مرتين يومياً، حتى شد خفيف فقط"
],
"p": [
"Start: active dorsiflexion, no resistance → Then: light band → Advanced: heel walking, banded eccentric lowering",
"البداية: ثني ظهري نشط بدون مقاومة ← بعدها: شريط خفيف ← متقدم: مشي على الكعبين ونزول لامركزي بشريط"
],
"w": [
"In foot drop use an AFO for gait safety while strengthening; avoid stretching a paralysed muscle into end range.",
"مع سقوط القدم استخدم جبيرة AFO لأمان المشي أثناء التقوية؛ تجنّب مط العضلة المشلولة لنهاية المدى."
]
},
{
"s": [
[
"3 sets × 12–15 reps, 2–3 days/week, rest 45 s; short-foot hold 5 s",
"3 مجموعات × 12–15 تكراراً، 2–3 أيام أسبوعياً، راحة 45 s؛ ثبات القدم القصيرة 5 ثوانٍ"
]
],
"t": [
"Hold 30 s × 3, 1–2×/day, to mild tension only",
"ثبات 30 ثانية × 3، مرة أو مرتين يومياً، حتى شد خفيف فقط"
],
"p": [
"Start: seated short-foot → Then: standing short-foot, band inversion → Advanced: single-leg heel raise with inversion bias",
"البداية: القدم القصيرة جلوساً ← بعدها: واقفاً وقلب بشريط ← متقدم: رفع كعب على ساق مع ميل للداخل"
],
"w": [
"Avoid overloading in tibialis posterior dysfunction until pain settles; support the arch.",
"تجنّب الحمل الزائد مع قصور الظنبوبية الخلفية حتى يهدأ الألم؛ ادعم القوس."
]
},
{
"s": [
[
"3 sets × 12–15 reps, 2–3 days/week, rest 45 s",
"3 مجموعات × 12–15 تكراراً، 2–3 أيام أسبوعياً، راحة 45 s"
],
[
"3 × hold 30 s, daily; progress surface firm → foam",
"3 × ثبات 30 ثانية، يومياً؛ من سطح ثابت إلى إسفنج"
]
],
"t": [
"Hold 30 s × 2–3, 1–2×/day, to mild tension only; painless range",
"ثبات 30 ثانية × 2–3، مرة أو مرتين يومياً، حتى شد خفيف فقط؛ في مدى بلا ألم"
],
"p": [
"Start: seated band eversion → Then: single-leg stance firm surface → Advanced: foam/wobble board, hopping drills",
"البداية: قلب للخارج بشريط جلوساً ← بعدها: وقوف على ساق على سطح ثابت ← متقدم: إسفنج أو لوح توازن وقفزات"
],
"w": [
"After an acute ankle sprain wait for swelling control and protected weight-bearing before balance loading.",
"بعد التواء الكاحل الحاد انتظر ضبط التورم والتحميل المحمي قبل تمارين التوازن."
]
},
{
"s": [
[
"3 sets × 12–15 reps, 2–3 days/week, rest 45–60 s; 0.5–2 kg",
"3 مجموعات × 12–15 تكراراً، 2–3 أيام أسبوعياً، راحة 45–60 s؛ 0.5–2 كجم"
],
[
"3 sets × 10–12 reps, 2–3 days/week, rest 45–60 s",
"3 مجموعات × 10–12 تكراراً، 2–3 أيام أسبوعياً، راحة 45–60 s"
]
],
"t": [
"Hold 30 s × 3, 1–2×/day, to mild tension only; elbow straight",
"ثبات 30 ثانية × 3، مرة أو مرتين يومياً، حتى شد خفيف فقط؛ المرفق مستقيم"
],
"p": [
"Start: no weight → Then: 1–3 kg → Advanced: eccentric emphasis, grip work",
"البداية: بدون وزن ← بعدها: 1–3 كجم ← متقدم: تركيز لامركزي وتمارين القبضة"
],
"w": [
"Golfer's-elbow flare: keep load pain-free (≤ 3/10) and avoid forceful gripping with the wrist flexed.",
"عند التهاب الكوع الغولف: ابقَ الحمل بلا ألم (≤ 3/10) وتجنّب القبضة القوية مع ثني الرسغ."
]
},
{
"s": [
[
"3 sets × 12–15 reps, 2–3 days/week, rest 45–60 s; 0.5–2 kg",
"3 مجموعات × 12–15 تكراراً، 2–3 أيام أسبوعياً، راحة 45–60 s؛ 0.5–2 كجم"
],
[
"3 sets × 15 reps, daily days/week; slow 3 s lowering; Tyler twist is an alternative",
"3 مجموعات × 15 تكراراً، daily أيام أسبوعياً؛ نزول بطيء 3 ثوانٍ؛ Tyler twist بديل"
]
],
"t": [
"Hold 30 s × 3, 1–2×/day, to mild tension only; elbow straight",
"ثبات 30 ثانية × 3، مرة أو مرتين يومياً، حتى شد خفيف فقط؛ المرفق مستقيم"
],
"p": [
"Start: isometric hold 30–45 s → Then: eccentric with 0.5–1 kg → Advanced: heavier load, grip tasks",
"البداية: ثبات 30–45 ثانية ← بعدها: لامركزي بـ0.5–1 كجم ← متقدم: حمل أثقل وتمارين قبضة"
],
"w": [
"In tennis elbow keep pain ≤ 3/10 during and after; avoid repeated forceful gripping with the wrist extended.",
"في كوع التنس ابقَ الألم ≤ 3/10 أثناء وبعد التمرين؛ تجنّب القبضة القوية المتكررة مع بسط الرسغ."
]
},
{
"s": [
[
"1 sets × 10 reps, daily days/week; hold 10 s each, 10 repetitions",
"1 مجموعات × 10 تكراراً، daily أيام أسبوعياً؛ ثبات 10 ثوانٍ لكل تكرار"
]
],
"t": [
"Hold 20 s × 2, 1–2×/day, to mild tension only; very gentle",
"ثبات 20 ثانية × 2، مرة أو مرتين يومياً، حتى شد خفيف فقط؛ بلطف شديد"
],
"p": [
"Start: supine chin tuck → Then: chin tuck with small head lift → Advanced: sitting/standing chin tuck with band",
"البداية: سحب الذقن مستلقياً ← بعدها: مع رفع بسيط للرأس ← متقدم: سحب الذقن جلوساً أو واقفاً بشريط"
],
"w": [
"Avoid with vertigo, dizziness or neck instability; stop if arm symptoms appear.",
"تجنّب مع الدوار أو عدم ثبات الرقبة؛ توقف إن ظهرت أعراض بالذراع."
]
},
{
"s": [
[
"3 sets × 10 reps, 2–3 days/week, rest 30 s; hold 5 s",
"3 مجموعات × 10 تكراراً، 2–3 أيام أسبوعياً، راحة 30 s؛ ثبات 5 ثوانٍ"
]
],
"t": [
"Hold 20–30 s × 2, 1–2×/day, to mild tension only",
"ثبات 20–30 ثانية × 2، مرة أو مرتين يومياً، حتى شد خفيف فقط"
],
"p": [
"Start: prone on elbows, small lift → Then: prone head lift 5 s → Advanced: with light resistance band",
"البداية: منبطحاً على الكوعين برفع بسيط ← بعدها: رفع الرأس منبطحاً 5 ثوانٍ ← متقدم: بمقاومة شريط خفيفة"
],
"w": [
"Avoid end-range extension with radicular or vertebral-artery symptoms.",
"تجنّب نهاية البسط مع أعراض الجذور أو الشريان الفقري."
]
}
];

/* أ4 part 2: hand, foot, trunk and deep neck muscles (draft - pending physiotherapist review) */
EXERCISES.push(
  [/^Coracobrachialis/, {"s": [["Shoulder flexion with horizontal adduction, light dumbbell", "ثني الكتف مع تقريب أفقي بدمبل خفيف"]], "t": [["Doorway stretch with arm extended behind", "إطالة عند الباب والذراع للخلف"]]}],
  [/^Subclavius/, {"s": [["Scapular depression with band (shoulder depression)", "خفض اللوح بشريط"]], "t": [["Gentle chest-opening stretch with shoulders back", "إطالة لطيفة بفتح الصدر وسحب الكتفين للخلف"]]}],
  [/^Popliteus/, {"s": [["Terminal knee extension with tibial internal rotation", "بسط نهائي للركبة مع تدوير الساق للداخل"], ["Squat with gentle rotation control (partial range)", "سكوات جزئي مع التحكم في التدوير"]], "t": [["Seated calf and posterior-knee stretch, gentle", "إطالة السمانة وخلف الركبة جلوساً بلطف"]]}],
  [/^(Flexor pollicis (longus|brevis)|Abductor pollicis brevis|Opponens pollicis)/, {"s": [["Thumb flexion/opposition against putty or rubber band", "ثني الإبهام وتقابله ضد معجون أو رباط مطاطي"], ["Tip-to-tip pinch, then key and tripod pinch with putty", "قرص طرف بطرف ثم قرصة المفتاح والثلاثية بمعجون"]], "t": [["Thumb web-space stretch (thumb out, gentle pull)", "إطالة ثنية الإبهام بسحب لطيف"]]}],
  [/^Abductor pollicis longus/, {"s": [["Radial deviation with thumb extension, light band", "انحراف كعبري مع بسط الإبهام بشريط خفيف"], ["Hammer radial-deviation raises, forearm neutral", "رفع مطرقة بانحراف كعبري والساعد محايد"]], "t": [["Finkelstein-type gentle stretch (thumb in fist, ulnar deviation)", "إطالة لطيفة على نمط فنكلشتاين"]]}],
  [/^(Lumbricals of hand|Palmar interossei of hand|Dorsal interossei of hand)/, {"s": [["Finger abduction/adduction against rubber band; paper-grip adduction", "تبعيد وتقريب الأصابع ضد رباط مطاطي وإمساك ورقة"], ["Intrinsic-plus position (knuckles bent, fingers straight) with putty", "وضع المفاصل المشطية مثنية والأصابع مستقيمة مع معجون"]], "t": [["Intrinsic stretch: bend knuckles back with fingers curled, then straighten", "إطالة العضلات الداخلية لليد بحركة بسط المفاصل المشطية مع ثني الأصابع"]]}],
  [/^(Abductor digiti minimi of hand|Flexor digiti minimi brevis of hand|Opponens digiti minimi of hand)/, {"s": [["Little-finger abduction against band; opposition to thumb", "تبعيد الخنصر ضد شريط وتقابله مع الإبهام"]], "t": [["Gentle hypothenar stretch (palm flat, press little-finger side)", "إطالة لطيفة لبروز الخنصر"]]}],
  [/^(Abductor hallucis|Flexor hallucis brevis)/, {"s": [["Short-foot exercise with big-toe press-down", "القدم القصيرة مع ضغط الإبهام لأسفل"], ["Toe-yoga: lift the big toe alone, then press only the big toe down", "رفع الإبهام وحده ثم ضغطه وحده لأسفل"]], "t": [["Big-toe extension stretch (pull the toe up, sole of foot flat)", "إطالة بسط الإبهام بسحبه لأعلى"]]}],
  [/^(Flexor digitorum brevis|Abductor digiti minimi of foot|Flexor accessorius|Flexor digiti minimi brevis of foot|Opponens digiti minimi of foot|Lumbricals of foot|Plantar interossei of foot|Dorsal interossei of foot)/, {"s": [["Towel scrunches / toe curls", "لف منشفة بأصابع القدم"], ["Marble pick-up and toe spreading (toe splay)", "التقاط الكرات الصغيرة وتفريق الأصابع"]], "t": [["Toe flexor/extensor stretch: gently bend the toes up and down by hand", "إطالة الأصابع بثنيها لأعلى ولأسفل بلطف"]]}],
  [/^Diaphragm/, {"s": [["Diaphragmatic (belly) breathing, supine then sitting", "التنفس البطني مستلقياً ثم جالساً"], ["Inspiratory muscle training with a device (if prescribed)", "تدريب عضلات الشهيق بجهاز (إن وُصف)"]], "t": [["Gentle thoracic opening: lateral rib-cage stretch in sitting", "إطالة لطيفة لجدار الصدر الجانبي جلوساً"]]}],
  [/^(Pubococcygeus|Puborectalis|Iliococcygeus|Coccygeus|External anal sphincter)/, {"s": [["Pelvic-floor contraction (Kegel): lift and hold, then fully relax", "انقباض قاع الحوض (كيجل): شد وثبات ثم استرخاء كامل"], ["Quick-flick contractions, then contraction during cough/lift", "انقباضات سريعة ثم انقباض أثناء السعال أو الرفع"]], "t": [["Child's pose / happy-baby for pelvic-floor relaxation", "وضعية الطفل أو الطفل السعيد لاسترخاء قاع الحوض"]]}],
  [/^Serratus posterior/, {"s": [["Deep rib-cage breathing with posterior rib expansion (sitting)", "تنفس عميق يوسّع الأضلاع الخلفية جلوساً"]], "t": [["Thoracic extension over a chair back / foam roll", "بسط الصدر فوق ظهر كرسي أو أسطوانة"]]}],
  [/^(Rotators \((thoracic|lumbar)|Interspinales \(interspinales (lumborum|thoracis)\)|Intertransversarii \((lateral|medial) lumbar)/, {"s": [["Cat-camel (segmental spinal mobility)", "القطة والجمل (حركة فقرية متدرجة)"], ["Bird-dog with trunk control", "بيرد دوغ مع التحكم بالجذع"]], "t": [["Seated or side-lying gentle trunk rotation", "دوران جذع لطيف جلوساً أو مستلقياً على الجانب"]]}],
  [/^(Rectus capitis posterior|Obliquus capitis|Rectus capitis lateralis)/, {"s": [["Chin tuck with gentle upper-neck nod (yes-nod)", "سحب الذقن مع إيماءة لطيفة بأعلى الرقبة"], ["Seated head-neck rotation against light hand resistance", "دوران الرأس جلوساً ضد مقاومة يد خفيفة"]], "t": [["Upper-cervical flexion stretch with chin tucked", "إطالة أعلى الرقبة بسحب الذقن"]]}],
  [/^(Rotators \(cervical|Interspinales \(interspinales cervicis|Intertransversarii \((anterior|posterior) cervical)/, {"s": [["Gentle cervical rotation within pain-free range, then isometric rotation", "دوران رقبة لطيف في مدى بلا ألم ثم انقباض ثابت"], ["Lateral flexion isometrics against the hand", "انقباض ثابت للميل الجانبي ضد اليد"]], "t": [["Gentle active cervical range-of-motion (side-bend and rotation)", "حركات رقبة نشطة لطيفة (ميل ودوران)"]]}],
  [/^(External intercostal|Internal intercostal|Innermost intercostal|Levatores costarum|Transversus thoracis)/, {"s": [["Lateral costal (rib-cage) breathing with hands on the sides", "تنفس جانبي للأضلاع واليدان على الجانبين"], ["Segmental breathing with elastic band around the chest", "تنفس مقسّم مع شريط مطاطي حول الصدر"]], "t": [["Side-bend stretch with deep inhalation", "ميل جانبي مع شهيق عميق"]]}],
);
EX_DOSE.push(
{"s": [["3 sets × 12–15 reps, 2–3 days/week, rest 45–60 s", "3 مجموعات × 12–15 تكراراً، 2–3 أيام أسبوعياً، راحة 45–60 s"]], "t": ["Hold 20–30 s × 3, 1–2×/day, to mild tension only", "ثبات 20–30 ثانية × 3، مرة أو مرتين يومياً، حتى شد خفيف فقط"], "p": ["Start: isometric against wall → Then: light band or 1–2 kg → Advanced: cable cross-body flexion", "البداية: انقباض ثابت ضد الحائط ← بعدها: شريط خفيف أو 1–2 كجم ← متقدم: كيبل بثني مع تقريب"], "w": ["Stop if tingling appears in the arm (musculocutaneous nerve runs through it).", "توقف إن ظهر تنميل بالذراع (العصب العضلي الجلدي يخترق العضلة)."]},
{"s": [["2 sets × 10–12 reps, 2–3 days/week, rest 45 s; hold 3–5 s", "2 مجموعات × 10–12 تكراراً، 2–3 أيام أسبوعياً، راحة 45 s؛ ثبات 3–5 ثوانٍ"]], "t": ["Hold 20–30 s × 2, 1–2×/day, to mild tension only", "ثبات 20–30 ثانية × 2، مرة أو مرتين يومياً، حتى شد خفيف فقط"], "p": ["Start: seated shoulder depression → Then: with light band → Advanced: loaded carry, shoulders down", "البداية: خفض الكتف جلوساً ← بعدها: بشريط خفيف ← متقدم: مشي بحمل مع إبقاء الكتفين لأسفل"], "w": ["Avoid forced shoulder-girdle depression with thoracic outlet symptoms (arm tingling, pale hand).", "تجنّب الخفض القسري للحزام الكتفي مع أعراض مخرج الصدر (تنميل أو شحوب اليد)."]},
{"s": [["3 sets × 12–15 reps, 2–3 days/week, rest 45 s", "3 مجموعات × 12–15 تكراراً، 2–3 أيام أسبوعياً، راحة 45 s"], ["3 sets × 10 reps, 2–3 days/week, rest 60 s", "3 مجموعات × 10 تكراراً، 2–3 أيام أسبوعياً، راحة 60 s"]], "t": ["Hold 20–30 s × 2, 1–2×/day, to mild tension only", "ثبات 20–30 ثانية × 2، مرة أو مرتين يومياً، حتى شد خفيف فقط"], "p": ["Start: quad set with slight rotation → Then: mini-squats 0–45° → Advanced: single-leg squat, downhill walking", "البداية: انقباض الرباعية مع تدوير بسيط ← بعدها: سكوات صغير 0–45° ← متقدم: سكوات على ساق ومشي للأسفل"], "w": ["Posterolateral knee injuries need staged loading; avoid deep flexion with rotation early on.", "إصابات الركن الخلفي الخارجي تحتاج تحميلاً مرحلياً؛ تجنّب الثني العميق مع تدوير مبكراً."]},
{"s": [["3 sets × 10–15 reps, daily days/week, rest 30 s", "3 مجموعات × 10–15 تكراراً، daily أيام أسبوعياً، راحة 30 s"], ["3 sets × 10 reps, daily days/week; hold 3–5 s", "3 مجموعات × 10 تكراراً، daily أيام أسبوعياً؛ ثبات 3–5 ثوانٍ"]], "t": ["Hold 20–30 s × 3, 1–2×/day, to mild tension only", "ثبات 20–30 ثانية × 3، مرة أو مرتين يومياً، حتى شد خفيف فقط"], "p": ["Start: soft putty, pain-free pinch → Then: medium putty, tripod pinch → Advanced: firm putty, pinch gauge/grip tasks", "البداية: معجون ناعم وقرص بلا ألم ← بعدها: معجون متوسط وقرصة ثلاثية ← متقدم: معجون قاسٍ وأعمال القبضة"], "w": ["Stop if there is thumb-base pain (CMC arthritis) or night numbness; after median-nerve injury use graded, protected loading.", "توقف مع ألم قاعدة الإبهام (خشونة CMC) أو تنميل ليلي؛ بعد إصابة العصب المتوسط استخدم تحميلاً متدرجاً ومحمياً."]},
{"s": [["3 sets × 12–15 reps, 2–3 days/week, rest 45 s", "3 مجموعات × 12–15 تكراراً، 2–3 أيام أسبوعياً، راحة 45 s"], ["3 sets × 12–15 reps, 2–3 days/week, rest 45 s", "3 مجموعات × 12–15 تكراراً، 2–3 أيام أسبوعياً، راحة 45 s"]], "t": ["Hold 15–20 s × 2–3, 1–2×/day, to mild tension only; stop if sharp pain", "ثبات 15–20 ثانية × 2–3، مرة أو مرتين يومياً، حتى شد خفيف فقط؛ توقف عند الألم الحاد"], "p": ["Start: isometric holds → Then: light band / 0.5 kg hammer → Advanced: 1–2 kg hammer, grip tasks", "البداية: انقباض ثابت ← بعدها: شريط خفيف أو مطرقة 0.5 كجم ← متقدم: مطرقة 1–2 كجم وتمارين القبضة"], "w": ["In De Quervain tenosynovitis avoid repeated thumb-wrist loading while painful and avoid aggressive stretching.", "في التهاب De Quervain تجنّب التحميل المتكرر المؤلم وتجنّب الإطالة العنيفة."]},
{"s": [["3 sets × 10–15 reps, daily days/week, rest 30 s", "3 مجموعات × 10–15 تكراراً، daily أيام أسبوعياً، راحة 30 s"], ["3 sets × 10 reps, daily days/week, rest 30 s", "3 مجموعات × 10 تكراراً، daily أيام أسبوعياً، راحة 30 s"]], "t": ["Hold 20 s × 3, 1–2×/day, to mild tension only", "ثبات 20 ثانية × 3، مرة أو مرتين يومياً، حتى شد خفيف فقط"], "p": ["Start: light rubber band, pain-free → Then: medium band, putty squeeze → Advanced: firm band, functional pinch tasks", "البداية: رباط خفيف بلا ألم ← بعدها: رباط متوسط وضغط معجون ← متقدم: رباط قاسٍ ومهام القبض الوظيفية"], "w": ["After ulnar-nerve injury strengthen only within the available range and prevent claw contracture with night splinting and stretching.", "بعد إصابة العصب الزندي قوِّ ضمن المدى المتاح وامنع تقفّع المخلب بجبيرة ليلية وإطالة."]},
{"s": [["3 sets × 12–15 reps, daily days/week, rest 30 s", "3 مجموعات × 12–15 تكراراً، daily أيام أسبوعياً، راحة 30 s"]], "t": ["Hold 20 s × 2–3, 1–2×/day, to mild tension only", "ثبات 20 ثانية × 2–3، مرة أو مرتين يومياً، حتى شد خفيف فقط"], "p": ["Start: active abduction without resistance → Then: light band → Advanced: putty with opposition grip", "البداية: تبعيد نشط بدون مقاومة ← بعدها: شريط خفيف ← متقدم: معجون مع قبضة التقابل"], "w": ["Avoid pressure on the ulnar side of the palm (Guyon canal) if numbness is present.", "تجنّب الضغط على الجانب الزندي من الكف (قناة غيّون) مع وجود تنميل."]},
{"s": [["3 sets × 10 reps, daily days/week; hold 5 s", "3 مجموعات × 10 تكراراً، daily أيام أسبوعياً؛ ثبات 5 ثوانٍ"], ["3 sets × 10 reps, daily days/week; hold 5 s", "3 مجموعات × 10 تكراراً، daily أيام أسبوعياً؛ ثبات 5 ثوانٍ"]], "t": ["Hold 20–30 s × 3, 1–2×/day, to mild tension only", "ثبات 20–30 ثانية × 3، مرة أو مرتين يومياً، حتى شد خفيف فقط"], "p": ["Start: seated short-foot → Then: standing short-foot, toe yoga → Advanced: single-leg stance, heel raise with big-toe press", "البداية: القدم القصيرة جلوساً ← بعدها: واقفاً مع toe yoga ← متقدم: وقوف على ساق ورفع كعب مع ضغط الإبهام"], "w": ["Stop if big-toe joint pain (hallux rigidus) or cramping increases; support with an orthosis if advised.", "توقف إن زاد ألم مفصل الإبهام أو التقلص؛ استخدم دعامة إن نُصح بها."]},
{"s": [["3 sets × 15–20 reps, daily days/week, rest 30 s", "3 مجموعات × 15–20 تكراراً، daily أيام أسبوعياً، راحة 30 s"], ["3 sets × 10 each side reps, daily days/week, rest 30 s", "3 مجموعات × 10 each side تكراراً، daily أيام أسبوعياً، راحة 30 s"]], "t": ["Hold 20–30 s × 2–3, 1–2×/day, to mild tension only", "ثبات 20–30 ثانية × 2–3، مرة أو مرتين يومياً، حتى شد خفيف فقط"], "p": ["Start: seated towel scrunch → Then: standing, toe splay, marbles → Advanced: towel scrunch with weight on the towel", "البداية: لف المنشفة جلوساً ← بعدها: واقفاً وتفريق الأصابع والكرات ← متقدم: لف المنشفة مع وزن عليها"], "w": ["Stop if plantar foot cramps or sharp forefoot pain occur; reduce volume with plantar fasciopathy flare.", "توقف مع تقلصات باطن القدم أو ألم حاد بمقدمة القدم؛ قلّل الحجم عند التهاب اللفافة الأخمصية."]},
{"s": [["2 sets × 5–10 breaths reps, daily days/week; 3–5 min, 2×/day", "2 مجموعات × 5–10 breaths تكراراً، daily أيام أسبوعياً؛ 3–5 دقائق مرتين يومياً"], ["2 sets × 10–15 reps, daily days/week; 30 breaths/day, load set by clinician", "2 مجموعات × 10–15 تكراراً، daily أيام أسبوعياً؛ 30 نفساً يومياً بحمل يحدده المعالج"]], "t": ["Hold 20–30 s × 2–3, 1–2×/day, to mild tension only", "ثبات 20–30 ثانية × 2–3، مرة أو مرتين يومياً، حتى شد خفيف فقط"], "p": ["Start: supine, hand on belly → Then: sitting/standing, pursed-lip exhale → Advanced: during walking/exercise, inspiratory trainer", "البداية: مستلقياً مع اليد على البطن ← بعدها: جلوساً أو واقفاً مع زفير بشفاه مزمومة ← متقدم: أثناء المشي أو التمرين وجهاز التدريب"], "w": ["Stop with dizziness, chest pain or breathlessness; get medical clearance in cardiac/lung disease or after thoracic/abdominal surgery.", "توقف مع الدوخة أو ألم الصدر أو ضيق النفس؛ يلزم موافقة طبية مع أمراض القلب والرئة أو بعد جراحات الصدر والبطن."]},
{"s": [["3 sets × 10 reps, daily days/week; hold 5–10 s, relax equally long", "3 مجموعات × 10 تكراراً، daily أيام أسبوعياً؛ ثبات 5–10 ثوانٍ واسترخاء بنفس المدة"], ["3 sets × 10 reps, daily days/week", "3 مجموعات × 10 تكراراً، daily أيام أسبوعياً"]], "t": ["Hold 30 s × 3, 1–2×/day, to mild tension only; with slow breathing", "ثبات 30 ثانية × 3، مرة أو مرتين يومياً، حتى شد خفيف فقط؛ مع تنفس بطيء"], "p": ["Start: lying, 3–5 s holds → Then: sitting/standing, 10 s holds → Advanced: during functional tasks, squat with contraction", "البداية: مستلقياً بثبات 3–5 ثوانٍ ← بعدها: جلوساً أو واقفاً بثبات 10 ثوانٍ ← متقدم: أثناء المهام الوظيفية وسكوات مع الانقباض"], "w": ["Do not hold the breath or push down; seek pelvic-floor physiotherapist assessment first if pain, prolapse or over-active (tight) floor.", "لا تحبس النفس ولا تدفع لأسفل؛ يلزم تقييم أخصائي قاع الحوض أولاً عند الألم أو الهبوط أو فرط شد القاع."]},
{"s": [["2 sets × 8–10 breaths reps, daily days/week", "2 مجموعات × 8–10 breaths تكراراً، daily أيام أسبوعياً"]], "t": ["Hold 20–30 s × 2–3, 1–2×/day, to mild tension only", "ثبات 20–30 ثانية × 2–3، مرة أو مرتين يومياً، حتى شد خفيف فقط"], "p": ["Start: sitting breathing, hands on lower ribs → Then: with arms overhead → Advanced: with thoracic mobility drills", "البداية: تنفس جلوساً واليدان على الأضلاع السفلية ← بعدها: مع رفع الذراعين ← متقدم: مع تمارين حركة الصدر"], "w": ["Avoid forced extension with rib or thoracic pain after trauma.", "تجنّب البسط القسري مع ألم الأضلاع أو الصدر بعد الإصابة."]},
{"s": [["2 sets × 10 reps, daily days/week; slow, pain-free range", "2 مجموعات × 10 تكراراً، daily أيام أسبوعياً؛ ببطء وفي مدى بلا ألم"], ["3 sets × 8–10 reps, daily days/week; hold 5 s", "3 مجموعات × 8–10 تكراراً، daily أيام أسبوعياً؛ ثبات 5 ثوانٍ"]], "t": ["Hold 20–30 s × 2, 1–2×/day, to mild tension only", "ثبات 20–30 ثانية × 2، مرة أو مرتين يومياً، حتى شد خفيف فقط"], "p": ["Start: cat-camel on hands and knees → Then: bird-dog → Advanced: bird-dog with band or weight", "البداية: القطة والجمل على اليدين والركبتين ← بعدها: بيرد دوغ ← متقدم: بيرد دوغ بشريط أو وزن"], "w": ["Avoid end-range rotation or flexion in acute disc injury or after spinal fracture/surgery.", "تجنّب نهاية مدى الدوران أو الثني مع إصابة غضروف حادة أو بعد كسر أو جراحة الفقرات."]},
{"s": [["2 sets × 10 reps, daily days/week; hold 5 s", "2 مجموعات × 10 تكراراً، daily أيام أسبوعياً؛ ثبات 5 ثوانٍ"], ["2 sets × 8–10 reps, daily days/week; isometric, hold 5 s", "2 مجموعات × 8–10 تكراراً، daily أيام أسبوعياً؛ انقباض ثابت 5 ثوانٍ"]], "t": ["Hold 20 s × 2, 1–2×/day, to mild tension only", "ثبات 20 ثانية × 2، مرة أو مرتين يومياً، حتى شد خفيف فقط"], "p": ["Start: supine nod → Then: seated nod with feedback → Advanced: nod during arm movement", "البداية: إيماءة مستلقياً ← بعدها: إيماءة جلوساً مع تغذية راجعة ← متقدم: إيماءة أثناء حركة الذراع"], "w": ["Stop with dizziness, headache or visual symptoms; avoid with suspected upper-cervical instability.", "توقف مع الدوخة أو الصداع أو أعراض الرؤية؛ تجنّب مع الشك بعدم ثبات أعلى الرقبة."]},
{"s": [["2 sets × 10 reps, daily days/week; hold 5 s", "2 مجموعات × 10 تكراراً، daily أيام أسبوعياً؛ ثبات 5 ثوانٍ"], ["2 sets × 10 reps, daily days/week; hold 5 s", "2 مجموعات × 10 تكراراً، daily أيام أسبوعياً؛ ثبات 5 ثوانٍ"]], "t": ["Hold 15–20 s × 2, 1–2×/day, to mild tension only", "ثبات 15–20 ثانية × 2، مرة أو مرتين يومياً، حتى شد خفيف فقط"], "p": ["Start: active range only → Then: isometrics → Advanced: light band resistance", "البداية: حركة نشطة فقط ← بعدها: انقباض ثابت ← متقدم: مقاومة شريط خفيفة"], "w": ["Avoid with acute whiplash, radicular arm symptoms or vertebral-artery signs until assessed.", "تجنّب مع السوط الحاد أو أعراض الجذور أو علامات الشريان الفقري حتى التقييم."]},
{"s": [["2 sets × 8–10 breaths reps, daily days/week", "2 مجموعات × 8–10 breaths تكراراً، daily أيام أسبوعياً"], ["2 sets × 8–10 breaths reps, daily days/week", "2 مجموعات × 8–10 breaths تكراراً، daily أيام أسبوعياً"]], "t": ["Hold 20–30 s × 2–3, 1–2×/day, to mild tension only", "ثبات 20–30 ثانية × 2–3، مرة أو مرتين يومياً، حتى شد خفيف فقط"], "p": ["Start: sitting lateral breathing → Then: with band resistance → Advanced: during aerobic walking", "البداية: تنفس جانبي جلوساً ← بعدها: مع مقاومة الشريط ← متقدم: أثناء المشي الهوائي"], "w": ["Stop with chest pain or breathlessness; use caution after rib fracture or thoracic surgery.", "توقف مع ألم الصدر أو ضيق النفس؛ احذر بعد كسر الأضلاع أو جراحة الصدر."]}
);

/* أ4 part 3: face, jaw, hyoid muscles (draft - pending physiotherapist / dentist / swallowing-therapist review) */
EXERCISES.push(
  [/^(Frontalis|Occipitalis|Temporoparietalis)/, {"s": [["Slow brow raise in front of a mirror, both sides equally", "رفع الحاجبين ببطء أمام المرآة بتماثل"]], "t": [["Gentle forehead massage with fingertips, upward strokes", "تدليك لطيف للجبهة بأطراف الأصابع لأعلى"]]}],
  [/^(Orbicularis oculi|Corrugator supercilii|Procerus)/, {"s": [["Gentle eye closure, then slow forceful-as-tolerated closure with hold", "إغلاق العين برفق ثم بقوة متدرجة مع ثبات"], ["Frown and relax (corrugator) in front of a mirror", "تقطيب الحاجبين ثم الاسترخاء أمام المرآة"]], "t": [["Warm compress and gentle massage around the eye", "كمادة دافئة وتدليك لطيف حول العين"]]}],
  [/^(Nasalis|Depressor septi nasi)/, {"s": [["Nostril flare in front of a mirror (sniff-in)", "توسيع فتحتي الأنف أمام المرآة"]], "t": [["Gentle massage along the sides of the nose", "تدليك لطيف على جانبي الأنف"]]}],
  [/^(Zygomaticus|Levator labii superioris|Levator anguli oris|Risorius)/, {"s": [["Slow smile with closed lips, then with teeth, in front of a mirror", "ابتسامة بطيئة بشفاه مغلقة ثم مع الأسنان أمام المرآة"], ["Lip corner lift against light finger resistance", "رفع زاوية الفم ضد مقاومة إصبع خفيفة"]], "t": [["Gentle cheek massage in upward circles", "تدليك لطيف للخد بحركات دائرية لأعلى"]]}],
  [/^(Depressor labii inferioris|Depressor anguli oris|Mentalis|Platysma)/, {"s": [["Lower-lip depression (\"ee\"/\"oo\" shapes), slow", "خفض الشفة السفلى بنطق \"إي\" و\"أو\" ببطء"], ["Chin wrinkle with lower-lip push-up (mentalis)", "تجعيد الذقن ودفع الشفة السفلى لأعلى"]], "t": [["Gentle chin and neck-skin massage", "تدليك لطيف للذقن وجلد الرقبة"]]}],
  [/^(Orbicularis oris|Buccinator)/, {"s": [["Lip seal and pucker/relax (kiss–smile alternation)", "ضم الشفاه وتقبيلها ثم الابتسام بالتبادل"], ["Cheek puff, hold air and move it side to side", "نفخ الخدين وتحريك الهواء يميناً ويساراً"]], "t": [["Gentle massage inside and outside the cheek", "تدليك لطيف للخد من الداخل والخارج"]]}],
  [/^(Masseter|Temporalis|Medial pterygoid)/, {"s": [["Resisted jaw closing (isometric, chin supported with the hand)", "إغلاق الفك بمقاومة ثابتة مع إسناد الذقن باليد"], ["Controlled opening–closing \"goldfish\" with tongue on palate", "فتح وغلق متحكم به مع اللسان على سقف الحلق"]], "t": [["Passive jaw stretch: 2–3 stacked fingers between teeth, hold; heat before", "إطالة الفك بإصبعين أو ثلاثة بين الأسنان؛ حرارة قبلها"]]}],
  [/^Lateral pterygoid/, {"s": [["Resisted jaw protrusion and lateral glide with finger resistance", "دفع الفك للأمام وللجانبين ضد مقاومة إصبع"], ["Controlled opening with the tongue on the palate", "فتح متحكم به مع اللسان على سقف الحلق"]], "t": [["Gentle lateral jaw glides, relaxed", "حركات جانبية لطيفة للفك باسترخاء"]]}],
  [/^(Digastric|Mylohyoid|Geniohyoid|Stylohyoid)/, {"s": [["Resisted jaw opening against the hand (isometric)", "فتح الفك ضد اليد (انقباض ثابت)"], ["Mendelsohn manoeuvre: hold the larynx up at mid-swallow (SLT guided)", "مناورة مندلسون: إبقاء الحنجرة مرتفعة وسط البلع (بتوجيه أخصائي)"]], "t": [["Gentle neck and floor-of-mouth soft-tissue release (clinician guided)", "تحرير لطيف لأنسجة الرقبة وقاع الفم (بتوجيه المعالج)"]]}],
  [/^(Sternohyoid|Omohyoid|Sternothyroid|Thyrohyoid)/, {"s": [["Shaker head-lift (supine, head raised toward the toes, shoulders down)", "تمرين شيكر: رفع الرأس مستلقياً نحو القدمين مع بقاء الكتفين"], ["Effortful swallow / tongue-hold swallow (SLT guided)", "بلع بمجهود أو بلع مع حبس اللسان (بتوجيه أخصائي)"]], "t": [["Gentle anterior-neck soft-tissue stretch, chin slightly up", "إطالة لطيفة لأنسجة الرقبة الأمامية مع رفع الذقن قليلاً"]]}],
);
EX_DOSE.push(
{"s": [["2 sets × 10 reps, daily days/week; 3 sessions/day, small range", "2 مجموعات × 10 تكراراً، daily أيام أسبوعياً؛ 3 مرات يومياً بمدى صغير"]], "t": ["Hold 10–15 s × 2, 1–2×/day, to mild tension only; massage 2–3 min", "ثبات 10–15 ثانية × 2، مرة أو مرتين يومياً، حتى شد خفيف فقط؛ تدليك 2–3 دقائق"], "p": ["Start: assisted by fingers on the weak side → Then: active unassisted raise → Advanced: raise with slight hold 3 s", "البداية: بمساعدة الأصابع على الجانب الضعيف ← بعدها: رفع نشط بدون مساعدة ← متقدم: رفع مع ثبات 3 ثوانٍ"], "w": ["In Bell's palsy keep effort low and movements small and symmetrical (mirror feedback); avoid forceful grimacing, which can increase synkinesis; early massage/exercise timing per the treating physician.", "في شلل بيل ابقِ المجهود خفيفاً والحركات صغيرة ومتماثلة (أمام مرآة)؛ تجنّب التكشير القوي لأنه يزيد الحركات المصاحبة؛ توقيت التمارين حسب الطبيب المعالج."]},
{"s": [["2 sets × 10 reps, daily days/week; hold 2–3 s", "2 مجموعات × 10 تكراراً، daily أيام أسبوعياً؛ ثبات 2–3 ثوانٍ"], ["2 sets × 8–10 reps, daily days/week", "2 مجموعات × 8–10 تكراراً، daily أيام أسبوعياً"]], "t": ["Hold 10 s × 2, 1–2×/day, to mild tension only; massage 2–3 min", "ثبات 10 ثانية × 2، مرة أو مرتين يومياً، حتى شد خفيف فقط؛ تدليك 2–3 دقائق"], "p": ["Start: light closure → Then: closure with hold → Advanced: blinking drills, symmetrical", "البداية: إغلاق خفيف ← بعدها: إغلاق مع ثبات ← متقدم: تمارين الرمش بتماثل"], "w": ["If the eye does not close fully, protect the cornea (lubricating drops, night eye cover) before exercising; urgent review for eye pain or redness.", "إن لم تُغلق العين كلياً احمِ القرنية (قطرة مرطبة وغطاء ليلي) قبل التمارين؛ راجع طبيباً فوراً عند ألم العين أو احمرارها."]},
{"s": [["2 sets × 10 reps, daily days/week", "2 مجموعات × 10 تكراراً، daily أيام أسبوعياً"]], "t": ["Hold 10 s × 2, 1–2×/day, to mild tension only", "ثبات 10 ثانية × 2، مرة أو مرتين يومياً، حتى شد خفيف فقط"], "p": ["Start: small flare → Then: flare with hold 3 s → Advanced: symmetrical flare while smiling", "البداية: توسيع صغير ← بعدها: توسيع مع ثبات 3 ثوانٍ ← متقدم: توسيع متماثل مع الابتسام"], "w": ["In Bell's palsy keep effort low and movements small and symmetrical (mirror feedback); avoid forceful grimacing, which can increase synkinesis; early massage/exercise timing per the treating physician.", "في شلل بيل ابقِ المجهود خفيفاً والحركات صغيرة ومتماثلة (أمام مرآة)؛ تجنّب التكشير القوي لأنه يزيد الحركات المصاحبة؛ توقيت التمارين حسب الطبيب المعالج."]},
{"s": [["2 sets × 10 reps, daily days/week; 3 sessions/day", "2 مجموعات × 10 تكراراً، daily أيام أسبوعياً؛ 3 مرات يومياً"], ["2 sets × 8–10 reps, daily days/week; hold 3 s", "2 مجموعات × 8–10 تكراراً، daily أيام أسبوعياً؛ ثبات 3 ثوانٍ"]], "t": ["Hold 10–15 s × 2, 1–2×/day, to mild tension only; massage 2–3 min", "ثبات 10–15 ثانية × 2، مرة أو مرتين يومياً، حتى شد خفيف فقط؛ تدليك 2–3 دقائق"], "p": ["Start: closed-lip smile, assisted → Then: symmetrical smile unassisted → Advanced: smile with speech tasks", "البداية: ابتسامة بشفاه مغلقة بمساعدة ← بعدها: ابتسامة متماثلة بدون مساعدة ← متقدم: ابتسامة مع مهام الكلام"], "w": ["In Bell's palsy keep effort low and movements small and symmetrical (mirror feedback); avoid forceful grimacing, which can increase synkinesis; early massage/exercise timing per the treating physician.", "في شلل بيل ابقِ المجهود خفيفاً والحركات صغيرة ومتماثلة (أمام مرآة)؛ تجنّب التكشير القوي لأنه يزيد الحركات المصاحبة؛ توقيت التمارين حسب الطبيب المعالج."]},
{"s": [["2 sets × 10 reps, daily days/week", "2 مجموعات × 10 تكراراً، daily أيام أسبوعياً"], ["2 sets × 8–10 reps, daily days/week", "2 مجموعات × 8–10 تكراراً، daily أيام أسبوعياً"]], "t": ["Hold 10 s × 2, 1–2×/day, to mild tension only", "ثبات 10 ثانية × 2، مرة أو مرتين يومياً، حتى شد خفيف فقط"], "p": ["Start: small range → Then: with mirror feedback → Advanced: while speaking", "البداية: مدى صغير ← بعدها: مع مرآة ← متقدم: أثناء الكلام"], "w": ["In Bell's palsy keep effort low and movements small and symmetrical (mirror feedback); avoid forceful grimacing, which can increase synkinesis; early massage/exercise timing per the treating physician.", "في شلل بيل ابقِ المجهود خفيفاً والحركات صغيرة ومتماثلة (أمام مرآة)؛ تجنّب التكشير القوي لأنه يزيد الحركات المصاحبة؛ توقيت التمارين حسب الطبيب المعالج."]},
{"s": [["2 sets × 10 reps, daily days/week; hold 3–5 s", "2 مجموعات × 10 تكراراً، daily أيام أسبوعياً؛ ثبات 3–5 ثوانٍ"], ["2 sets × 10 reps, daily days/week; hold 5 s", "2 مجموعات × 10 تكراراً، daily أيام أسبوعياً؛ ثبات 5 ثوانٍ"]], "t": ["Hold 10–15 s × 2, 1–2×/day, to mild tension only", "ثبات 10–15 ثانية × 2، مرة أو مرتين يومياً، حتى شد خفيف فقط"], "p": ["Start: lip closure with finger support → Then: puff and hold 5 s → Advanced: drinking through a straw, whistling", "البداية: إغلاق الشفاه بدعم إصبع ← بعدها: نفخ وثبات 5 ثوانٍ ← متقدم: الشرب بالشفاط والصفير"], "w": ["Stop if there is leakage of fluids or drooling worsening; check swallowing safety with a speech/swallowing therapist.", "توقف إن زاد تسرب السوائل أو سيلان اللعاب؛ يلزم تقييم أمان البلع مع أخصائي تخاطب وبلع."]},
{"s": [["2 sets × 10 reps, daily days/week; hold 5 s, light force", "2 مجموعات × 10 تكراراً، daily أيام أسبوعياً؛ ثبات 5 ثوانٍ بقوة خفيفة"], ["2 sets × 6–10 reps, daily days/week", "2 مجموعات × 6–10 تكراراً، daily أيام أسبوعياً"]], "t": ["Hold 20–30 s × 3–5, 1–2×/day, to mild tension only; 5×/day", "ثبات 20–30 ثانية × 3–5، مرة أو مرتين يومياً، حتى شد خفيف فقط؛ 5 مرات يومياً"], "p": ["Start: isometric with the hand → Then: controlled opening to pain-free limit → Advanced: gradual increase in opening width (mm)", "البداية: انقباض ثابت باليد ← بعدها: فتح متحكم به لحد بلا ألم ← متقدم: زيادة تدريجية في اتساع الفتح (مم)"], "w": ["Stop with joint locking, clicking with pain or recent jaw fracture/dislocation; avoid chewing hard food during flare; consult the dentist for TMJ disorders.", "توقف مع انغلاق المفصل أو فرقعة مؤلمة أو كسر/خلع حديث بالفك؛ تجنّب المضغ القاسي أثناء النوبة؛ استشر طبيب الأسنان لاضطرابات المفصل الفكي."]},
{"s": [["2 sets × 10 reps, daily days/week; hold 3–5 s", "2 مجموعات × 10 تكراراً، daily أيام أسبوعياً؛ ثبات 3–5 ثوانٍ"], ["2 sets × 6–10 reps, daily days/week", "2 مجموعات × 6–10 تكراراً، daily أيام أسبوعياً"]], "t": ["Hold 20 s × 3, 1–2×/day, to mild tension only; pain-free range", "ثبات 20 ثانية × 3، مرة أو مرتين يومياً، حتى شد خفيف فقط؛ مدى بلا ألم"], "p": ["Start: active glides, no resistance → Then: light finger resistance → Advanced: functional chewing retraining", "البداية: انزلاق نشط بدون مقاومة ← بعدها: مقاومة إصبع خفيفة ← متقدم: إعادة تدريب المضغ الوظيفي"], "w": ["Stop with locking, deviation with pain or acute disc displacement; dentist/maxillofacial review first.", "توقف مع الانغلاق أو انحراف مؤلم أو إزاحة حادة للقرص؛ يلزم تقييم طبيب أسنان أو جراحة فكين أولاً."]},
{"s": [["2 sets × 10 reps, daily days/week; hold 5 s", "2 مجموعات × 10 تكراراً، daily أيام أسبوعياً؛ ثبات 5 ثوانٍ"], ["2 sets × 5–10 reps, daily days/week; only with a swallowing therapist", "2 مجموعات × 5–10 تكراراً، daily أيام أسبوعياً؛ مع أخصائي بلع فقط"]], "t": ["Hold 15–20 s × 2, 1–2×/day, to mild tension only; very gentle", "ثبات 15–20 ثانية × 2، مرة أو مرتين يومياً، حتى شد خفيف فقط؛ بلطف شديد"], "p": ["Start: isometric opening → Then: opening with light resistance → Advanced: swallow-specific drills with therapist", "البداية: فتح ثابت ← بعدها: فتح بمقاومة خفيفة ← متقدم: تدريبات بلع مع الأخصائي"], "w": ["Swallowing exercises need a speech/swallowing therapist assessment first (aspiration risk); stop with choking, coughing or voice change.", "تمارين البلع تحتاج تقييم أخصائي تخاطب وبلع أولاً (خطر الاستنشاق)؛ توقف مع الاختناق أو السعال أو تغيّر الصوت."]},
{"s": [["3 × hold 30 s, daily; plus 30 repetitions of 1-s lifts, per protocol", "3 × ثبات 30 ثانية، يومياً؛ بالإضافة إلى 30 رفعة ثانية واحدة حسب البروتوكول"], ["2 sets × 10 reps, daily days/week; only with a swallowing therapist", "2 مجموعات × 10 تكراراً، daily أيام أسبوعياً؛ مع أخصائي بلع فقط"]], "t": ["Hold 15–20 s × 2, 1–2×/day, to mild tension only", "ثبات 15–20 ثانية × 2، مرة أو مرتين يومياً، حتى شد خفيف فقط"], "p": ["Start: isometric holds 10 s → Then: 30 s holds ×3 → Advanced: adding 30 repetitions", "البداية: ثبات 10 ثوانٍ ← بعدها: ثبات 30 ثانية × 3 ← متقدم: إضافة 30 تكراراً"], "w": ["Avoid the Shaker exercise with neck pain, cervical spine disease, recent neck surgery or vertigo; start with a swallowing therapist and a medical assessment of aspiration risk.", "تجنّب شيكر مع ألم الرقبة أو أمراض الفقرات العنقية أو جراحة حديثة أو الدوار؛ ابدأ مع أخصائي بلع وتقييم طبي لخطر الاستنشاق."]}
);
/* Ligament / capsule / bursa info: [regex on base name, {a: attachments, f: function, j: injury / clinical}] as [en, ar]. Draft - pending expert review. */
window.LIG_INFO = [
  [/^Stylomandibular ligament/, {"a": ["Styloid process → angle and posterior border of the ramus of the mandible", "الناتئ الإبري ← زاوية الفك السفلي وحافته الخلفية"], "f": ["Limits excessive forward movement (protrusion) of the mandible.", "بيحد من تقدم الفك السفلي الزائد."], "j": ["Rarely injured alone; relevant in whiplash/jaw trauma and TMJ restriction.", "نادراً ما يُصاب لوحده؛ مهم في السوط وإصابات الفك وتيبس المفصل الفكي."]}],
  [/^Stylohyoid ligament/, {"a": ["Tip of the styloid process → lesser horn of the hyoid bone", "قمة الناتئ الإبري ← القرن الصغير للعظم اللامي"], "f": ["Suspends the hyoid from the skull base.", "بيعلق العظم اللامي من قاعدة الجمجمة."], "j": ["Calcification (Eagle syndrome) can cause throat and neck pain.", "التكلس (متلازمة إيجل) بيسبب ألم في الحلق والرقبة."]}],
  [/^Sphenomandibular ligament/, {"a": ["Spine of the sphenoid → lingula of the mandible", "شوكة العظم الوتدي ← لسينة الفك السفلي"], "f": ["Passive support of the mandible; a pivot during opening.", "دعم سلبي للفك ومحور أثناء الفتح."], "j": ["Overstretch may follow wide opening or trauma; contributes to TMJ pain.", "ممكن يتمدد مع الفتح الواسع أو الإصابة ويساهم في ألم المفصل الفكي."]}],
  [/^(Temporomandibular joint capsule|Lateral temporomandibular ligament)/, {"a": ["Articular tubercle and zygomatic arch → neck of the mandibular condyle", "الحدبة المفصلية والقوس الوجني ← رقبة لقمة الفك"], "f": ["Stabilises the TMJ and limits posterior displacement and retrusion.", "بيثبت المفصل الفكي وبيمنع الإزاحة للخلف."], "j": ["Capsulitis and hypermobility give pain and clicking; check opening width (mm).", "التهاب المحفظة وفرط الحركة بيسببوا ألم وطقطقة؛ قس اتساع الفتح بالمم."]}],
  [/^Temporomandibular joint disc/, {"a": ["Between the mandibular fossa and the condyle (fibres to the lateral pterygoid)", "بين الحفرة المفصلية واللقمة (ألياف للجناحية الوحشية)"], "f": ["Shock absorption and smooth translation of the condyle.", "امتصاص الصدمات وانزلاق سلس للقمة."], "j": ["Anterior displacement causes clicking or locking; dentist/maxillofacial review.", "الإزاحة الأمامية بتسبب طقطقة أو انغلاق؛ يلزم طبيب أسنان أو فكين."]}],
  [/^Supraspinous ligament/, {"a": ["Tips of spinous processes C7 to the sacrum", "قمم النتوءات الشوكية من C7 للعجز"], "f": ["Resists flexion of the spine.", "بيقاوم ثني العمود."], "j": ["Strain with repeated flexion loads; a common source of midline back pain.", "إجهاد مع أحمال الثني المتكررة ومصدر شائع لألم الضهر الأوسط."]}],
  [/^Interspinous ligaments/, {"a": ["Between adjacent spinous processes", "بين كل نتوءين شوكيين متجاورين"], "f": ["Limits flexion and shear between segments.", "بيحد من الثني والإزاحة بين الفقرات."], "j": ["Injured in flexion trauma; weak with degenerative change.", "بيتأذى مع إصابات الثني ويضعف مع التآكل."]}],
  [/^Anterior longitudinal ligament/, {"a": ["Base of the occiput and anterior tubercle of C1 → anterior sacrum, along the front of the vertebral bodies", "قاعدة القذال وحدبة C1 الأمامية ← العجز الأمامي على السطح الأمامي للأجسام"], "f": ["Resists spinal extension and prevents anterior disc bulge.", "بيقاوم بسط العمود وبيمنع بروز الغضروف للأمام."], "j": ["Torn in hyperextension (whiplash).", "بيتمزق في فرط البسط (السوط)."]}],
  [/^Posterior longitudinal ligament/, {"a": ["Back of the vertebral bodies from C2 (tectorial membrane) → sacrum", "السطح الخلفي للأجسام من C2 (الغشاء السقفي) ← العجز"], "f": ["Resists flexion and limits posterior disc herniation (weakest in the lumbar region).", "بيقاوم الثني وبيحد من انزلاق الغضروف للخلف (وأضعف ما يكون في القطنية)."], "j": ["Posterolateral disc herniation occurs where it is thin.", "الانزلاق الغضروفي الخلفي الجانبي بيحصل عند رقته."]}],
  [/^Nuchal ligament/, {"a": ["External occipital protuberance and spines C1–C7 → fascial sheet of the neck", "الحدبة القذالية الخارجية وشوك C1–C7"], "f": ["Supports the head and resists neck flexion; attachment for trapezius and rhomboids.", "بيدعم الراس وبيقاوم ثني الرقبة؛ ومرتكز للمنحرفة والمعينية."], "j": ["Strain in forward-head posture.", "إجهاد مع وضعية تقدم الراس."]}],
  [/^Ligamenta flava/, {"a": ["Lamina above (anterior surface) → lamina below (upper border)", "الصفيحة العلوية (السطح الأمامي) ← الصفيحة السفلية (الحافة العليا)"], "f": ["Elastic; keeps the spine upright and recoils after flexion.", "مرن؛ بيحافظ على استقامة العمود وبيرجع بعد الثني."], "j": ["Thickening contributes to spinal stenosis.", "السماكة بتساهم في ضيق القناة."]}],
  [/^Radiate ligament of head of rib/, {"a": ["Head of the rib → two vertebral bodies and the disc between them", "رأس الضلع ← جسمين فقريين والغضروف بينهما"], "f": ["Fixes the rib head to the spine.", "بيثبت رأس الضلع بالعمود."], "j": ["Subluxation causes sharp thoracic pain on breathing and twisting.", "الانزلاق الجزئي بيسبب ألم صدر حاد مع التنفس واللف."]}],
  [/^Costotransverse ligament/, {"a": ["Neck of the rib → transverse process of the same vertebra", "رقبة الضلع ← النتوء المستعرض لنفس الفقرة"], "f": ["Stabilises the costotransverse joint.", "بيثبت مفصل الضلع بالنتوء المستعرض."], "j": ["Sprain gives localised thoracic and rib pain.", "التواؤه بيسبب ألم صدري موضعي."]}],
  [/^Thoracolumbar fascia/, {"a": ["Spinous processes and supraspinous ligament → iliac crest; layers enclose erector spinae and quadratus lumborum", "النتوءات الشوكية ← عرف الحرقفة؛ طبقات تحيط بالناصبة الفقارية والمربعة القطنية"], "f": ["Transmits load between the trunk, pelvis and limbs; supports lumbar stability.", "بينقل الحمل بين الجذع والحوض والأطراف ويدعم ثبات القطنية."], "j": ["Involved in non-specific low back pain; myofascial release and core training are used.", "مشارك في ألم الضهر غير المحدد؛ والتحرير اللفافي وتمارين الجذع بتستخدم."]}],
  [/^Sacrococcygeal symphysis/, {"a": ["Apex of the sacrum → base of the coccyx", "قمة العجز ← قاعدة العصعص"], "f": ["Slightly mobile joint of the coccyx.", "مفصل شبه متحرك للعصعص."], "j": ["Coccydynia after a fall or childbirth; avoid prolonged sitting on hard seats.", "ألم العصعص بعد وقعة أو ولادة؛ تجنب الجلوس الطويل على مقاعد صلبة."]}],
  [/^Obturator membrane/, {"a": ["Margins of the obturator foramen", "حواف الثقب السدادي"], "f": ["Closes the obturator foramen and gives attachment to obturator muscles.", "بيسد الثقب السدادي ومرتكز للعضلات السدادية."], "j": ["No common isolated injury.", "لا توجد إصابة معزولة شائعة."]}],
  [/^Sacrotuberous ligament/, {"a": ["Posterior iliac spines and lateral sacrum/coccyx → ischial tuberosity", "الأشواك الحرقفية الخلفية والعجز الجانبي ← الحدبة الإسكية"], "f": ["Resists nutation (forward tilt) of the sacrum and stabilises the sacroiliac joint.", "بيقاوم الميل الأمامي للعجز وبيثبت المفصل العجزي الحرقفي."], "j": ["Hamstring origin blends with it; tension linked to buttock and posterior thigh pain.", "بداية الأوتار الخلفية مندمجة معاه؛ والشد ممكن يسبب ألم الألية والفخذ الخلفي."]}],
  [/^Sacrospinous ligament/, {"a": ["Lateral sacrum and coccyx → ischial spine", "العجز والعصعص الجانبيين ← الشوكة الإسكية"], "f": ["Resists counter-nutation and with the sacrotuberous ligament forms the sciatic foramina.", "بيقاوم الميل الخلفي للعجز ويكوّن مع العجزي الحدبي الثقبتين الوركيتين."], "j": ["Strain adds to sacroiliac and pelvic pain, e.g. in pregnancy.", "إجهاده بيزيد ألم العجزي والحوض مثل الحمل."]}],
  [/^Iliolumbar ligament/, {"a": ["Transverse processes of L4–L5 → iliac crest and sacral ala", "النتوء المستعرض L4–L5 ← عرف الحرقفة وجناح العجز"], "f": ["Stops L5 from sliding forward on the sacrum.", "بيمنع انزلاق L5 للأمام على العجز."], "j": ["Sprain is a source of low back and iliac crest pain.", "التواؤه مصدر لألم أسفل الضهر وعرف الحرقفة."]}],
  [/^Pubic symphysis/, {"a": ["Between the two pubic bodies with a fibrocartilage disc", "بين عظمتي العانة بغضروف ليفي"], "f": ["Rigid joint with slight give; loosens in pregnancy.", "مفصل صلب بمرونة بسيطة ويرتخي مع الحمل."], "j": ["Symphysis pubis dysfunction in pregnancy; osteitis pubis in athletes.", "خلل الارتفاق العاني في الحمل والتهاب العانة عند الرياضيين."]}],
  [/^(Inferior pubic ligament|Superior pubic ligament)/, {"a": ["Bridges the pubic bodies below / above the symphysis", "بيربط جسمي العانة تحت / فوق الارتفاق"], "f": ["Reinforces the pubic symphysis.", "بيقوي الارتفاق العاني."], "j": ["Part of the groin/adductor-pain region in athletes.", "جزء من منطقة ألم الأربية والمقربات عند الرياضيين."]}],
  [/^(Anterior sacro-iliac ligament|Posterior sacro-iliac ligament|Interosseous sacro-iliac ligament)/, {"a": ["Sacrum → ilium (anterior, posterior and interosseous bands)", "العجز ← الحرقفة (حزم أمامية وخلفية وبينية)"], "f": ["The strongest ligaments of the body: transmit load from the spine to the pelvis.", "من أقوى أربطة الجسم: بتنقل الحمل من العمود للحوض."], "j": ["Sacroiliac joint pain: provocation tests (distraction, thigh thrust, Gaenslen), stabilisation exercises.", "ألم المفصل العجزي الحرقفي: اختبارات الإثارة (التباعد والدفع والجينزلين) وتمارين التثبيت."]}],
  [/^Iliofemoral ligament/, {"a": ["Anterior inferior iliac spine → intertrochanteric line (Y-shaped)", "الشوكة الحرقفية الأمامية السفلية ← الخط بين المدورين (على شكل Y)"], "f": ["The strongest hip ligament: resists hip extension and external rotation, holds the pelvis in standing.", "أقوى أربطة الورك: بيقاوم البسط والتدوير الخارجي وبيثبت الحوض في الوقوف."], "j": ["Overstretched in dancers/gymnasts; tight after immobilisation, limiting extension.", "يتمدد عند الراقصين وبيشد بعد التثبيت ويحد من البسط."]}],
  [/^Pubofemoral ligament/, {"a": ["Superior pubic ramus → neck of the femur (merging with the capsule)", "الفرع العاني العلوي ← رقبة الفخذ"], "f": ["Resists excessive abduction and extension.", "بيقاوم فرط التبعيد والبسط."], "j": ["Strain with forced abduction; restricts abduction when tight.", "إجهاد مع التبعيد القسري ويحد من التبعيد إن شد."]}],
  [/^Ischiofemoral ligament/, {"a": ["Ischium behind the acetabulum → greater trochanter", "الإسك خلف الحق ← المدور الكبير"], "f": ["Resists hip internal rotation and extension.", "بيقاوم التدوير الداخلي والبسط."], "j": ["Stiffens the posterior capsule in hip OA.", "بيشد المحفظة الخلفية في خشونة الورك."]}],
  [/^Transverse acetabular ligament/, {"a": ["Bridges the acetabular notch", "بيعبر شق الحق"], "f": ["Completes the acetabular ring and anchors the labrum.", "بيكمل حلقة الحق ويثبت الشفا."], "j": ["Labral tears are linked to impingement and hip pain with clicking.", "تمزقات الشفا مرتبطة بالاصطدام وألم الورك مع طقطقة."]}],
  [/^Acetabular labrum/, {"a": ["Fibrocartilage rim around the acetabulum", "حافة غضروفية ليفية حول الحق"], "f": ["Deepens the socket, seals the joint and distributes load.", "بيعمق التجويف وبيغلق المفصل وبيوزع الحمل."], "j": ["Tears: groin pain, clicking, catching; common in FAI and dysplasia.", "التمزق: ألم أربية وطقطقة وتعليق؛ شائع مع الاصطدام وخلل التنسج."]}],
  [/^Hip joint capsule/, {"a": ["Rim of the acetabulum → intertrochanteric line (front) and neck of the femur (back)", "حافة الحق ← الخط بين المدورين أماماً ورقبة الفخذ خلفاً"], "f": ["Encloses the joint and, with the ligaments, limits extreme movement.", "بيحيط بالمفصل ومع الأربطة بيحد من الحركات القصوى."], "j": ["Capsular pattern in OA: loss of internal rotation, then flexion and abduction.", "النمط المحفظي في الخشونة: فقد التدوير الداخلي ثم الثني والتبعيد."]}],
  [/^Ligament of head of femur/, {"a": ["Fovea of the femoral head → acetabular notch", "الحفرة المركزية لرأس الفخذ ← شق الحق"], "f": ["Carries a small artery to the femoral head; minor stability.", "بيحمل شريان صغير لرأس الفخذ وثبات بسيط."], "j": ["Tears in dislocations/microinstability; vascular importance in children.", "يتمزق مع الخلع وعدم الثبات الدقيق؛ مهم وعائياً عند الأطفال."]}],
  [/^(Subcutaneous trochanteric bursa|Trochanteric bursa)/, {"a": ["Fluid-filled sac over the greater trochanter (beneath skin / gluteus medius / gluteus maximus)", "كيس سائل فوق المدور الكبير (تحت الجلد / الألية المتوسطة / الكبرى)"], "f": ["Reduces friction between the tendon/skin and bone.", "بيقلل الاحتكاك بين الوتر أو الجلد والعظم."], "j": ["Bursitis/gluteal tendinopathy: lateral hip pain, worse lying on that side; avoid compression.", "التهاب الجراب أو اعتلال وتر الألية: ألم جانبي أسوأ بالنوم على الجنب؛ تجنب الضغط."]}],
  [/^Coraco-acromial ligament/, {"a": ["Coracoid process → acromion", "الناتئ الغرابي ← الأخرم"], "f": ["Forms the roof of the shoulder with the acromion (coraco-acromial arch).", "بيكوّن سقف الكتف مع الأخرم."], "j": ["Subacromial impingement under the arch; may be resected in surgery.", "اصطدام تحت الأخرم تحت القوس؛ وممكن يُقص في الجراحة."]}],
  [/^(Superior transverse scapular ligament|Inferior transverse scapular ligament)/, {"a": ["Across the scapular notch / spinoglenoid notch", "فوق الشق الكتفي / شق الشوكة الحقانية"], "f": ["The suprascapular nerve passes under the superior ligament (artery over it).", "العصب فوق اللوح بيمر تحت الرباط العلوي."], "j": ["Entrapment: weakness and wasting of supraspinatus/infraspinatus; common in overhead athletes.", "الانحباس: ضعف وضمور الشوكية العلوية والسفلية؛ شائع عند رياضيي الرمي."]}],
  [/^(Acromioclavicular joint capsule|Acromioclavicular ligament)/, {"a": ["Acromion ↔ lateral end of the clavicle", "الأخرم ↔ الطرف الوحشي للترقوة"], "f": ["Controls horizontal stability of the AC joint.", "بيتحكم بالثبات الأفقي للمفصل الأخرمي الترقوي."], "j": ["AC sprain after a fall onto the shoulder (Rockwood grades I–VI).", "التواء بعد وقعة على الكتف (درجات روكوود I–VI)."]}],
  [/^Acromioclavicular joint disc/, {"a": ["Fibrocartilage disc inside the AC joint", "قرص غضروفي داخل المفصل"], "f": ["Shock absorption.", "امتصاص الصدمات."], "j": ["Degenerates early; AC osteoarthritis with a painful arc at the end of elevation.", "يتآكل بدري؛ خشونة المفصل مع ألم في آخر الرفع."]}],
  [/^(Trapezoid ligament|Conoid ligament)/, {"a": ["Coracoid process → inferior surface of the clavicle (trapezoid lateral, conoid medial)", "الناتئ الغرابي ← السطح السفلي للترقوة"], "f": ["Coracoclavicular ligaments: vertical stability of the clavicle; suspend the scapula.", "الأربطة الغرابية الترقوية: ثبات رأسي للترقوة وتعلق اللوح."], "j": ["Torn in AC separation grade III+ (high clavicle, piano-key sign).", "تتمزق في انفصال الأخرمي الترقوي درجة III فأكثر (ترقوة مرتفعة وعلامة البيانو)."]}],
  [/^(Sternoclavicular joint capsule|Anterior sternoclavicular ligament|Posterior sternoclavicular ligament)/, {"a": ["Medial clavicle ↔ manubrium and first costal cartilage", "الترقوة الإنسية ↔ مقبض القص والغضروف الضلعي الأول"], "f": ["Stabilise the only bony link between the arm and the trunk.", "بيثبتوا الصلة العظمية الوحيدة بين الذراع والجذع."], "j": ["Posterior dislocation is an emergency (airway/vessels).", "الخلع الخلفي طوارئ (مجرى الهواء والأوعية)."]}],
  [/^Sternoclavicular joint disc/, {"a": ["Fibrocartilage disc in the SC joint", "قرص غضروفي في المفصل القصي الترقوي"], "f": ["Absorbs forces transmitted along the clavicle.", "بيمتص القوى المنقولة عبر الترقوة."], "j": ["Degenerative change gives pain with arm elevation.", "التآكل بيسبب ألم مع رفع الذراع."]}],
  [/^Costoclavicular ligament/, {"a": ["First rib and costal cartilage → inferior clavicle", "الضلع الأول وغضروفه ← الترقوة السفلية"], "f": ["Limits elevation of the clavicle; the strongest SC ligament.", "بيحد من ارتفاع الترقوة وأقوى أربطة المفصل."], "j": ["Narrowing of the costoclavicular space can compress the neurovascular bundle (thoracic outlet).", "ضيق الحيز ممكن يضغط الحزمة العصبية الوعائية (مخرج الصدر)."]}],
  [/^Interclavicular ligament/, {"a": ["Between the sternal ends of the clavicles over the jugular notch", "بين طرفي الترقوتين فوق الشق الوداجي"], "f": ["Prevents downward sag of the shoulder girdle.", "بيمنع هبوط الحزام الكتفي."], "j": ["Minor clinical importance.", "أهمية إكلينيكية صغيرة."]}],
  [/^Superior glenohumeral ligament/, {"a": ["Supraglenoid tubercle → humerus near the lesser tuberosity", "الحدبة فوق الحقانية ← قرب الحدبة الصغرى"], "f": ["Resists inferior translation with the arm at the side.", "بيقاوم الإزاحة السفلية والذراع بجنب الجسم."], "j": ["Sulcus sign when lax (multidirectional instability).", "علامة الأخدود عند الارتخاء (عدم ثبات متعدد)."]}],
  [/^Middle glenohumeral ligament/, {"a": ["Anterior glenoid → lesser tuberosity", "الحقانية الأمامية ← الحدبة الصغرى"], "f": ["Limits anterior translation and external rotation at 45° abduction.", "بيحد من الإزاحة الأمامية والتدوير الخارجي عند 45°."], "j": ["Often absent or thin; adds to anterior instability.", "كتير بيكون رفيع أو غايب ويزيد عدم الثبات الأمامي."]}],
  [/^Inferior glenohumeral ligament/, {"a": ["Glenoid labrum (anterior, posterior bands) → surgical neck of the humerus (hammock)", "الشفا الحقاني ← عنق العضد الجراحي (أرجوحة)"], "f": ["Main static restraint to anterior dislocation at 90° abduction + external rotation.", "المقيد الثابت الرئيسي للخلع الأمامي في تبعيد 90° وتدوير خارجي."], "j": ["Bankart lesion in anterior dislocation; tests: apprehension, relocation.", "آفة بانكارت في الخلع الأمامي؛ اختبارات: التخوف وإعادة التموضع."]}],
  [/^Glenohumeral joint capsule/, {"a": ["Glenoid rim → anatomical neck of the humerus", "حافة الحقانية ← العنق التشريحي للعضد"], "f": ["Loose capsule allows the largest range of motion in the body.", "محفظة مرنة بتسمح بأكبر مدى حركة بالجسم."], "j": ["Adhesive capsulitis: capsular pattern with loss of external rotation first.", "الكتف المتجمد: نمط محفظي يبدأ بفقد التدوير الخارجي."]}],
  [/^Coracohumeral ligament/, {"a": ["Base of the coracoid process → greater and lesser tuberosities", "قاعدة الناتئ الغرابي ← الحدبتين الكبرى والصغرى"], "f": ["Suspends the humeral head and limits external rotation and inferior translation.", "بيعلق رأس العضد ويحد من التدوير الخارجي والإزاحة السفلية."], "j": ["Thickened and contracted in frozen shoulder (rotator interval).", "بيسمك وينكمش في الكتف المتجمد (الفاصل الدوار)."]}],
  [/^Transverse humeral ligament/, {"a": ["Across the bicipital groove between the tuberosities", "فوق الأخدود ذو الرأسين بين الحدبتين"], "f": ["Holds the long head of biceps in its groove.", "بيثبت الرأس الطويل لذات الرأسين في الأخدود."], "j": ["Failure allows biceps tendon subluxation with a painful click.", "فشله بيسمح بانزلاق الوتر مع طقة مؤلمة."]}],
  [/^Tendon sheath of long head of biceps/, {"a": ["Synovial sheath around the tendon in the bicipital groove", "غمد زلالي حول الوتر في الأخدود"], "f": ["Reduces friction as the tendon glides.", "بيقلل الاحتكاك أثناء انزلاق الوتر."], "j": ["Bicipital tendinitis: anterior shoulder pain; Speed's and Yergason's tests.", "التهاب الوتر: ألم أمامي بالكتف؛ اختبارا سبيد وييرجاسون."]}],
  [/^Glenoid labrum/, {"a": ["Fibrocartilage rim of the glenoid", "حافة غضروفية ليفية للحقانية"], "f": ["Deepens the socket by ~50% and anchors the capsule and the biceps tendon.", "بيعمق التجويف بحوالي 50% ويثبت المحفظة ووتر ذات الرأسين."], "j": ["SLAP and Bankart lesions: O'Brien and apprehension tests.", "آفات SLAP وبانكارت: اختبار أوبراين والتخوف."]}],
  [/^Elbow joint capsule/, {"a": ["Humerus above the epicondyles and fossae → coronoid process and annular ligament", "العضد فوق اللقمتين والحفر ← الناتئ التاجي والرباط الحلقي"], "f": ["Encloses the elbow joint.", "بيحيط بمفصل الكوع."], "j": ["Stiffens quickly after injury (loss of extension first); early gentle motion helps.", "بيتيبس بسرعة بعد الإصابة (فقد البسط أولاً)؛ والحركة اللطيفة المبكرة بتفيد."]}],
  [/^Radial collateral ligament \(elbow\)/, {"a": ["Lateral epicondyle → annular ligament and ulna (supinator crest)", "اللقمة الوحشية ← الرباط الحلقي والزند"], "f": ["Resists varus stress and supports the radial head.", "بيقاوم الإجهاد الأفحج وبيدعم رأس الكعبرة."], "j": ["Injury in dislocation → posterolateral rotatory instability.", "إصابته مع الخلع تسبب عدم ثبات دوراني خلفي وحشي."]}],
  [/^Ulnar collateral ligament \(elbow\)/, {"a": ["Medial epicondyle → coronoid process and olecranon (anterior band is key)", "اللقمة الإنسية ← الناتئ التاجي والمرفق (الحزمة الأمامية الأهم)"], "f": ["Main restraint to valgus stress.", "المقيد الرئيسي للإجهاد الأروح."], "j": ["Pitcher's elbow (throwing): valgus stress and moving valgus tests.", "كوع الرماة: اختبارات الإجهاد الأروح والمتحرك."]}],
  [/^Annular ligament of radius/, {"a": ["Anterior and posterior margins of the radial notch of the ulna, encircles the radial head", "حافتا الشق الكعبري للزند وبيطوق رأس الكعبرة"], "f": ["Holds the radial head against the ulna during pronation/supination.", "بيثبت رأس الكعبرة على الزند أثناء الكب والتسطيح."], "j": ["Nursemaid's elbow in young children (pulled elbow).", "كوع الحاضنة عند الأطفال (شد الذراع)."]}],
  [/^Triangular fibrocartilage/, {"a": ["Ulnar side of the radius → base of the ulnar styloid", "الجانب الزندي للكعبرة ← قاعدة الناتئ الإبري الزندي"], "f": ["Stabilises the distal radio-ulnar joint and cushions the ulnar wrist.", "بيثبت المفصل الكعبري الزندي السفلي وبيخفف عن الجانب الزندي."], "j": ["TFCC tear: ulnar-sided wrist pain with rotation/weight-bearing; ulnar-deviation compression test.", "تمزق TFCC: ألم زندي بالرسغ مع الدوران والتحميل؛ اختبار انحراف زندي وضغط."]}],
  [/^Wrist \(radiocarpal\) joint capsule/, {"a": ["Distal radius and ulna → proximal carpal row", "الكعبرة والزند السفليين ← الصف القريب للرسغ"], "f": ["Encloses the radiocarpal joint.", "بيحيط بالمفصل الكعبري الرسغي."], "j": ["Stiff after distal radius fracture; early mobilisation matters.", "بيتيبس بعد كسر الكعبرة السفلية؛ والتحريك المبكر مهم."]}],
  [/^Dorsal radiocarpal ligament/, {"a": ["Distal radius (dorsal) → scaphoid, lunate, triquetrum", "الكعبرة السفلية ظهرياً ← الزورقي والهلالي والمثلثي"], "f": ["Restrains wrist flexion and supports the carpus.", "بيقاوم ثني الرسغ وبيدعم الرسغ."], "j": ["Sprain after a fall on the flexed wrist.", "التواء بعد وقعة على رسغ مثني."]}],
  [/^(Ulnar collateral ligament \(wrist\)|Radial collateral ligament \(wrist\))/, {"a": ["Ulnar / radial styloid process → triquetrum and pisiform / scaphoid and trapezium", "الناتئ الإبري الزندي / الكعبري ← المثلثي والبسلي / الزورقي والمجسم"], "f": ["Resist side-to-side wrist deviation.", "بيقاوموا الانحراف الجانبي للرسغ."], "j": ["Sprain with forced deviation; sport and fall injuries.", "التواء مع الانحراف القسري؛ إصابات الرياضة والوقوع."]}],
  [/^Radiate carpal ligament/, {"a": ["Capitate → neighbouring carpal bones (palmar)", "الرأسي ← عظام الرسغ المجاورة (راحياً)"], "f": ["Holds the carpal bones together on the palmar side.", "بيجمع عظام الرسغ من ناحية الكف."], "j": ["Part of carpal instability patterns.", "جزء من أنماط عدم ثبات الرسغ."]}],
  [/^Interosseous membrane of forearm/, {"a": ["Interosseous border of the radius → interosseous border of the ulna", "الحافة البينية للكعبرة ← الحافة البينية للزند"], "f": ["Transmits load from the radius to the ulna and gives muscle attachment.", "بينقل الحمل من الكعبرة للزند ومرتكز للعضلات."], "j": ["Injured in Essex-Lopresti injury (radial head fracture + DRUJ).", "يتأذى في إصابة إسكس لوبريستي."]}],
  [/^Extensor retinaculum of wrist/, {"a": ["Radius and ulna / carpals (dorsal band over the extensor tendons)", "حزمة ظهرية فوق أوتار الباسطات على الرسغ"], "f": ["Holds the extensor tendons close to the wrist (6 compartments).", "بتثبت أوتار الباسطات (6 حيزات)."], "j": ["De Quervain (1st compartment) and intersection syndrome.", "التهاب دي كيرفان (الحيز الأول) ومتلازمة التقاطع."]}],
  [/^Palmar aponeurosis/, {"a": ["Palmaris longus tendon and flexor retinaculum → fibrous sheaths of fingers", "وتر الراحية الطويلة وحزمة الثانيات ← أغماد الأصابع"], "f": ["Protects the palm and improves grip.", "بيحمي الكف وبيحسن القبضة."], "j": ["Dupuytren's contracture: nodules and fingers fixed in flexion.", "تقفع دوبويترن: عقد وأصابع متيبسة في الثني."]}],
  [/^(Subacromial bursa|Subdeltoid bursa)/, {"a": ["Sac between the deltoid/acromion and the supraspinatus tendon", "كيس بين الدالية والأخرم ووتر الشوكية العلوية"], "f": ["Lets the cuff glide beneath the acromion.", "بيسمح للكفة بالانزلاق تحت الأخرم."], "j": ["Subacromial pain syndrome: painful arc 60–120°; Neer and Hawkins tests.", "ألم تحت الأخرم: قوس مؤلم 60–120°؛ اختبارا نير وهوكينز."]}],
  [/^Bursa of triceps tendon/, {"a": ["Sac near the triceps insertion on the olecranon", "كيس قرب مرتكز الثلاثية على المرفق"], "f": ["Reduces friction on the tendon.", "بيقلل الاحتكاك على الوتر."], "j": ["Olecranon bursitis (student's elbow): swelling over the point of the elbow.", "التهاب جراب المرفق: ورم فوق نقطة الكوع."]}],
  [/^Bicipitoradial bursa/, {"a": ["Between the biceps tendon and the radial tuberosity", "بين وتر ذات الرأسين وحدبة الكعبرة"], "f": ["Reduces friction during pronation.", "بيقلل الاحتكاك أثناء الكب."], "j": ["Cubital bursitis: pain in front of the elbow with resisted supination.", "التهاب الجراب: ألم أمام الكوع مع التسطيح بمقاومة."]}],
  [/^Bursa of infraspinatus/, {"a": ["Sac under the infraspinatus tendon", "كيس تحت وتر الشوكية السفلية"], "f": ["Reduces friction against the scapula/capsule.", "بيقلل الاحتكاك مع اللوح والمحفظة."], "j": ["Posterior shoulder pain with overhead activity.", "ألم خلفي بالكتف مع الأنشطة فوق الرأس."]}],
  [/^Anterior tibiofibular ligament|^Posterior tibiofibular ligament/, {"a": ["Anterior/posterior margins of the distal fibula → tibia", "الحافتان الأمامية والخلفية للشظية السفلية ← الظنبوب"], "f": ["Syndesmosis: holds the ankle mortise together.", "الارتفاق: بيثبت تجويف الكاحل."], "j": ["High (syndesmotic) ankle sprain: squeeze and external-rotation tests; longer recovery.", "التواء الكاحل العالي: اختبارا الضغط والتدوير الخارجي؛ والتعافي أطول."]}],
  [/^Medial meniscus/, {"a": ["C-shaped fibrocartilage on the medial tibial plateau; attached to the MCL and joint capsule", "غضروف هلالي على الهضبة الظنبوبية الإنسية ومتصل بالرباط الجانبي الإنسي"], "f": ["Shock absorption, load distribution and secondary stability.", "امتصاص الصدمات وتوزيع الحمل وثبات ثانوي."], "j": ["Torn more often than the lateral (less mobile): McMurray, Thessaly.", "يتمزق أكتر من الوحشي (أقل حركة): ماكموراي وثيسالي."]}],
  [/^Lateral meniscus/, {"a": ["Nearly circular fibrocartilage on the lateral tibial plateau; mobile", "غضروف شبه دائري على الهضبة الوحشية ومتحرك"], "f": ["Shock absorption and load distribution.", "امتصاص الصدمات وتوزيع الحمل."], "j": ["Tears with rotation injuries; discoid lateral meniscus in some young patients.", "يتمزق مع إصابات اللف؛ وفي بعض الشباب يكون قرصياً."]}],
  [/^Medial collateral ligament/, {"a": ["Medial femoral epicondyle → medial tibia (superficial) and medial meniscus (deep)", "اللقمة الفخذية الإنسية ← الظنبوب الإنسي (سطحي) والغضروف الإنسي (عميق)"], "f": ["Resists valgus stress and external rotation.", "بيقاوم الإجهاد الأروح والتدوير الخارجي."], "j": ["Commonest knee ligament injury; valgus stress at 0° and 30°; usually heals without surgery.", "أكثر أربطة الركبة إصابة؛ اختبار الأروح عند 0° و30°؛ غالباً بيلتئم من غير جراحة."]}],
  [/^Knee joint capsule/, {"a": ["Margins of the femoral and tibial condyles and patella", "حواف اللقمتين الفخذية والظنبوبية والرضفة"], "f": ["Encloses the knee and its synovial cavity.", "بيحيط بالركبة وتجويفها الزلالي."], "j": ["Effusion shows as swelling; capsular pattern: flexion lost more than extension.", "الانصباب كورم؛ النمط المحفظي: فقد الثني أكتر من البسط."]}],
  [/^Transverse ligament of knee/, {"a": ["Anterior horns of the medial and lateral menisci", "القرنان الأماميان للغضروفين"], "f": ["Connects the menisci and keeps them together during movement.", "بيربط الغضروفين ويثبتهما أثناء الحركة."], "j": ["May be sprained with meniscal injury.", "ممكن يتأذى مع إصابة الغضروف."]}],
  [/^Posterior cruciate ligament/, {"a": ["Medial femoral condyle (lateral surface) → posterior intercondylar area of the tibia", "اللقمة الفخذية الإنسية ← المنطقة الخلفية بين لقمتي الظنبوب"], "f": ["Resists posterior translation of the tibia (the strongest knee ligament).", "بيقاوم إزاحة الظنبوب للخلف (أقوى أربطة الركبة)."], "j": ["Dashboard injury / fall on a bent knee: posterior drawer, posterior sag.", "إصابة التابلوه أو وقعة على ركبة مثنية: السحب الخلفي وهبوط خلفي."]}],
  [/^Anterior cruciate ligament/, {"a": ["Lateral femoral condyle (medial surface) → anterior intercondylar area of the tibia", "اللقمة الفخذية الوحشية ← المنطقة الأمامية بين لقمتي الظنبوب"], "f": ["Resists anterior translation and rotation of the tibia.", "بيقاوم الإزاحة الأمامية والدوران للظنبوب."], "j": ["Non-contact pivot injury: Lachman, anterior drawer, pivot shift; hamstring-strengthening in rehab.", "إصابة لف بدون احتكاك: لاكمان وسحب أمامي وبيفوت شيفت؛ وتقوية الأوتار في التأهيل."]}],
  [/^Lateral collateral ligament \(fibular\)/, {"a": ["Lateral femoral epicondyle → head of the fibula", "اللقمة الفخذية الوحشية ← رأس الشظية"], "f": ["Resists varus stress.", "بيقاوم الإجهاد الأفحج."], "j": ["Rare isolated injury; posterolateral corner injuries need careful assessment.", "نادر إصابته لوحده؛ وإصابات الركن الخلفي الوحشي تحتاج تقييم دقيق."]}],
  [/^(Oblique popliteal ligament|Arcuate popliteal ligament|Popliteofibular ligament)/, {"a": ["Posterior capsule / popliteus tendon → fibula and femur", "المحفظة الخلفية ووتر المأبضية ← الشظية والفخذ"], "f": ["Posterolateral corner structures: resist hyperextension and external rotation.", "هياكل الركن الخلفي الوحشي: بتقاوم فرط البسط والتدوير الخارجي."], "j": ["Injured with hyperextension or severe varus; dial test.", "يتأذى مع فرط البسط أو الأفحج الشديد؛ اختبار الدايل."]}],
  [/^(Anterior ligament of fibular head|Posterior ligament of fibular head|Superior tibiofibular joint capsule)/, {"a": ["Head of the fibula ↔ lateral tibial condyle", "رأس الشظية ↔ اللقمة الوحشية للظنبوب"], "f": ["Stabilise the proximal tibiofibular joint.", "بتثبت المفصل الظنبوبي الشظوي العلوي."], "j": ["Instability gives lateral knee pain; common fibular nerve lies close behind.", "عدم الثبات بيسبب ألم جانبي؛ والعصب الشظوي المشترك قريب خلفه."]}],
  [/^(Lateral patellar retinaculum|Medial patellar retinaculum)/, {"a": ["Patella and quadriceps tendon → tibia / iliotibial band (lateral) and tibia (medial)", "الرضفة ووتر الرباعية ← الظنبوب والشريط الحرقفي (وحشي) والظنبوب (إنسي)"], "f": ["Guide patellar tracking; the medial retinaculum resists lateral displacement.", "بتوجه مسار الرضفة؛ والإنسي بيقاوم الإزاحة الجانبية."], "j": ["Tight lateral retinaculum or torn medial patellofemoral ligament: patellar maltracking/dislocation.", "شد الوحشي أو تمزق الرباط الإنسي: اعوجاج مسار الرضفة أو خلعها."]}],
  [/^Deltoid ligament/, {"a": ["Medial malleolus → talus, calcaneus (sustentaculum tali) and navicular (3 parts)", "الكعب الإنسي ← الكاحلية والعقب والزورقي (3 أجزاء)"], "f": ["Resists ankle eversion (valgus); very strong.", "بيقاوم قلب الكاحل للخارج؛ قوي جداً."], "j": ["Torn with eversion injuries or a lateral malleolus fracture.", "يتمزق مع القلب للخارج أو كسر الكعب الوحشي."]}],
  [/^Posterior talofibular ligament/, {"a": ["Lateral malleolus (back) → posterior talus", "الكعب الوحشي (خلف) ← الكاحلية الخلفية"], "f": ["Resists posterior talar shift and rotation.", "بيقاوم الإزاحة الخلفية والدوران للكاحلية."], "j": ["Rarely torn alone; severe inversion or dislocation.", "نادراً ما يتمزق لوحده؛ تقليب شديد أو خلع."]}],
  [/^Anterior talofibular ligament/, {"a": ["Lateral malleolus (front) → neck of the talus", "الكعب الوحشي (أمام) ← عنق الكاحلية"], "f": ["Resists inversion in plantarflexion and anterior talar shift.", "بيقاوم القلب للداخل في الانثناء الأخمصي والإزاحة الأمامية."], "j": ["Most commonly sprained ligament: anterior drawer, talar tilt, Ottawa rules.", "الأكثر التواء: السحب الأمامي وميل الكاحلية وقواعد أوتاوا."]}],
  [/^Calcaneofibular ligament/, {"a": ["Tip of the lateral malleolus → lateral calcaneus", "قمة الكعب الوحشي ← العقب الجانبي"], "f": ["Resists inversion in neutral/dorsiflexion; stabilises subtalar joint.", "بيقاوم القلب للداخل في الوضع المحايد وبيثبت تحت الكاحلية."], "j": ["Torn after the ATFL in severe sprains: positive talar tilt.", "يتمزق بعد ATFL في الالتواءات الشديدة: ميل الكاحلية إيجابي."]}],
  [/^(Lateral talocalcaneal ligament|Medial talocalcaneal ligament|Talocalcaneal interosseous ligament)/, {"a": ["Talus ↔ calcaneus (lateral, medial and interosseous)", "الكاحلية ↔ العقب"], "f": ["Stabilise the subtalar joint.", "بتثبت المفصل تحت الكاحلي."], "j": ["Sprain gives sinus tarsi pain after inversion injury.", "الالتواء بيسبب ألم جيب الرصغ بعد تقليب."]}],
  [/^(Calcaneonavicular ligament|Spring ligament)/, {"a": ["Sustentaculum tali → navicular (plantar)", "دعامة الكاحلية ← الزورقي (أخمصي)"], "f": ["Supports the head of the talus and the medial longitudinal arch.", "بيدعم رأس الكاحلية والقوس الطولي الإنسي."], "j": ["Failure with tibialis posterior dysfunction leads to a flat foot.", "فشله مع قصور الظنبوبية الخلفية بيسبب القدم المسطحة."]}],
  [/^(Calcaneocuboid ligament|Plantar calcaneocuboid ligament)/, {"a": ["Calcaneus → cuboid (dorsal and plantar short ligament)", "العقب ← المكعبي"], "f": ["Stabilise the lateral column of the foot.", "بتثبت العمود الوحشي للقدم."], "j": ["Midfoot sprain after a twisting injury.", "التواء منتصف القدم بعد لف."]}],
  [/^Talonavicular ligament/, {"a": ["Talus ↔ navicular (dorsal)", "الكاحلية ↔ الزورقي (ظهري)"], "f": ["Supports the talonavicular joint.", "بيدعم المفصل الكاحلي الزورقي."], "j": ["Midfoot sprain or arch collapse.", "التواء منتصف القدم أو انهيار القوس."]}],
  [/^Tendon of extensor digitorum longus/, {"a": ["Extensor digitorum longus tendon (anterior leg) → toes 2–5", "وتر الباسطة الطويلة للأصابع ← الأصابع 2–5"], "f": ["Extends the toes and helps dorsiflexion.", "بيبسط الأصابع وبيساعد في الثني الظهري."], "j": ["Tendinopathy under the extensor retinaculum; dorsal foot pain.", "اعتلال تحت الحزمة؛ ألم ظهر القدم."]}],
  [/^(Superior extensor retinaculum of ankle|Inferior extensor retinaculum of ankle)/, {"a": ["Tibia/fibula (superior) and calcaneus (inferior, Y-shaped) bands over the extensor tendons", "حزمتان فوق أوتار الباسطات على الكاحل"], "f": ["Bowstring prevention: holds the extensor tendons close to the ankle.", "بيمنع تقوس الأوتار ويثبتها للكاحل."], "j": ["Tight shoes can irritate the tendons beneath.", "الأحذية الضيقة بتهيج الأوتار تحتها."]}],
  [/^(Superior fibular retinaculum|Inferior fibular retinaculum)/, {"a": ["Lateral malleolus → calcaneus (superior); calcaneus (inferior)", "الكعب الوحشي ← العقب"], "f": ["Holds the fibular tendons behind the malleolus.", "بيثبت الأوتار الشظوية خلف الكعب."], "j": ["Tear gives fibular tendon subluxation (snapping) after a forced dorsiflexion.", "التمزق بيسبب انزلاق الأوتار (طقة) بعد ثني ظهري قسري."]}],
  [/^Flexor retinaculum of ankle/, {"a": ["Medial malleolus → calcaneus", "الكعب الإنسي ← العقب"], "f": ["Roofs the tarsal tunnel (tibial nerve, tendons, vessels).", "بيغطي النفق الرصغي (العصب الظنبوبي والأوتار والأوعية)."], "j": ["Tarsal tunnel syndrome: burning of the sole, Tinel behind the malleolus.", "متلازمة النفق الرصغي: حرقان بالباطن وتينل خلف الكعب."]}],
  [/^Plantar aponeurosis/, {"a": ["Medial calcaneal tubercle → bases of the proximal phalanges (via 5 bands)", "حدبة العقب الإنسية ← قواعد السلاميات القريبة (5 حزم)"], "f": ["Supports the medial longitudinal arch (windlass mechanism).", "بيدعم القوس الطولي الإنسي (آلية الونش)."], "j": ["Plantar fasciopathy: first-step heel pain; windlass test, calf stretching, loading programme.", "التهاب اللفافة الأخمصية: ألم أول خطوة بالكعب؛ اختبار ويندلاس وإطالة السمانة وبرنامج تحميل."]}],
  [/^Prepatellar bursa|^Subcutaneous infrapatellar bursa/, {"a": ["Sac in front of the patella / below it under the skin", "كيس أمام الرضفة وتحتها تحت الجلد"], "f": ["Reduces skin friction over the kneecap.", "بيقلل احتكاك الجلد على الرضفة."], "j": ["Housemaid's/clergyman's knee: swelling from kneeling.", "ركبة الركوع: ورم من الجلوس على الركبتين."]}],
  [/^Deep infrapatellar bursa/, {"a": ["Between the patellar tendon and the tibia", "بين وتر الرضفة والظنبوب"], "f": ["Reduces friction on the tendon.", "بيقلل الاحتكاك على الوتر."], "j": ["Pain below the kneecap; with patellar tendinopathy.", "ألم تحت الرضفة؛ ومع اعتلال وتر الرضفة."]}],
  [/^Suprapatellar bursa/, {"a": ["Between the quadriceps tendon and the femur; communicates with the knee joint", "بين وتر الرباعية والفخذ ومتصل بالمفصل"], "f": ["Allows the quadriceps to glide over the femur.", "بيسمح للرباعية بالانزلاق على الفخذ."], "j": ["Swelling above the patella indicates knee effusion.", "الورم فوق الرضفة بيدل على انصباب الركبة."]}],
  [/^Pes anserine bursa/, {"a": ["Between the pes anserinus tendons (sartorius, gracilis, semitendinosus) and the medial tibia", "بين أوتار الأوزة (الخياطية والنحيلة ونصف الوترية) والظنبوب الإنسي"], "f": ["Reduces friction on the tendons.", "بيقلل الاحتكاك على الأوتار."], "j": ["Medial knee pain 2–5 cm below the joint line; common in runners and OA.", "ألم إنسي أسفل خط المفصل بـ 2–5 سم؛ شائع عند العدائين والخشونة."]}],
  [/^Semimembranosus bursa/, {"a": ["Between the semimembranosus tendon and the medial gastrocnemius", "بين وتر نصف الغشائية والتوأمية الإنسية"], "f": ["Reduces tendon friction; may connect to the joint.", "بيقلل الاحتكاك وممكن يتصل بالمفصل."], "j": ["Baker's cyst: popliteal swelling.", "كيس بيكر: ورم خلف الركبة."]}],
  [/^(Subcutaneous calcaneal bursa|Retrocalcaneal bursa)/, {"a": ["Behind the heel under the skin / between the Achilles tendon and the calcaneus", "خلف الكعب تحت الجلد / بين وتر أخيل والعقب"], "f": ["Reduces friction on the Achilles tendon and the heel.", "بيقلل الاحتكاك على وتر أخيل والكعب."], "j": ["Retrocalcaneal bursitis (Haglund): pain at the back of the heel.", "التهاب جراب خلف العقب (هاغلند): ألم خلف الكعب."]}],
];
/* ب2: gait cycle, gait deviations and postural assessment (draft - pending physiotherapist review) */
window.GAIT_DATA = {"phases": [["ic", "Initial contact", "الملامسة الأولى", "0%", ["The foot first touches the ground (normally the heel).", "القدم بتلمس الأرض لأول مرة (الكعب في الوضع الطبيعي)."], ["Hip ~30° flexion · knee ~0–5° · ankle neutral", "الورك ~30° ثني · الركبة ~0–5° · الكاحل محايد"], ["Hamstrings, gluteus maximus (hip control), tibialis anterior (keeps the ankle neutral), quadriceps", "الأوتار الخلفية والألية الكبرى والظنبوبية الأمامية (تثبت الكاحل) والرباعية"]], ["lr", "Loading response", "استجابة التحميل", "0–10%", ["Weight is accepted onto the limb; first double support; shock absorption.", "نقل الوزن للرجل؛ أول دعم مزدوج؛ امتصاص الصدمة."], ["Hip ~30° flexion · knee flexes to ~15–20° · ankle plantarflexes ~5–10°", "الورك ~30° ثني · الركبة تثني حتى ~15–20° · الكاحل ينثني أخمصياً ~5–10°"], ["Quadriceps (eccentric), gluteus maximus, tibialis anterior (eccentric), gluteus medius", "الرباعية (لامركزي) والألية الكبرى والظنبوبية الأمامية (لامركزي) والألية المتوسطة"]], ["ms", "Mid-stance", "منتصف الارتكاز", "10–30%", ["Single-limb support; the body advances over the foot.", "دعم رجل واحدة؛ الجسم بيتقدم فوق القدم."], ["Hip moves to neutral · knee extends · ankle dorsiflexes to ~5°", "الورك للوضع المحايد · الركبة تفرد · الكاحل يثني ظهرياً ~5°"], ["Gluteus medius and minimus (hold the pelvis level), soleus (eccentric), quadriceps", "الألية المتوسطة والصغرى (تثبت الحوض) والنعلية (لامركزي) والرباعية"]], ["ts", "Terminal stance", "نهاية الارتكاز", "30–50%", ["Heel rises; the body moves ahead of the foot.", "الكعب بيرتفع؛ الجسم بيتجاوز القدم."], ["Hip extends ~10–20° · knee ~0–5° · ankle ~10° dorsiflexion then heel rise", "الورك يبسط ~10–20° · الركبة ~0–5° · الكاحل ~10° ثني ظهري ثم رفع الكعب"], ["Gastrocnemius and soleus (peak force), flexor hallucis longus, tibialis posterior", "التوأمية والنعلية (أقصى قوة) والثانية الطويلة للإبهام والظنبوبية الخلفية"]], ["ps", "Pre-swing", "ما قبل التأرجح", "50–60%", ["Second double support; the limb is unloaded and prepared for swing; toe-off.", "الدعم المزدوج التاني؛ تفريغ الرجل والتجهيز للتأرجح؛ ترك الأصابع للأرض."], ["Hip ~0–10° extension · knee flexes ~40° · ankle plantarflexes ~15–20°", "الورك ~0–10° بسط · الركبة تثني ~40° · الكاحل ينثني أخمصياً ~15–20°"], ["Iliopsoas, rectus femoris, adductor longus, gastrocnemius", "القطنية الحرقفية والرباعية المستقيمة والمقربة الطويلة والتوأمية"]], ["is", "Initial swing", "بداية التأرجح", "60–73%", ["The foot leaves the ground and the limb accelerates forward; foot clearance begins.", "القدم بتترك الأرض والرجل بتتسارع للأمام؛ بيبدأ تخطي الأرض."], ["Hip ~20° flexion · knee peaks ~60° flexion · ankle moves toward neutral", "الورك ~20° ثني · الركبة قمة ~60° ثني · الكاحل يتجه للمحايد"], ["Iliopsoas, short head of biceps femoris, tibialis anterior, sartorius", "القطنية الحرقفية والرأس القصير لذات الرأسين الفخذية والظنبوبية الأمامية والخياطية"]], ["msw", "Mid-swing", "منتصف التأرجح", "73–87%", ["The limb passes under the body; the foot must clear the ground.", "الرجل بتعدي تحت الجسم؛ القدم لازم تتخطى الأرض."], ["Hip ~30° flexion · knee extends to ~30° · ankle neutral (dorsiflexed)", "الورك ~30° ثني · الركبة تفرد لـ ~30° · الكاحل محايد (ثني ظهري)"], ["Tibialis anterior and long toe extensors (ground clearance), hip flexors", "الظنبوبية الأمامية وباسطات الأصابع الطويلة (تخطي الأرض) وثانيات الورك"]], ["tsw", "Terminal swing", "نهاية التأرجح", "87–100%", ["The limb decelerates and the knee extends to prepare for contact.", "الرجل بتبطئ والركبة بتفرد استعداداً للملامسة."], ["Hip ~30° flexion · knee ~0–5° · ankle neutral", "الورك ~30° ثني · الركبة ~0–5° · الكاحل محايد"], ["Hamstrings (eccentric), quadriceps, tibialis anterior", "الأوتار الخلفية (لامركزي) والرباعية والظنبوبية الأمامية"]]], "norm": [["Stance ≈ 60% · swing ≈ 40% · double support ≈ 20% (10% at each end of stance)", "الارتكاز ≈ 60% · التأرجح ≈ 40% · الدعم المزدوج ≈ 20% (10% في كل طرف)"], ["Cadence ≈ 100–120 steps/min · comfortable speed ≈ 1.2–1.4 m/s", "الإيقاع ≈ 100–120 خطوة/دقيقة · السرعة المريحة ≈ 1.2–1.4 م/ث"], ["Step length ≈ 0.6–0.8 m (stride ≈ twice that) · step width ≈ 5–10 cm", "طول الخطوة ≈ 0.6–0.8 م (والخطوة المزدوجة ضعفها) · عرض الخطوة ≈ 5–10 سم"], ["Pelvis rotates ≈ 4° each way and tilts ≈ 5° · arms swing in opposition to the legs", "الحوض بيدور ≈ 4° في كل اتجاه وبيميل ≈ 5° · الذراعين بيتحركوا عكس الرجلين"]], "dev": [{"id": "trend", "en": "Trendelenburg gait", "ar": "مشية ترندلنبرج", "look": ["In single-leg stance the pelvis drops on the side of the swinging leg. To compensate, the trunk may lean over the stance side (Duchenne / compensated).", "في الوقوف على رجل الحوض بينزل على جهة الرجل المتأرجحة. وللتعويض الجذع ممكن يميل ناحية رجل الارتكاز (دوشين)."], "cause": ["Weak gluteus medius / minimus (superior gluteal nerve L4–S1), hip pain, DDH, coxa vara", "ضعف الألية المتوسطة والصغرى (العصب الإلية العلوي L4–S1) أو ألم الورك أو خلع الورك الخلقي"], "check": ["Trendelenburg test, MMT of hip abductors, L5 root screen, hip ROM and pain", "اختبار ترندلنبرج وMMT لمبعدات الورك وفحص جذر L5 ومدى الورك والألم"], "mgmt": ["Strengthen abductors (side-lying, banded walks), treat pain, cane in the hand opposite the weak side, gait re-education", "تقوية المبعدات (استلقاء جانبي ومشي بشريط) وعلاج الألم وعكاز في اليد المقابلة للجانب الضعيف وإعادة تدريب المشي"], "rel": [["muscle", "^Gluteus (medius|minimus)"], ["nerve", "^Superior gluteal"]]}, {"id": "drop", "en": "Foot drop (steppage) gait", "ar": "مشية سقوط القدم", "look": ["Foot slap after heel strike or no heel strike; the patient lifts the knee and hip higher in swing so the toes clear the floor.", "القدم بتخبط بعد الكعب أو من غير كعب؛ المريض بيرفع الركبة والورك أعلى أثناء التأرجح عشان الصوابع متجرش."], "cause": ["Weak dorsiflexors: common fibular nerve palsy, L4–L5 radiculopathy, sciatic injury, stroke", "ضعف الباسطات الظهرية: شلل العصب الشظوي المشترك أو جذر L4–L5 أو العصب الوركي أو سكتة"], "check": ["Dorsiflexion and toe-extension MMT, eversion, sensation (dorsum of foot, lateral leg), ankle and knee reflexes, Tinel at the fibular head", "MMT للثني الظهري وبسط الصوابع والقلب للخارج والإحساس (ظهر القدم وجنب الساق) والانعكاسات وتينل عند رأس الشظية"], "mgmt": ["AFO for safe gait, functional electrical stimulation, strengthening and nerve-protection advice, treat the cause", "AFO لمشية آمنة وتنبيه كهربي وظيفي وتقوية ونصائح حماية العصب وعلاج السبب"], "rel": [["muscle", "^(Tibialis anterior|Extensor hallucis longus|Extensor digitorum longus)"], ["nerve", "^(Common fibular|Deep fibular|Superficial fibular)"]]}, {"id": "antalgic", "en": "Antalgic gait", "ar": "المشية المتألمة", "look": ["Short stance phase on the painful side; the patient shortens the step on the opposite side and may lean toward the painful side.", "مرحلة ارتكاز قصيرة على الجهة المؤلمة؛ والمريض بيقصّر الخطوة في الجهة التانية وممكن يميل ناحية الألم."], "cause": ["Pain: hip or knee osteoarthritis, fracture, stress fracture, plantar heel pain, tendinopathy", "ألم: خشونة الورك أو الركبة أو كسر أو كسر إجهاد أو ألم الكعب أو التهاب الأوتار"], "check": ["Localise the painful joint; palpation, ROM, joint-specific special tests, weight-bearing tolerance", "حدد المفصل المؤلم؛ لمس ومدى حركة واختبارات خاصة وتحمل الوزن"], "mgmt": ["Treat the cause, analgesia strategy, walking aid on the opposite side, graded loading", "علاج السبب وخطة تسكين وأداة مشي في الجهة المقابلة وتحميل تدريجي"], "rel": [["bone", "^Femur$|^Hip bone"], ["muscle", "^(Gluteus medius|Quadriceps|Rectus femoris)"]]}, {"id": "hemi", "en": "Hemiplegic (circumduction) gait", "ar": "مشية الشلل النصفي (الدوران)", "look": ["Stiff leg that swings in a semicircle (circumduction) or with hip hiking; plantarflexed and inverted foot; arm held flexed against the trunk; reduced stance time on the affected side.", "رجل متيبسة بتتأرجح في نص دايرة أو برفع الحوض؛ قدم منثنية أخمصياً وملتوية للداخل؛ والذراع مثنية على الجذع؛ ووقت ارتكاز قليل على الجهة المصابة."], "cause": ["Stroke or upper motor neuron lesion with spasticity of the extensors and plantar flexors, weak dorsiflexors and hip/knee flexors", "سكتة أو إصابة عصب حركي علوي مع تشنج الباسطات والمثنيات الأخمصية وضعف الباسطات الظهرية وثانيات الورك والركبة"], "check": ["Modified Ashworth for calf, quadriceps and hip adductors; MMT; balance (Berg); TUG; 10 m walk test", "أشوورث المعدّل للسمانة والرباعية والمقربات؛ MMT؛ التوازن (بيرج)؛ TUG؛ اختبار مشي 10 متر"], "mgmt": ["Task-specific gait training, treadmill with support, AFO, spasticity management, strengthening, FES", "تدريب مشي موجّه بالمهمة وتريدميل بدعم وAFO وإدارة التشنج وتقوية وتنبيه كهربي"], "rel": [["muscle", "^(Gastrocnemius|Soleus|Tibialis posterior|Rectus femoris)"]]}, {"id": "park", "en": "Parkinsonian gait", "ar": "المشية الباركنسونية", "look": ["Short shuffling steps, reduced arm swing, stooped trunk, freezing at doors and turns, and sometimes festination (accelerating small steps).", "خطوات قصيرة بجر القدمين وحركة ذراع قليلة وانحناء الجذع وتجمد عند الأبواب والدوران وأحياناً هرولة بخطوات صغيرة."], "cause": ["Basal ganglia disorder (Parkinson's disease), medication effects", "اضطراب العقد القاعدية (مرض باركنسون) أو آثار الأدوية"], "check": ["Timed walk, TUG, turning (360° steps), freezing questionnaire, pull test for balance", "اختبار مشي بالزمن وTUG وعدد خطوات اللف وأسئلة التجمد واختبار الشد للتوازن"], "mgmt": ["External cueing (visual lines, rhythmic auditory), big-amplitude movement training, balance and strength, falls prevention", "تلميحات خارجية (خطوط ونغمة إيقاعية) وتدريب حركات كبيرة وتوازن وقوة ومنع الوقوع"], "rel": [["muscle", "^(Gluteus maximus|Tibialis anterior|Erector|Iliocostalis lumborum)"]]}, {"id": "ataxic", "en": "Ataxic gait", "ar": "المشية الرنحية", "look": ["Wide-based, unsteady, irregular steps, veering to one side. Sensory ataxia: stamping steps that worsen with eyes closed.", "قاعدة واسعة وخطوات غير ثابتة وغير منتظمة وانحراف لجنب. في الرنح الحسي: خطوات مدقوقة تزيد مع قفل العينين."], "cause": ["Cerebellar lesion (alcohol, stroke, MS), or loss of proprioception (dorsal column, neuropathy)", "إصابة المخيخ (كحول أو سكتة أو تصلب متعدد) أو فقد الإحساس بالوضع (العمود الخلفي أو اعتلال أعصاب)"], "check": ["Tandem walk, Romberg (positive in sensory ataxia), finger-nose, heel-shin, proprioception", "المشي التتابعي وروميرج (إيجابي في الحسي) وأصبع-أنف وكعب-ساق والإحساس بالوضع"], "mgmt": ["Balance and coordination training, visual and tactile feedback, walking aids, home safety", "تدريب توازن وتناسق وتغذية راجعة بصرية ولمسية وأدوات مشي وأمان المنزل"], "rel": [["muscle", "^(Gluteus medius|Tibialis anterior)"]]}, {"id": "scissor", "en": "Scissoring gait", "ar": "المشية المقصية", "look": ["The knees and thighs cross in front of each other with each step; toe walking is common.", "الركبتين والفخذين بيتقاطعوا أمام بعض مع كل خطوة؛ ومشي على الأصابع شائع."], "cause": ["Adductor spasticity: cerebral palsy (spastic diplegia), spinal cord lesion", "تشنج المقربات: شلل دماغي (نصفي مزدوج) أو إصابة الحبل الشوكي"], "check": ["Modified Ashworth of hip adductors, hip abduction ROM, hip migration risk (children), gait observation", "أشوورث للمقربات ومدى التبعيد وخطر إزاحة الورك (للأطفال) وملاحظة المشي"], "mgmt": ["Stretching and positioning, spasticity management, abductor strengthening, orthoses; refer for surgical/medical options", "إطالة ووضعيات وإدارة التشنج وتقوية المبعدات وجبائر؛ وتحويل للخيارات الطبية أو الجراحية"], "rel": [["muscle", "^(Adductor|Gracilis|Pectineus)"]]}, {"id": "waddle", "en": "Waddling gait", "ar": "المشية المتهادية", "look": ["Bilateral pelvic drop with exaggerated trunk sway from side to side, wide base.", "نزول الحوض في الناحيتين مع تمايل واضح للجذع وقاعدة واسعة."], "cause": ["Bilateral hip abductor weakness: muscular dystrophy, myopathy, bilateral hip dislocation, late pregnancy", "ضعف مبعدات الورك في الناحيتين: ضمور عضلي أو اعتلال عضلات أو خلع الورك الثنائي أو أواخر الحمل"], "check": ["Gower's sign (children), MMT of hip abductors and extensors, CK/neurology referral if unexplained", "علامة جاورز (للأطفال) وMMT للمبعدات والباسطات وتحويل لو غير مفسر"], "mgmt": ["Strengthening within tolerance, energy conservation, orthoses; medical management of the cause", "تقوية في حدود التحمل وترشيد الجهد وجبائر وعلاج طبي للسبب"], "rel": [["muscle", "^(Gluteus medius|Gluteus minimus|Gluteus maximus)"]]}, {"id": "recurv", "en": "Quadriceps weakness / genu recurvatum gait", "ar": "مشية ضعف الرباعية وفرط بسط الركبة", "look": ["The knee is pushed back into hyperextension at loading to keep it stable (or the patient presses the hand on the thigh).", "الركبة بتتدفع لفرط البسط عند التحميل عشان تثبت (أو المريض بيضغط على الفخذ بإيده)."], "cause": ["Weak quadriceps (femoral nerve, polio, disuse), stroke with plantar flexor spasticity, ligament laxity", "ضعف الرباعية (العصب الفخذي أو شلل أطفال أو عدم استعمال) أو سكتة مع تشنج مثنيات الكاحل أو ارتخاء الأربطة"], "check": ["Knee extension MMT, extensor lag, posterior capsule/PCL stress, ankle plantar flexor tone", "MMT لبسط الركبة وتأخر البسط واختبار المحفظة الخلفية والصليبي الخلفي وشد مثنيات الكاحل"], "mgmt": ["Quadriceps strengthening, eccentric control, knee brace/KAFO if needed, treat the ankle position", "تقوية الرباعية وتحكم لامركزي ودعامة ركبة أو KAFO عند الحاجة وتصحيح وضع الكاحل"], "rel": [["muscle", "^(Rectus femoris|Vastus)"], ["nerve", "^Femoral"]]}, {"id": "stiffknee", "en": "Stiff-knee gait", "ar": "مشية الركبة المتيبسة", "look": ["Reduced knee flexion in swing; the leg swings out (circumducts), vaults or hip-hikes to clear the floor.", "قلة ثني الركبة في التأرجح؛ والرجل بتتأرجح لبرة أو بقفز على الرجل التانية أو رفع الحوض لتخطي الأرض."], "cause": ["Rectus femoris spasticity (cerebral palsy, stroke), knee stiffness or pain, a brace", "تشنج الرباعية المستقيمة (شلل دماغي أو سكتة) أو تيبس أو ألم الركبة أو دعامة"], "check": ["Duncan-Ely test, knee flexion ROM in prone, spasticity grade, gait observation in swing", "اختبار دانكان إيلي ومدى ثني الركبة منبطحاً ودرجة التشنج وملاحظة التأرجح"], "mgmt": ["Stretching, spasticity management, swing-phase training; refer for rectus femoris transfer in selected children", "إطالة وإدارة التشنج وتدريب التأرجح؛ وتحويل لنقل الرباعية المستقيمة في بعض الأطفال"], "rel": [["muscle", "^Rectus femoris"]]}, {"id": "crouch", "en": "Crouch gait", "ar": "مشية القرفصاء", "look": ["Persistent knee and hip flexion with ankle dorsiflexion during stance; the body is lowered and efficiency is poor.", "ثني مستمر للركبة والورك مع ثني ظهري للكاحل أثناء الارتكاز؛ الجسم منخفض والكفاءة ضعيفة."], "cause": ["Hamstring or hip-flexor contracture, weak soleus/quadriceps, cerebral palsy, post-surgical over-lengthening of the Achilles", "انكماش الأوتار الخلفية أو ثانيات الورك أو ضعف النعلية والرباعية أو شلل دماغي أو إطالة زائدة لوتر أخيل"], "check": ["Popliteal angle, Thomas test, knee extension lag, soleus strength, gait analysis", "الزاوية المأبضية واختبار توماس وتأخر بسط الركبة وقوة النعلية وتحليل المشي"], "mgmt": ["Stretching hamstrings and hip flexors, strengthening soleus and quadriceps, orthoses, orthopaedic referral", "إطالة الأوتار وثانيات الورك وتقوية النعلية والرباعية وجبائر وتحويل عظام"], "rel": [["muscle", "^(Semitendinosus|Semimembranosus|Biceps femoris|Soleus|Iliacus|Psoas major)"]]}, {"id": "gmax", "en": "Gluteus maximus (backward trunk lurch) gait", "ar": "مشية ضعف الألية الكبرى", "look": ["The trunk is thrown backward at initial contact to keep the hip extended and the centre of mass behind the hip.", "الجذع بيتحرك للخلف عند الملامسة الأولى للحفاظ على بسط الورك ومركز الثقل خلف الورك."], "cause": ["Weak gluteus maximus (inferior gluteal nerve L5–S2), hip arthrosis, hip extensor weakness", "ضعف الألية الكبرى (العصب الإلية السفلي L5–S2) أو خشونة الورك أو ضعف باسطات الورك"], "check": ["Prone hip extension MMT, bridge test, hip flexor length, lumbar spine screen", "MMT لبسط الورك منبطحاً واختبار الجسر وطول ثانيات الورك وفحص القطنية"], "mgmt": ["Strengthen the gluteus maximus (bridges, hip thrusts), gait re-education, treat the cause", "تقوية الألية الكبرى (جسر وهيب ثراست) وإعادة تدريب المشي وعلاج السبب"], "rel": [["muscle", "^Gluteus maximus"]]}, {"id": "equinus", "en": "Equinus / toe-walking gait", "ar": "المشي على الأصابع", "look": ["No heel contact; the patient lands on the forefoot and walks on the toes, often with a bouncing pattern.", "مفيش ملامسة بالكعب؛ المريض بينزل على مقدمة القدم ويمشي على الأصابع غالباً بحركة نطّ."], "cause": ["Tight calf or Achilles tendon, spasticity, idiopathic toe walking, leg-length compensation", "قصر السمانة أو وتر أخيل أو تشنج أو مشي على الأصابع بدون سبب أو تعويض فرق الطول"], "check": ["Ankle dorsiflexion ROM with knee straight and bent (Silfverskiöld test), calf tone, leg length", "مدى الثني الظهري بركبة مفرودة ومثنية (اختبار سيلفرسكيولد) وشد السمانة وطول الرجل"], "mgmt": ["Calf stretching, serial casting or night splints, strengthening dorsiflexors, refer persistent cases", "إطالة السمانة وجبس تدريجي أو جبائر ليلية وتقوية الباسطات الظهرية وتحويل الحالات المستمرة"], "rel": [["muscle", "^(Gastrocnemius|Soleus)"]]}, {"id": "lld", "en": "Leg-length discrepancy gait", "ar": "مشية فرق طول الرجلين", "look": ["The pelvis drops on the short side; the patient may toe-walk on the short side, hip-hike, or circumduct the long leg to clear the floor.", "الحوض بينزل ناحية الرجل القصيرة؛ والمريض ممكن يمشي على أصابع الرجل القصيرة أو يرفع الحوض أو يدوّر الرجل الطويلة."], "cause": ["Structural (bone length: fracture, growth) or functional (pelvic obliquity, contracture) difference", "فرق تركيبي (طول العظم: كسر أو نمو) أو وظيفي (ميل الحوض أو انكماش)"], "check": ["True (ASIS → medial malleolus) vs apparent (umbilicus → malleolus) leg length, blocks under the short leg, pelvic level", "طول حقيقي (الشوكة ← الكعب الإنسي) مقابل ظاهري (السرة ← الكعب) وارتفاعات تحت الرجل القصيرة ومستوى الحوض"], "mgmt": ["A heel/shoe lift for a difference above about 1–1.5 cm after assessment, treat the functional cause", "رفع الكعب أو الحذاء لو الفرق أكتر من حوالي 1–1.5 سم بعد التقييم، وعلاج السبب الوظيفي"], "rel": [["bone", "^(Femur|Tibia)$"]]}], "ideal": [["Side view (plumb line): ear canal → centre of the shoulder (acromion) → greater trochanter → just in front of the knee axis → just in front of the lateral malleolus.", "من الجنب (خيط الشاقول): فتحة الودن ← مركز الكتف (الأخرم) ← المدور الكبير ← قدام محور الركبة بشوية ← قدام الكعب الوحشي بشوية."], ["Back view: head central, shoulders and scapulae level and symmetric, spine straight, pelvis level, gluteal folds equal, knees and Achilles tendons straight, heels vertical.", "من الخلف: الراس في النص والكتفين واللوحين متساويين ومتماثلين والعمود مستقيم والحوض مستوي وطيات الألية متساوية والركبتين ووتر أخيل مستقيمين والكعبين رأسيين."], ["Front view: head and chin central, clavicles level, ribcage symmetric, ASIS level, patellae facing forward, feet turned out about 8–10°.", "من الأمام: الراس والذقن في النص والترقوتين متساويتين والقفص متماثل والشوكتين الحرقفيتين الأماميتين متساويتين والرضفتين للأمام والقدمين للخارج حوالي 8–10°."], ["Always compare sides, assess in relaxed standing, and note footwear. Posture is a snapshot — confirm with movement and strength testing.", "قارن الجهتين دايماً وقيّم في وقوف مريح ولاحظ الحذاء. الوضعية لقطة واحدة — أكدها باختبار الحركة والقوة."]], "post": [{"id": "fhp", "en": "Forward head posture", "ar": "تقدم الراس", "look": ["Ear in front of the shoulder line; upper cervical extension with lower cervical flexion.", "الودن قدام خط الكتف؛ بسط أعلى الرقبة وثني أسفلها."], "tight": ["Suboccipitals, upper trapezius, levator scapulae, sternocleidomastoid", "تحت القذالية والمنحرفة العلوية ورافعة اللوح والقصية الترقوية الحلمية"], "weak": ["Deep neck flexors (longus colli), lower trapezius", "الثانيات العميقة للرقبة (الطويلة للعنق) والمنحرفة السفلية"], "note": ["Part of the \"upper crossed\" pattern; chin-tuck training and ergonomic changes help.", "جزء من نمط \"الصليب العلوي\"؛ تمارين سحب الذقن وتعديل بيئة العمل بتفيد."], "rel": [["muscle", "^(Longus colli|Sternocleidomastoid|Levator scapulae|Trapezius)"]]}, {"id": "rounded", "en": "Rounded shoulders / scapular protraction", "ar": "تدوير الكتفين", "look": ["Shoulders forward of the plumb line; scapulae abducted and tilted anteriorly.", "الكتفين قدام خط الشاقول؛ واللوحين متبعدين ومائلين للأمام."], "tight": ["Pectoralis major and minor, anterior deltoid", "الصدرية الكبرى والصغرى والدالية الأمامية"], "weak": ["Rhomboids, middle and lower trapezius, serratus anterior", "المعينيتين والمنحرفة الوسطى والسفلية والمنشارية الأمامية"], "note": ["Upper crossed pattern; stretch the pectorals and strengthen the scapular retractors.", "نمط الصليب العلوي؛ إطالة الصدريتين وتقوية الساحبات للوح."], "rel": [["muscle", "^(Pectoralis minor|Pectoralis major|Rhomboid|Trapezius|Serratus anterior)"]]}, {"id": "kyph", "en": "Thoracic hyperkyphosis", "ar": "حدب الصدر الزايد", "look": ["Increased thoracic flexion curve (excess about 40–45°), often with forward head.", "زيادة انحناء الصدر للأمام (أكتر من حوالي 40–45°) وغالباً مع تقدم الراس."], "tight": ["Pectorals, anterior chest wall, hip flexors", "الصدريتين والجدار الأمامي للصدر وثانيات الورك"], "weak": ["Thoracic extensors, scapular retractors", "باسطات الصدر والساحبات للوح"], "note": ["In adolescents rule out Scheuermann's disease; in older adults rule out vertebral fractures.", "في المراهقين استبعد مرض شويرمان؛ وفي كبار السن استبعد كسور الفقرات."], "rel": [["muscle", "^(Longissimus thoracis|Spinalis thoracis|Iliocostalis thoracis|Rhomboid)"]]}, {"id": "lordosis", "en": "Lumbar hyperlordosis (anterior pelvic tilt)", "ar": "تقعر القطنية الزايد (ميل الحوض للأمام)", "look": ["Increased lumbar extension, protruding abdomen and buttocks, ASIS lower than PSIS.", "زيادة تقعر أسفل الضهر وبروز البطن والألية والشوكة الأمامية أقل من الخلفية."], "tight": ["Hip flexors (iliopsoas, rectus femoris), lumbar erectors", "ثانيات الورك (القطنية الحرقفية والرباعية المستقيمة) وباسطات أسفل الضهر"], "weak": ["Abdominals, gluteus maximus, hamstrings", "البطنية والألية الكبرى والأوتار الخلفية"], "note": ["\"Lower crossed\" pattern; Thomas test for hip flexor length, core and glute strengthening.", "نمط \"الصليب السفلي\"؛ اختبار توماس لطول ثانيات الورك وتقوية الجذع والألية."], "rel": [["muscle", "^(Psoas major|Iliacus|Rectus femoris|Rectus abdominis|Gluteus maximus|Iliocostalis lumborum)"]]}, {"id": "flat", "en": "Flat back (posterior pelvic tilt)", "ar": "الضهر المسطح (ميل الحوض للخلف)", "look": ["Reduced lumbar lordosis, posterior pelvic tilt, often a thoracic kyphosis and tight hamstrings.", "قلة تقعر القطنية وميل الحوض للخلف وغالباً حدب صدري وأوتار خلفية مشدودة."], "tight": ["Hamstrings, rectus abdominis", "الأوتار الخلفية والمستقيمة البطنية"], "weak": ["Hip flexors, lumbar extensors", "ثانيات الورك وباسطات القطنية"], "note": ["Related to prolonged sitting; mobilise the lumbar spine and stretch the hamstrings.", "مرتبط بالجلوس الطويل؛ حرّك القطنية وأطل الأوتار الخلفية."], "rel": [["muscle", "^(Semitendinosus|Semimembranosus|Biceps femoris|Rectus abdominis)"]]}, {"id": "scol", "en": "Scoliosis", "ar": "الجنف", "look": ["Lateral curve with rotation: uneven shoulders and waist, rib hump on forward bending (Adams test).", "انحناء جانبي مع دوران: كتفين وخصر غير متساويين وحدبة ضلعية عند الانحناء للأمام (اختبار آدمز)."], "tight": ["Concave-side muscles often shortened", "عضلات الجانب المقعر غالباً قصيرة"], "weak": ["Convex-side muscles often lengthened/weak", "عضلات الجانب المحدب غالباً مطوّلة وضعيفة"], "note": ["Confirm with an X-ray (Cobb angle). Refer children and rapid progression; PT includes scoliosis-specific exercise.", "يتأكد بأشعة (زاوية كوب). حوّل الأطفال وسرعة التقدم؛ والعلاج الطبيعي يشمل تمارين خاصة بالجنف."], "rel": [["bone", "^Vertebra|vertebra"]]}, {"id": "valgus", "en": "Genu valgum / varum", "ar": "الركبة المتقاربة / المتباعدة", "look": ["Knock knees (valgum, gap between the ankles) or bow legs (varum, gap between the knees).", "ركبة متقاربة (فجوة بين الكاحلين) أو ركبة متباعدة (فجوة بين الركبتين)."], "tight": ["Valgum: iliotibial band, lateral hamstring; varum: medial structures", "المتقاربة: الشريط الحرقفي والوتر الجانبي؛ المتباعدة: التراكيب الإنسية"], "weak": ["Valgum: hip abductors and external rotators; varum: lateral stabilisers", "المتقاربة: مبعدات الورك والمدورات الخارجية"], "note": ["Mild varus/valgus is normal in toddlers; measure the intermalleolar/intercondylar distance; adults: relation to knee OA.", "انحراف بسيط طبيعي عند الصغار؛ قس المسافة بين الكعبين أو اللقمتين؛ وعند الكبار علاقته بخشونة الركبة."], "rel": [["muscle", "^(Gluteus medius|Vastus medialis|Tensor fasciae latae)"], ["bone", "^(Femur|Tibia)$"]]}, {"id": "flatfoot", "en": "Pes planus / pes cavus", "ar": "القدم المسطحة / المقوسة", "look": ["Flat foot: collapsed medial arch, heel valgus, \"too many toes\" sign. Cavus: high rigid arch with clawing.", "المسطحة: انهيار القوس الإنسي وكعب أروح. المقوسة: قوس عالي متيبس وتخلب الأصابع."], "tight": ["Flat: peroneals, Achilles; cavus: plantar fascia, calf", "المسطحة: الشظويات وأخيل؛ المقوسة: اللفافة الأخمصية والسمانة"], "weak": ["Flat: tibialis posterior, intrinsic foot muscles", "المسطحة: الظنبوبية الخلفية وعضلات القدم الداخلية"], "note": ["Check flexibility (Jack's test); cavus: screen for neurological causes (e.g. Charcot–Marie–Tooth).", "افحص المرونة (اختبار جاك)؛ والمقوسة: ابحث عن أسباب عصبية (مثل شاركو ماري توث)."], "rel": [["muscle", "^(Tibialis posterior|Fibularis|Flexor hallucis longus)"], ["ligament", "^(Spring|Calcaneonavicular|Plantar aponeurosis)"]]}, {"id": "wing", "en": "Scapular winging", "ar": "بروز اللوح", "look": ["The medial border or inferior angle of the scapula lifts off the ribcage, especially on wall push-up.", "الحافة الإنسية أو الزاوية السفلية للوح بتبرز بعيد عن الأضلاع خصوصاً مع الضغط على الحائط."], "tight": ["—", "—"], "weak": ["Serratus anterior (long thoracic nerve) or trapezius (accessory nerve)", "المنشارية الأمامية (العصب الصدري الطويل) أو المنحرفة (العصب الإضافي)"], "note": ["Medial winging = long thoracic nerve; lateral winging = accessory nerve. Wall push-up test; refer if nerve injury is suspected.", "بروز إنسي = العصب الصدري الطويل؛ وبروز وحشي = العصب الإضافي. اختبار الضغط على الحائط؛ وحوّل لو الشك في إصابة عصب."], "rel": [["muscle", "^(Serratus anterior|Trapezius)"], ["nerve", "^(Long thoracic|Accessory)"]]}]};
/* ب3: electrotherapy and devices (practice information - draft pending physiotherapist review; settings vary with the device and the protocol) */
window.ELECTRO = {"mods": [{"id": "tens", "free": 1, "icon": "⚡", "en": "TENS (Transcutaneous Electrical Nerve Stimulation)", "ar": "التنبيه الكهربي العصبي عبر الجلد (TENS)", "what": ["A low-voltage pulsed current through skin electrodes, used mainly for pain relief. Conventional TENS works through the gate-control mechanism; low-rate, high-intensity TENS is thought to release endogenous opioids.", "تيار نبضي منخفض الفولت من خلال أقطاب على الجلد، بيُستخدم أساساً لتسكين الألم. TENS التقليدي بيشتغل بآلية بوابة الألم؛ والمنخفض التردد عالي الشدة يُعتقد إنه بيحرر الأفيونات الداخلية."], "dose": [["Conventional (high-rate) TENS", "TENS التقليدي (تردد عالي)", "Frequency 50–150 Hz · pulse width 50–200 µs · intensity: strong comfortable tingling, below muscle contraction · 20–60 min or as needed", "تردد 50–150 هرتز · عرض النبضة 50–200 µs · الشدة: وخز قوي مريح من غير انقباض عضلي · 20–60 دقيقة أو حسب الحاجة"], ["Acupuncture-like (low-rate) TENS", "TENS منخفض التردد", "Frequency 2–10 Hz · pulse width 200–300 µs · intensity: visible but comfortable muscle contractions · 20–30 min", "تردد 2–10 هرتز · عرض النبضة 200–300 µs · الشدة: انقباضات عضلية ظاهرة ومريحة · 20–30 دقيقة"], ["Brief intense TENS", "TENS قصير شديد", "Frequency 100–150 Hz · pulse width ≥ 200 µs · highest tolerable intensity · 5–15 min (e.g. before a painful procedure)", "تردد 100–150 هرتز · عرض النبضة ≥ 200 µs · أعلى شدة محتملة · 5–15 دقيقة (مثلاً قبل إجراء مؤلم)"]], "ind": [["Acute and chronic musculoskeletal pain (e.g. low back pain, osteoarthritis)", "ألم عضلي هيكلي حاد ومزمن (مثل ألم الضهر والخشونة)"], ["Post-operative pain and labour pain (where protocols allow)", "ألم ما بعد الجراحة وألم الولادة (حيث تسمح البروتوكولات)"], ["Neuropathic pain, phantom limb pain", "ألم عصبي وألم الطرف الشبح"], ["Dysmenorrhoea, as an adjunct", "ألم الدورة كعلاج مساعد"]], "contra": [["Pacemaker / implanted defibrillator (electrical currents and shortwave)", "منظم ضربات القلب أو جهاز صدمات مزروع (للتيارات الكهربية والموجات القصيرة)"], ["Pregnancy: no treatment over the abdomen or lower back (and avoid the pelvis for shortwave and ultrasound)", "الحمل: لا علاج فوق البطن أو أسفل الضهر (وتجنب الحوض مع الموجات القصيرة والموجات فوق الصوتية)"], ["Active malignancy in the treated area", "ورم نشط في المنطقة المعالجة"], ["Over the eyes, the anterior neck / carotid sinus and the heart region", "فوق العينين وأمام الرقبة والجيوب السباتية ومنطقة القلب"], ["Impaired skin sensation or an unreliable patient (cannot report heat or pain)", "فقدان الإحساس بالجلد أو مريض مش بيقدر يبلّغ عن الحرارة أو الألم"], ["Deep vein thrombosis or thrombophlebitis in the area", "جلطة الأوردة العميقة أو التهاب الوريد الجلطي في المنطقة"], ["Open wounds, infection or active bleeding in the area", "جروح مفتوحة أو عدوى أو نزيف في المنطقة"]], "prec": [["Epilepsy: avoid placing electrodes on the head or neck", "الصرع: تجنب الأقطاب على الراس أو الرقبة"], ["Skin allergy to electrodes or gel: check the skin before and after", "حساسية الجلد من الأقطاب أو الجل: افحص الجلد قبل وبعد"], ["Over an area of recent radiotherapy or a metal implant: take care with the current density", "فوق منطقة علاج إشعاعي حديث أو معدن: انتبه لكثافة التيار"]], "tips": [["Place electrodes around or over the painful area, or on the dermatome / nerve supplying it (two channels give four electrodes).", "حط الأقطاب حوالين أو فوق المنطقة المؤلمة أو على الدرماتوم أو العصب المغذي لها (قناتين يدّوا أربع أقطاب)."], ["Start from zero, raise the intensity slowly and re-adjust after a few minutes because the patient adapts.", "ابدأ من الصفر وزوّد الشدة ببطء وعدّلها بعد دقايق لأن المريض بيتعود."], ["Clean the skin, keep electrodes at least 2–3 cm apart, and give the patient the stop control.", "نضّف الجلد وخلي بين الأقطاب 2–3 سم على الأقل وادّي المريض زرار الإيقاف."]]}, {"id": "ifc", "icon": "🔀", "en": "Interferential current (IFC)", "ar": "التيار التداخلي (IFC)", "what": ["Two medium-frequency alternating currents (carrier ≈ 4000 Hz) cross in the tissue and \"interfere\", producing a low-frequency beat. Medium frequency passes the skin with less discomfort, so deeper tissue can be reached than with TENS.", "تياران متناوبان متوسطا التردد (حامل ≈ 4000 هرتز) بيتقاطعوا في النسيج ويتداخلوا فينتج تردد ضربات منخفض. التردد المتوسط بيعدي الجلد بانزعاج أقل فبيوصل لأنسجة أعمق من TENS."], "dose": [["Carrier frequency", "التردد الحامل", "≈ 4000 Hz (2000–5000 Hz in some units)", "≈ 4000 هرتز (2000–5000 في بعض الأجهزة)"], ["Pain relief (gate control)", "تسكين الألم", "Beat / sweep ≈ 80–150 Hz · 10–20 min", "تردد الضربات ≈ 80–150 هرتز · 10–20 دقيقة"], ["Endorphin effect / chronic pain", "تأثير الإندورفين والألم المزمن", "Beat ≈ 2–10 Hz at a stronger intensity · 15–20 min", "تردد ≈ 2–10 هرتز بشدة أعلى · 15–20 دقيقة"], ["Muscle stimulation / oedema", "تنبيه العضلات والتورم", "Beat ≈ 1–50 Hz with contractions · 10–20 min", "تردد 1–50 هرتز مع انقباضات · 10–20 دقيقة"], ["Electrodes", "الأقطاب", "4 electrodes (two channels) placed so the currents cross over the target area", "4 أقطاب (قناتين) توضع بحيث يتقاطع التياران فوق الهدف"]], "ind": [["Musculoskeletal pain: back and neck pain, osteoarthritis", "ألم عضلي هيكلي: الضهر والرقبة والخشونة"], ["Muscle spasm and early muscle re-education", "تشنج العضلات وإعادة التنشيط المبكرة"], ["Reduction of swelling after injury (as an adjunct)", "تقليل التورم بعد الإصابة (كعلاج مساعد)"], ["Urge incontinence in selected cases", "سلس الإلحاح في حالات مختارة"]], "contra": [["Pacemaker / implanted defibrillator (electrical currents and shortwave)", "منظم ضربات القلب أو جهاز صدمات مزروع (للتيارات الكهربية والموجات القصيرة)"], ["Pregnancy: no treatment over the abdomen or lower back (and avoid the pelvis for shortwave and ultrasound)", "الحمل: لا علاج فوق البطن أو أسفل الضهر (وتجنب الحوض مع الموجات القصيرة والموجات فوق الصوتية)"], ["Active malignancy in the treated area", "ورم نشط في المنطقة المعالجة"], ["Over the eyes, the anterior neck / carotid sinus and the heart region", "فوق العينين وأمام الرقبة والجيوب السباتية ومنطقة القلب"], ["Impaired skin sensation or an unreliable patient (cannot report heat or pain)", "فقدان الإحساس بالجلد أو مريض مش بيقدر يبلّغ عن الحرارة أو الألم"], ["Deep vein thrombosis or thrombophlebitis in the area", "جلطة الأوردة العميقة أو التهاب الوريد الجلطي في المنطقة"], ["Open wounds, infection or active bleeding in the area", "جروح مفتوحة أو عدوى أو نزيف في المنطقة"]], "prec": [["Do not place electrodes over the anterior neck or carotid sinus, the abdomen of a pregnant woman, or over metal if the current concentrates", "لا تحط الأقطاب فوق أمام الرقبة أو الجيب السباتي أو بطن الحامل أو فوق معدن لو التيار هيتركز"], ["Gel/water must not leave a wet skin bridge between the electrodes", "متسيبش الجل أو الماء يعمل جسر مبلل بين الأقطاب"]], "tips": [["Use the sweep (range) function so the patient does not accommodate.", "استخدم خاصية النطاق (sweep) عشان المريض ميتعودش."], ["Crossing the currents at the target is what makes IFC work: check the electrode layout (a square around the area).", "تقاطع التيارين عند الهدف هو سبب فعالية IFC: راجع وضع الأقطاب (مربع حوالين المنطقة)."]]}, {"id": "us", "icon": "🔊", "en": "Therapeutic ultrasound", "ar": "الموجات فوق الصوتية العلاجية", "what": ["Sound waves above 20 kHz produced by a piezoelectric crystal in the treatment head and coupled to the skin with gel. Continuous mode gives a thermal effect; pulsed mode is used for non-thermal (mechanical) effects. The evidence for many conditions is limited; use it as an adjunct to exercise.", "موجات صوتية فوق 20 كيلوهرتز بتتولد من بلورة في رأس الجهاز وبتنتقل للجلد بالجل. النمط المستمر بيدّي تأثير حراري؛ والنبضي لتأثيرات غير حرارية (ميكانيكية). الأدلة في حالات كتير محدودة؛ فاستخدمه كعلاج مساعد للتمارين."], "dose": [["Frequency", "التردد", "1 MHz: deeper tissue (≈ 3–5 cm) · 3 MHz: superficial (≈ 1–2 cm)", "1 ميجا: أنسجة أعمق (≈ 3–5 سم) · 3 ميجا: سطحية (≈ 1–2 سم)"], ["Mode", "النمط", "Continuous = thermal · Pulsed (duty cycle 20–50%) = non-thermal", "مستمر = حراري · نبضي (دورة 20–50%) = غير حراري"], ["Intensity", "الشدة", "≈ 0.1–0.5 W/cm² (pulsed, acute) · ≈ 0.5–1.5 W/cm² (chronic / thermal); never produce pain", "≈ 0.1–0.5 واط/سم² (نبضي، حاد) · ≈ 0.5–1.5 واط/سم² (مزمن / حراري)؛ ومفيش ألم"], ["Time", "المدة", "≈ 3–10 min for an area about twice the size of the transducer (ERA)", "≈ 3–10 دقايق لمنطقة تقريباً ضعف حجم الرأس (ERA)"], ["Technique", "الأسلوب", "Keep the head moving (slow overlapping circles, ≈ 2–4 cm/s) with full gel contact; stop if the patient feels heat pain", "حرّك الرأس باستمرار (دوائر بطيئة متداخلة ≈ 2–4 سم/ث) مع تلامس كامل بالجل؛ وقف لو المريض حس ألم حرارة"]], "ind": [["Soft-tissue injuries: tendinopathy, ligament sprain (sub-acute)", "إصابات الأنسجة الرخوة: التهاب الأوتار والتواء الأربطة (تحت الحاد)"], ["Chronic scar tissue and muscle spasm (thermal mode)", "نسيج ندبي مزمن وتشنج عضلي (النمط الحراري)"], ["Carpal tunnel syndrome (some evidence for benefit)", "متلازمة النفق الرسغي (دليل على فائدة)"], ["Fracture healing: only with specific protocols, not routine", "التئام الكسور: ببروتوكولات خاصة وليس روتينياً"]], "contra": [["Pacemaker / implanted defibrillator (electrical currents and shortwave)", "منظم ضربات القلب أو جهاز صدمات مزروع (للتيارات الكهربية والموجات القصيرة)"], ["Pregnancy: no treatment over the abdomen or lower back (and avoid the pelvis for shortwave and ultrasound)", "الحمل: لا علاج فوق البطن أو أسفل الضهر (وتجنب الحوض مع الموجات القصيرة والموجات فوق الصوتية)"], ["Active malignancy in the treated area", "ورم نشط في المنطقة المعالجة"], ["Over the eyes, the anterior neck / carotid sinus and the heart region", "فوق العينين وأمام الرقبة والجيوب السباتية ومنطقة القلب"], ["Impaired skin sensation or an unreliable patient (cannot report heat or pain)", "فقدان الإحساس بالجلد أو مريض مش بيقدر يبلّغ عن الحرارة أو الألم"], ["Deep vein thrombosis or thrombophlebitis in the area", "جلطة الأوردة العميقة أو التهاب الوريد الجلطي في المنطقة"], ["Open wounds, infection or active bleeding in the area", "جروح مفتوحة أو عدوى أو نزيف في المنطقة"], ["Over growth plates (epiphyses) in children, the testes, the eyes, the spinal cord after laminectomy", "فوق مراكز النمو عند الأطفال والخصيتين والعينين ونخاع العمود بعد استئصال الصفيحة"]], "prec": [["Metal implants: use the pulsed mode or a low intensity; plastic or cement implants should be avoided", "المعادن المزروعة: استخدم النمط النبضي أو شدة منخفضة؛ والبلاستيك أو الأسمنت تجنبه"], ["Over bony prominences, the periosteum can burn: keep the head moving", "فوق النتوءات العظمية الغشاء العظمي ممكن يتحرق: حرّك الرأس"], ["Acute inflammation: prefer pulsed, low dose", "الالتهاب الحاد: فضّل النبضي بجرعة قليلة"]], "tips": [["Test the head and the gel contact before treating; the head should never run dry in the air.", "اختبر الرأس والتلامس بالجل قبل العلاج؛ ولا تشغّل الرأس في الهواء."], ["Clean the head with an alcohol-free disinfectant after each patient.", "نضّف الرأس بمطهر بدون كحول بعد كل مريض."]]}, {"id": "swd", "icon": "📡", "en": "Shortwave diathermy (SWD)", "ar": "الموجات القصيرة (Shortwave diathermy)", "what": ["High-frequency electromagnetic energy (27.12 MHz, wavelength 11 m) delivered with a capacitor-field (electrodes) or an inductive (drum) applicator. Continuous mode heats deep tissue; pulsed shortwave (PSWT) gives mostly non-thermal effects.", "طاقة كهرومغناطيسية عالية التردد (27.12 ميجا، طول موجي 11 م) بتنتقل بأقطاب مكثّف أو بملف حثي (درام). النمط المستمر بيسخّن الأنسجة العميقة؛ والموجات القصيرة النبضية (PSWT) تأثيرها غالباً غير حراري."], "dose": [["Dose scale (patient perception)", "مقياس الجرعة (إحساس المريض)", "I: no sensation (below threshold) · II: just perceptible warmth · III: pleasant, moderate warmth · IV: strong but tolerable warmth", "I: لا إحساس · II: دفء بالكاد محسوس · III: دفء مريح متوسط · IV: دفء قوي لكن محتمل"], ["Acute condition", "الحالة الحادة", "Dose I–II or pulsed; 5–10 min", "جرعة I–II أو نبضي؛ 5–10 دقايق"], ["Chronic condition", "الحالة المزمنة", "Dose III (thermal); 10–20 min", "جرعة III (حراري)؛ 10–20 دقيقة"], ["Set-up", "التجهيز", "Towel spacing ≈ 2–3 cm between the skin and the electrode; keep cables apart and do not touch metal", "فوطة بسُمك ≈ 2–3 سم بين الجلد والقطب؛ وباعد الكابلات ومتلمسش المعدن"]], "ind": [["Chronic pain and stiffness: osteoarthritis, sacroiliac and lumbar pain", "ألم وتيبس مزمن: خشونة وألم العجز والقطنية"], ["Sub-acute and chronic soft-tissue conditions (thermal)", "حالات الأنسجة الرخوة تحت الحادة والمزمنة (حراري)"], ["Pulsed shortwave: reduction of acute oedema and inflammation", "النبضي: تقليل التورم والالتهاب الحاد"]], "contra": [["Pacemaker / implanted defibrillator (electrical currents and shortwave)", "منظم ضربات القلب أو جهاز صدمات مزروع (للتيارات الكهربية والموجات القصيرة)"], ["Pregnancy: no treatment over the abdomen or lower back (and avoid the pelvis for shortwave and ultrasound)", "الحمل: لا علاج فوق البطن أو أسفل الضهر (وتجنب الحوض مع الموجات القصيرة والموجات فوق الصوتية)"], ["Active malignancy in the treated area", "ورم نشط في المنطقة المعالجة"], ["Over the eyes, the anterior neck / carotid sinus and the heart region", "فوق العينين وأمام الرقبة والجيوب السباتية ومنطقة القلب"], ["Impaired skin sensation or an unreliable patient (cannot report heat or pain)", "فقدان الإحساس بالجلد أو مريض مش بيقدر يبلّغ عن الحرارة أو الألم"], ["Deep vein thrombosis or thrombophlebitis in the area", "جلطة الأوردة العميقة أو التهاب الوريد الجلطي في المنطقة"], ["Open wounds, infection or active bleeding in the area", "جروح مفتوحة أو عدوى أو نزيف في المنطقة"], ["Metal in the field (implants, jewellery, IUD), moisture or sweat on skin or dressings", "معادن في المجال (مزروعات أو مجوهرات أو لولب) أو رطوبة أو عرق على الجلد أو الضمادات"], ["Menstruation (pelvic area), growth plates in children, testes", "الدورة (منطقة الحوض) ومراكز نمو الأطفال والخصيتين"], ["Hearing aids, mobile phones and other electronics near the unit", "سماعات الأذن والموبايلات والإلكترونيات قريبة من الجهاز"]], "prec": [["Over a joint with an acute effusion or recent bleeding: use dose I or avoid", "فوق مفصل فيه انصباب حاد أو نزيف حديث: جرعة I أو تجنبه"], ["Therapist should keep a distance from the applicator and avoid long exposure", "المعالج يبعد عن الرأس ويتجنب التعرض الطويل"]], "tips": [["Remove all metal and put the patient in a wooden or non-metal chair/bed.", "شيل كل المعادن وخلي المريض على كرسي أو سرير غير معدني."], ["Keep the skin dry and test thermal sensation before you start.", "خلي الجلد جاف واختبر الإحساس الحراري قبل البدء."]]}, {"id": "laser", "icon": "🔦", "en": "Low-level laser therapy (LLLT / photobiomodulation)", "ar": "الليزر منخفض الطاقة (LLLT)", "what": ["Red and near-infrared light (≈ 600–1000 nm) applied to the skin to modulate cell activity without a significant temperature rise. Used for pain and tissue repair; results in trials vary with the dose, so follow a defined protocol.", "ضوء أحمر وقريب من تحت الأحمر (≈ 600–1000 نانومتر) على الجلد لتعديل نشاط الخلايا من غير ارتفاع ملحوظ في الحرارة. بيُستخدم للألم وإصلاح الأنسجة؛ ونتايج الدراسات بتختلف بالجرعة فاتبع بروتوكول محدد."], "dose": [["Wavelength", "الطول الموجي", "Red ≈ 630–700 nm (superficial: wounds, skin) · near-infrared ≈ 780–1000 nm (deeper: joints, tendons)", "أحمر ≈ 630–700 نانو (سطحي: جروح وجلد) · تحت أحمر ≈ 780–1000 نانو (أعمق: مفاصل وأوتار)"], ["Power", "القدرة", "Class 3B, typically 5–500 mW", "فئة 3B غالباً 5–500 ميلي واط"], ["Dose (energy)", "الجرعة (الطاقة)", "Commonly ≈ 1–10 J/cm² per point, or per-point energy per the protocol (e.g. WALT dose recommendations for the condition)", "غالباً ≈ 1–10 جول/سم² لكل نقطة أو طاقة لكل نقطة حسب البروتوكول (مثل توصيات WALT لكل حالة)"], ["Time per point", "المدة لكل نقطة", "Energy (J) ÷ power (W) = seconds; usually 10–120 s per point", "الطاقة (جول) ÷ القدرة (واط) = ثواني؛ غالباً 10–120 ث لكل نقطة"], ["Technique", "الأسلوب", "Probe in light contact, perpendicular to the skin, several points around the lesion, 2–3 times a week", "الرأس بتلامس خفيف وعمودي على الجلد في عدة نقاط حوالين الإصابة، 2–3 مرات أسبوعياً"]], "ind": [["Tendinopathy (e.g. lateral epicondylalgia, Achilles), as an adjunct", "التهاب الأوتار (مثل كوع التنس وأخيل)، كعلاج مساعد"], ["Osteoarthritis pain (knee, hand) and neck pain", "ألم الخشونة (الركبة واليد) وألم الرقبة"], ["Wound and ulcer healing, oral mucositis (specific protocols)", "التئام الجروح والقرح والتهاب الفم المخاطي (ببروتوكولات خاصة)"], ["Myofascial trigger points, temporomandibular pain", "نقاط الزناد العضلية وألم المفصل الفكي"]], "contra": [["Never look at the beam: everyone in the room wears the correct goggles", "متبصّش أبداً في الشعاع: كل اللي في الغرفة بيلبسوا نظارات الليزر المناسبة"], ["Directly over the eyes, a pregnant uterus, an active malignancy or an area of untreated cancer", "فوق العينين أو رحم الحامل أو ورم نشط أو منطقة سرطان غير معالج"], ["Over the thyroid gland and over open fontanelles", "فوق الغدة الدرقية وفوق اليافوخ المفتوح"], ["Photosensitivity or photosensitising drugs, active haemorrhage, tattoos (heating) in the area", "حساسية للضوء أو أدوية بتزود الحساسية أو نزيف نشط أو وشم (حرارة) في المنطقة"]], "prec": [["Pacemaker/implant: no direct contraindication for most devices, but follow the manufacturer", "منظم القلب أو المزروعات: مفيش موانع مباشرة في أغلب الأجهزة لكن اتبع الشركة"], ["Dark skin or hair absorb more light: adjust the dose or time", "الجلد الغامق أو الشعر بيمتص ضوء أكتر: عدّل الجرعة أو الزمن"]], "tips": [["Record the wavelength, power, energy per point, number of points and sessions for each visit.", "سجّل الطول الموجي والقدرة والطاقة لكل نقطة وعدد النقط والجلسات في كل زيارة."], ["Clean the probe and the skin; a small patient reaction (warmth) is acceptable, pain is not.", "نضّف الرأس والجلد؛ وإحساس دفء بسيط مقبول لكن الألم لأ."]]}], "check": [["Check the patient: identity, diagnosis and a clear indication for this modality", "افحص المريض: الهوية والتشخيص وسبب واضح لاستخدام الجهاز"], ["Ask about a pacemaker, pregnancy, metal implants, cancer, epilepsy, thrombosis and skin allergy", "اسأل عن منظم القلب والحمل والمعادن والسرطان والصرع والجلطات وحساسية الجلد"], ["Inspect the skin and test sensation (light touch and hot/cold) in the treatment area", "افحص الجلد واختبر الإحساس (لمس خفيف وسخن/بارد) في المنطقة"], ["Explain what the patient will feel and what to do (stop immediately if burning or pain); give a way to call you", "اشرح للمريض هيحس بإيه وإيه اللي يعمله (يوقف فوراً لو حرقان أو ألم) وادّيه وسيلة ينده بيها"], ["Position the patient comfortably, remove metal and moisture, check the equipment and cables", "وضّع المريض بشكل مريح وشيل المعادن والرطوبة وافحص الجهاز والكابلات"], ["Start at a low dose, ramp up slowly, and re-check the patient within the first 2–3 minutes", "ابدأ بجرعة قليلة وزوّد ببطء وراجع المريض في أول 2–3 دقايق"], ["Re-inspect the skin afterwards, record the parameters, and review the response next visit", "افحص الجلد بعد العلاج وسجّل المعاملات وراجع الاستجابة في الزيارة اللي بعدها"]]};
/* ب3 part 2: more devices, basic currents, condition guide, 3D links (draft - pending physiotherapist review; settings vary with device and protocol) */
(function () {
  const E = window.ELECTRO; if (!E) return;
  const GC = E.mods[0].contra.slice(0, 2); // pacemaker, pregnancy (shared start of the general list)
  const M = (o) => E.mods.push(o);
  const FEW = [['Open wounds, infection or active malignancy in the area', 'جروح مفتوحة أو عدوى أو ورم نشط في المنطقة'], ['Impaired skin sensation or a patient who cannot report heat or pain', 'فقدان الإحساس بالجلد أو مريض مش بيقدر يبلّغ عن الحرارة أو الألم']];
  M({ id: 'nmes', icon: '💪', en: 'Neuromuscular electrical stimulation (NMES / Russian current)', ar: 'التنبيه الكهربي العضلي (NMES / تيار Russian)',
    what: ['Pulsed current strong enough to produce a visible muscle contraction through an intact motor nerve. Used to improve strength and muscle activation, for example after knee surgery when the patient cannot fully contract the quadriceps.', 'تيار نبضي قوي كفاية عشان يعمل انقباض عضلي ظاهر من خلال عصب حركي سليم. بيُستخدم لتحسين القوة وتنشيط العضلة، مثلاً بعد جراحة الركبة لما المريض مش قادر يشد الرباعية كويس.'],
    dose: [['Strengthening (quadriceps, e.g. after ACL surgery)', 'تقوية (الرباعية مثلاً بعد جراحة الرباط)', 'Frequency 35–50 Hz · pulse width 200–400 µs · on 6–10 s / off 30–50 s (≈ 1:5) · ramp up 2 s · as strong as tolerated (target a high percentage of the maximal contraction) · 10–15 contractions per session, combined with voluntary effort', 'تردد 35–50 هرتز · عرض النبضة 200–400 µs · تشغيل 6–10 ث / إيقاف 30–50 ث (≈ 1:5) · ramp 2 ث · أعلى شدة محتملة · 10–15 انقباضة في الجلسة مع محاولة إرادية من المريض'],
      ['Russian current (medium frequency)', 'تيار Russian (متوسط التردد)', 'Carrier 2500 Hz in 50 Hz bursts (10 ms on / 10 ms off) · on 10 s / off 50 s · 10 contractions', 'حامل 2500 هرتز في دفعات 50 هرتز (10 مللي تشغيل / 10 إيقاف) · تشغيل 10 ث / إيقاف 50 ث · 10 انقباضات'],
      ['Electrodes', 'الأقطاب', 'Large electrodes over the muscle belly and the motor point (proximal and distal ends of the muscle)', 'أقطاب كبيرة فوق بطن العضلة والنقطة الحركية (طرفي العضلة)']],
    ind: [['Quadriceps weakness and inhibition after knee injury or surgery', 'ضعف وتثبيط الرباعية بعد إصابة أو جراحة الركبة'], ['Disuse atrophy (immobilisation, bed rest)', 'ضمور عدم الاستخدام (تجبيس أو راحة بالسرير)'], ['Muscle re-education in upper motor neuron lesions (e.g. stroke) as an adjunct', 'إعادة تعليم العضلة في إصابات العصب الحركي العلوي (مثل الجلطة) كعلاج مساعد'], ['Foot drop stimulation as a functional aid', 'تنبيه الرِجل المتدلية كوسيلة وظيفية']],
    contra: GC.concat(FEW, [['Over the anterior neck, trunk (cardiac) or a recent fracture before union is stable', 'فوق أمام الرقبة أو الصدر (القلب) أو كسر حديث قبل ثبات الالتئام'], ['Denervated muscle (no intact motor nerve): use the appropriate currents instead', 'عضلة منزوعة التعصيب (مفيش عصب حركي سليم): استخدم تيارات مناسبة بدل ده']]),
    prec: [['Epilepsy, heart disease and uncontrolled hypertension: seek medical clearance', 'الصرع وأمراض القلب والضغط غير المنضبط: لازم موافقة الطبيب'], ['Increase intensity gradually and keep the limb supported and in a safe position', 'زوّد الشدة بالتدريج وخلي الطرف مدعوم وفي وضع آمن']],
    tips: [['The contraction should be strong but comfortable; ask the patient to contract with the current for better results.', 'الانقباض لازم يكون قوي ومريح؛ خلي المريض يشد مع التيار لنتيجة أحسن.'], ['Use it as an addition to exercise, not a replacement for it.', 'استخدمه إضافة للتمارين مش بديل ليها.']],
    rel: [['muscle', '^(Rectus femoris|Vastus (lateralis|medialis|intermedius))']] });
  M({ id: 'ionto', icon: '💧', en: 'Iontophoresis', ar: 'الأيونتوفوريسيس (إدخال الدواء بالتيار)',
    what: ['A low-intensity direct current drives charged drug ions (for example a corticosteroid such as dexamethasone, or lidocaine) through the skin into superficial tissue. The electrode polarity must match the charge of the drug.', 'تيار مباشر منخفض الشدة بيدفع أيونات الدواء المشحونة (مثل الكورتيزون ديكساميثازون أو الليدوكايين) من الجلد لأنسجة سطحية. لازم قطبية القطب تطابق شحنة الدواء.'],
    dose: [['Current and dose', 'التيار والجرعة', 'Typically 1–4 mA for 10–20 min; total dose is expressed in mA·min (commonly 40–80 mA·min per session)', 'غالباً 1–4 ملي أمبير لمدة 10–20 دقيقة؛ والجرعة الكلية بوحدة mA·min (غالباً 40–80 في الجلسة)'], ['Polarity', 'القطبية', 'Active electrode with the same polarity as the drug ion (e.g. dexamethasone: negative); dispersive electrode is the opposite', 'القطب الفعّال بنفس قطبية أيون الدواء (مثلاً ديكساميثازون: سالب)؛ والقطب المشتت العكس'], ['Course', 'الكورس', 'Often 4–6 sessions over 2–3 weeks, then review', 'غالباً 4–6 جلسات على 2–3 أسابيع ثم مراجعة']],
    ind: [['Plantar fasciitis, lateral epicondylalgia and tendinopathy (superficial, short-term benefit)', 'التهاب اللفافة الأخمصية وكوع التنس والتهاب الأوتار (سطحي وفايدته قصيرة المدى)'], ['Local anaesthesia of the skin before minor procedures', 'تخدير موضعي للجلد قبل إجراءات صغيرة']],
    contra: GC.concat(FEW, [['Allergy or sensitivity to the drug or to the current', 'حساسية من الدواء أو من التيار'], ['Impaired circulation or sensation; broken skin', 'ضعف الدورة الدموية أو الإحساس؛ جلد مجروح']]),
    prec: [['Chemical burns can occur under the electrodes (especially the negative pole): use buffered electrodes and check the skin', 'ممكن تحصل حروق كيميائية تحت الأقطاب (خصوصاً السالب): استخدم أقطاب Buffered وافحص الجلد'], ['Needs a prescription or an authorised protocol for the drug', 'محتاج روشتة أو بروتوكول معتمد للدواء']],
    tips: [['Clean and dry the skin; do not use the same electrodes on another patient.', 'نضّف الجلد وجففه؛ ومتستخدمش نفس الأقطاب لمريض تاني.'], ['Ask the patient to report burning at once and stop the current.', 'خلي المريض يبلّغ عن أي حرقان فوراً ووقف التيار.']] });
  M({ id: 'thermo', icon: '🌡️', en: 'Thermotherapy and cryotherapy (heat and cold)', ar: 'العلاج بالحرارة والبرودة',
    what: ['Superficial heat (hot packs, paraffin wax, infrared) increases blood flow, reduces stiffness and helps relax muscle. Cold (ice packs, ice massage, cold water) reduces pain, swelling and muscle spasm by lowering tissue temperature and nerve conduction.', 'الحرارة السطحية (هوت باك، شمع البارافين، الأشعة تحت الحمراء) بتزوّد الدورة الدموية وبتقلل التيبس وبترخي العضلة. البرودة (كمادات تلج، مساج بالتلج، ماء بارد) بتقلل الألم والورم والتشنج بخفض حرارة النسيج وسرعة توصيل العصب.'],
    dose: [['Hot pack', 'الهوت باك', '15–20 min with several layers of towel between the pack and the skin', '15–20 دقيقة مع طبقات فوط عدة بين الكمادة والجلد'], ['Paraffin wax bath', 'حمام شمع البارافين', 'About 50–55 °C; dip and wrap method (6–10 dips, then wrap) for 15–20 min, mainly for the hand and foot', 'حوالي 50–55 °م؛ طريقة الغمس واللف (6–10 غمسات ثم لف) 15–20 دقيقة، غالباً لليد والقدم'], ['Ice pack', 'كمادة التلج', '10–20 min wrapped in a damp towel, with skin checks; repeat every 1–2 h in the acute phase if needed', '10–20 دقيقة ملفوفة في فوطة مبللة مع فحص الجلد؛ وتتكرر كل 1–2 ساعة في المرحلة الحادة لو لزم'], ['Ice massage', 'مساج بالتلج', '5–10 min with slow circles over a small area until numbness', '5–10 دقايق بدوائر بطيئة على منطقة صغيرة لحد التنميل'], ['Which one?', 'أنهي نختار؟', 'Acute injury (first 48–72 h) and swelling: cold, compression and elevation · Chronic stiffness and pre-exercise warm-up: heat', 'الإصابة الحادة (أول 48–72 ساعة) والورم: برودة وضغط ورفع · التيبس المزمن وتسخين قبل التمرين: حرارة']],
    ind: [['Heat: chronic muscle spasm, stiffness, subacute and chronic joint pain, before stretching', 'الحرارة: تشنج مزمن وتيبس وألم مفاصل تحت حاد ومزمن وقبل الإطالة'], ['Cold: acute sprains and strains, post-exercise soreness, spasticity (short term), pain control', 'البرودة: الالتواءات والشد الحاد وألم ما بعد التمرين والتشنج (مؤقتاً) وتسكين الألم'], ['Paraffin: rheumatoid and osteoarthritic hands, post-immobilisation stiffness', 'البارافين: روماتويد وخشونة اليد وتيبس بعد التجبيس']],
    contra: [['Heat: acute inflammation or bleeding, deep vein thrombosis, active infection, malignancy, impaired sensation or circulation', 'الحرارة: التهاب حاد أو نزيف أو جلطة أوردة عميقة أو عدوى أو ورم أو ضعف الإحساس أو الدورة'], ['Heat: over areas of poor sensation, over scar tissue or an area of recent radiotherapy', 'الحرارة: فوق مناطق إحساسها ضعيف أو ندبات أو علاج إشعاعي حديث'], ['Cold: Raynaud\'s disease, cold urticaria or cold allergy, cryoglobulinaemia, severe peripheral vascular disease', 'البرودة: رينود وحساسية البرد وأمراض الأوعية الطرفية الشديدة'], ['Cold: impaired sensation, open wounds, over a regenerating nerve, very young or old patients (use caution)', 'البرودة: ضعف الإحساس وجروح مفتوحة وفوق عصب بيتجدد وكبار وصغار السن جداً (بحذر)']],
    prec: [['Hypertension and heart disease: monitor the response', 'الضغط وأمراض القلب: راقب الاستجابة'], ['Check the skin before and every few minutes; stop if it becomes very red, white or blistered', 'افحص الجلد قبل العلاج وكل بضع دقايق؛ وقف لو بقى أحمر جداً أو أبيض أو ظهرت فقاقيع']],
    tips: [['Cold stages: cold, then burning, then aching, then numbness; usually stop at numbness.', 'مراحل البرودة: برد ثم حرقان ثم وجع ثم تنميل؛ وغالباً بتقف عند التنميل.'], ['Do not give heat to a freshly injured, swollen joint.', 'متدّيش حرارة لمفصل مصاب حديثاً ومتورم.']] });
  M({ id: 'traction', icon: '↕️', en: 'Mechanical traction (cervical and lumbar)', ar: 'الجر الميكانيكي (الرقبة والقطنية)',
    what: ['A pulling force applied to the spine to separate vertebrae and open the foramina, aiming to reduce nerve root pressure and pain. The evidence is mixed, so it is usually combined with exercise and manual therapy and chosen for selected patients.', 'قوة شد على العمود الفقري بتفرّق الفقرات وتوسّع الفتحات بين الفقرات عشان تقلل ضغط جذر العصب والألم. الأدلة مختلطة فبيتستخدم غالباً مع التمارين والعلاج اليدوي لمرضى مختارين.'],
    dose: [['Cervical', 'الرقبة', 'Force about 7–10% of body weight to start (commonly ≈ 4–10 kg), neck in about 20–30° of flexion, 10–20 min; intermittent or sustained', 'القوة حوالي 7–10% من وزن الجسم للبداية (غالباً ≈ 4–10 كجم) والرقبة في حوالي 20–30° ثني، 10–20 دقيقة؛ متقطع أو مستمر'], ['Lumbar', 'القطنية', 'Force about 25–50% of body weight (some protocols use up to ≈ 50%), 10–20 min, patient in a position of comfort (e.g. hook-lying)', 'القوة حوالي 25–50% من وزن الجسم، 10–20 دقيقة، والمريض في وضع مريح (مثلاً الركبتين مثنيتين)'], ['Mode', 'النمط', 'Intermittent (e.g. 10 s hold / 5 s rest) for disc and radicular pain; sustained for joint stiffness', 'متقطع (مثلاً 10 ث شد / 5 ث راحة) للديسك وألم الجذر؛ ومستمر لتيبس المفاصل']],
    ind: [['Cervical or lumbar radiculopathy with nerve root signs', 'اعتلال جذر عصبي بالرقبة أو القطنية'], ['Disc herniation with leg or arm pain, selected cases', 'انزلاق غضروفي مع ألم الرجل أو الذراع في حالات مختارة'], ['Joint stiffness of the spine in selected cases', 'تيبس مفاصل العمود الفقري في حالات مختارة']],
    contra: [['Spinal instability, fracture, tumour or infection of the spine', 'عدم ثبات العمود الفقري أو كسر أو ورم أو عدوى'], ['Cauda equina signs, spinal cord compression or myelopathy', 'علامات ذيل الحصان أو ضغط على النخاع أو اعتلال النخاع'], ['Severe osteoporosis, rheumatoid arthritis of the upper cervical spine, vertebral artery insufficiency', 'هشاشة شديدة وروماتويد أعلى الرقبة وقصور الشريان الفقري'], ['Uncontrolled hypertension, pregnancy (lumbar), hiatus hernia (lying prone), claustrophobia/anxiety with the harness', 'ضغط غير منضبط والحمل (القطنية) وفتق الحجاب الحاجز وقلق من الحزام']],
    prec: [['Increase the force slowly and ask about dizziness, nausea, TMJ pain or worsening symptoms', 'زوّد القوة ببطء واسأل عن دوخة وغثيان وألم المفصل الفكي أو زيادة الأعراض'], ['If symptoms spread away from the spine (peripheralise) stop and review', 'لو الأعراض بعدت عن العمود الفقري (peripheralise) وقف وراجع']],
    tips: [['Always screen the red flags before using traction.', 'اعمل فحص العلامات الحمراء دايماً قبل الجر.'], ['Release the force slowly, and let the patient rest a few minutes before getting up.', 'سيّب القوة ببطء وخلي المريض يرتاح دقايق قبل ما يقوم.']],
    rel: [['bone', '^Cervical vertebra C[3-7]'], ['bone', '^Lumbar vertebra']] });
  M({ id: 'eswt', icon: '💥', en: 'Extracorporeal shockwave therapy (ESWT)', ar: 'العلاج بموجات الصدمة (ESWT)',
    what: ['Acoustic pressure waves delivered to the tissue to stimulate healing and reduce pain, mainly in chronic tendinopathies and plantar fasciitis. It is uncomfortable, so intensity is raised to the highest comfortable level.', 'موجات ضغط صوتية بتتوجه للنسيج لتحفيز الالتئام وتقليل الألم، غالباً في التهابات الأوتار المزمنة واللفافة الأخمصية. فيها انزعاج فالشدة بتزيد لأعلى مستوى محتمل.'],
    dose: [['Typical protocol (radial / focused)', 'بروتوكول معتاد (راديال / مركز)', 'About 1500–2500 impulses per session · energy low to medium (≈ 0.1–0.3 mJ/mm² for focused) · frequency 5–15 Hz · 1 session per week for 3–5 weeks', 'حوالي 1500–2500 نبضة في الجلسة · طاقة منخفضة لمتوسطة (≈ 0.1–0.3 mJ/mm² للمركز) · تردد 5–15 هرتز · جلسة أسبوعياً لمدة 3–5 أسابيع'], ['Technique', 'الأسلوب', 'Gel on the skin, apply over the most tender point and the tendon insertion with firm contact', 'جل على الجلد وتطبيق فوق أكتر نقطة مؤلمة وعند مدخل الوتر بتلامس ثابت']],
    ind: [['Plantar fasciitis with heel spur, chronic lateral epicondylalgia', 'التهاب اللفافة الأخمصية ومهماز الكعب وكوع التنس المزمن'], ['Calcific tendinopathy of the shoulder, Achilles and patellar tendinopathy', 'التهاب الأوتار الكلسي بالكتف وأخيل والرضفة'], ['Delayed union of fractures and trigger points in selected protocols', 'تأخر التئام الكسور ونقاط الزناد في بروتوكولات مختارة']],
    contra: [['Pregnancy, malignancy in the area, coagulation disorders or anticoagulants', 'الحمل وورم في المنطقة واضطرابات التجلط أو مميعات الدم'], ['Over air-filled tissue (lung), major vessels or nerves, the brain or spinal cord, growth plates', 'فوق نسيج فيه هواء (الرئة) أو أوعية وأعصاب رئيسية أو المخ والنخاع أو مراكز النمو'], ['Pacemaker (shock waves near the heart), infection or open wounds, recent corticosteroid injection in the area', 'منظم القلب وعدوى وجروح وحقنة كورتيزون حديثة في المنطقة']],
    prec: [['Temporary pain, bruising or redness after treatment is common', 'ألم مؤقت أو كدمات أو احمرار بعد الجلسة شائع'], ['Avoid strong anti-inflammatory drugs around treatment if the protocol says so', 'تجنب مضادات الالتهاب القوية حوالين الجلسة لو البروتوكول بيقول كده']],
    tips: [['Combine with stretching and loading exercises for the tendon.', 'اجمعه مع تمارين الإطالة والتحميل للوتر.'], ['Explain that results usually build over several weeks.', 'اشرح للمريض إن النتيجة بتظهر بعد أسابيع.']],
    rel: [['ligament', '^Plantar aponeurosis'], ['bone', '^Calcaneus']] });
  M({ id: 'pemf', icon: '🧲', en: 'Pulsed electromagnetic field (PEMF / magnetotherapy)', ar: 'المجال المغناطيسي النبضي (PEMF)',
    what: ['Low-frequency pulsed magnetic fields applied with a coil or mat. Thought to influence cell activity and tissue healing; used for osteoarthritis pain and slow bone healing. Evidence is modest.', 'مجالات مغناطيسية نبضية منخفضة التردد بتتطبق بملف أو مرتبة. يُعتقد إنها بتأثر على نشاط الخلايا والالتئام؛ وبتتستخدم لألم الخشونة وبطء التئام العظم. الأدلة متوسطة.'],
    dose: [['Typical settings', 'إعدادات معتادة', 'Frequency 1–100 Hz · intensity ≈ 5–100 Gauss (device dependent) · 15–30 min · daily or several times a week, per the device protocol', 'تردد 1–100 هرتز · شدة ≈ 5–100 جاوس (حسب الجهاز) · 15–30 دقيقة · يومياً أو عدة مرات أسبوعياً حسب بروتوكول الجهاز']],
    ind: [['Knee and hand osteoarthritis pain', 'ألم خشونة الركبة واليد'], ['Delayed fracture union (specific protocols)', 'تأخر التئام الكسور (ببروتوكولات خاصة)'], ['Soft-tissue pain and oedema as an adjunct', 'ألم الأنسجة الرخوة والتورم كعلاج مساعد']],
    contra: GC.concat([['Active bleeding, infection or malignancy in the area', 'نزيف نشط أو عدوى أو ورم في المنطقة'], ['Implanted electronic devices (insulin pump, stimulators)', 'أجهزة إلكترونية مزروعة (مضخة الأنسولين والمنبهات)']]),
    prec: [['Keep watches, phones and magnetic cards away from the coil', 'بعّد الساعات والموبايلات والكروت المغناطيسية عن الملف']],
    tips: [['Many patients feel nothing: explain this before starting.', 'مرضى كتير مبيحسوش بحاجة: وضّح ده قبل البدء.']] });
  M({ id: 'biofb', icon: '📈', en: 'EMG biofeedback', ar: 'التغذية الراجعة الحيوية (EMG Biofeedback)',
    what: ['Surface EMG electrodes show the muscle activity as a sound or a picture so the patient learns to increase (up-training) or reduce (down-training) it. Used for motor learning and relaxation.', 'أقطاب EMG سطحية بتعرض نشاط العضلة كصوت أو صورة عشان المريض يتعلم يزوّده (up-training) أو يقلله (down-training). بتُستخدم لتعلم الحركة والاسترخاء.'],
    dose: [['Set-up', 'التجهيز', 'Two recording electrodes over the muscle belly 2 cm apart, one reference electrode on a neutral area; clean and abrade the skin lightly', 'قطبين تسجيل فوق بطن العضلة بينهم 2 سم وقطب مرجعي على منطقة محايدة؛ نضّف الجلد وافركه بخفة'], ['Session', 'الجلسة', 'Typically 15–30 min, with 5–10 s contractions or relaxations and rests between; progress the target gradually', 'غالباً 15–30 دقيقة بانقباضات أو استرخاءات 5–10 ث وراحة بينهم؛ ورقّي الهدف تدريجياً']],
    ind: [['Quadriceps or gluteal activation after surgery (up-training)', 'تنشيط الرباعية أو الألوية بعد الجراحة'], ['Tension headache, neck/upper trapezius over-activity, TMJ muscle tension (down-training)', 'صداع التوتر وزيادة نشاط الترابيزيوس العلوي وتوتر عضلات المفصل الفكي'], ['Stroke rehabilitation (e.g. ankle dorsiflexion) and pelvic floor training', 'تأهيل الجلطة (مثل ثني الكاحل) وتمارين قاع الحوض']],
    contra: [['No major contraindications; avoid over skin that is broken, irritated or infected', 'مفيش موانع كبيرة؛ تجنب الجلد المجروح أو الملتهب أو المصاب بعدوى'], ['Patients who cannot understand the task or follow instructions get limited benefit', 'مريض مش بيفهم المطلوب هتكون الفايدة محدودة']],
    prec: [['Pacemaker: check the manufacturer for device-specific advice', 'منظم القلب: راجع الشركة المصنعة'], ['Sweat, hair and electrode placement change the signal: keep the set-up the same each time', 'العرق والشعر ومكان الأقطاب بيغيروا الإشارة: ثبّت التجهيز كل مرة']],
    tips: [['Give the patient one clear goal per set (e.g. "reach the line", "keep it below the line").', 'ادّي المريض هدف واحد واضح في كل سيت (مثلاً "وصّل للخط" أو "خليه تحت الخط").']],
    rel: [['muscle', '^(Rectus femoris|Vastus (lateralis|medialis)|Gluteus medius)']] });
  M({ id: 'basic', icon: '📚', en: 'Basic currents and nerve testing', ar: 'أساسيات التيارات واختبار الأعصاب',
    what: ['Understanding the types of current and how nerve and muscle respond helps you choose the right device and recognise denervation.', 'فهم أنواع التيارات واستجابة العصب والعضلة بيساعدك تختار الجهاز الصح وتتعرف على فقدان التعصيب.'],
    dose: [['Low frequency (< 1000 Hz)', 'تردد منخفض (< 1000 هرتز)', 'TENS, NMES, high-voltage pulsed current: stimulate nerves and muscle and relieve pain', 'TENS وNMES والتيار النبضي عالي الفولت: بتنبه الأعصاب والعضلات وتسكّن الألم'], ['Medium frequency (1–100 kHz)', 'تردد متوسط (1–100 كيلوهرتز)', 'Interferential and Russian current: pass the skin easily, deeper effect', 'التداخلي وRussian: بيعدوا الجلد بسهولة وتأثيرهم أعمق'], ['High frequency (> 100 kHz)', 'تردد عالي (> 100 كيلوهرتز)', 'Shortwave diathermy and microwave: heating and non-thermal effects', 'الموجات القصيرة والميكروويف: تسخين وتأثيرات غير حرارية'], ['Direct (galvanic) current', 'التيار المباشر (جلفاني)', 'Continuous flow in one direction: causes chemical effects, used for iontophoresis and for stimulating denervated muscle with long pulses', 'تدفق مستمر في اتجاه واحد: له تأثيرات كيميائية وبيُستخدم للأيونتوفوريسيس وتنبيه العضلة منزوعة التعصيب بنبضات طويلة'], ['Strength-duration curve', 'منحنى القوة والزمن', 'Intensity needed to get a contraction at different pulse durations. Rheobase = lowest intensity with a long pulse; chronaxie = pulse duration at twice the rheobase', 'الشدة المطلوبة لحدوث انقباض عند أزمنة نبضة مختلفة. Rheobase = أقل شدة مع نبضة طويلة؛ Chronaxie = زمن النبضة عند ضعف الـ rheobase'], ['Innervated vs denervated muscle', 'عضلة سليمة التعصيب مقابل منزوعة التعصيب', 'Innervated: short chronaxie (< 1 ms), responds to short pulses. Partially denervated: curve shifts right with a kink. Fully denervated: no response to short pulses, only to long pulses (≥ 100 ms) at higher intensity, with a long chronaxie', 'سليمة: chronaxie قصير (< 1 مللي) وبتستجيب لنبضات قصيرة. جزئية: المنحنى بيتحرك لليمين مع انحناءة. كاملة: مبتستجيبش للقصيرة وبتستجيب بس للطويلة (≥ 100 مللي) بشدة أعلى وchronaxie طويل'], ['Faradic type response', 'استجابة النوع الفاراديكي', 'Old term: a brief interrupted current to test muscle response to short pulses; replaced by modern pulsed stimulators', 'مصطلح قديم: تيار متقطع قصير لاختبار استجابة العضلة لنبضات قصيرة؛ واتحل محله المنبهات النبضية الحديثة']],
    ind: [['Choosing between devices: pain relief (TENS, IFC), strengthening (NMES), heating (SWD, ultrasound), healing (laser, PEMF)', 'اختيار الجهاز: ألم (TENS وIFC) وتقوية (NMES) وتسخين (SWD وموجات فوق صوتية) والتئام (ليزر وPEMF)'], ['Recognising denervation clinically and in the strength-duration curve (e.g. peripheral nerve injury)', 'التعرف على فقدان التعصيب إكلينيكياً ومن منحنى القوة والزمن (مثل إصابة عصب طرفي)']],
    contra: [['Reference page: see the contraindications of the specific device you plan to use', 'صفحة مرجعية: راجع موانع الاستعمال للجهاز اللي هتستخدمه'], ['Never stimulate a denervated muscle with the settings meant for an innervated one', 'متنبهش عضلة منزوعة التعصيب بإعدادات مخصصة لعضلة سليمة']],
    prec: [['Denervated muscle stimulation needs a specialist protocol and monitoring', 'تنبيه العضلة منزوعة التعصيب محتاج بروتوكول متخصص ومتابعة']],
    tips: [['Link this to the nerve lesions in the nerve section: Neurapraxia, axonotmesis and neurotmesis.', 'اربط ده بإصابات الأعصاب في قسم الأعصاب: Neurapraxia وAxonotmesis وNeurotmesis.']],
    rel: [] });
  E.cond = [
    ['Acute low back pain', 'ألم الضهر الحاد', 'TENS or IFC for pain, heat or cold (by stage), active exercise and advice', 'TENS أو IFC للألم وحرارة أو برودة حسب المرحلة وتمارين نشطة ونصايح'],
    ['Chronic low back pain / osteoarthritis', 'ألم الضهر المزمن / الخشونة', 'TENS, IFC, heat, shortwave, PEMF, laser; always with exercise', 'TENS وIFC وحرارة وموجات قصيرة وPEMF وليزر؛ دايماً مع تمارين'],
    ['Radiculopathy / disc herniation', 'اعتلال الجذر / انزلاق غضروفي', 'Traction (selected cases), TENS or IFC, neural mobilisation and exercise', 'جر (حالات مختارة) وTENS أو IFC وتحريك عصبي وتمارين'],
    ['Acute ankle or muscle sprain', 'التواء حاد في الكاحل أو شد عضلي', 'Cold, compression and elevation, pulsed shortwave or ultrasound in the sub-acute phase', 'برودة وضغط ورفع وموجات قصيرة نبضية أو فوق صوتية في المرحلة تحت الحادة'],
    ['Chronic tendinopathy (tennis elbow, Achilles)', 'التهاب الأوتار المزمن (كوع التنس وأخيل)', 'ESWT, laser, ultrasound (limited evidence) plus progressive loading exercise', 'ESWT وليزر وفوق صوتية (أدلة محدودة) مع تمارين تحميل تدريجية'],
    ['Plantar fasciitis', 'التهاب اللفافة الأخمصية', 'ESWT, stretching, iontophoresis (short term), taping and footwear advice', 'ESWT وإطالة وأيونتوفوريسيس (قصير المدى) وتيبينج ونصايح الحذاء'],
    ['Quadriceps weakness after knee surgery', 'ضعف الرباعية بعد جراحة الركبة', 'NMES with voluntary effort, EMG biofeedback, cold for swelling', 'NMES مع مجهود إرادي وبيوفيدباك وبرودة للورم'],
    ['Muscle spasm / stiffness before stretching', 'تشنج / تيبس قبل الإطالة', 'Hot pack or shortwave then stretching; IFC for spasm', 'هوت باك أو موجات قصيرة ثم إطالة؛ وIFC للتشنج'],
    ['Rheumatoid or osteoarthritic hand stiffness', 'تيبس اليد في الروماتويد أو الخشونة', 'Paraffin wax followed by mobility exercises', 'شمع البارافين ثم تمارين حركة'],
    ['Wounds and ulcers', 'الجروح والقرح', 'Laser (specific protocols); other devices only by an authorised protocol', 'ليزر (ببروتوكولات خاصة)؛ وغيره بس ببروتوكول معتمد'],
    ['Stroke: weak ankle dorsiflexors', 'الجلطة: ضعف رفع القدم', 'NMES / functional stimulation with task practice, biofeedback', 'تنبيه عضلي / وظيفي مع تدريب مهام وبيوفيدباك']
  ];
})();

/* ب4: manual therapy (draft educational content - pending physiotherapist review; techniques must be learned hands-on under supervision) */
window.MANUAL = {
  grades: [
    ['I', ['Small amplitude, at the START of the range', 'سعة صغيرة في أول المدى'], ['Pain relief. Used when pain dominates (irritable joint).', 'تسكين الألم. بتُستخدم لما الألم هو الغالب (مفصل حساس).']],
    ['II', ['Large amplitude, within the range, NOT reaching the first resistance', 'سعة كبيرة داخل المدى ومن غير ما توصل لأول مقاومة'], ['Pain relief and keeping the joint moving. Pain-dominant problems.', 'تسكين الألم وتحريك المفصل. للمشاكل اللي الألم فيها غالب.']],
    ['III', ['Large amplitude, INTO the resistance up to the limit of the range', 'سعة كبيرة لحد المقاومة ولحد نهاية المدى'], ['Stretching a stiff joint. Stiffness-dominant problems.', 'إطالة مفصل متيبس. للمشاكل اللي التيبس فيها غالب.']],
    ['IV', ['Small amplitude, at the limit of the range / into resistance', 'سعة صغيرة عند نهاية المدى / داخل المقاومة'], ['Stretching a stiff joint with more precision. Stiffness-dominant problems.', 'إطالة مفصل متيبس بدقة أكتر. للمشاكل اللي التيبس فيها غالب.']],
    ['V', ['Small amplitude, high-velocity thrust at the END of the range (manipulation)', 'سعة صغيرة بسرعة عالية عند نهاية المدى (مانيبيوليشن)'], ['Needs specific training and screening. Not for students to perform without supervision.', 'محتاجة تدريب وفحص مسبق. مش للطلاب من غير إشراف.']]
  ],
  maitland: {
    rules: [
      ['Grades I–II relieve pain; grades III–IV stretch stiffness; grade V is a manipulation.', 'الدرجات I–II لتسكين الألم؛ III–IV لإطالة التيبس؛ V مانيبيوليشن.'],
      ['Oscillations at about 2–3 per second, in bouts of about 30–60 seconds, repeated 2–3 times with a short rest.', 'تذبذبات حوالي 2–3 في الثانية، في دفعات 30–60 ثانية، وتتكرر 2–3 مرات مع راحة قصيرة.'],
      ['Decide by the dominant problem: if pain stops you before resistance, use I–II; if resistance limits the motion first, use III–IV.', 'اختار حسب المشكلة الغالبة: لو الألم بيوقفك قبل المقاومة استخدم I–II؛ ولو المقاومة هي اللي بتحدد الحركة استخدم III–IV.'],
      ['Reassess after every bout: pain, range, and the patient\'s "comparable sign" (the movement that reproduces their problem).', 'أعد التقييم بعد كل دفعة: الألم والمدى و"العلامة المقارنة" (الحركة اللي بتجيب مشكلة المريض).'],
      ['Stop or reduce if pain increases, symptoms spread, or the patient feels unwell.', 'وقّف أو قلّل لو الألم زاد أو الأعراض انتشرت أو المريض حس بتعب.']
    ],
    assess: [
      ['P1: the point in the range where pain starts. R1: the point where resistance is first felt. L: the limit of the range.', 'P1: نقطة بداية الألم في المدى. R1: أول نقطة تحس فيها بمقاومة. L: نهاية المدى.'],
      ['Pain-dominant: P1 comes before R1. Stiffness-dominant: R1 comes before P1. Mixed: both at about the same place.', 'الألم غالب: P1 قبل R1. التيبس غالب: R1 قبل P1. مختلط: الاتنين في نفس المكان تقريباً.'],
      ['End-feel: bony (hard), capsular (firm, leathery), soft-tissue approximation, spasm, empty, springy block (e.g. torn meniscus).', 'إحساس النهاية: عظمي (صلب) وكبسولي (مرن جلدي) واحتكاك أنسجة رخوة وتشنج وفارغ وسدّة نطّاطة (مثل قطع الغضروف).']
    ]
  },
  mulligan: {
    principles: [
      ['Mobilisation with movement (MWM): the therapist applies a sustained accessory glide while the patient actively performs the painful or restricted movement.', 'التحريك مع الحركة (MWM): المعالج بيطبق انزلاق ثابت للمفصل والمريض بيعمل الحركة المؤلمة أو المقيدة بنفسه.'],
      ['PILL rule: the technique must be Pain-free, give an Instant result, and the result must be Long-Lasting. If it hurts or does not help at once, change the direction or stop.', 'قاعدة PILL: لازم من غير ألم، ونتيجة فورية، ونتيجة بتدوم. لو وجع أو ما فادش فوراً غيّر الاتجاه أو وقّف.'],
      ['Glide direction is usually parallel or perpendicular to the treatment plane (the joint line); the grip must be firm and comfortable.', 'اتجاه الانزلاق غالباً موازي أو عمودي على مستوى العلاج (خط المفصل)؛ والمسكة لازم تكون ثابتة ومريحة.'],
      ['Typical dose: about 3 sets of 6–10 repetitions with gentle pain-free overpressure at the end of range; the patient can repeat a self-MWM with a belt or tape.', 'الجرعة المعتادة: حوالي 3 سيتات × 6–10 تكرارات مع ضغط زيادة خفيف من غير ألم في نهاية المدى؛ والمريض ممكن يكرر MWM بنفسه بحزام أو تيب.']
    ],
    spinal: [
      ['SNAG (sustained natural apophyseal glide): a sustained glide along the facet plane while the patient actively moves in the painful direction (cervical, thoracic, lumbar), usually in sitting or standing.', 'SNAG: انزلاق ثابت على مستوى المفصل الوجهي والمريض بيتحرك بنفسه في الاتجاه المؤلم (رقبة وصدر وقطنية) غالباً جالس أو واقف.'],
      ['NAG (natural apophyseal glide): an oscillating glide along the facet plane in a non-weight-bearing position, mainly for the cervical spine (C2–C7).', 'NAG: انزلاق متذبذب على مستوى المفصل الوجهي من غير تحميل وزن، غالباً في الرقبة (C2–C7).'],
      ['Reverse NAG / C1–C2 SNAG for rotation problems or cervicogenic headache.', 'Reverse NAG / SNAG عند C1–C2 لمشاكل الدوران أو الصداع الرقبي.']
    ],
    examples: [
      ['Shoulder: posterolateral glide of the humeral head (with a belt) during active elevation, for painful or restricted movement.', 'الكتف: انزلاق خلفي جانبي لرأس العضد (بحزام) أثناء الرفع النشط، للحركة المؤلمة أو المقيدة.'],
      ['Elbow (lateral epicondylalgia): a lateral glide of the forearm / ulna with the patient gripping.', 'الكوع (كوع التنس): انزلاق جانبي للساعد / الزند والمريض بيقبض بإيده.'],
      ['Hip: a lateral glide with a belt during flexion or rotation, if the movement is restricted by pain.', 'الورك: انزلاق جانبي بحزام أثناء الثني أو الدوران لو الحركة مقيدة بالألم.'],
      ['Knee: a tibial glide / rotation (medial or lateral) during flexion or extension, with a belt.', 'الركبة: انزلاق أو دوران للظنبوب (إنسي أو وحشي) أثناء الثني أو البسط بحزام.'],
      ['Ankle (after a sprain): an anterior-to-posterior glide of the talus (or posterior glide of the tibia) during weight-bearing dorsiflexion.', 'الكاحل (بعد التواء): انزلاق أمامي-خلفي لعظمة الكاحل (talus) أثناء الثني الظهري مع تحميل الوزن.'],
      ['Wrist / thumb: a glide of the carpals or the joint concerned during active movement, with a pain-free grip.', 'الرسغ والإبهام: انزلاق للعظيمات أو المفصل المعني أثناء الحركة النشطة بمسكة من غير ألم.']
    ]
  },
  soft: {
    strokes: [
      ['Effleurage', 'إفلوراج (المسح)', ['Long, gliding strokes with a flat hand, from light to deep, usually towards the heart.', 'مسحات طويلة منزلقة بكف مسطح من الخفيف للعميق غالباً ناحية القلب.'], ['Relaxation, warming up, venous return, spreading oil, start and end of a massage.', 'استرخاء وتسخين ورجوع الدم الوريدي ونشر الزيت وبداية ونهاية المساج.']],
      ['Petrissage', 'بيتريساج (العجن)', ['Kneading, squeezing and lifting the muscle with the hands (picking up, wringing, skin rolling).', 'عجن وعصر ورفع العضلة بالإيدين (رفع ولف وطي الجلد).'], ['Tight or tired muscle, improving circulation, loosening adhesions.', 'عضلة مشدودة أو تعبانة وتحسين الدورة وفك الالتصاقات.']],
      ['Friction', 'فريكشن (الاحتكاك)', ['Small, deep movements with the fingertips or thumb that move the skin over the tissue below. Deep transverse friction is applied across the fibres of a tendon or ligament.', 'حركات صغيرة عميقة بأطراف الأصابع أو الإبهام بتحرك الجلد فوق النسيج تحته. والاحتكاك العرضي العميق بيتطبق عبر ألياف الوتر أو الرباط.'], ['Chronic tendinopathy and ligament sprains (Cyriax), scars and adhesions. Typical dose: about 5–10 minutes, with a small amplitude, after finding the exact site.', 'التهاب الأوتار المزمن والتواء الأربطة (سيرياكس) والندبات والالتصاقات. الجرعة المعتادة حوالي 5–10 دقايق بسعة صغيرة بعد تحديد المكان بدقة.']],
      ['Tapotement (percussion)', 'تابوتمان (الطرق)', ['Rhythmic striking: clapping, cupping, hacking, beating.', 'ضرب إيقاعي: كبّ وتكوير (cupping) وقطع (hacking) وضرب.'], ['Chest physiotherapy to loosen secretions; stimulating muscle. Avoid over bones, kidneys, and inflamed or fragile tissue.', 'علاج صدري لتخفيف الإفرازات وتنبيه العضلات. تجنبه فوق العظام والكلى والأنسجة الملتهبة أو الهشة.']],
      ['Vibration / shaking', 'اهتزاز', ['Fine trembling movement transmitted through the hands.', 'حركة اهتزازية دقيقة بتنتقل بالإيدين.'], ['Chest physiotherapy with breathing out; relaxation of a spastic muscle.', 'علاج صدري مع الزفير؛ واسترخاء عضلة متشنجة.']]
    ],
    techniques: [
      ['Myofascial release (MFR)', 'الإرخاء اللفافي', ['Sustained, gentle pressure or stretch into the restricted fascia, held at the barrier for about 90–120 seconds until the tissue softens, then take up the slack.', 'ضغط أو شد ثابت وهادي في اللفافة المقيدة، يتثبت عند الحاجز حوالي 90–120 ثانية لحد ما النسيج يلين، ثم تاخد الارتخاء.']],
      ['Trigger point ischaemic compression', 'ضغط نقاط الزناد', ['Steady pressure on a tender taut band until the pain eases (about 30–90 seconds), keeping it within the patient\'s tolerance, then stretch the muscle.', 'ضغط ثابت على شريط مشدود مؤلم لحد ما الألم يخف (حوالي 30–90 ثانية) في حدود تحمل المريض ثم إطالة العضلة.']],
      ['PNF: hold-relax / contract-relax', 'PNF: شد-ارتخاء', ['Stretch to the limit, the patient contracts the tight muscle (isometric about 5–10 seconds at light to moderate effort), relaxes, and the therapist takes up the new range for about 20–30 seconds.', 'إطالة لحد الحد، المريض بيشد العضلة المشدودة (ثبات حوالي 5–10 ثواني بمجهود خفيف لمتوسط) ثم يرتخي، والمعالج بياخد المدى الجديد حوالي 20–30 ثانية.']],
      ['PNF: agonist contraction', 'PNF: انقباض العضلة المقابلة', ['After the relax phase the patient actively contracts the opposite muscle to deepen the stretch (reciprocal inhibition).', 'بعد الارتخاء المريض بيشد العضلة المقابلة لتعميق الإطالة (التثبيط المتبادل).']],
      ['Muscle energy technique (MET)', 'تقنية طاقة العضلة', ['A gentle, precisely directed isometric contraction by the patient against the therapist\'s counter-force, used to lengthen a tight muscle or mobilise a joint.', 'انقباض ثابت لطيف موجّه بدقة من المريض ضد قوة المعالج، لإطالة عضلة مشدودة أو تحريك مفصل.']],
      ['Static stretching', 'إطالة ثابتة', ['A sustained stretch to mild tension without pain: about 20–30 seconds, 2–4 repetitions.', 'إطالة ثابتة لحد شد خفيف من غير ألم: حوالي 20–30 ثانية و2–4 تكرارات.']]
    ],
    contra: [
      ['Deep vein thrombosis or thrombophlebitis; do not massage the area', 'جلطة الأوردة العميقة أو التهاب الوريد؛ مفيش مساج في المنطقة'],
      ['Acute inflammation, fresh fracture, hematoma or myositis ossificans risk', 'التهاب حاد أو كسر حديث أو ورم دموي أو خطر تعظّم العضلة'],
      ['Open wounds, skin infection, rashes, burns, or fragile skin', 'جروح مفتوحة أو عدوى جلدية أو طفح أو حروق أو جلد هش'],
      ['Local malignancy, fever or systemic infection', 'ورم موضعي أو حمى أو عدوى عامة'],
      ['Bleeding disorders or anticoagulants (use very light pressure only), severe osteoporosis (light pressure)', 'اضطرابات النزف أو مميعات الدم (ضغط خفيف جداً بس) وهشاشة العظام الشديدة (ضغط خفيف)']
    ]
  },
  tape: [
    { id: 'kt', icon: '🎗️', en: 'Kinesio (elastic) taping', ar: 'تيب كينيزيو (مرن)',
      what: ['Elastic cotton tape with an adhesive backing that stretches up to about 120–140% of its length. Used to support muscles and joints and to influence pain and swelling without limiting motion.', 'تيب قطني مرن بلاصق بيتمدد حوالي 120–140% من طوله. بيُستخدم لدعم العضلات والمفاصل والتأثير على الألم والورم من غير تقييد الحركة.'],
      how: [['Skin: clean, dry, shaved if hairy, free of oil; round the corners of each strip; tear the paper in the middle and apply the anchors with NO stretch (0%).', 'الجلد: نضيف وجاف ومحلوق لو في شعر ومن غير زيت؛ دوّر أطراف كل شريط؛ اقطع الورق في النص وثبّت الأطراف من غير شد (0%).'], ['Muscle facilitation: apply from the origin to the insertion with about 15–25% stretch. Muscle inhibition: from the insertion to the origin with about 15–25%.', 'تنشيط العضلة: من المنشأ للمدخل بشد حوالي 15–25%. تثبيط العضلة: من المدخل للمنشأ بشد حوالي 15–25%.'], ['Fascia / correction: about 25–50% stretch over the area. Lymphatic / swelling: a fan shape with about 0–15% stretch, anchored at a healthy area.', 'اللفافة / التصحيح: شد حوالي 25–50% فوق المنطقة. ورم / ليمفاوي: شكل مروحة بشد حوالي 0–15% مع تثبيت عند منطقة سليمة.'], ['Rub the tape to activate the glue. Usually worn for 3–5 days, including showers.', 'افرك التيب لتنشيط الغراء. بيتلبس عادة 3–5 أيام حتى مع الاستحمام.']],
      ind: [['Muscle strain and tendinopathy, as an adjunct', 'شد العضلات والتهاب الأوتار كعلاج مساعد'], ['Postural correction cues (shoulder, back)', 'تنبيه لتصحيح الوضعية (الكتف والضهر)'], ['Post-operative or traumatic swelling in selected cases', 'ورم بعد الجراحة أو الإصابة في حالات مختارة']],
      contra: [['Allergy to adhesive, fragile or broken skin, open wounds, active infection', 'حساسية من اللاصق أو جلد هش أو مجروح أو عدوى نشطة'], ['Deep vein thrombosis, active cancer over the area, severe circulatory problems or heart failure with oedema (lymph taping)', 'جلطة أوردة عميقة أو ورم نشط في المنطقة أو مشاكل دورة شديدة أو قصور قلب مع ورم (تيب ليمفاوي)'], ['Diabetic neuropathy or reduced skin sensation: be very careful', 'اعتلال أعصاب السكر أو ضعف الإحساس: حذر شديد']] },
    { id: 'rigid', icon: '🧷', en: 'Rigid (athletic / zinc oxide) taping', ar: 'التيب الصلب (رياضي)',
      what: ['Non-elastic cotton tape (commonly 3.8 cm wide) that limits unwanted joint motion and gives support during sport or after an injury.', 'تيب قطني غير مرن (غالباً عرض 3.8 سم) بيحدد الحركة غير المرغوبة للمفصل وبيدّي دعم أثناء الرياضة أو بعد إصابة.'],
      how: [['Prepare the skin; apply an underwrap (pre-wrap) over the area; add anchor strips on the skin above and below the joint, without compressing.', 'جهّز الجلد؛ حط لفة تحتية (pre-wrap) فوق المنطقة؛ وحط شرايط تثبيت فوق وتحت المفصل من غير ضغط.'], ['Ankle (inversion sprain): stirrups from medial to lateral to limit inversion, figure-of-eight and heel-lock strips, then cover with closing strips. Keep the ankle in neutral dorsiflexion while taping.', 'الكاحل (التواء للداخل): شرايط ركاب من الإنسي للوحشي لتحديد القلب للداخل وشرايط 8 وقفل الكعب ثم شرايط غلق. خلي الكاحل في وضع محايد أثناء اللف.'], ['Check circulation (capillary refill, colour, warmth, sensation) after application and ask about pain, numbness or tingling.', 'افحص الدورة (امتلاء الشعيرات واللون والدفء والإحساس) بعد اللف واسأل عن ألم أو تنميل أو وخز.'], ['Use for the activity only; remove carefully with tape scissors afterwards and check the skin.', 'استخدمه للنشاط بس؛ وشيله بحرص بمقص تيب بعد كده وافحص الجلد.']],
      ind: [['Ankle and finger sprains, support during sport', 'التواء الكاحل والأصابع ودعم أثناء الرياضة'], ['Protection of a healing ligament in the return-to-sport stage', 'حماية رباط بيلتئم في مرحلة العودة للرياضة'], ['Temporary immobilisation of a joint (e.g. buddy taping of fingers)', 'تثبيت مؤقت لمفصل (مثل ربط أصبع بجنبه)']],
      contra: [['Allergy to adhesive, fragile or broken skin, open wounds', 'حساسية من اللاصق أو جلد هش أو مجروح'], ['Circulatory problems, diabetes with neuropathy, swelling that is increasing, suspected fracture or acute injury not yet assessed', 'مشاكل دورة أو سكر مع اعتلال أعصاب أو ورم بيزيد أو اشتباه كسر أو إصابة حادة لم تُقيَّم'], ['Tape too tight: remove immediately if throbbing, numbness, colour change or severe pain appears', 'لو التيب ضيق: شيله فوراً لو في نبض أو تنميل أو تغير لون أو ألم شديد']] },
    { id: 'mcc', icon: '🦵', en: 'Patellar taping (McConnell)', ar: 'تيب الرضفة (ماكونيل)',
      what: ['A rigid tape technique that corrects the position of the patella (glide, tilt, rotation) in patellofemoral pain, so the patient can exercise with less pain.', 'تقنية تيب صلب بتصحح وضع الرضفة (انزلاق وميل ودوران) في ألم الرضفة الفخذية، فالمريض يقدر يتمرن بألم أقل.'],
      how: [['Assess the patellar position (glide, tilt, rotation) and test a correction while the patient squats or steps down: the correct direction reduces the pain at once.', 'قيّم وضع الرضفة (انزلاق وميل ودوران) وجرب التصحيح والمريض بيعمل squat أو نزول سلمة: الاتجاه الصح بيقلل الألم فوراً.'], ['Apply a covering tape first (hypoallergenic), then the rigid tape pulling the patella usually medially or correcting the tilt, with soft tissue gathered in the direction of the pull.', 'حط تيب حماية الأول (مضاد للحساسية) ثم التيب الصلب بيشد الرضفة غالباً للداخل أو يصحح الميل مع تجميع الأنسجة الرخوة في اتجاه الشد.'], ['Combine with quadriceps (vastus medialis), hip abductor and external rotator strengthening, and stretching of tight lateral structures.', 'اجمعه مع تقوية الرباعية (الأنسية المائلة) ومبعدات الورك والدوارات للخارج وإطالة التراكيب الجانبية المشدودة.']],
      ind: [['Patellofemoral pain syndrome (anterior knee pain) as an adjunct', 'متلازمة ألم الرضفة الفخذية (ألم الركبة الأمامي) كعلاج مساعد'], ['Patellar maltracking with pain during stairs or squats', 'سوء مسار الرضفة مع ألم أثناء السلم أو الـ squat']],
      contra: [['Skin allergy to tape, open wounds, circulation problems', 'حساسية من التيب أو جروح أو مشاكل دورة'], ['Acute patellar dislocation or a suspected fracture until assessed; effusion that is increasing', 'خلع الرضفة الحاد أو اشتباه كسر لحد التقييم؛ أو انصباب بيزيد']] }
  ],
  joints: [
    { id: 'shoulder', rest: ['About 55° abduction and 30° horizontal adduction (scaption), neutral rotation', 'حوالي 55° تبعيد و30° تقريب أفقي (scaption) ودوران محايد'], close: ['Full abduction with lateral rotation', 'تبعيد كامل مع دوران خارجي'], cap: ['Lateral rotation is most limited, then abduction, then medial rotation', 'الدوران الخارجي هو الأكتر تقييداً ثم التبعيد ثم الدوران الداخلي'],
      glides: [['Caudal (inferior) glide of the humeral head', 'increases abduction', 'انزلاق سفلي لرأس العضد', 'بيزوّد التبعيد'], ['Posterior glide', 'increases flexion and medial rotation', 'انزلاق خلفي', 'بيزوّد الثني والدوران الداخلي'], ['Anterior glide', 'increases extension and lateral rotation', 'انزلاق أمامي', 'بيزوّد البسط والدوران الخارجي'], ['Lateral distraction', 'general pain relief and mobility', 'شد جانبي', 'تسكين عام وتحسين الحركة']],
      note: ['Frozen shoulder: use grades I–II when irritable, III–IV when stiff; always respect pain and avoid forcing end-range in the acute stage.', 'الكتف المتجمد: استخدم I–II لما يكون حساس وIII–IV لما يكون متيبس؛ واحترم الألم وتجنب الإجبار في المرحلة الحادة.'],
      rel: [['bone', '^(Humerus|Scapula)$|^Humerus|^Scapula']] },
    { id: 'elbow', rest: ['About 70° flexion with about 10° supination', 'حوالي 70° ثني مع 10° دوران للخارج (supination)'], close: ['Humeroulnar: extension with supination. Radiohumeral: 90° flexion and 5° supination', 'العضدي الزندي: بسط مع supination. العضدي الكعبري: 90° ثني و5° supination'], cap: ['Flexion is more limited than extension', 'الثني أكتر تقييداً من البسط'],
      glides: [['Distraction (long-axis traction) of the ulna', 'general mobility and pain relief', 'شد محوري للزند', 'تحسين الحركة وتسكين الألم'], ['Medial and lateral glides of the ulna', 'general joint play and gripping problems', 'انزلاق إنسي ووحشي للزند', 'مرونة المفصل ومشاكل القبض'], ['Radial head glides (anterior / posterior)', 'forearm rotation', 'انزلاق رأس الكعبرة (أمامي / خلفي)', 'دوران الساعد']],
      note: ['After fractures or immobilisation: avoid aggressive stretching because of the risk of myositis ossificans.', 'بعد الكسور أو التجبيس: تجنب الإطالة العنيفة بسبب خطر تعظّم العضلة.'],
      rel: [['bone', '^(Humerus|Ulna|Radius)$|^Humerus|^Ulna|^Radius']] },
    { id: 'wrist', rest: ['Neutral with slight ulnar deviation', 'محايد مع ميل بسيط ناحية الزند'], close: ['Full extension (radiocarpal)', 'البسط الكامل (الرسغي الكعبري)'], cap: ['Flexion and extension are equally limited', 'الثني والبسط محدودين بنفس القدر'],
      glides: [['Dorsal glide of the carpals on the radius', 'increases flexion', 'انزلاق ظهري للعظيمات على الكعبرة', 'بيزوّد الثني'], ['Volar (palmar) glide of the carpals', 'increases extension', 'انزلاق راحي للعظيمات', 'بيزوّد البسط'], ['Radial and ulnar glides, distraction', 'ulnar / radial deviation and pain relief', 'انزلاق كعبري وزندي وشد', 'الميل للزند / للكعبرة وتسكين الألم']],
      note: ['After a distal radius fracture: start only after clearance, with grades I–II then progress.', 'بعد كسر الكعبرة السفلية: ابدأ بعد الموافقة بدرجات I–II ثم تدرّج.'],
      rel: [['bone', '^(Radius|Ulna|Scaphoid|Lunate|Triquetrum|Capitate)$|^Radius|^Scaphoid|^Lunate|^Capitate']] },
    { id: 'hip', rest: ['About 30° flexion, 30° abduction and slight lateral rotation', 'حوالي 30° ثني و30° تبعيد ودوران خارجي بسيط'], close: ['Full extension with medial rotation (and abduction)', 'البسط الكامل مع الدوران الداخلي (والتبعيد)'], cap: ['Medial rotation, flexion and abduction are the most limited, with a small loss of extension', 'الدوران الداخلي والثني والتبعيد الأكتر تقييداً مع فقد بسيط في البسط'],
      glides: [['Long-axis distraction', 'pain relief and general mobility', 'شد محوري', 'تسكين الألم وتحسين الحركة'], ['Lateral distraction (hip flexed to about 90°)', 'increases flexion', 'شد جانبي (ورك مثني حوالي 90°)', 'بيزوّد الثني'], ['Posterior glide of the femoral head', 'increases flexion and medial rotation', 'انزلاق خلفي لرأس الفخذ', 'بيزوّد الثني والدوران الداخلي'], ['Anterior glide', 'increases extension and lateral rotation', 'انزلاق أمامي', 'بيزوّد البسط والدوران الخارجي']],
      note: ['Hip pain with a hip replacement, avascular necrosis or a suspected femoral neck fracture: do not mobilise before medical clearance.', 'ألم الورك مع تغيير مفصل أو نخر لا وعائي أو اشتباه كسر رقبة الفخذ: متحرّكش المفصل قبل الموافقة الطبية.'],
      rel: [['bone', '^(Femur|Hip bone)$|^Femur|^Hip bone']] },
    { id: 'knee', rest: ['About 25° flexion', 'حوالي 25° ثني'], close: ['Full extension with lateral rotation of the tibia (screw-home)', 'البسط الكامل مع دوران الظنبوب للخارج (screw-home)'], cap: ['Flexion is more limited than extension', 'الثني أكتر تقييداً من البسط'],
      glides: [['Posterior glide of the tibia on the femur', 'increases flexion', 'انزلاق خلفي للظنبوب على الفخذ', 'بيزوّد الثني'], ['Anterior glide of the tibia', 'increases extension', 'انزلاق أمامي للظنبوب', 'بيزوّد البسط'], ['Inferior glide of the patella', 'increases flexion', 'انزلاق سفلي للرضفة', 'بيزوّد الثني'], ['Superior glide of the patella', 'increases extension', 'انزلاق علوي للرضفة', 'بيزوّد البسط'], ['Medial / lateral patellar glides', 'patellar mobility', 'انزلاق إنسي / وحشي للرضفة', 'حركة الرضفة']],
      note: ['After ACL or knee replacement surgery follow the surgeon\'s protocol for range and loading before any mobilisation.', 'بعد جراحة الرباط الصليبي أو تغيير الركبة اتبع بروتوكول الجراح للمدى والتحميل قبل أي تحريك.'],
      rel: [['bone', '^(Femur|Tibia|Patella)$|^Femur|^Tibia|^Patella']] },
    { id: 'ankle', rest: ['About 10° plantarflexion, midway between inversion and eversion', 'حوالي 10° ثني أخمصي في النص بين القلب للداخل والخارج'], close: ['Full dorsiflexion (talocrural)', 'الثني الظهري الكامل (الكاحل)'], cap: ['Plantarflexion is more limited than dorsiflexion', 'الثني الأخمصي أكتر تقييداً من الظهري'],
      glides: [['Posterior glide of the talus', 'increases dorsiflexion', 'انزلاق خلفي لعظمة الكاحل (talus)', 'بيزوّد الثني الظهري'], ['Anterior glide of the talus', 'increases plantarflexion', 'انزلاق أمامي لعظمة الكاحل (talus)', 'بيزوّد الثني الأخمصي'], ['Long-axis distraction', 'pain relief and general mobility', 'شد محوري', 'تسكين الألم وتحسين الحركة'], ['Subtalar: calcaneal medial / lateral glide', 'inversion / eversion', 'تحت الكاحل: انزلاق إنسي / وحشي للعقب', 'القلب للداخل / للخارج']],
      note: ['Ankle sprain: dorsiflexion is often lost after an inversion sprain; screen for fracture (Ottawa ankle rules) before mobilising.', 'التواء الكاحل: بيتفقد الثني الظهري كتير بعد الالتواء للداخل؛ استبعد الكسر (قواعد أوتاوا) قبل التحريك.'],
      rel: [['bone', '^(Tibia|Fibula|Talus|Calcaneus)$|^Tibia|^Fibula|^Talus|^Calcaneus']] },
    { id: 'cervical', rest: ['Neutral, about midway between flexion and extension', 'محايد في النص تقريباً بين الثني والبسط'], close: ['Full extension (facet joints)', 'البسط الكامل (المفاصل الوجهية)'], cap: ['Side flexion and rotation are equally limited, then extension', 'الميل الجانبي والدوران محدودين بنفس القدر ثم البسط'],
      glides: [['Central posterior-anterior (PA) glide on the spinous process', 'general mobility and central pain', 'انزلاق خلفي أمامي (PA) مركزي على الشوكة', 'تحسين الحركة والألم المركزي'], ['Unilateral PA glide on the articular pillar', 'one-sided stiffness and pain', 'انزلاق PA من جانب واحد على العمود المفصلي', 'تيبس وألم في جانب واحد'], ['Transverse glide', 'rotation and side flexion', 'انزلاق عرضي', 'الدوران والميل الجانبي'], ['Traction / distraction (manual)', 'nerve root pain, muscle guarding', 'شد يدوي', 'ألم جذر العصب وتشنج وقائي']],
      note: ['Screen for red flags and vertebral artery risk (dizziness, double vision, slurred speech, trouble swallowing, drop attacks, nausea, nystagmus, numbness) before any technique. Avoid end-range rotation and extension with grade V.', 'افحص العلامات الحمراء وخطر الشريان الفقري (دوخة وزغللة ازدواج وتلعثم وصعوبة بلع وسقوط مفاجئ وغثيان ورأرأة وتنميل) قبل أي تقنية. وتجنب الدوران والبسط في نهاية المدى مع الدرجة V.'],
      rel: [['bone', '^Cervical vertebra|^Atlas|^Axis']] },
    { id: 'thoracic', rest: ['Neutral', 'محايد'], close: ['Full extension', 'البسط الكامل'], cap: ['Side flexion and rotation are equally limited, then extension', 'الميل الجانبي والدوران محدودين بنفس القدر ثم البسط'],
      glides: [['Central and unilateral PA glides on the thoracic vertebrae', 'extension and rotation stiffness', 'انزلاق PA مركزي وجانبي على فقرات الصدر', 'تيبس البسط والدوران'], ['Rib springing / costotransverse glides', 'rib stiffness and breathing', 'نط الأضلاع / انزلاق الضلعي المستعرض', 'تيبس الأضلاع والتنفس'], ['Transverse glide', 'rotation', 'انزلاق عرضي', 'الدوران']],
      note: ['Sharp chest pain, pain with deep breathing or associated cough/fever: screen for medical causes before treatment.', 'ألم صدر حاد أو ألم مع التنفس العميق أو كحة / حرارة: استبعد الأسباب الطبية قبل العلاج.'],
      rel: [['bone', '^Thoracic vertebra']] },
    { id: 'lumbar', rest: ['Neutral, midway between flexion and extension', 'محايد في النص بين الثني والبسط'], close: ['Full extension', 'البسط الكامل'], cap: ['Side flexion and rotation are equally limited, then extension', 'الميل الجانبي والدوران محدودين بنفس القدر ثم البسط'],
      glides: [['Central PA glide on the spinous process', 'general mobility and central low back pain', 'انزلاق PA مركزي على الشوكة', 'تحسين الحركة وألم أسفل الضهر المركزي'], ['Unilateral PA glide on the transverse process', 'unilateral pain and stiffness', 'انزلاق PA جانبي على الناتئ المستعرض', 'ألم وتيبس من جانب واحد'], ['Transverse glide and rotation techniques', 'rotation and side flexion', 'انزلاق عرضي وتقنيات الدوران', 'الدوران والميل الجانبي']],
      note: ['Never mobilise with cauda equina signs (saddle numbness, bladder or bowel changes), progressive weakness, or suspected fracture or infection.', 'ممنوع التحريك لو في علامات ذيل الحصان (تنميل منطقة السرج وتغير التبول أو التبرز) أو ضعف متزايد أو اشتباه كسر أو عدوى.'],
      rel: [['bone', '^Lumbar vertebra|^Sacrum']] }
  ],
  safety: {
    contra: [
      ['Unhealed fracture, joint instability or dislocation', 'كسر غير ملتئم أو عدم ثبات أو خلع في المفصل'],
      ['Tumour, infection (septic arthritis, osteomyelitis), or unexplained night pain with weight loss', 'ورم أو عدوى (التهاب مفصل صديدي أو التهاب عظم) أو ألم ليلي بدون سبب مع نزول وزن'],
      ['Cauda equina syndrome, spinal cord compression or progressive neurological deficit', 'متلازمة ذيل الحصان أو ضغط على النخاع أو عجز عصبي متزايد'],
      ['Vertebral artery insufficiency or upper cervical instability (rheumatoid arthritis, Down syndrome, trauma): no cervical manipulation', 'قصور الشريان الفقري أو عدم ثبات أعلى الرقبة (روماتويد أو داون أو إصابة): ممنوع مانيبيوليشن الرقبة'],
      ['Acute inflammation / hot swollen joint, deep vein thrombosis', 'التهاب حاد / مفصل ساخن ومنتفخ أو جلطة أوردة عميقة']
    ],
    caution: [
      ['Osteoporosis (use gentle grades), long-term steroids, anticoagulants', 'هشاشة العظام (درجات لطيفة) وكورتيزون طويل المدى ومميعات الدم'],
      ['Hypermobility or Ehlers-Danlos: stability work is usually better than stretching', 'مرونة زايدة أو إهلرز دانلوس: تمارين الثبات غالباً أحسن من الإطالة'],
      ['Pregnancy (position and technique choice), rheumatoid arthritis, and recent surgery', 'الحمل (اختيار الوضع والتقنية) والروماتويد وجراحة حديثة'],
      ['Highly irritable pain: start with grades I–II and short bouts', 'ألم شديد الحساسية: ابدأ بدرجات I–II ودفعات قصيرة']
    ],
    tips: [
      ['Get informed consent, explain what you will do, and stop at any time on request.', 'خد موافقة المريض واشرح هتعمل إيه ووقّف في أي وقت لو طلب.'],
      ['Test first with the smallest dose, then reassess; change one variable at a time.', 'ابدأ بأقل جرعة ثم أعد التقييم؛ وغيّر متغير واحد كل مرة.'],
      ['Techniques are learned hands-on with a qualified instructor; this app is a study reference, not a replacement for supervised practice.', 'التقنيات بتتعلم عملياً مع مدرّب مؤهل؛ وده التطبيق مرجع للمذاكرة مش بديل عن التدريب بإشراف.']
    ]
  }
};

/* ب4 part 2: more joints, step-by-step techniques, regional taping, trigger-point map (draft - pending physiotherapist review) */
(function () {
  const M = window.MANUAL; if (!M) return;
  M.joints.push(
    { id: 'fingers', en: 'Fingers and thumb (MCP / IP)', ar: 'الأصابع والإبهام (MCP / IP)', rest: ['Slight flexion (about 10–20°) in the MCP and IP joints', 'ثني بسيط (حوالي 10–20°) في المفاصل'], close: ['MCP: full flexion · IP: full extension · thumb CMC: full opposition', 'MCP: ثني كامل · IP: بسط كامل · الإبهام CMC: مقابلة كاملة'], cap: ['MCP and IP: flexion is more limited than extension (in general)', 'MCP وIP: الثني أكتر تقييداً من البسط (عموماً)'],
      glides: [['Distraction (long-axis traction)', 'pain relief and general mobility', 'شد محوري', 'تسكين الألم وتحسين الحركة'], ['Dorsal glide of the proximal phalanx on the metacarpal head', 'increases extension', 'انزلاق ظهري للسلامية القريبة على رأس المشطية', 'بيزوّد البسط'], ['Volar glide of the proximal phalanx', 'increases flexion', 'انزلاق راحي للسلامية القريبة', 'بيزوّد الثني'], ['Radial and ulnar glides', 'finger abduction / adduction and joint play', 'انزلاق كعبري وزندي', 'تبعيد وتقريب الأصابع ومرونة المفصل']],
      note: ['After a finger fracture or tendon repair, follow the surgeon or hand-therapy protocol before any mobilisation.', 'بعد كسر الإصبع أو إصلاح وتر اتبع بروتوكول الجراح أو علاج اليد قبل أي تحريك.'], rel: [['bone', 'phalanx – (Thumb|Index finger|Middle finger|Ring finger|Little finger)|^Metacarpal']] },
    { id: 'toes', en: 'Toes (MTP / IP)', ar: 'أصابع القدم (MTP / IP)', rest: ['Neutral to slight extension', 'محايد لبسط بسيط'], close: ['MTP: full extension', 'MTP: البسط الكامل'], cap: ['Great toe (1st MTP): extension is more limited than flexion (hallux rigidus pattern)', 'الإبهام (MTP الأول): البسط أكتر تقييداً من الثني (نمط hallux rigidus)'],
      glides: [['Distraction', 'pain relief and mobility', 'شد محوري', 'تسكين الألم وتحسين الحركة'], ['Dorsal glide of the proximal phalanx', 'increases extension (important for toe-off in gait)', 'انزلاق ظهري للسلامية القريبة', 'بيزوّد البسط (مهم لترك الأرض في المشي)'], ['Plantar glide of the proximal phalanx', 'increases flexion', 'انزلاق أخمصي للسلامية القريبة', 'بيزوّد الثني']],
      note: ['Painful, hot, swollen big toe: think of gout or infection before mobilising.', 'إصبع كبير مؤلم وساخن ومنتفخ: فكّر في النقرس أو العدوى قبل التحريك.'], rel: [['bone', 'phalanx – .*toe|^Metatarsal']] },
    { id: 'si', en: 'Sacroiliac joint', ar: 'المفصل الحرقفي العجزي (SI)', rest: ['Neutral, supine or side-lying with the hips slightly flexed', 'محايد، على الضهر أو على الجنب مع ثني بسيط للوركين'], close: ['Nutation (sacral base moves forward) is the more stable (close-packed) position', 'الـ nutation (قاعدة العجز للأمام) هو الوضع الأكتر ثباتاً'], cap: ['The SI joint has no clear capsular pattern; pain with load transfer or provocation tests', 'المفصل مفيهوش نمط كبسولي واضح؛ الألم بيظهر مع نقل الحمل واختبارات الاستفزاز'],
      glides: [['Posterior glide of the ilium on the sacrum (e.g. through the femur or the ASIS)', 'mobility of the posterior ilium / pain relief', 'انزلاق خلفي للحرقفة على العجز', 'حركة الحرقفة الخلفية وتسكين الألم'], ['Anterior glide / rotation of the ilium', 'anterior rotation mobility', 'انزلاق أو دوران أمامي للحرقفة', 'حركة الدوران الأمامي'], ['Sacral springing (PA pressure on the sacrum)', 'general mobility and pain relief', 'ضغط PA على العجز', 'تحسين الحركة وتسكين الألم']],
      note: ['Diagnose with a cluster of provocation tests (e.g. at least 3 of 5 positive), not a single test. Pregnancy-related pelvic girdle pain: gentle techniques and support belts.', 'شخّص بمجموعة اختبارات استفزاز (مثلاً 3 من 5 إيجابية على الأقل) مش اختبار واحد. ألم الحوض مع الحمل: تقنيات لطيفة وأحزمة دعم.'], rel: [['bone', '^(Sacrum|Hip bone)']] }
  );
  M.techs = {
    shoulder: [
      ['Caudal (inferior) glide of the humeral head', 'انزلاق سفلي لرأس العضد', ['Supine or sitting, arm supported in about 55° abduction (resting position)', 'على الضهر أو جالس والذراع مدعومة في حوالي 55° تبعيد'], ['Stabilise the scapula with one hand; the other hand on the upper humerus close to the joint line', 'ثبّت اللوح بيد؛ واليد التانية على أعلى العضد قرب خط المفصل'], ['Push the humeral head down (towards the feet), parallel to the glenoid surface', 'ادفع رأس العضد لأسفل (ناحية الرجلين) موازي لسطح الحقانية'], ['Increases abduction; start with grades I–II if irritable, III–IV if stiff', 'بيزوّد التبعيد؛ ابدأ بـ I–II لو حساس وبـ III–IV لو متيبس']],
      ['Posterior glide of the humeral head', 'انزلاق خلفي لرأس العضد', ['Supine, arm in about 55° abduction and slight horizontal adduction, forearm resting on the therapist', 'على الضهر والذراع حوالي 55° تبعيد مع تقريب أفقي بسيط والساعد مرتاح على المعالج'], ['One hand behind the scapula as a support; the other hand over the front of the humeral head', 'يد خلف اللوح كدعم؛ واليد التانية فوق مقدمة رأس العضد'], ['Push the head backwards, in the plane of the glenoid', 'ادفع الرأس للخلف في مستوى الحقانية'], ['Increases flexion and medial rotation', 'بيزوّد الثني والدوران الداخلي']]
    ],
    elbow: [
      ['Distraction of the humeroulnar joint', 'شد المفصل العضدي الزندي', ['Supine, elbow in about 70° flexion, forearm supinated and supported', 'على الضهر والكوع حوالي 70° ثني والساعد supination ومدعوم'], ['One hand holds the distal humerus; the other grasps the proximal ulna', 'يد على أسفل العضد؛ والتانية ماسكة أعلى الزند'], ['Pull the ulna away from the humerus along the ulna\'s long axis', 'اشد الزند بعيد عن العضد في محور الزند'], ['Pain relief and general mobility, especially flexion', 'تسكين الألم وتحسين الحركة خصوصاً الثني']]
    ],
    wrist: [
      ['Dorsal glide of the carpals on the radius', 'انزلاق ظهري للعظيمات على الكعبرة', ['Sitting or supine, forearm pronated on a table, wrist at the edge', 'جالس أو على الضهر والساعد pronation على ترابيزة والرسغ على الحافة'], ['Stabilise the distal radius and ulna; the other hand holds the proximal carpal row', 'ثبّت أسفل الكعبرة والزند؛ واليد التانية ماسكة الصف القريب للعظيمات'], ['Glide the carpals dorsally (towards the back of the hand)', 'اعمل انزلاق للعظيمات ناحية ظهر اليد'], ['Increases wrist flexion', 'بيزوّد ثني الرسغ']],
      ['Volar glide of the carpals on the radius', 'انزلاق راحي للعظيمات على الكعبرة', ['Same position, forearm supinated', 'نفس الوضع والساعد supination'], ['Stabilise the forearm; the other hand on the proximal carpals', 'ثبّت الساعد؛ واليد التانية على العظيمات القريبة'], ['Glide the carpals towards the palm', 'انزلاق العظيمات ناحية الكف'], ['Increases wrist extension', 'بيزوّد بسط الرسغ']]
    ],
    hip: [
      ['Long-axis distraction of the hip', 'شد الورك في محور الرجل', ['Supine, hip in the resting position (about 30° flexion, 30° abduction)', 'على الضهر والورك في وضع الراحة (حوالي 30° ثني و30° تبعيد)'], ['Hold above the ankle (or a belt around the thigh); the other hand or a belt stabilises the pelvis', 'امسك فوق الكاحل (أو حزام حوالين الفخذ)؛ ويد أو حزام يثبت الحوض'], ['Pull the leg along its long axis', 'اشد الرجل في محورها'], ['Pain relief and general mobility', 'تسكين الألم وتحسين الحركة']],
      ['Posterior glide of the femoral head', 'انزلاق خلفي لرأس الفخذ', ['Supine, hip flexed to about 90° and slightly adducted', 'على الضهر والورك مثني حوالي 90° مع تقريب بسيط'], ['Both hands (or the heel of the hand) over the knee / femur, pushing down the line of the femur', 'اليدين على الركبة / الفخذ تدفع في اتجاه خط الفخذ'], ['Push the thigh posteriorly, with the pelvis stabilised on the bed', 'ادفع الفخذ للخلف والحوض ثابت على السرير'], ['Increases hip flexion and medial rotation', 'بيزوّد ثني الورك والدوران الداخلي']]
    ],
    knee: [
      ['Posterior glide of the tibia on the femur', 'انزلاق خلفي للظنبوب على الفخذ', ['Supine, knee flexed to the available range, foot on the bed (or sitting)', 'على الضهر والركبة مثنية لحد المدى المتاح والقدم على السرير (أو جالس)'], ['Hands around the upper tibia, thumbs on the tibial tuberosity; stabilise the foot with your body', 'اليدين حوالين أعلى الظنبوب والإبهامين على الحدبة الظنبوبية وثبّت القدم بجسمك'], ['Push the tibia backwards, parallel to the tibial plateau', 'ادفع الظنبوب للخلف موازي لهضبة الظنبوب'], ['Increases knee flexion (check the PCL and posterior sag first)', 'بيزوّد ثني الركبة (افحص الرباط الصليبي الخلفي والـ sag الأول)']],
      ['Inferior glide of the patella', 'انزلاق سفلي للرضفة', ['Supine, knee extended and relaxed with a small roll under the knee', 'على الضهر والركبة مفرودة ومرتخية مع لفة صغيرة تحتها'], ['Heel of the hand over the upper pole (base) of the patella', 'كعب اليد فوق القطب العلوي للرضفة'], ['Glide the patella towards the foot', 'اعمل انزلاق للرضفة ناحية القدم'], ['Increases knee flexion (patellar mobility)', 'بيزوّد ثني الركبة (حركة الرضفة)']]
    ],
    ankle: [
      ['Posterior glide of the talus', 'انزلاق خلفي لعظمة الكاحل (talus)', ['Supine, heel on the bed (or a towel), foot in a resting position', 'على الضهر والكعب على السرير (أو فوطة) والقدم في وضع الراحة'], ['Stabilise the lower leg; the other hand holds the front of the talus (over the dorsum of the foot)', 'ثبّت أسفل الساق؛ واليد التانية على مقدمة الـ talus (فوق ظهر القدم)'], ['Push the talus backwards, towards the heel and the bed', 'ادفع الـ talus للخلف ناحية الكعب والسرير'], ['Increases dorsiflexion (after an ankle sprain or immobilisation)', 'بيزوّد الثني الظهري (بعد التواء أو تجبيس)']]
    ],
    cervical: [
      ['Central PA glide (C2–C7)', 'انزلاق PA مركزي (C2–C7)', ['Prone, forehead resting on the hands, neck in a neutral position', 'على البطن والجبهة على اليدين والرقبة في وضع محايد'], ['Thumbs together on the spinous process of the segment, with the fingers relaxed on the side of the neck', 'الإبهامين مع بعض على شوكة الفقرة والأصابع مرتاحة على جنب الرقبة'], ['Push gently forwards (anteriorly), then oscillate with your body weight', 'اضغط برفق للأمام ثم اعمل تذبذب بوزن جسمك'], ['General mobility and central pain; start with grades I–II', 'تحسين الحركة والألم المركزي؛ ابدأ بـ I–II']],
      ['Unilateral PA glide', 'انزلاق PA من جانب واحد', ['Prone, head slightly rotated away if comfortable', 'على البطن والراس مدار بعيداً بشوية لو مريح'], ['Thumbs on the articular pillar (just lateral to the spinous process)', 'الإبهامين على العمود المفصلي (جنب الشوكة)'], ['Push gently anteriorly and slightly medially', 'اضغط برفق للأمام ولجوة بشوية'], ['One-sided stiffness and pain; screen red flags first', 'تيبس وألم من جانب واحد؛ افحص العلامات الحمراء الأول']]
    ],
    thoracic: [
      ['Central PA glide (T1–T12)', 'انزلاق PA مركزي (T1–T12)', ['Prone with the arms by the side or a pillow under the chest', 'على البطن والذراعين جنب الجسم أو مخدة تحت الصدر'], ['Heel of the hand (or thumbs) on the spinous process; arms straight above the segment', 'كعب اليد (أو الإبهامين) على الشوكة والدراعين مفرودين فوق الفقرة'], ['Push gently anteriorly and oscillate with body weight', 'اضغط برفق للأمام وتذبذب بوزن الجسم'], ['Extension stiffness and central pain', 'تيبس البسط والألم المركزي']]
    ],
    lumbar: [
      ['Central PA glide (L1–L5)', 'انزلاق PA مركزي (L1–L5)', ['Prone with a pillow under the abdomen if needed for comfort', 'على البطن ومخدة تحت البطن لو محتاج للراحة'], ['Heel of the hand (or thumbs) on the spinous process; arms straight and your shoulders above the point of contact', 'كعب اليد (أو الإبهامين) على الشوكة والدراعين مفرودين والكتفين فوق نقطة التلامس'], ['Push anteriorly and oscillate rhythmically (about 2 per second)', 'اضغط للأمام وتذبذب بإيقاع (حوالي 2 في الثانية)'], ['General mobility and central low back pain; reassess the comparable sign', 'تحسين الحركة وألم أسفل الضهر المركزي؛ أعد تقييم العلامة المقارنة']],
      ['Unilateral PA glide', 'انزلاق PA من جانب واحد', ['Prone', 'على البطن'], ['Thumbs over the transverse process (about 2–3 cm lateral to the spinous process)', 'الإبهامين فوق الناتئ المستعرض (حوالي 2–3 سم جنب الشوكة)'], ['Push anteriorly with oscillations', 'اضغط للأمام بتذبذب'], ['One-sided pain and stiffness; the painful side first with grade I–II', 'ألم وتيبس من جانب واحد؛ ابدأ بالجانب المؤلم بدرجة I–II']]
    ],
    fingers: [
      ['Dorsal glide of the proximal phalanx', 'انزلاق ظهري للسلامية القريبة', ['Sitting, hand resting on a table or pillow', 'جالس واليد مرتاحة على ترابيزة أو مخدة'], ['Stabilise the metacarpal with one hand; hold the proximal phalanx with the other', 'ثبّت المشطية بيد؛ وامسك السلامية القريبة بالتانية'], ['Glide the phalanx towards the back of the hand', 'اعمل انزلاق للسلامية ناحية ظهر اليد'], ['Increases MCP extension; for flexion glide volarly', 'بيزوّد بسط MCP؛ وللثني اعمل انزلاق راحي']]
    ]
  };
  const tp = (id, icon, en, ar, loc, ref, cause, rel) => ({ id, icon, en, ar, loc, ref, cause, rel });
  M.tp = [
    tp('uptrap', '🔺', 'Upper trapezius', 'المنحرفة العلوية', ['Mid-point of the upper border, between the neck and the shoulder', 'منتصف الحافة العلوية بين الرقبة والكتف'], ['Side and back of the neck, behind the ear, towards the temple', 'جنب وخلف الرقبة وخلف الودن وناحية الصدغ'], ['Desk work, a heavy bag, stress, sleeping position', 'شغل مكتب وشنطة تقيلة وتوتر ووضع النوم'], [['muscle', '^Trapezius \\(Descending']]),
    tp('levator', '🔺', 'Levator scapulae', 'الرافعة للوح', ['Where the neck meets the shoulder, and at the superior angle of the scapula', 'مكان التقاء الرقبة بالكتف وعند الزاوية العلوية للوح'], ['The angle of the neck and the medial border of the scapula; painful neck rotation', 'زاوية الرقبة والحافة الإنسية للوح؛ ألم عند دوران الرقبة'], ['Forward head posture, a "stiff neck" after sleeping or phone use', 'تقدم الراس و"رقبة متيبسة" بعد النوم أو الموبايل'], [['muscle', '^Levator scapulae']]),
    tp('infra', '🔺', 'Infraspinatus', 'تحت الشوكة', ['The infraspinous fossa, below the spine of the scapula', 'الحفرة تحت شوكة اللوح'], ['Deep in the front of the shoulder and the lateral arm, sometimes to the forearm', 'عمق مقدمة الكتف وجنب الذراع وأحياناً الساعد'], ['Overhead throwing, rotator cuff overload', 'الرمي فوق الراس وحمل زايد على الكفة المدورة'], [['muscle', '^Infraspinatus']]),
    tp('supra', '🔺', 'Supraspinatus', 'فوق الشوكة', ['The supraspinous fossa, above the spine of the scapula', 'الحفرة فوق شوكة اللوح'], ['Lateral shoulder and upper arm, may reach the lateral elbow', 'جنب الكتف وأعلى الذراع وممكن يوصل للكوع الوحشي'], ['Overhead work and impingement', 'شغل فوق الراس والاحتكاك'], [['muscle', '^Supraspinatus']]),
    tp('rhomb', '🔺', 'Rhomboids', 'المعينيتان', ['Between the medial border of the scapula and the spine', 'بين الحافة الإنسية للوح والعمود'], ['Along the medial border of the scapula, a "knot" between the shoulder blades', 'على طول الحافة الإنسية للوح و"عقدة" بين الكتفين'], ['Rounded shoulders, long periods of sitting', 'تدوير الكتفين والجلوس الطويل'], [['muscle', '^Rhomboid']]),
    tp('scalene', '🔺', 'Scalenes', 'العضلات الأخمعية', ['The side of the neck above the first rib', 'جنب الرقبة فوق الضلع الأول'], ['Upper chest, upper back, and the arm down to the thumb and index finger (can mimic a nerve problem)', 'أعلى الصدر وأعلى الضهر والذراع لحد الإبهام والسبابة (ممكن تقلد مشكلة عصب)'], ['Breathing pattern problems, forward head posture', 'مشاكل نمط التنفس وتقدم الراس'], [['muscle', '^Scalenus']]),
    tp('quadlum', '🔺', 'Quadratus lumborum', 'المربعة القطنية', ['Between the 12th rib and the iliac crest, lateral to the erector spinae', 'بين الضلع الـ12 وقمة الحرقفة جنب الباسطات'], ['Lower back, iliac crest, the buttock and the lateral hip', 'أسفل الضهر وقمة الحرقفة والألية وجنب الورك'], ['Prolonged sitting, leg-length difference, lifting with a twist', 'جلوس طويل وفرق طول الرجلين ورفع مع لف'], [['muscle', '^Quadratus lumborum']]),
    tp('glutmed', '🔺', 'Gluteus medius', 'الألية المتوسطة', ['Below the iliac crest, in the upper outer buttock', 'تحت قمة الحرقفة في أعلى الألية الخارجي'], ['Lower back, sacrum, and the back and side of the buttock', 'أسفل الضهر والعجز وخلف وجنب الألية'], ['Weak hip abductors, running, prolonged standing', 'ضعف مبعدات الورك والجري والوقوف الطويل'], [['muscle', '^Gluteus medius']]),
    tp('piri', '🔺', 'Piriformis', 'الكمثرية', ['Deep in the buttock, between the sacrum and the greater trochanter', 'عمق الألية بين العجز والمدور الكبير'], ['Buttock, back of the hip and thigh; may irritate the sciatic nerve (piriformis syndrome)', 'الألية وخلف الورك والفخذ؛ وممكن يهيّج العصب الوركي'], ['Sitting for long periods, running, a fall on the buttock', 'جلوس طويل وجري ووقعة على الألية'], [['muscle', '^Piriformis']]),
    tp('gastroc', '🔺', 'Gastrocnemius', 'التوأمية', ['The belly of the calf', 'بطن السمانة'], ['Calf, the back of the knee, and sometimes the arch of the foot; night cramps', 'السمانة وخلف الركبة وأحياناً قوس القدم؛ وتشنج ليلي'], ['High heels, sudden increase in running, tight Achilles', 'كعب عالي وزيادة مفاجئة في الجري وأخيل مشدود'], [['muscle', '^Gastrocnemius']]),
    tp('tibant', '🔺', 'Tibialis anterior', 'الظنبوبية الأمامية', ['The upper third of the front of the shin, lateral to the tibia', 'الثلث العلوي من مقدمة الساق جنب الظنبوب'], ['The front of the shin and the big toe (dorsum)', 'مقدمة الساق وظهر الإبهام'], ['Shin splints, walking uphill, new running shoes', 'ألم مقدمة الساق ومشي على طلوع وحذاء جري جديد'], [['muscle', '^Tibialis anterior']]),
    tp('rectfem', '🔺', 'Rectus femoris / quadriceps', 'الرباعية', ['The middle of the front of the thigh', 'منتصف مقدمة الفخذ'], ['The front of the thigh and the knee, sometimes deep behind the patella', 'مقدمة الفخذ والركبة وأحياناً عمق خلف الرضفة'], ['Sports with kicking or sprinting, after knee injury', 'رياضات الركل أو العدو وبعد إصابة الركبة'], [['muscle', '^Rectus femoris']])
  ];
  M.tape.push(
    { id: 'kt_neck', icon: '🧣', en: 'Kinesio: neck and upper trapezius', ar: 'كينيزيو: الرقبة والمنحرفة العلوية',
      what: ['For neck and upper-trapezius pain or posture cueing, as an adjunct to exercise.', 'لألم الرقبة والمنحرفة العلوية أو تنبيه الوضعية، كعلاج مساعد للتمارين.'],
      how: [['Patient sitting with the neck in gentle side flexion away from the side being taped (to stretch the muscle).', 'المريض جالس والرقبة مائلة جانبياً بعيداً عن الجهة اللي هتتلزق (عشان العضلة تتمط).'], ['Anchor at the mastoid / base of the skull with no stretch; lay the tape along the upper trapezius with about 10–15% stretch towards the acromion; finish the end with no stretch.', 'ثبّت الأول عند الخشاء / قاعدة الجمجمة من غير شد؛ حط التيب على المنحرفة العلوية بشد حوالي 10–15% ناحية الأخرم؛ وانهي الطرف من غير شد.'], ['Rub to activate the glue; check the skin after 30 minutes.', 'افرك لتنشيط الغراء؛ وافحص الجلد بعد 30 دقيقة.']],
      ind: [['Upper trapezius tension, forward head posture cueing', 'شد المنحرفة العلوية وتنبيه تقدم الراس']],
      contra: [['Skin allergy or irritation, wounds, an area of recent radiotherapy', 'حساسية جلد أو تهيج أو جروح أو علاج إشعاعي حديث'], ['Do not use if you suspect a serious neck problem (red flags) before assessment', 'متستخدموش لو في اشتباه مشكلة رقبة خطيرة قبل التقييم']] },
    { id: 'kt_shoulder', icon: '💪', en: 'Kinesio: shoulder (deltoid / rotator cuff)', ar: 'كينيزيو: الكتف (الدالية / الكفة المدورة)',
      what: ['For shoulder pain with overhead activity or to support a weak or irritated rotator cuff, as an adjunct.', 'لألم الكتف مع الحركات فوق الراس أو لدعم كفة مدورة ضعيفة أو متهيجة، كعلاج مساعد.'],
      how: [['Patient sitting, the arm relaxed with the shoulder gently stretched across the body (horizontal adduction) for a deltoid strip.', 'المريض جالس والذراع مرتخية والكتف متمط برفق ناحية الجسم (تقريب أفقي) لشريط الدالية.'], ['Fan or Y-strip: anchor at the deltoid tuberosity (mid-upper arm) with no stretch; lay the tails up and over the shoulder with about 15–25% stretch towards the origin; end with no stretch.', 'شريط مروحة أو Y: ثبّت عند حدبة الدالية (منتصف أعلى الذراع) بدون شد؛ حط الذيلين لفوق وعلى الكتف بشد حوالي 15–25% ناحية المنشأ؛ وانهي من غير شد.'], ['Add a supraspinatus strip over the upper scapula if needed, with about 15–25% stretch.', 'ممكن تضيف شريط للفوق شوكية فوق اللوح بشد حوالي 15–25%.']],
      ind: [['Rotator cuff tendinopathy, subacromial pain, scapular dyskinesis cueing', 'التهاب الكفة المدورة وألم تحت الأخرم وتنبيه حركة اللوح']],
      contra: [['Skin allergy, wounds, fragile skin', 'حساسية جلد أو جروح أو جلد هش'], ['Unexplained shoulder pain with night pain, weight loss or a suspected tear or fracture: assess first', 'ألم كتف غير مفسر مع ألم ليلي أو نزول وزن أو اشتباه قطع أو كسر: قيّم الأول']] },
    { id: 'kt_back', icon: '🧍', en: 'Kinesio: low back (erector spinae)', ar: 'كينيزيو: أسفل الضهر (الباسطات)',
      what: ['For non-specific low back pain with stiffness, as an adjunct to exercise and advice.', 'لألم أسفل الضهر غير المحدد مع التيبس، كعلاج مساعد للتمارين والنصايح.'],
      how: [['Patient standing and bending forward (or sitting and flexed) so the skin over the lower back is stretched.', 'المريض واقف وبينحني للأمام (أو جالس ومثني) عشان جلد أسفل الضهر يتمط.'], ['Two I-strips along the erector spinae, on both sides of the spine: anchor at the sacrum (no stretch), lay up the muscle with about 10–25% stretch, end at the lower thoracic spine with no stretch.', 'شريطين I على الباسطات جنب العمود من الناحيتين: ثبّت عند العجز (بدون شد) وسير لفوق بشد حوالي 10–25% وانهي عند أسفل الصدر من غير شد.'], ['Optional: a horizontal "space" strip across the most painful area with about 25–50% stretch.', 'اختياري: شريط أفقي فوق أكتر منطقة مؤلمة بشد حوالي 25–50%.']],
      ind: [['Non-specific low back pain, muscle tension, postural cueing', 'ألم أسفل الضهر غير المحدد وشد العضلات وتنبيه الوضعية']],
      contra: [['Red flags (cauda equina signs, fever, trauma, weight loss) → medical referral, not taping', 'علامات حمراء (علامات ذيل الحصان وحرارة وإصابة ونزول وزن) → تحويل طبي مش تيبينج'], ['Skin allergy, wounds, fragile skin', 'حساسية جلد أو جروح أو جلد هش']] },
    { id: 'kt_ankle', icon: '🦶', en: 'Kinesio: ankle (lateral support)', ar: 'كينيزيو: الكاحل (دعم جانبي)',
      what: ['Gentle lateral ankle support and proprioceptive cueing after a mild sprain, as an adjunct to exercise.', 'دعم جانبي لطيف للكاحل وتنبيه إحساس الوضع بعد التواء بسيط، كعلاج مساعد للتمارين.'],
      how: [['Patient sitting with the ankle in neutral dorsiflexion (90°) and slightly everted.', 'المريض جالس والكاحل في ثني ظهري محايد (90°) وملتوي للخارج بشوية.'], ['A stirrup strip: anchor on the medial lower leg (no stretch), run under the heel and up the lateral side with about 25–50% stretch, end on the lateral lower leg with no stretch.', 'شريط ركاب: ثبّت على الجزء الإنسي من الساق (بدون شد) ومرر تحت الكعب وطلّع جنب الخارجي بشد حوالي 25–50% وانهي على الجزء الوحشي من الساق بدون شد.'], ['Add a figure-of-eight strip if needed. Check the circulation and sensation of the toes.', 'ضيف شريط 8 لو احتجت. وافحص دورة وإحساس الأصابع.']],
      ind: [['Mild lateral ankle sprain (after a fracture has been excluded), proprioceptive cueing', 'التواء جانبي بسيط في الكاحل (بعد استبعاد الكسر) وتنبيه الإحساس بالوضع']],
      contra: [['Suspected fracture (Ottawa rules positive), severe swelling, open wounds', 'اشتباه كسر (قواعد أوتاوا إيجابية) أو ورم شديد أو جروح مفتوحة'], ['Circulation problems or diabetes with neuropathy: caution', 'مشاكل دورة أو سكر مع اعتلال أعصاب: حذر']] },
    { id: 'rigid_thumb', icon: '👍', en: 'Rigid: thumb and finger taping', ar: 'تيب صلب: الإبهام والأصابع',
      what: ['Limits painful end-range motion (e.g. thumb hyperextension or radial deviation) or protects an injured finger.', 'بيحدد الحركة المؤلمة في نهاية المدى (مثل فرط بسط الإبهام) أو بيحمي إصبع مصاب.'],
      how: [['Thumb (e.g. a UCL sprain): anchor at the wrist and at the thumb proximal phalanx, then a few "X" strips across the MCP joint to block the unwanted direction while the thumb stays in a functional position.', 'الإبهام (مثل التواء الرباط الجانبي): ثبّت عند الرسغ وعند السلامية القريبة ثم شرايط X فوق مفصل MCP لمنع الاتجاه غير المرغوب والإبهام في وضع وظيفي.'], ['Finger: "buddy taping" a hurt finger to its neighbour with a small pad of gauze or foam between them; do not cover the joints being moved.', 'الإصبع: "ربط الإصبع المصاب بجنبه" مع قطعة شاش أو إسفنج بينهم؛ ومتغطيش المفاصل المتحركة.'], ['Check circulation (colour, capillary refill, tingling) immediately and after 10 minutes of movement.', 'افحص الدورة (اللون وامتلاء الشعيرات والتنميل) فوراً وبعد 10 دقايق من الحركة.']],
      ind: [['Thumb sprains and mild finger sprains during sport or work', 'التواء الإبهام والأصابع الخفيف أثناء الرياضة أو الشغل']],
      contra: [['Suspected fracture, dislocation or tendon rupture: needs assessment, not taping', 'اشتباه كسر أو خلع أو قطع وتر: يحتاج تقييم مش تيب'], ['Circulation problems, swelling that is increasing', 'مشاكل دورة أو ورم بيزيد']] }
  );
})();
