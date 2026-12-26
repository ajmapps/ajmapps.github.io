// Ajm Apps & Tech With Waqar — Lightweight Multi-Language Controller (8 Famous Languages)
// Uses Roman Urdu instead of Urdu script. Zero external API, instant switching, Dark & Light safe.

(function () {
  const LANGS = [
    { code: 'en', label: 'EN • English', short: 'EN', rtl: false },
    { code: 'ur-Latn', label: 'RU • Roman Urdu', short: 'RU', rtl: false },
    { code: 'ar', label: 'AR • العربية', short: 'AR', rtl: true },
    { code: 'hi', label: 'HI • हिन्दी', short: 'HI', rtl: false },
    { code: 'es', label: 'ES • Español', short: 'ES', rtl: false },
    { code: 'fr', label: 'FR • Français', short: 'FR', rtl: false },
    { code: 'tr', label: 'TR • Türkçe', short: 'TR', rtl: false },
    { code: 'id', label: 'ID • Indonesia', short: 'ID', rtl: false }
  ];

  const DICT = {
    en: {
      back_home: '← Back to Home',
      nav_tools: 'Web Tools',
      nav_live: 'Live Apps',
      nav_farm: 'FarmAI',
      nav_beta: 'Beta',
      nav_courses: 'Courses',
      nav_privacy: 'Privacy',
      hero_pill: '10 Free Online Tools • Play Store Apps • 26+ Courses',
      hero_h1_a: 'Fast',
      hero_h1_b: 'Free Web Tools, AI Apps & Courses',
      hero_p: 'Welcome to Ajm Apps & Tech With Waqar — compress photos to 20KB, make passport sheets, write emails from Roman Urdu, generate AI images & YouTube SEO, create QR codes, convert photos to PDF & download our live apps — free, no login!',
      btn_tools: '⚡ Open 10 Free Tools',
      btn_apps: 'Explore 4 Live Apps',
      btn_courses: '▶ 26+ Free Courses',
      st_tools: 'Free Web Tools',
      st_live: 'Live Play Apps',
      st_courses: 'YouTube Courses',
      st_beta: 'Beta Projects',
      tools_h2: '⚡ Free Online Web Tools (10 Ready)',
      tools_p: 'Instant browser tools built for students, job seekers, creators, shops & farmers — zero login required.',
      live_h2: 'Live Now on Google Play',
      live_p: 'Download our official production apps free directly from Google Play Store.',
      btn_dl: 'Download',
      btn_details: 'View Details',
      btn_open: 'Open Tool →',
      btn_beta: 'Join Beta',
      beta_h2: 'In Closed Testing & Coming Soon',
      beta_p: 'Join early access on Google Play and help us polish our next 8 apps before public launch.',
      yt_h3: 'Tech With Waqar — Free Courses & Tutorials',
      yt_p: 'Learn step-by-step technology, AI tools, app building, and practical digital skills through our growing library of 26+ free courses on YouTube.',
      yt_watch: '▶ Watch on YouTube',
      yt_browse: 'Browse All 26 Courses',
      faq_h2: 'Frequently Asked Questions',
      faq_p: 'Quick answers about our 10 free online tools, Ajm Apps, beta testing & courses.',
      foot_copy: '© 2026 Ajm Apps & Tech With Waqar. All rights reserved.',
      t_photo_h3: 'Photo 20KB / 50KB Compressor',
      t_photo_p: 'Reduce large mobile photos to exact 20KB, 30KB, 50KB, or 100KB JPG for FPSC, PPSC, NTS, MDCAT, NADRA & passport forms.',
      t_email_h3: 'AI Email & Application Writer',
      t_email_p: 'Write simple Roman Urdu — get a polished professional English, Urdu, or Arabic email, leave application, or cover letter.',
      t_seo_h3: 'AI YouTube Title, Desc & Tags',
      t_seo_p: 'Generate 5 viral titles, SEO descriptions, ready-to-paste Studio tags & hashtags for Long Videos & Shorts.',
      t_thumb_h3: 'YouTube Thumbnail Downloader',
      t_thumb_p: 'Download 1080p Ultra HD, 720p, and 480p thumbnails from any YouTube video or Shorts link with zero watermarks.',
      t_qr_h3: 'Free QR Code Generator',
      t_qr_p: 'Create permanent QR codes for links, WhatsApp chat, shop Wi-Fi, phone calls, or text with custom colors & print labels.',
      t_pdf_h3: 'JPG to PDF Converter',
      t_pdf_p: 'Combine CNIC, degrees, assignments, or screenshots into one clean A4/Letter PDF — reorder pages with zero upload.',
      t_pass_h3: 'Passport Photo Sheet Maker',
      t_pass_p: 'Make 6 or 8 passport photos on a 4×6 sheet (or 20/25 on A4) with zoom, brightness & scissor cut lines.',
      t_card_h3: 'Greeting Card Maker',
      t_card_p: 'Design HD New Year 2027, Jummah Mubarak, Birthday & Eid cards with your name & photo for WhatsApp Status.',
      t_studio_h3: 'AI Image & 3D Prompt Studio',
      t_studio_p: 'Turn simple Roman Urdu into pro 3D Cartoon/Video prompts and generate real FLUX.1 AI pictures free.',
      t_egg_h3: '21-Day Chicken Egg Hatching Calculator',
      t_egg_p: 'Pick your incubator start date to instantly get Day 7 candling, Day 18 lockdown, and Day 21 expected hatch dates.'
    },
    'ur-Latn': {
      back_home: '← Wapas Home',
      nav_tools: 'Web Tools',
      nav_live: 'Live Apps',
      nav_farm: 'FarmAI',
      nav_beta: 'Beta',
      nav_courses: 'Courses',
      nav_privacy: 'Privacy',
      hero_pill: '10 Free Online Tools • Play Store Apps • 26+ Courses',
      hero_h1_a: 'Tez',
      hero_h1_b: 'Free Web Tools, AI Apps & Courses',
      hero_p: 'Ajm Apps & Tech With Waqar mein khush amdeed — 20KB photo compressor, passport photo sheet, Roman Urdu AI email writer, AI image & 3D prompt studio, QR code, JPG to PDF aur hamare live apps bilkul free, bina login!',
      btn_tools: '⚡ 10 Free Tools Kholein',
      btn_apps: '4 Live Apps Dekhein',
      btn_courses: '▶ 26+ Free Courses',
      st_tools: 'Free Web Tools',
      st_live: 'Live Play Apps',
      st_courses: 'YouTube Courses',
      st_beta: 'Beta Projects',
      tools_h2: '⚡ Free Online Web Tools (10 Tayyar)',
      tools_p: 'Students, job seekers, creators, dukandaron aur farmers ke liye tez browser tools — bina kisi login ke.',
      live_h2: 'Google Play Par Live Apps',
      live_p: 'Hamare official production apps bilkul free Google Play Store se download karein.',
      btn_dl: 'Download',
      btn_details: 'Details Dekhein',
      btn_open: 'Tool Kholein →',
      btn_beta: 'Beta Join Karein',
      beta_h2: 'Closed Testing & Aane Wale Apps',
      beta_p: 'Google Play early access join karein aur hamare agle 8 apps test karne mein madad karein.',
      yt_h3: 'Tech With Waqar — Free Courses & Tutorials',
      yt_p: 'Mobile se AI tools, app banana, 3D cartoon videos aur digital skills seekhein — 26+ bilkul free YouTube courses.',
      yt_watch: '▶ YouTube Par Dekhein',
      yt_browse: 'Saare 26 Courses Dekhein',
      faq_h2: 'Aam Sawalat (FAQs)',
      faq_p: '10 free online tools, Ajm Apps, beta testing aur courses ke bare mein mukhtasar jawab.',
      foot_copy: '© 2026 Ajm Apps & Tech With Waqar. Tamam huqooq mehfooz hain.',
      t_photo_h3: 'Photo 20KB / 50KB Compressor',
      t_photo_p: 'FPSC, PPSC, NTS, MDCAT, NADRA aur passport forms ke liye bari photos ko 1 second mein 20KB–100KB JPG banayein.',
      t_email_h3: 'AI Email & Application Writer',
      t_email_p: 'Aam Roman Urdu likhein — 1 second mein polished English email, leave application ya job cover letter payein.',
      t_seo_h3: 'AI YouTube Title, Desc & Tags',
      t_seo_p: 'Long videos aur Shorts ke liye 5 viral titles, SEO description, Studio tags aur hashtags banayein.',
      t_thumb_h3: 'YouTube Thumbnail Downloader',
      t_thumb_p: 'Kisi bhi YouTube video ya Shorts ka 1080p HD, 720p aur 480p thumbnail free download karein.',
      t_qr_h3: 'Free QR Code Generator',
      t_qr_p: 'Link, WhatsApp, dukaan ka Wi-Fi, phone ya text ke liye never-expiring HD PNG QR code aur print label banayein.',
      t_pdf_h3: 'JPG to PDF Converter',
      t_pdf_p: 'CNIC, degrees, assignments aur screenshots ko 1 clean A4/Letter PDF mein jorein — bina upload kiye.',
      t_pass_h3: 'Passport Photo Sheet Maker',
      t_pass_p: '4×6 sheet par 6 ya 8 passport photos (ya A4 par 20/25) banayein — zoom, brightness aur cut lines ke sath.',
      t_card_h3: 'Greeting Card Maker',
      t_card_p: 'WhatsApp Status ke liye apne naam & photo ke sath New Year 2027, Jummah Mubarak, Birthday aur Eid cards banayein.',
      t_studio_h3: 'AI Image & 3D Prompt Studio',
      t_studio_p: 'Roman Urdu se pro 3D Cartoon/Video prompt banwayein aur free FLUX.1 AI picture generate karein.',
      t_egg_h3: '21-Day Chicken Egg Hatching Calculator',
      t_egg_p: 'Incubator start date chunein — Day 7 candling, Day 18 lockdown aur Day 21 hatch date foran janain.'
    },
    ar: {
      back_home: 'العودة للرئيسية →',
      nav_tools: 'الأدوات',
      nav_live: 'التطبيقات',
      nav_farm: 'FarmAI',
      nav_beta: 'تجريبي',
      nav_courses: 'الدورات',
      nav_privacy: 'الخصوصية',
      hero_pill: '10 أدوات مجانية • تطبيقات Google Play • +26 دورة',
      hero_h1_a: 'أسرع',
      hero_h1_b: 'أدوات ويب مجانية وتطبيقات ذكاء اصطناعي',
      hero_p: 'مرحباً بكم في Ajm Apps و Tech With Waqar — ضغط الصور إلى 20KB، صور جواز السفر، كتابة الإيميلات، توليد صور AI، رموز QR، تحويل الصور إلى PDF والمزيد مجاناً وبدون تسجيل!',
      btn_tools: '⚡ افتح 10 أدوات مجانية',
      btn_apps: 'استكشف 4 تطبيقات',
      btn_courses: '▶ +26 دورة مجانية',
      st_tools: 'أدوات ويب مجانية',
      st_live: 'تطبيقات منشورة',
      st_courses: 'دورات يوتيوب',
      st_beta: 'تطبيقات تجريبية',
      tools_h2: '⚡ أدوات الويب المجانية (10 أدوات جاهزة)',
      tools_p: 'أدوات سريعة تعمل داخل المتصفح للطلاب والمبدعين وأصحاب المتاجر والمزارعين — بدون تسجيل.',
      live_h2: 'متوفر الآن على Google Play',
      live_p: 'حمّل تطبيقاتنا الرسمية مجاناً مباشرة من متجر Google Play.',
      btn_dl: 'تحميل',
      btn_details: 'التفاصيل',
      btn_open: 'افتح الأداة ←',
      btn_beta: 'انضم للتجربة',
      beta_h2: 'قيد الاختبار وقريباً',
      beta_p: 'انضم للوصول المبكر وساعدنا في تحسين تطبيقاتنا القادمة.',
      yt_h3: 'Tech With Waqar — دورات ودروس مجانية',
      yt_p: 'تعلّم الذكاء الاصطناعي وتطوير التطبيقات والرسوم المتحركة ثلاثية الأبعاد عبر أكثر من 26 دورة مجانية على يوتيوب.',
      yt_watch: '▶ شاهد على يوتيوب',
      yt_browse: 'تصفح 26 دورة',
      faq_h2: 'الأسئلة الشائعة',
      faq_p: 'إجابات سريعة حول الأدوات المجانية وتطبيقات Ajm Apps والدورات.',
      foot_copy: '© 2026 Ajm Apps & Tech With Waqar. جميع الحقوق محفوظة.',
      t_photo_h3: 'ضغط الصور إلى 20KB / 50KB',
      t_photo_p: 'قلّل حجم صور الجوال إلى 20 أو 50 أو 100 كيلوبايت بصيغة JPG للطلبات الرسمية.',
      t_email_h3: 'كاتب الإيميلات والطلبات بالذكاء الاصطناعي',
      t_email_p: 'حوّل رسالتك البسيطة إلى بريد إلكتروني أو طلب رسمي احترافي خلال ثانية.',
      t_seo_h3: 'مولد عناوين ووصف ووسوم يوتيوب AI',
      t_seo_p: 'احصل على 5 عناوين جذابة ووصف SEO ووسوم جاهزة للصق في استوديو يوتيوب.',
      t_thumb_h3: 'تحميل صور يوتيوب المصغرة HD',
      t_thumb_p: 'حمّل الصور المصغرة بدقة 1080p و 720p من أي فيديو أو شورتس.',
      t_qr_h3: 'مولد رمز QR مجاني',
      t_qr_p: 'أنشئ رموز QR دائمة للروابط وواتساب والواي فاي والنصوص بجودة عالية.',
      t_pdf_h3: 'تحويل الصور إلى PDF',
      t_pdf_p: 'ادمج عدة صور في ملف PDF واحد منسق (A4/Letter) بأمان كامل على جهازك.',
      t_pass_h3: 'صانع ورقة صور الجواز',
      t_pass_p: 'رتّب 6 أو 8 صور شخصية في ورقة 4×6 أو 20/25 في A4 بجودة طباعة 300 DPI.',
      t_card_h3: 'صانع بطاقات التهنئة',
      t_card_p: 'صمّم بطاقات السنة الجديدة 2027 وجمعة مباركة والعيد وأعياد الميلاد باسمك وصورتك.',
      t_studio_h3: 'استوديو صور AI وبرومبت 3D',
      t_studio_p: 'اصنع برومبتات احترافية وولّد صور AI حقيقية مجاناً عبر FLUX.1.',
      t_egg_h3: 'حاسبة فقس بيض الدجاج (21 يوماً)',
      t_egg_p: 'اختر تاريخ بدء الحضّانة لمعرفة اليوم 7 واليوم 18 وموعد الفقس المتوقع.'
    },
    hi: {
      back_home: '← होम पर वापस',
      nav_tools: 'वेब टूल्स',
      nav_live: 'लाइव ऐप्स',
      nav_farm: 'FarmAI',
      nav_beta: 'बीटा',
      nav_courses: 'कोर्स',
      nav_privacy: 'प्राइवेसी',
      hero_pill: '10 फ्री ऑनलाइन टूल्स • Play Store ऐप्स • 26+ कोर्स',
      hero_h1_a: 'तेज़',
      hero_h1_b: 'फ्री वेब टूल्स, AI ऐप्स और कोर्स',
      hero_p: 'Ajm Apps और Tech With Waqar में आपका स्वागत है — फोटो 20KB कंप्रेसर, पासपोर्ट फोटो शीट, AI ईमेल राइटर, AI इमेज स्टूडियो, QR कोड और JPG से PDF बिना लॉगिन बिल्कुल फ्री!',
      btn_tools: '⚡ 10 फ्री टूल्स खोलें',
      btn_apps: '4 लाइव ऐप्स देखें',
      btn_courses: '▶ 26+ फ्री कोर्स',
      st_tools: 'फ्री वेब टूल्स',
      st_live: 'लाइव ऐप्स',
      st_courses: 'YouTube कोर्स',
      st_beta: 'बीटा प्रोजेक्ट्स',
      tools_h2: '⚡ फ्री ऑनलाइन वेब टूल्स (10 तैयार)',
      tools_p: 'छात्रों, नौकरी खोजने वालों, क्रिएटर्स और दुकानदारों के लिए तेज़ ब्राउज़र टूल्स — बिना लॉगिन।',
      live_h2: 'Google Play पर लाइव ऐप्स',
      live_p: 'हमारे आधिकारिक Android ऐप्स Google Play Store से मुफ्त डाउनलोड करें।',
      btn_dl: 'डाउनलोड',
      btn_details: 'विवरण देखें',
      btn_open: 'टूल खोलें →',
      btn_beta: 'बीटा जुड़ें',
      beta_h2: 'टेस्टिंग में और जल्द आ रहे ऐप्स',
      beta_p: 'Google Play अर्ली एक्सेस से जुड़ें और हमारे अगले 8 ऐप्स को टेस्ट करें।',
      yt_h3: 'Tech With Waqar — फ्री कोर्स और ट्यूटोरियल',
      yt_p: 'मोबाइल से AI टूल्स, ऐप बनाना और 3D कार्टून वीडियो सीखें — 26+ फ्री YouTube कोर्स।',
      yt_watch: '▶ YouTube पर देखें',
      yt_browse: 'सभी 26 कोर्स देखें',
      faq_h2: 'अक्सर पूछे जाने वाले सवाल',
      faq_p: 'हमारे 10 फ्री टूल्स, Ajm Apps और कोर्स के बारे में जानकारी।',
      foot_copy: '© 2026 Ajm Apps & Tech With Waqar. सर्वाधिकार सुरक्षित।',
      t_photo_h3: 'फोटो 20KB / 50KB कंप्रेसर',
      t_photo_p: 'सरकारी फॉर्म और पोर्टल्स के लिए फोटो को आसानी से 20KB–100KB JPG में बदलें।',
      t_email_h3: 'AI ईमेल और एप्लिकेशन राइटर',
      t_email_p: 'सरल Roman Urdu से 1 सेकंड में प्रोफेशनल English ईमेल या छुट्टी का आवेदन बनाएं।',
      t_seo_h3: 'AI YouTube टाइटल, डिस्क्रिप्शन और टैग्स',
      t_seo_p: 'लॉन्ग वीडियो और Shorts के लिए 5 शानदार टाइटल, SEO विवरण और टैग्स बनाएं।',
      t_thumb_h3: 'YouTube थंबनेल डाउनलोडर',
      t_thumb_p: 'किसी भी वीडियो या Shorts का 1080p HD थंबनेल तुरंत मुफ्त डाउनलोड करें।',
      t_qr_h3: 'फ्री QR कोड जनरेटर',
      t_qr_p: 'लिंक, WhatsApp, Wi-Fi और टेक्स्ट के लिए कभी न खत्म होने वाले HD QR कोड बनाएं।',
      t_pdf_h3: 'JPG से PDF कन्वर्टर',
      t_pdf_p: 'कई फोटो को एक साफ A4/Letter PDF में बिना अपलोड किए सुरक्षित जोड़ें।',
      t_pass_h3: 'पासपोर्ट फोटो शीट मेकर',
      t_pass_p: '4×6 शीट पर 6 या 8 और A4 पर 20/25 पासपोर्ट फोटो प्रिंट के लिए तैयार करें।',
      t_card_h3: 'ग्रीटिंग कार्ड मेकर',
      t_card_p: 'अपने नाम और फोटो से New Year 2027, जुम्मा मुबारक, जन्मदिन और ईद कार्ड बनाएं।',
      t_studio_h3: 'AI इमेज और 3D प्रॉम्प्ट स्टूडियो',
      t_studio_p: 'प्रो 3D कार्टून प्रॉम्प्ट और असली FLUX.1 AI तस्वीरें मुफ्त बनाएं।',
      t_egg_h3: '21-दिन अंडा हैचिंग कैलकुलेटर',
      t_egg_p: 'इनक्यूबेटर तारीख चुनकर Day 7, Day 18 और हैचिंग की तारीख तुरंत जानें।'
    },
    es: {
      back_home: '← Volver al Inicio',
      nav_tools: 'Herramientas',
      nav_live: 'Apps',
      nav_farm: 'FarmAI',
      nav_beta: 'Beta',
      nav_courses: 'Cursos',
      nav_privacy: 'Privacidad',
      hero_pill: '10 Herramientas Gratis • Apps • +26 Cursos',
      hero_h1_a: 'Rápidas',
      hero_h1_b: 'Herramientas Web, Apps IA y Cursos',
      hero_p: 'Bienvenido a Ajm Apps & Tech With Waqar — comprime fotos a 20KB, crea hojas de fotos carnet, correos IA, imágenes FLUX, códigos QR y PDF gratis sin registro.',
      btn_tools: '⚡ Abrir 10 Herramientas',
      btn_apps: 'Ver 4 Apps',
      btn_courses: '▶ +26 Cursos Gratis',
      st_tools: 'Herramientas Gratis',
      st_live: 'Apps en Play Store',
      st_courses: 'Cursos YouTube',
      st_beta: 'Proyectos Beta',
      tools_h2: '⚡ Herramientas Web Gratis (10 Listas)',
      tools_p: 'Utilidades rápidas en el navegador para estudiantes, creadores y negocios — sin iniciar sesión.',
      live_h2: 'Disponible en Google Play',
      live_p: 'Descarga gratis nuestras aplicaciones oficiales en Google Play Store.',
      btn_dl: 'Descargar',
      btn_details: 'Ver Detalles',
      btn_open: 'Abrir →',
      btn_beta: 'Unirse a Beta',
      beta_h2: 'En Pruebas Cerradas y Próximamente',
      beta_p: 'Únete al acceso anticipado de nuestras próximas 8 aplicaciones.',
      yt_h3: 'Tech With Waqar — Cursos y Tutoriales Gratis',
      yt_p: 'Aprende IA, creación de apps móviles y videos 3D con más de 26 cursos gratuitos en YouTube.',
      yt_watch: '▶ Ver en YouTube',
      yt_browse: 'Ver los 26 Cursos',
      faq_h2: 'Preguntas Frecuentes',
      faq_p: 'Respuestas rápidas sobre nuestras herramientas gratuitas, apps y cursos.',
      foot_copy: '© 2026 Ajm Apps & Tech With Waqar. Todos los derechos reservados.',
      t_photo_h3: 'Compresor de Fotos 20KB / 50KB',
      t_photo_p: 'Reduce fotos del móvil a 20KB, 50KB o 100KB JPG en segundos, 100% privado.',
      t_email_h3: 'Escritor IA de Correos y Solicitudes',
      t_email_p: 'Convierte ideas breves en correos o cartas formales profesionales al instante.',
      t_seo_h3: 'Generador IA de Títulos y Etiquetas YouTube',
      t_seo_p: 'Crea 5 títulos llamativos, descripción SEO y etiquetas listas para YouTube Studio.',
      t_thumb_h3: 'Descargador de Miniaturas YouTube HD',
      t_thumb_p: 'Descarga miniaturas 1080p y 720p de videos y Shorts sin marcas de agua.',
      t_qr_h3: 'Generador de Códigos QR Gratis',
      t_qr_p: 'Crea códigos QR permanentes para enlaces, WhatsApp, Wi-Fi y texto en PNG HD.',
      t_pdf_h3: 'Convertidor JPG a PDF',
      t_pdf_p: 'Une varias fotos en un PDF A4 limpio de forma 100% privada en tu navegador.',
      t_pass_h3: 'Creador de Fotos de Pasaporte',
      t_pass_p: 'Crea 6 u 8 fotos en hoja 4×6 (o 20/25 en A4) listas para imprimir a 300 DPI.',
      t_card_h3: 'Creador de Tarjetas de Saludo',
      t_card_p: 'Diseña tarjetas de Año Nuevo 2027, cumpleaños y festividades con tu nombre y foto.',
      t_studio_h3: 'Estudio de Imágenes IA y Prompts 3D',
      t_studio_p: 'Crea prompts profesionales 3D y genera imágenes reales gratis con FLUX.1.',
      t_egg_h3: 'Calculadora de Eclosión de Huevos (21 Días)',
      t_egg_p: 'Elige la fecha de inicio para ver el día 7, día 18 y fecha de eclosión.'
    },
    fr: {
      back_home: '← Retour Accueil',
      nav_tools: 'Outils Web',
      nav_live: 'Apps',
      nav_farm: 'FarmAI',
      nav_beta: 'Bêta',
      nav_courses: 'Cours',
      nav_privacy: 'Confidentialité',
      hero_pill: '10 Outils Gratuits • Apps Play Store • 26+ Cours',
      hero_h1_a: 'Rapides',
      hero_h1_b: 'Outils Web Gratuits, Apps IA & Cours',
      hero_p: 'Bienvenue chez Ajm Apps & Tech With Waqar — compressez vos photos à 20KB, créez des planches photo d’identité, e-mails IA, images FLUX, QR codes et PDF sans inscription.',
      btn_tools: '⚡ Ouvrir les 10 Outils',
      btn_apps: 'Voir les 4 Apps',
      btn_courses: '▶ 26+ Cours Gratuits',
      st_tools: 'Outils Web Gratuits',
      st_live: 'Apps Publiées',
      st_courses: 'Cours YouTube',
      st_beta: 'Projets Bêta',
      tools_h2: '⚡ Outils Web Gratuits (10 Prêts)',
      tools_p: 'Outils instantanés dans le navigateur pour étudiants, créateurs et entreprises.',
      live_h2: 'Disponible sur Google Play',
      live_p: 'Téléchargez nos applications Android officielles gratuitement.',
      btn_dl: 'Télécharger',
      btn_details: 'Détails',
      btn_open: 'Ouvrir →',
      btn_beta: 'Rejoindre Bêta',
      beta_h2: 'En Test Fermé & Bientôt',
      beta_p: 'Rejoignez l’accès anticipé de nos 8 prochaines applications.',
      yt_h3: 'Tech With Waqar — Cours & Tutoriels Gratuits',
      yt_p: 'Apprenez l’IA, les apps mobiles et l’animation 3D grâce à plus de 26 cours gratuits sur YouTube.',
      yt_watch: '▶ Voir sur YouTube',
      yt_browse: 'Voir les 26 Cours',
      faq_h2: 'Questions Fréquentes',
      faq_p: 'Réponses rapides sur nos outils gratuits, apps et formations.',
      foot_copy: '© 2026 Ajm Apps & Tech With Waqar. Tous droits réservés.',
      t_photo_h3: 'Compresseur Photo 20KB / 50KB',
      t_photo_p: 'Réduisez vos photos mobiles à 20KB, 50KB ou 100KB JPG en local et en privé.',
      t_email_h3: 'Rédacteur IA d’E-mails & Lettres',
      t_email_p: 'Transformez une note simple en e-mail ou lettre professionnelle instantanément.',
      t_seo_h3: 'Générateur IA Titres & Tags YouTube',
      t_seo_p: 'Générez 5 titres accrocheurs, description SEO et tags prêts à coller.',
      t_thumb_h3: 'Téléchargeur de Miniatures YouTube',
      t_thumb_p: 'Téléchargez les miniatures 1080p et 720p de vidéos et Shorts.',
      t_qr_h3: 'Générateur de QR Code Gratuit',
      t_qr_p: 'Créez des QR codes permanents pour liens, WhatsApp, Wi-Fi et texte.',
      t_pdf_h3: 'Convertisseur JPG en PDF',
      t_pdf_p: 'Combinez plusieurs photos en un seul PDF A4 propre sans envoi serveur.',
      t_pass_h3: 'Créateur Planche Photo d’Identité',
      t_pass_p: 'Préparez 6 ou 8 photos sur 4×6 (ou 20/25 sur A4) en 300 DPI.',
      t_card_h3: 'Créateur de Cartes de Vœux',
      t_card_p: 'Créez des cartes Nouvel An 2027, anniversaire et fêtes avec nom et photo.',
      t_studio_h3: 'Studio Image IA & Prompts 3D',
      t_studio_p: 'Générez des prompts 3D professionnels et des images IA gratuites avec FLUX.1.',
      t_egg_h3: 'Calculateur d’Éclosion d’Œufs (21 Jours)',
      t_egg_p: 'Choisissez la date d’incubation pour connaître les jours 7, 18 et 21.'
    },
    tr: {
      back_home: '← Ana Sayfa',
      nav_tools: 'Web Araçları',
      nav_live: 'Uygulamalar',
      nav_farm: 'FarmAI',
      nav_beta: 'Beta',
      nav_courses: 'Kurslar',
      nav_privacy: 'Gizlilik',
      hero_pill: '10 Ücretsiz Araç • Play Store Uygulamaları • 26+ Kurs',
      hero_h1_a: 'Hızlı',
      hero_h1_b: 'Ücretsiz Web Araçları, AI Uygulamaları ve Kurslar',
      hero_p: 'Ajm Apps ve Tech With Waqar’a hoş geldiniz — 20KB fotoğraf sıkıştırma, vesikalık baskı sayfası, AI e-posta yazıcı, FLUX görsel üretici, QR kod ve JPG-PDF dönüşümü ücretsiz ve girişsiz!',
      btn_tools: '⚡ 10 Ücretsiz Aracı Aç',
      btn_apps: '4 Uygulamayı Keşfet',
      btn_courses: '▶ 26+ Ücretsiz Kurs',
      st_tools: 'Ücretsiz Araçlar',
      st_live: 'Canlı Uygulamalar',
      st_courses: 'YouTube Kursları',
      st_beta: 'Beta Projeler',
      tools_h2: '⚡ Ücretsiz Online Web Araçları (10 Hazır)',
      tools_p: 'Öğrenciler, içerik üreticileri ve işletmeler için hızlı tarayıcı araçları.',
      live_h2: 'Google Play’de Yayında',
      live_p: 'Resmi Android uygulamalarımızı Google Play Store’dan ücretsiz indirin.',
      btn_dl: 'İndir',
      btn_details: 'Detaylar',
      btn_open: 'Aracı Aç →',
      btn_beta: 'Beta’ya Katıl',
      beta_h2: 'Test Aşamasında ve Yakında',
      beta_p: 'Erken erişime katılın ve sonraki 8 uygulamamızı test etmemize yardımcı olun.',
      yt_h3: 'Tech With Waqar — Ücretsiz Kurslar',
      yt_p: 'YouTube’da 26+ ücretsiz kurs ile yapay zeka, mobil uygulama ve 3D animasyon öğrenin.',
      yt_watch: '▶ YouTube’da İzle',
      yt_browse: '26 Kursu Gör',
      faq_h2: 'Sıkça Sorulan Sorular',
      faq_p: 'Ücretsiz araçlarımız, uygulamalarımız ve kurslarımız hakkında hızlı yanıtlar.',
      foot_copy: '© 2026 Ajm Apps & Tech With Waqar. Tüm hakları saklıdır.',
      t_photo_h3: 'Fotoğraf 20KB / 50KB Sıkıştırıcı',
      t_photo_p: 'Büyük telefon fotoğraflarını gizlice ve saniyeler içinde 20KB–100KB JPG yapın.',
      t_email_h3: 'AI E-Posta & Dilekçe Yazıcı',
      t_email_p: 'Kısa notunuzu anında profesyonel İngilizce veya Türkçe e-postaya dönüştürün.',
      t_seo_h3: 'AI YouTube Başlık, Açıklama & Etiket',
      t_seo_p: 'Videolar ve Shorts için 5 çekici başlık, SEO açıklama ve etiket üretin.',
      t_thumb_h3: 'YouTube Kapak İndirici HD',
      t_thumb_p: 'Tüm YouTube video ve Shorts kapaklarını 1080p/720p ücretsiz indirin.',
      t_qr_h3: 'Ücretsiz QR Kod Oluşturucu',
      t_qr_p: 'Bağlantı, WhatsApp, Wi-Fi ve metin için süresiz HD PNG QR kodlar üretin.',
      t_pdf_h3: 'JPG to PDF Dönüştürücü',
      t_pdf_p: 'Fotoğrafları yükleme yapmadan tek bir temiz A4 PDF dosyasında birleştirin.',
      t_pass_h3: 'Vesikalık Fotoğraf Baskı Sayfası',
      t_pass_p: '4×6 kağıda 6/8 veya A4’e 20/25 vesikalık fotoğrafı 300 DPI olarak hazırlayın.',
      t_card_h3: 'Tebrik Kartı Oluşturucu',
      t_card_p: 'İsim ve fotoğrafla Yeni Yıl 2027, Cuma, Doğum Günü ve Bayram kartları tasarlayın.',
      t_studio_h3: 'AI Görsel & 3D Prompt Stüdyosu',
      t_studio_p: 'Profesyonel 3D çizgi film promptları ve ücretsiz FLUX.1 görseller üretin.',
      t_egg_h3: '21 Günlük Yumurta Kuluçka Hesaplayıcı',
      t_egg_p: 'Başlangıç tarihini seçip 7., 18. ve 21. gün tarihlerini hemen görün.'
    },
    id: {
      back_home: '← Kembali',
      nav_tools: 'Alat Web',
      nav_live: 'Aplikasi',
      nav_farm: 'FarmAI',
      nav_beta: 'Beta',
      nav_courses: 'Kursus',
      nav_privacy: 'Privasi',
      hero_pill: '10 Alat Web Gratis • Aplikasi Play Store • 26+ Kursus',
      hero_h1_a: 'Cepat',
      hero_h1_b: 'Alat Web Gratis, Aplikasi AI & Kursus',
      hero_p: 'Selamat datang di Ajm Apps & Tech With Waqar — kompres foto 20KB, cetak pas foto 4×6, penulis email AI, generator gambar FLUX, kode QR & JPG ke PDF gratis tanpa login!',
      btn_tools: '⚡ Buka 10 Alat Gratis',
      btn_apps: 'Lihat 4 Aplikasi',
      btn_courses: '▶ 26+ Kursus Gratis',
      st_tools: 'Alat Web Gratis',
      st_live: 'Aplikasi Live',
      st_courses: 'Kursus YouTube',
      st_beta: 'Proyek Beta',
      tools_h2: '⚡ Alat Web Online Gratis (10 Siap)',
      tools_p: 'Alat browser cepat untuk pelajar, kreator, toko & peternak — tanpa login.',
      live_h2: 'Tersedia di Google Play',
      live_p: 'Unduh aplikasi Android resmi kami gratis langsung dari Google Play Store.',
      btn_dl: 'Unduh',
      btn_details: 'Lihat Detail',
      btn_open: 'Buka Alat →',
      btn_beta: 'Ikut Beta',
      beta_h2: 'Uji Coba Tertutup & Segera Hadir',
      beta_p: 'Gabung akses awal untuk membantu menyempurnakan 8 aplikasi berikutnya.',
      yt_h3: 'Tech With Waqar — Kursus & Tutorial Gratis',
      yt_p: 'Pelajari AI, pembuatan aplikasi mobile, dan animasi 3D lewat 26+ kursus gratis di YouTube.',
      yt_watch: '▶ Tonton di YouTube',
      yt_browse: 'Lihat Semua 26 Kursus',
      faq_h2: 'Pertanyaan Umum',
      faq_p: 'Jawaban cepat tentang 10 alat gratis, aplikasi Ajm Apps & kursus.',
      foot_copy: '© 2026 Ajm Apps & Tech With Waqar. Hak cipta dilindungi.',
      t_photo_h3: 'Kompresor Foto 20KB / 50KB',
      t_photo_p: 'Kecilkan ukuran foto HP menjadi 20KB–100KB JPG secara privat di browser.',
      t_email_h3: 'Penulis Email & Surat AI',
      t_email_p: 'Ubah pesan singkat menjadi email profesional Inggris/Arab/Urdu dalam 1 detik.',
      t_seo_h3: 'Generator Judul, Deskripsi & Tag YouTube AI',
      t_seo_p: 'Buat 5 judul menarik, deskripsi SEO & tag siap tempel untuk Video & Shorts.',
      t_thumb_h3: 'Pengunduh Thumbnail YouTube HD',
      t_thumb_p: 'Unduh thumbnail 1080p dan 720p dari video atau Shorts tanpa watermark.',
      t_qr_h3: 'Generator Kode QR Gratis',
      t_qr_p: 'Buat kode QR permanen untuk tautan, WhatsApp, Wi-Fi & teks format HD PNG.',
      t_pdf_h3: 'Konverter JPG ke PDF',
      t_pdf_p: 'Gabungkan banyak foto ke satu PDF A4 rapi tanpa unggah ke server.',
      t_pass_h3: 'Pembuat Lembar Pas Foto',
      t_pass_p: 'Susun 6/8 pas foto di kertas 4×6 atau 20/25 di A4 resolusi 300 DPI.',
      t_card_h3: 'Pembuat Kartu Ucapan',
      t_card_p: 'Desain kartu Tahun Baru 2027, Jumat Berkah, Ulang Tahun & Idul Fitri.',
      t_studio_h3: 'Studio Gambar AI & Prompt 3D',
      t_studio_p: 'Buat prompt kartun 3D pro & hasilkan gambar AI gratis dengan FLUX.1.',
      t_egg_h3: 'Kalkulator Tetas Telur Ayam (21 Hari)',
      t_egg_p: 'Pilih tanggal mulai inkubasi untuk melihat jadwal hari ke-7, 18 & 21.'
    }
  };

  function injectStyles() {
    if (document.getElementById('ajm-lang-css')) return;
    const st = document.createElement('style');
    st.id = 'ajm-lang-css';
    st.textContent = `
      .ajm-lang-wrap {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        flex-shrink: 0;
      }
      .ajm-lang-select {
        appearance: none;
        -webkit-appearance: none;
        padding: 5px 10px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.22);
        background: rgba(12, 27, 20, 0.92);
        color: #f8fafc;
        font-size: 0.78rem;
        font-weight: 700;
        cursor: pointer;
        outline: none;
      }
      @media (prefers-color-scheme: light) {
        :root:not([data-theme="dark"]) .ajm-lang-select {
          background: #ffffff;
          color: #0f172a;
          border-color: #cbd5e1;
        }
      }
      :root[data-theme="light"] .ajm-lang-select {
        background: #ffffff;
        color: #0f172a;
        border-color: #cbd5e1;
      }
      .ajm-hdr-right {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-shrink: 0;
      }
    `;
    document.head.appendChild(st);
  }

  function applyLang(code) {
    const meta = LANGS.find((l) => l.code === code) || LANGS[0];
    const d = DICT[meta.code] || DICT.en;

    document.documentElement.lang = meta.code === 'ur-Latn' ? 'ur-Latn' : meta.code;
    document.documentElement.dir = meta.rtl ? 'rtl' : 'ltr';
    localStorage.setItem('ajm_lang', meta.code);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (d[key]) el.textContent = d[key];
    });

    const sel = document.getElementById('ajm-lang-select');
    if (sel && sel.value !== meta.code) sel.value = meta.code;
  }

  function mountSwitcher() {
    if (document.getElementById('ajm-lang-select')) return;
    const navRow = document.querySelector('header .nav');
    if (!navRow) return;

    const sel = document.createElement('select');
    sel.id = 'ajm-lang-select';
    sel.className = 'ajm-lang-select';
    sel.setAttribute('aria-label', 'Select language');
    LANGS.forEach((l) => {
      const opt = document.createElement('option');
      opt.value = l.code;
      opt.textContent = `🌐 ${l.short}`;
      opt.title = l.label;
      sel.appendChild(opt);
    });
    sel.addEventListener('change', () => applyLang(sel.value));

    const navLinks = navRow.querySelector('.nav-links');
    if (navLinks) {
      // Homepage: put right beside theme toggle
      const themeBtn = document.getElementById('theme-toggle');
      if (themeBtn) {
        navLinks.insertBefore(sel, themeBtn);
      } else {
        navLinks.appendChild(sel);
      }
    } else {
      // Sub-pages: group cleanly beside Back button
      const backBtn = navRow.querySelector('a.btn');
      if (backBtn) {
        const right = document.createElement('div');
        right.className = 'ajm-hdr-right';
        navRow.insertBefore(right, backBtn);
        right.appendChild(sel);
        right.appendChild(backBtn);
        if (!backBtn.hasAttribute('data-i18n')) {
          backBtn.setAttribute('data-i18n', 'back_home');
        }
      } else {
        navRow.appendChild(sel);
      }
    }
  }

  injectStyles();
  const saved = localStorage.getItem('ajm_lang') || 'en';
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      mountSwitcher();
      applyLang(saved);
    });
  } else {
    mountSwitcher();
    applyLang(saved);
  }
})();
