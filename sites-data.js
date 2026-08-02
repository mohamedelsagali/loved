const heritageSites = [
    // 1. Classical Archaeological Sites
    {
        id: 1,
        title: { ar: "موقع لبدة الكبرى الأثري", en: "Leptis Magna Archaeological Site" },
        category: "classical",
        rating: 5,
        description: {
            ar: "لبدة الكبرى هي مدينة أثرية رومانية قديمة تقع على ساحل ليبيا، وتعتبر من أهم المواقع الأثرية في البحر المتوسط. تأسست في القرن السابع قبل الميلاد وتحتوي على العديد من المعالم الرومانية المهمة مثل المسرح والحمامات وقوس النصر.",
            en: "Leptis Magna is an ancient Roman city located on the coast of Libya, considered one of the most important archaeological sites in the Mediterranean. Founded in the 7th century BC, it contains many important Roman landmarks such as the theater, baths, and triumphal arch."
        },
        image: [
            "https://www.pinterest.com/pin/308074430777539035/",
            "https://www.pinterest.com/pin/308074430777539035/",
            "https://via.placeholder.com/800x400?text=Leptis+Magna+3",
            "https://via.placeholder.com/800x400?text=Leptis+Magna+4",
            "https://via.placeholder.com/800x400?text=Leptis+Magna+5"
        ]
    },
    {
        id: 2,
        title: { ar: "المدينة الأثرية صبراتة", en: "Sabratha Archaeological City" },
        category: "classical",
        rating: 4,
        description: {
            ar: "صبراتة هي مدينة فينيقية قديمة ثم رومانية تقع على ساحل ليبيا الغربي. تشتهر بمسرحها الروماني المحفوظ جيدًا والذي يستخدم أحيانًا للعروض حتى اليوم. تحتوي المدينة أيضًا على معابد ومنتدى وكنائس بيزنطية.",
            en: "Sabratha is an ancient Phoenician then Roman city located on the western coast of Libya. It is famous for its well-preserved Roman theater which is sometimes used for performances to this day. The city also contains temples, a forum, and Byzantine churches."
        },
        image: [
            "https://via.placeholder.com/800x400?text=Sabratha+1",
            "https://via.placeholder.com/800x400?text=Sabratha+2",
            "https://via.placeholder.com/800x400?text=Sabratha+3",
            "https://via.placeholder.com/800x400?text=Sabratha+4"
        ]
    },
    {
        id: 3,
        title: { ar: "مدينة شحات (قورينا) التاريخية", en: "Shahat (Cyrene) Historic City" },
        category: "classical",
        rating: 4,
        description: {
            ar: "شحات أو قورينا هي مدينة يونانية قديمة تأسست في القرن السابع قبل الميلاد. كانت واحدة من أهم المدن في العالم الهلنستي وتشتهر بموقعها على الهضبة الخضراء ومعبد زيوس الذي يعتبر أحد أكبر المعابد اليونانية.",
            en: "Shahat or Cyrene is an ancient Greek city founded in the 7th century BC. It was one of the most important cities in the Hellenistic world and is famous for its location on the green plateau and the Temple of Zeus which is considered one of the largest Greek temples."
        },
        image: [
            "https://via.placeholder.com/800x400?text=Cyrene+1",
            "https://via.placeholder.com/800x400?text=Cyrene+2",
            "https://via.placeholder.com/800x400?text=Cyrene+3",
            "https://via.placeholder.com/800x400?text=Cyrene+4"
        ]
    },
    {
        id: 4,
        title: { ar: "الميناء الأثري في أبولونيا", en: "Apollonia Archaeological Port" },
        category: "classical",
        rating: 3,
        description: {
            ar: "أبولونيا كانت الميناء الرئيسي لمدينة قورينا اليونانية القديمة. تحتوي على آثار رومانية وبيزنطية مهمة بما في ذلك المسرح والحمامات والكنائس. كانت مركزًا تجاريًا مهمًا في العصور القديمة.",
            en: "Apollonia was the main port of the ancient Greek city of Cyrene. It contains important Roman and Byzantine ruins including a theater, baths, and churches. It was an important commercial center in ancient times."
        },
        image: [
            "https://via.placeholder.com/800x400?text=Apollonia+1",
            "https://via.placeholder.com/800x400?text=Apollonia+2",
            "https://via.placeholder.com/800x400?text=Apollonia+3"
        ]
    },
    {
        id: 5,title: { ar: "موقع توكرة (باركي) الأثري", en: "Tocra (Barca) Archaeological Site" },
        category: "classical",
        rating: 2,
        description: {
            ar: "توكرة هي مدينة يونانية قديمة تأسست في القرن السادس قبل الميلاد. تحتوي على آثار يونانية ورومانية وبيزنطية بما في ذلك معبد ومسرح صغير. كانت جزءًا من المدن الخمس الليبية القديمة.",
            en: "Tocra is an ancient Greek city founded in the 6th century BC. It contains Greek, Roman and Byzantine ruins including a temple and a small theater. It was part of the ancient Libyan Pentapolis."
        },
        image: [
            "https://via.placeholder.com/800x400?text=Tocra+1",
            "https://via.placeholder.com/800x400?text=Tocra+2"
        ]
    },
    {
        id: 6,
        title: { ar: "الحمامات الرومانية في لبدة الكبرى", en: "Roman Baths in Leptis Magna" },
        category: "classical",
        rating: 3,
        description: {
            ar: "حمامات هادريان في لبدة الكبرى هي من أكبر وأفخم الحمامات الرومانية المحفوظة. بنيت في القرن الثاني الميلادي وتظهر روعة الهندسة الرومانية مع نظام التدفئة تحت الأرضية والزخارف الرخامية.",
            en: "The Hadrianic Baths in Leptis Magna are among the largest and most luxurious preserved Roman baths. Built in the 2nd century AD, they showcase the grandeur of Roman engineering with hypocaust heating systems and marble decorations."
        },
        image: [
            "https://via.placeholder.com/800x400?text=Leptis+Baths+1",
            "https://via.placeholder.com/800x400?text=Leptis+Baths+2",
            "https://via.placeholder.com/800x400?text=Leptis+Baths+3"
        ]
    },
    {
        id: 7,
        title: { ar: "قوس النصر في طلميثة (بطليموس القديمة)", en: "Triumphal Arch in Tolmeitha (Ancient Ptolemais)" },
        category: "classical",
        rating: 2,
        description: {
            ar: "قوس النصر في طلميثة هو أحد المعالم البارزة في المدينة الأثرية التي كانت تعرف باسم بطليموس. يعود تاريخه إلى العصر الروماني ويظهر التأثيرات المعمارية اليونانية والرومانية.",
            en: "The Triumphal Arch in Tolmeitha is one of the prominent landmarks in the archaeological city known as Ptolemais. Dating back to the Roman era, it shows Greek and Roman architectural influences."
        },
        image: [
            "https://via.placeholder.com/800x400?text=Tolmeitha+Arch+1",
            "https://via.placeholder.com/800x400?text=Tolmeitha+Arch+2"
        ]
    },
    {
        id: 8,
        title: { ar: "المدرج الروماني في قورينا (شحات)", en: "Roman Amphitheater in Cyrene (Shahat)" },
        category: "classical",
        rating: 2,
        description: {
            ar: "المدرج الروماني في شحات هو أحد أفضل المدرجات المحفوظة في ليبيا. كان يستخدم لسباقات العربات والعروض العامة. يعود تاريخه إلى القرن الثاني الميلادي ويتسع لآلاف المتفرجين.",
            en: "The Roman amphitheater in Shahat is one of the best preserved amphitheaters in Libya. It was used for chariot races and public performances. Dating back to the 2nd century AD, it could accommodate thousands of spectators."
        },
        image: [
            "https://via.placeholder.com/800x400?text=Cyrene+Amphitheater+1",
            "https://via.placeholder.com/800x400?text=Cyrene+Amphitheater+2"
        ]
    },
    {
        id: 9,
        title: { ar: "معبد زيوس في قورينا", en: "Temple of Zeus in Cyrene" },
        category: "classical",
        rating: 3,
        description: {
            ar: "معبد زيوس في قورينا هو أحد أكبر المعابد اليونانية خارج اليونان. بني في القرن الخامس قبل الميلاد ويعتبر تحفة معمارية. كان مخصصًا لعبادة زيوس، كبير آلهة الإغريق.",
            en: "The Temple of Zeus in Cyrene is one of the largest Greek temples outside Greece. Built in the 5th century BC, it is considered an architectural masterpiece. It was dedicated to the worship of Zeus, the king of the Greek gods."
        },
        image: [
            "https://via.placeholder.com/800x400?text=Zeus+Temple+1",
            "https://via.placeholder.com/800x400?text=Zeus+Temple+2",
            "https://via.placeholder.com/800x400?text=Zeus+Temple+3",
            ]
    },
    {
        id: 10,
        title: { ar: "الميناء الروماني في أبولونيا", en: "Roman Port in Apollonia" },
        category: "classical",
        rating: 1,
        description: {
            ar: "الميناء الروماني في أبولونيا هو منشأة قديمة محفوظة جزئيًا تحت الماء. كان مركزًا تجاريًا مهمًا يربط ليبيا ببقية العالم المتوسطي. تظهر الأعمدة الغارقة روعة الهندسة الرومانية.",
            en: "The Roman port in Apollonia is an ancient facility partially preserved underwater. It was an important commercial hub connecting Libya with the rest of the Mediterranean world. The submerged columns show the grandeur of Roman engineering."
        },
        image: [
            "https://via.placeholder.com/800x400?text=Apollonia+Port+1",
            "https://via.placeholder.com/800x400?text=Apollonia+Port+2",
            "https://via.placeholder.com/800x400?text=Apollonia+Port+3"
        ]
    },
    // 2. Castles and Forts
    {
        id: 11,
        title: { ar: "قلعة السرايا الحمراء في طرابلس", en: "Red Castle (Assai al-Hamra) in Tripoli" },
        category: "castles",
        rating: 2,
        description: {
            ar: "قلعة السرايا الحمراء هي معلم تاريخي في وسط طرابلس يعود تاريخها إلى العصور الوسطى. كانت مقرًا للعديد من الحكام عبر التاريخ وتضم الآن المتحف الوطني الليبي.",
            en: "The Red Castle is a historic landmark in central Tripoli dating back to the Middle Ages. It was the seat of many rulers throughout history and now houses the Libyan National Museum."
        },
        image: [
            "https://via.placeholder.com/800x400?text=Red+Castle+1",
            "https://via.placeholder.com/800x400?text=Red+Castle+2"
        ]
    },
    {
        id: 12,
        title: { ar: "قلعة غدامس – مقر الحكم التقليدي", en: "Ghadames Castle - Traditional Seat of Power" },
        category: "castles",
        rating: 4,
        description: {
            ar: "قلعة غدامس هي حصن تاريخي كان مركزًا للحكم التقليدي في المدينة. تعكس العمارة المحلية وتقاليد المجتمع في واحة غدامس التي تعتبر من أقدم المدن الصحراوية.",
            en: "Ghadames Castle is a historic fortress that was the center of traditional governance in the city. It reflects the local architecture and community traditions of the Ghadames oasis, which is one of the oldest desert cities."
        },
        image: [
            "https://via.placeholder.com/800x400?text=Ghadames+Castle+1",
            "https://via.placeholder.com/800x400?text=Ghadames+Castle+2",
            "https://via.placeholder.com/800x400?text=Ghadames+Castle+3",
            "https://via.placeholder.com/800x400?text=Ghadames+Castle+4"
        ]
    },
    {
        id: 13,
        title: { ar: "قلعة القطرون – حصن الصحراء الجنوبي", en: "Ghat Castle - Southern Desert Fortress" },
        category: "castles",
        rating: 2,
        description: {
            ar: "قلعة القطرون هي حصن صحراوي قديم يقع في أقصى جنوب ليبيا. كانت نقطة مهمة على طرق القوافل عبر الصحراء الكبرى وتظهر التأثيرات المعمارية المحلية والإسلامية.",
            en: "Ghat Castle is an ancient desert fortress located in southernmost Libya. It was an important point on the trans-Saharan caravan routes and shows local and Islamic architectural influences."
        },
        image: [
            "https://via.placeholder.com/800x400?text=Ghat+Castle+1",
            "https://via.placeholder.com/800x400?text=Ghat+Castle+2"
        ]
    },
    {
        id: 14,
        title: { ar: "قلعة البيضاء القديمة – الجبل الأخضر", en: "Old Castle of Al Bayda - Green Mountain" },
        category: "castles",
        rating: 2,
        description: {
            ar: "قلعة البيضاء هي حصن تاريخي في منطقة الجبل الأخضر يعود إلى العصر العثماني. تم بناؤها لأغراض دفاعية وتوفر إطلالة بانورامية على المنطقة المحيطة.",
            en: "Al Bayda Castle is a historic fortress in the Green Mountain region dating back to the Ottoman era. It was built for defensive purposes and offers panoramic views of the surrounding area."
        },
        image: [
            "https://via.placeholder.com/800x400?text=Bayda+Castle+1",
            "https://via.placeholder.com/800x400?text=Bayda+Castle+2"
        ]
    },
    // 3. Historic Old Cities
    {
        id: 15,
        title: { ar: "المدينة القديمة في طرابلس", en: "Old City of Tripoli" },
        category: "old-cities",
        rating: 2,
        description: {
            ar: "المدينة القديمة في طرابلس هي مركز تاريخي يعود إلى العصور الفينيقية والرومانية والإسلامية. تحتوي على أسواق تقليدية ومساجد تاريخية وعمارة مميزة تعكس تراث المدينة الغني.",
            en: "The Old City of Tripoli is a historic center dating back to Phoenician, Roman and Islamic times. It contains traditional souks, historic mosques and distinctive architecture reflecting the city's rich heritage."
        },
        image: [
            "https://via.placeholder.com/800x400?text=Tripoli+Old+City+1",
            "https://via.placeholder.com/800x400?text=Tripoli+Old+City+2"
        ]
    },
    {
        id: 16,
        title: { ar: "المدينة القديمة في درنة", en: "Old City of Derna" },
        category: "old-cities",
        rating: 4,
        description: {
            ar: "المدينة القديمة في درنة هي منطقة تاريخية على ساحل برقة تتميز بالعمارة التقليدية والأزقة الضيقة. كانت مركزًا ثقافيًا وتجاريًا مهمًا في شرق ليبيا لقرون عديدة.",
            en: "The Old City of Derna is a historic area on the coast of Barqa characterized by traditional architecture and narrow alleys. It was an important cultural and commercial center in eastern Libya for many centuries."
        },
        image: [
            "https://via.placeholder.com/800x400?text=Derna+Old+City+1",
            "https://via.placeholder.com/800x400?text=Derna+Old+City+2",
            "https://via.placeholder.com/800x400?text=Derna+Old+City+3",
            "https://via.placeholder.com/800x400?text=Derna+Old+City+4"
        ]
    },
    {
        id: 17,
        title: { ar: "غدامس القديمة (المدينة المغطاة)", en: "Old Ghadames (The Covered City)" },
        category: "old-cities",
        rating: 3,
        description: {
            ar: "غدامس القديمة هي مدينة صحراوية فريدة معروفة بمبانيها البيضاء المتلاصقة وممراتها المغطاة التي تحمي من حرارة الصحراء. تعتبر نموذجًا للعمارة الصحراوية التقليدية.",
            en: "Old Ghadames is a unique desert city known for its contiguous white buildings and covered passageways that protect from the desert heat. It is a model of traditional desert architecture."
        },
        image: [
            "https://via.placeholder.com/800x400?text=Old+Ghadames+1",
            "https://via.placeholder.com/800x400?text=Old+Ghadames+2",
            "https://via.placeholder.com/800x400?text=Old+Ghadames+3"
        ]
    },
    {
        id: 18,
        title: { ar: "مدينة غات القديمة (غات التاريخية)", en: "Old City of Ghat (Historic Ghat)" },
        category: "old-cities",
        rating: 4,
        description: {
            ar: "غات القديمة هي مدينة صحراوية تاريخية في أقصى جنوب غرب ليبيا. كانت محطة رئيسية على طريق القوافل عبر الصحراء الكبرى وتحتوي على آثار تعود إلى عصور ما قبل التاريخ.",
            en: "Old Ghat is a historic desert city in far southwestern Libya. It was a major stop on the trans-Saharan caravan route and contains relics dating back to prehistoric times."
        },
        image: [
            "https://via.placeholder.com/800x400?text=Old+Ghat+1",
            "https://via.placeholder.com/800x400?text=Old+Ghat+2",
            "https://via.placeholder.com/800x400?text=Old+Ghat+3",
            "https://via.placeholder.com/800x400?text=Old+Ghat+4"
        ]
    },
    {
        id: 19,
        title: { ar: "جرمة – عاصمة مملكة الجرمنت", en: "Germa - Capital of the Garamantian Kingdom" },
        category: "old-cities",
        rating: 3,
        description: {
            ar: "جرمة هي موقع عاصمة مملكة الجرمنت القديمة التي ازدهرت في الصحراء الليبية. تشتهر بنظام الري الفقاري المعقد الذي مكن الزراعة في الصحراء.",
            en: "Germa is the site of the ancient Garamantian Kingdom's capital that flourished in the Libyan desert. It is famous for its complex foggaras irrigation system that enabled agriculture in the desert."
        },
        image: [
            "https://via.placeholder.com/800x400?text=Germa+1",
            "https://via.placeholder.com/800x400?text=Germa+2",
            "https://via.placeholder.com/800x400?text=Germa+3"
        ]
    },
    // 4. Mosques and Zawiyas
    {
        id: 20,
        title: { ar: "جامع قرجي العثماني – طرابلس", en: "Gurgi Ottoman Mosque - Tripoli" },
        category: "mosques",
        rating: 2,
        description: {
            ar: "جامع قرجي هو مسجد تاريخي في طرابلس يعود إلى العصر العثماني. يتميز بمئذنته الدقيقة وزخارفه الإسلامية الجميلة التي تعكس الفن المعماري العثماني.",
            en: "Gurgi Mosque is a historic mosque in Tripoli dating back to the Ottoman era. It is distinguished by its delicate minaret and beautiful Islamic decorations that reflect Ottoman architectural art."
        },
        image: [
            "https://via.placeholder.com/800x400?text=Gurgi+Mosque+1",
            "https://via.placeholder.com/800x400?text=Gurgi+Mosque+2"
        ]
    },
    {
        id: 21,
        title: { ar: "جامع الناقة في درنة – ليبيا", en: "Al-Naqah Mosque in Derna - Libya" },
        category: "mosques",
        rating: 2,
        description: {
            ar: "جامع الناقة هو مسجد تاريخي في درنة يعود إلى العصور الوسطى. يرتبط باسمه أسطورة محلية عن ناقة سحرية. يتميز بعمارته البسيطة والجميلة.",
            en: "Al-Naqah Mosque is a historic mosque in Derna dating back to the Middle Ages. Its name is associated with a local legend about a magical camel. It features simple and beautiful architecture."
        },
        image: [
            "https://via.placeholder.com/800x400?text=Al-Naqah+Mosque+1",
            "https://via.placeholder.com/800x400?text=Al-Naqah+Mosque+2"
        ]
    },
    {
        id: 22,
        title: { ar: "زاوية الشيخ عبد السلام الأسمر – زليتن", en: "Zaweya of Sheikh Abd al-Salam al-Asmar - Zliten" },
        category: "mosques",
        rating: 2,
        description: {
            ar: "زاوية الشيخ الأسمر هي مركز ديني وتصوفي مهم في زليتن. تأسست في القرن السادس عشر وتعتبر منارة للعلم والثقافة الإسلامية في المنطقة.",
            en: "The Zaweya of Sheikh al-Asmar is an important religious and Sufi center in Zliten. Founded in the 16th century, it is considered a beacon of Islamic knowledge and culture in the region."
        },
        image: [
            "https://via.placeholder.com/800x400?text=Asmar+Zaweya+1",
            "https://via.placeholder.com/800x400?text=Asmar+Zaweya+2"
        ]
    },
    {
        id: 23,
        title: { ar: "الزاوية السنوسية – معلم ديني وتاريخي", en: "Senussi Zaweya - Religious and Historic Landmark" },
        category: "mosques",
        rating: 3,
        description: {
            ar: "الزاوية السنوسية هي مركز للحركة السنوسية الإسلامية التي لعبت دورًا مهمًا في تاريخ ليبيا. تعتبر من المعالم الدينية والثقافية البارزة في البلاد.",
            en: "The Senussi Zaweya is a center of the Senussi Islamic movement that played an important role in Libya's history. It is considered one of the country's prominent religious and cultural landmarks."
        },
        image: [
            "https://via.placeholder.com/800x400?text=Senussi+Zaweya+1",
            "https://via.placeholder.com/800x400?text=Senussi+Zaweya+2",
            "https://via.placeholder.com/800x400?text=Senussi+Zaweya+3"
        ]
    },
    {
        id: 24,
        title: { ar: "مسجد أحمد باشا القرملي – طرابلس", en: "Ahmed Pasha Karamanli Mosque - Tripoli" },
        category: "mosques",
        rating: 3,
        description: {
            ar: "مسجد أحمد باشا القرملي هو مسجد تاريخي في طرابلس بني في العصر القرملي. يتميز بقبته الكبيرة ومئذنته العالية وزخارفه الإسلامية الفاخرة.",
            en: "Ahmed Pasha Karamanli Mosque is a historic mosque in Tripoli built during the Karamanli era. It is distinguished by its large dome, tall minaret and luxurious Islamic decorations."
        },
        image: [
            "https://via.placeholder.com/800x400?text=Karamanli+Mosque+1",
            "https://via.placeholder.com/800x400?text=Karamanli+Mosque+2",
            "https://via.placeholder.com/800x400?text=Karamanli+Mosque+3"
        ]
    },
    {
        id: 25,
        title: { ar: "مسجد مرزق العتيق – فزان", en: "Old Mosque of Murzuk - Fezzan" },
        category: "mosques",
        rating: 3,
        description: {
            ar: "مسجد مرزق العتيق هو واحد من أقدم المساجد في جنوب ليبيا. يعكس العمارة المحلية في فزان وكان مركزًا دينيًا وتعليميًا مهمًا في الصحراء.",
            en: "The Old Mosque of Murzuk is one of the oldest mosques in southern Libya. It reflects the local architecture of Fezzan and was an important religious and educational center in the desert."
        },
        image: [
            "https://via.placeholder.com/800x400?text=Murzuk+Mosque+1",
            "https://via.placeholder.com/800x400?text=Murzuk+Mosque+2",
            "https://via.placeholder.com/800x400?text=Murzuk+Mosque+3"
        ]
    },
    // 5. Natural and Desert Landmarks
    {
        id: 26,
        title: { ar: "تدرارات أكاكوس – موقع النقوش الصخرية", en: "Tadrart Acacus - Rock Art Site" },
        category: "natural",
        rating: 3,
        description: {
            ar: "تدرارات أكاكوس هي منطقة جبلية في الصحراء الليبية تحتوي على آلاف النقوش والرسوم الصخرية التي تعود إلى عصور ما قبل التاريخ. تصور حياة الإنسان القديم وبيئته.",
            en: "Tadrart Acacus is a mountainous area in the Libyan desert containing thousands of prehistoric rock carvings and paintings. They depict the life of ancient humans and their environment."
        },
        image: [
            "https://via.placeholder.com/800x400?text=Acacus+1",
            "https://via.placeholder.com/800x400?text=Acacus+2",
            "https://via.placeholder.com/800x400?text=Acacus+3"
        ]
    },
    {
        id: 27,
        title: { ar: "إقليم تيبستي – الامتداد الجبلي الصحراوي", en: "Tibesti Region - Desert Mountain Range" },
        category: "natural",
        rating: 2,
        description: {
            ar: "إقليم تيبستي هو امتداد جبلي صحراوي يشمل أجزاء من جنوب ليبيا. يتميز بمناظره الطبيعية الفريدة وتكويناته الجيولوجية المدهشة التي تشكلت عبر ملايين السنين.",
            en: "The Tibesti region is a desert mountain range that includes parts of southern Libya. It is characterized by its unique landscapes and amazing geological formations that formed over millions of years."
        },
        image: [
            "https://via.placeholder.com/800x400?text=Tibesti+1",
            "https://via.placeholder.com/800x400?text=Tibesti+2"
        ]
    },
    {
        id: 28,
        title: { ar: "واحات أوجلة وجالو – قلب الصحراء الليبية", en: "Ojla and Jalo Oases - Heart of the Libyan Desert" },
        category: "natural",
        rating: 3,
        description: {
            ar: "واحات أوجلة وجالو هي مجموعة من الواحات في الصحراء الليبية تشكل موطنًا للحياة النباتية والحيوانية في بيئة صحراوية قاسية. كانت محطات مهمة على طرق القوافل التاريخية.",
            en: "Ojla and Jalo Oases are a group of oases in the Libyan desert that form a habitat for plant and animal life in a harsh desert environment. They were important stops on historic caravan routes."
        },
        image: [
            "https://via.placeholder.com/800x400?text=Ojla+Jalo+1",
            "https://via.placeholder.com/800x400?text=Ojla+Jalo+2",
            "https://via.placeholder.com/800x400?text=Ojla+Jalo+3",
        ]
    }
];