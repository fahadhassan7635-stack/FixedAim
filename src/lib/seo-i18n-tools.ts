import type { Lang } from './i18n';

export type ToolAndEditorialRouteKey =
  | '3d-aim-trainer'
  | 'about-us'
  | 'accuracy'
  | 'aim-trainer'
  | 'apm-drill'
  | 'blog'
  | 'contact'
  | 'cookie-policy'
  | 'cps-rush'
  | 'cps-test'
  | 'dead-pixel-test'
  | 'disclaimer'
  | 'double-click'
  | 'edpi-calculator'
  | 'f1-reaction'
  | 'hz-test'
  | 'internet-speed'
  | 'key-visualizer'
  | 'keyboard-latency'
  | 'keyboard-packet-loss'
  | 'memory-test'
  | 'mouse-accuracy'
  | 'mouse-packet-loss'
  | 'mouse-sensitivity'
  | 'privacy-policy'
  | 'reaction-time'
  | 'scroll-test'
  | 'space-defense'
  | 'space-waves'
  | 'spacebar'
  | 'speaker-test'
  | 'terms'
  | 'typing-test'
  | 'voyager-game';

export const TOOL_EDITORIAL_ROUTE_PATHS: Record<ToolAndEditorialRouteKey, string> = {
  '3d-aim-trainer': '/3d-aim-trainer',
  'about-us': '/about-us',
  'accuracy': '/accuracy',
  'aim-trainer': '/aim-trainer',
  'apm-drill': '/apm-drill',
  'blog': '/blog',
  'contact': '/contact',
  'cookie-policy': '/cookie-policy',
  'cps-rush': '/cps-rush',
  'cps-test': '/cps-test',
  'dead-pixel-test': '/dead-pixel-test',
  'disclaimer': '/disclaimer',
  'double-click': '/double-click',
  'edpi-calculator': '/edpi-calculator',
  'f1-reaction': '/f1-reaction',
  'hz-test': '/hz-test',
  'internet-speed': '/internet-speed',
  'key-visualizer': '/key-visualizer',
  'keyboard-latency': '/keyboard-latency',
  'keyboard-packet-loss': '/keyboard-packet-loss',
  'memory-test': '/memory-test',
  'mouse-accuracy': '/mouse-accuracy',
  'mouse-packet-loss': '/mouse-packet-loss',
  'mouse-sensitivity': '/mouse-sensitivity',
  'privacy-policy': '/privacy-policy',
  'reaction-time': '/reaction-time',
  'scroll-test': '/scroll-test',
  'space-defense': '/space-defense',
  'space-waves': '/space-waves',
  'spacebar': '/spacebar',
  'speaker-test': '/speaker-test',
  'terms': '/terms',
  'typing-test': '/typing-test',
  'voyager-game': '/voyager-game',
};

export interface RouteMeta {
  title: string;
  description: string;
}

export const TOOL_EDITORIAL_META: Record<ToolAndEditorialRouteKey, Record<Lang, RouteMeta>> = {
  'cps-test': {
    en: {
      title: 'CPS Test - Free Click Speed Test Online | FixedAim',
      description: 'Test your CPS (Clicks Per Second) online. Master Left Click, Butterfly, Jitter, and Drag Clicking with custom timers, live analytics graph, and ranks.',
    },
    es: {
      title: 'Test de CPS - Prueba de Velocidad de Clic Online | FixedAim',
      description: 'Mide tus CPS (clics por segundo) online gratis. Domina Left Click, Butterfly, Jitter y Drag Clicking con temporizadores, gráfico en vivo y rangos.',
    },
    pt: {
      title: 'Teste de CPS - Teste de Velocidade de Clique Online | FixedAim',
      description: 'Teste seus CPS (cliques por segundo) online grátis. Domine Butterfly, Jitter e Drag Clicking com temporizadores personalizados e gráfico ao vivo.',
    },
    de: {
      title: 'CPS Test - Kostenloser Klickgeschwindigkeitstest Online | FixedAim',
      description: 'Teste deine CPS (Klicks pro Sekunde) online. Meistere Butterfly, Jitter und Drag Clicking mit Timern, Live-Diagramm und Rängen.',
    },
    fr: {
      title: 'Test CPS - Test de Vitesse de Clic Gratuit en Ligne | FixedAim',
      description: 'Testez vos CPS (clics par seconde) en ligne. Maîtrisez le Butterfly, Jitter et Drag Clicking avec minuteurs personnalisés et graphique en direct.',
    },
    ja: {
      title: 'CPSテスト - 無料クリック速度測定ツール | FixedAim',
      description: '1秒あたりのクリック数（CPS）をオンラインで測定。Butterfly、Jitter、Drag Clickingに対応し、リアルタイムグラフとランク評価を表示。リアルタイムのクリック テレメトリ、一貫性グラフ、e スポーツ グレードのハードウェア診断をブラウザで即座に表示します。',
    },
    id: {
      title: 'Tes CPS - Tes Kecepatan Klik Online Gratis | FixedAim',
      description: 'Uji CPS (Klik Per Detik) Anda secara online. Kuasai Butterfly, Jitter, dan Drag Clicking dengan timer kustom, grafik langsung, dan peringkat.',
    },
    ru: {
      title: 'CPS Тест - Бесплатный Тест Скорости Клика Онлайн | FixedAim',
      description: 'Проверьте свой CPS (кликов в секунду) онлайн. Освойте Butterfly, Jitter и Drag Clicking с таймерами, графиком в реальном времени и рангами.',
    },
    ar: {
      title: 'اختبار CPS - قياس سرعة النقر أونلاين مجاناً | FixedAim',
      description: 'اختبر معدل CPS (نقرة في الثانية) أونلاين. أتقن Butterfly و Jitter و Drag Clicking مع مؤقتات مخصصة ورسم بياني مباشر وتقييمات.',
    },
    ko: {
      title: 'CPS 테스트 - 무료 온라인 클릭 속도 측정 | FixedAim',
      description: '온라인에서 초당 클릭 수(CPS)를 측정하세요. Butterfly, Jitter, Drag Clicking을 지원하며 실시간 그래프와 랭크를 제공합니다. 실시간 클릭 원격 분석, 일관성 그래프, e스포츠 등급 하드웨어 진단을 브라우저에서 즉시 확인하세요.',
    },
    it: {
      title: 'CPS Test - Test online gratuito della velocità dei clic | FixedAim',
      description:
        'Metti alla prova i tuoi CPS (clic al secondo) online. Padroneggia il clic sinistro, la farfalla, il jitter e Drag Clicking con timer personalizzati, grafico di analisi in tempo reale e classifiche.',
    },
    tr: {
      title: 'CPS Test - Çevrimiçi Ücretsiz Tıklama Hızı Testi | FixedAim',
      description:
        'CPS (Saniyedeki Tıklama Sayısı) seviyenizi çevrimiçi olarak test edin. Özel zamanlayıcılar, canlı analiz grafiği ve sıralamalarla Sol Tıklama, Kelebek, Titreşim ve Drag Clicking konusunda uzmanlaşın.',
    },
    zh: {
      title: 'CPS Test - 免费在线点击速度测试 | FixedAim',
      description:
        '在线测试您的 CPS（每秒点击次数）。通过自定义计时器、实时分析图表和排名掌握左键单击、蝴蝶、抖动和 Drag Clicking。在浏览器中立即查看实时点击遥测、一致性图表和电子竞技级硬件诊断。测量毫秒响应，及早检测硬件故障，并免费在线测试您的游戏鼠标性能。',
    },
    hi: {
      title: 'CPS Test - नि:शुल्क क्लिक स्पीड टेस्ट ऑनलाइन | FixedAim',
      description:
        'अपने CPS (प्रति सेकंड क्लिक) का ऑनलाइन परीक्षण करें। कस्टम टाइमर, लाइव एनालिटिक्स ग्राफ और रैंक के साथ मास्टर लेफ्ट क्लिक, बटरफ्लाई, जिटर और Drag Clicking।',
    },
  },
  'typing-test': {
    en: {
      title: 'Typing Speed Test - Free WPM Test Online | FixedAim',
      description: 'Find your true typing speed in words per minute with our free WPM test. No account needed. Track accuracy, speed, and improve your typing skills instantly.',
    },
    es: {
      title: 'Test de Velocidad de Escritura - Prueba WPM Gratis | FixedAim',
      description: 'Descubre tu velocidad real en palabras por minuto con nuestro test WPM gratis. Sin registro. Mide tu precisión y mejora al instante.',
    },
    pt: {
      title: 'Teste de Velocidade de Digitação - Teste WPM Grátis | FixedAim',
      description: 'Descubra sua velocidade real em palavras por minuto com nosso teste WPM grátis. Sem conta. Acompanhe precisão e melhore sua digitação.',
    },
    de: {
      title: 'Tippgeschwindigkeitstest - Kostenloser WPM Test Online | FixedAim',
      description: 'Finde deine echte Tippgeschwindigkeit in WPM heraus. Kostenloser Tipp-Test ohne Anmeldung mit Genauigkeitsanalyse und Sofort-Ergebnissen.',
    },
    fr: {
      title: 'Test de Vitesse de Frappe - Test WPM Gratuit en Ligne | FixedAim',
      description: 'Découvrez votre vraie vitesse de frappe en mots par minute (WPM) gratuitement. Sans inscription. Suivez votre précision et progressez.',
    },
    ja: {
      title: 'タイピング速度テスト - 無料WPM測定オンライン | FixedAim',
      description: '無料のWPMテストで正確なタイピング速度を測定。アカウント登録不要で正確率やスピードをリアルタイムに分析。ソフトウェアをインストールせずに、ミリ秒単位の即時フィードバック、キーごとの精度メトリクス、完全なブラウザベースのハードウェア診断を取得します。',
    },
    id: {
      title: 'Tes Kecepatan Mengetik - Tes WPM Online Gratis | FixedAim',
      description: 'Temukan kecepatan mengetik Anda dalam WPM dengan tes gratis ini. Tanpa daftar. Lacak akurasi, kecepatan, dan tingkatkan skill mengetik.',
    },
    ru: {
      title: 'Тест Скорости Печати - Бесплатный WPM Тест Онлайн | FixedAim',
      description: 'Узнайте свою реальную скорость печати в WPM с бесплатным тестом. Без регистрации. Отслеживайте точность и улучшайте навык.',
    },
    ar: {
      title: 'اختبار سرعة الكتابة WPM مجاني أونلاين | FixedAim',
      description: 'اختبر سرعة الكتابة (WPM) والدقة مجاناً أونلاين مع مؤقتات متعددة وإحصائيات فورية بدون تسجيل. مقاييس ضغط المفاتيح في الوقت الفعلي بدون تثبيت.',
    },
    ko: {
      title: '타자 속도 테스트 - 무료 온라인 WPM 측정 | FixedAim',
      description: '무료 WPM 테스트로 정확한 분당 타자 속도를 확인하세요. 가입 없이 정확도와 속도를 측정하고 실력을 향상시키세요. 소프트웨어를 설치하지 않고도 즉각적인 밀리초 피드백, 키별 정확도 지표 및 전체 브라우저 기반 하드웨어 진단을 얻을 수 있습니다.',
    },
    it: {
      title: 'Test di velocità di digitazione - Test gratuito WPM online | FixedAim',
      description:
        'Trova la tua vera velocità di digitazione in parole al minuto con il nostro test gratuito WPM. Nessun account necessario. Tieni traccia della precisione, della velocità e migliora istantaneamente le tue capacità di battitura.',
    },
    tr: {
      title: 'Yazma Hızı Testi - Ücretsiz WPM Testi Çevrimiçi | FixedAim',
      description:
        'Ücretsiz WPM testimizle dakika başına kelime cinsinden gerçek yazma hızınızı bulun. Hesaba gerek yok. Doğruluğu, hızı takip edin ve yazma becerilerinizi anında geliştirin.',
    },
    zh: {
      title: '打字速度测试 - 免费 WPM 在线测试 | FixedAim',
      description:
        '通过我们的免费 WPM 测试找出您的真实打字速度（以每分钟字数为单位）。无需帐户。跟踪准确性、速度并立即提高您的打字技巧。无需安装软件即可获得即时毫秒反馈、每个按键的准确性指标以及基于浏览器的完整硬件诊断。非常适合机械键盘、竞技 FPS 玩家和寻求准确浏览器诊断的快速打字员。',
    },
    hi: {
      title: 'टाइपिंग स्पीड टेस्ट - मुफ़्त WPM टेस्ट ऑनलाइन | FixedAim',
      description:
        'हमारे निःशुल्क WPM परीक्षण के साथ प्रति मिनट शब्दों में अपनी वास्तविक टाइपिंग गति का पता लगाएं। किसी खाते की आवश्यकता नहीं. सटीकता, गति को ट्रैक करें और अपने टाइपिंग कौशल में तुरंत सुधार करें।',
    },
  },
  'reaction-time': {
    en: {
      title: 'Reaction Time Test - Human Reflex Speed Test | FixedAim',
      description: 'How fast are your reflexes? Measure your reaction time in milliseconds, average across multiple attempts, and see how you compare to the human average.',
    },
    es: {
      title: 'Test de Tiempo de Reacción - Prueba de Reflejos | FixedAim',
      description: '¿Qué tan rápidos son tus reflejos? Mide tu tiempo de reacción en milisegundos, calcula tu promedio y compárate con la media humana.',
    },
    pt: {
      title: 'Teste de Tempo de Reação - Teste de Reflexos | FixedAim',
      description: 'Quão rápidos são seus reflexos? Meça seu tempo de reação em milissegundos, veja sua média e compare com a média humana. Treine a memória muscular FPS com precisão.',
    },
    de: {
      title: 'Reaktionszeittest - Menschlicher Reflex-Test Online | FixedAim',
      description: 'Wie schnell sind deine Reflexe? Miss deine Reaktionszeit in Millisekunden über mehrere Runden und vergleiche dich mit dem Durchschnitt.',
    },
    fr: {
      title: 'Test de Temps de Réaction - Test de Réflexes | FixedAim',
      description: 'Quelle est la vitesse de vos réflexes ? Mesurez votre temps de réaction en millisecondes et comparez votre moyenne aux standards humains.',
    },
    ja: {
      title: '反応速度テスト - 反射神経スピード測定 | FixedAim',
      description: 'あなたの反射神経の速さは？ミリ秒単位で反応時間を測定し、複数回の平均スコアを人間の平均値と比較しましょう。カスタマイズ可能なターゲット、ミリ秒単位の高精度トラッキング、インスタント セッション分析により、信頼性の高い FPS マッスル メモリーを構築します。',
    },
    id: {
      title: 'Tes Waktu Reaksi - Uji Kecepatan Refleks Manusia | FixedAim',
      description: 'Seberapa cepat refleks Anda? Ukur waktu reaksi dalam milidetik, hitung rata-rata dari beberapa percobaan, dan bandingkan hasilnya.',
    },
    ru: {
      title: 'Тест Времени Реакции - Проверка Скорости Рефлексов | FixedAim',
      description: 'Насколько быстры ваши рефлексы? Измерьте время реакции в миллисекундах, узнайте среднее значение и сравните со средним показателем.',
    },
    ar: {
      title: 'اختبار وقت رد الفعل - قياس سرعة الاستجابة | FixedAim',
      description: 'ما مدى سرعة ردود أفعالك؟ قس وقت رد فعلك بالمللي ثانية عبر عدة محاولات وقارن متوسطك بالمعدل البشري. تدريب ذاكرة العضلات FPS بدقة مللي ثانية.',
    },
    ko: {
      title: '반응 속도 테스트 - 반사 신경 속도 측정 | FixedAim',
      description: '당신의 반사 신경은 얼마나 빠를까요? 밀리초 단위로 반응 시간을 측정하고 여러 시도의 평균을 인간 평균과 비교하세요. 사용자 정의 가능한 목표, 밀리초 단위의 정밀 추적 및 즉각적인 세션 분석을 통해 안정적인 FPS 머슬 메모리를 구축하세요.',
    },
    it: {
      title: 'Test del tempo di reazione - Test della velocità dei riflessi umani | FixedAim',
      description:
        'Quanto sono veloci i tuoi riflessi? Misura il tuo tempo di reazione in millisecondi, calcola la media tra più tentativi e confrontalo con la media umana.',
    },
    tr: {
      title: 'Reaksiyon Süresi Testi - İnsan Refleks Hızı Testi | FixedAim',
      description:
        'Refleksleriniz ne kadar hızlı? Tepki sürenizi milisaniye cinsinden ölçün, birden fazla denemenin ortalamasını alın ve insan ortalamasıyla nasıl karşılaştırdığınızı görün.',
    },
    zh: {
      title: '反应时间测试-人体反应速度测试| FixedAim',
      description:
        '你的反应速度有多快？以毫秒为单位测量您的反应时间，多次尝试的平均值，并查看您与人类平均水平的比较。通过可自定义的难度模式、毫秒精度指标和即时浏览器性能，锐化十字准线位置、滑动速度和目标跟踪。优化灵敏度，比较反应百分位数，并在浏览器中每天练习，无需下载。',
    },
    hi: {
      title: 'रिएक्शन टाइम टेस्ट - ह्यूमन रिफ्लेक्स स्पीड टेस्ट | FixedAim',
      description:
        'आपकी प्रतिक्रियाएँ कितनी तेज़ हैं? अपने प्रतिक्रिया समय को मिलीसेकंड में मापें, कई प्रयासों का औसत, और देखें कि आप मानव औसत से तुलना कैसे करते हैं।',
    },
  },
  'aim-trainer': {
    en: {
      title: 'Aim Trainer - Free Browser FPS Aim Practice | FixedAim',
      description: 'Sharpen your FPS aim in the browser — no download needed. Choose Easy, Medium, Hard, or Flick mode. Track accuracy, combos, and personal records instantly.',
    },
    es: {
      title: 'Aim Trainer - Entrenador de Puntería FPS en Navegador | FixedAim',
      description: 'Mejora tu puntería FPS en el navegador sin descargas. Elige modo Fácil, Medio, Difícil o Flick y registra tu precisión y récords al instante.',
    },
    pt: {
      title: 'Aim Trainer - Treino de Mira FPS Grátis no Navegador | FixedAim',
      description: 'Melhore sua mira FPS no navegador sem baixar nada. Escolha os modos Fácil, Médio, Difícil ou Flick e acompanhe precisão e recordes.',
    },
    de: {
      title: 'Aim Trainer - Kostenloses Browser FPS Aim-Training | FixedAim',
      description: 'Verbessere dein FPS-Aim direkt im Browser ohne Download. Wähle Leicht, Mittel, Schwer oder Flick-Modus und verfolge Präzision und Rekorde.',
    },
    fr: {
      title: 'Aim Trainer - Entraînement Visée FPS Gratuit en Ligne | FixedAim',
      description: 'Affûtez votre visée FPS dans le navigateur sans téléchargement. Modes Facile, Moyen, Difficile ou Flick avec suivi de précision instantané.',
    },
    ja: {
      title: 'エイムトレーナー - 無料ブラウザFPSエイム練習 | FixedAim',
      description: 'ダウンロード不要でブラウザ上でFPSエイムを練習。Easy・Medium・Hard・Flickモードで命中率とコンボ、自己ベストを記録。カスタマイズ可能なターゲット、ミリ秒単位の高精度トラッキング、インスタント セッション分析により、信頼性の高い FPS マッスル メモリーを構築します。',
    },
    id: {
      title: 'Aim Trainer - Latihan Aim FPS Gratis di Browser | FixedAim',
      description: 'Asah aim FPS Anda langsung di browser tanpa unduhan. Pilih mode Easy, Medium, Hard, atau Flick dan pantau akurasi serta rekor pribadi.',
    },
    ru: {
      title: 'Аим Тренажер - Бесплатная Тренировка Аима FPS в Браузере | FixedAim',
      description: 'Отточите аим для FPS прямо в браузере без скачивания. Режимы Easy, Medium, Hard и Flick с отслеживанием точности и рекордов.',
    },
    ar: {
      title: 'مدرب التصويب Aim Trainer - تدريب تصويب FPS مجاني | FixedAim',
      description: 'حسّن دقة التصويب في ألعاب FPS مباشرة من المتصفح بدون تحميل. اختر وضع سهل أو متوسط أو صعب أو Flick وتابع أرقامك القياسية.',
    },
    ko: {
      title: '에임 트레이너 - 무료 브라우저 FPS 에임 연습 | FixedAim',
      description: '다운로드 없이 브라우저에서 FPS 에임을 연마하세요. 쉬움, 보통, 어려움, Flick 모드로 정확도와 개인 기록을 즉시 확인하세요. 사용자 정의 가능한 목표, 밀리초 단위의 정밀 추적 및 즉각적인 세션 분석을 통해 안정적인 FPS 머슬 메모리를 구축하세요.',
    },
    it: {
      title: 'Aim Trainer - Browser gratuito FPS Pratica di mira | FixedAim',
      description:
        'Affina la mira FPS nel browser: non è necessario alcun download. Scegli la modalità Facile, Media, Difficile o Flick. Tieni traccia istantaneamente della precisione, delle combo e dei record personali.',
    },
    tr: {
      title: 'Aim Trainer - Ücretsiz Tarayıcı FPS Nişan Alma Alıştırması | FixedAim',
      description:
        'Tarayıcıda FPS hedefinizi keskinleştirin; indirmeye gerek yok. Kolay, Orta, Sert veya Hızlı Kaydırma modunu seçin. Doğruluğu, kombinasyonları ve kişisel rekorları anında takip edin.',
    },
    zh: {
      title: 'Aim Trainer - 免费浏览器 FPS 瞄准练习 | FixedAim',
      description:
        '在浏览器中提高您的 FPS 目标 - 无需下载。选择简单、中等、困难或轻拂模式。即时跟踪准确性、连击和个人记录。通过可定制的目标、毫秒级精确跟踪和即时会话分析来构建可靠的 FPS 肌肉记忆。优化灵敏度，比较反应百分位数，并在浏览器中每天练习，无需下载。',
    },
    hi: {
      title: 'Aim Trainer - मुफ़्त ब्राउज़र FPS लक्ष्य अभ्यास | FixedAim',
      description:
        'ब्राउज़र में अपना FPS लक्ष्य तेज़ करें - डाउनलोड की आवश्यकता नहीं है। ईज़ी, मीडियम, हार्ड या फ़्लिक मोड चुनें। सटीकता, कॉम्बो और व्यक्तिगत रिकॉर्ड को तुरंत ट्रैक करें।',
    },
  },
  '3d-aim-trainer': {
    en: {
      title: '3D Aim Trainer - Free Browser FPS Aim Practice | FixedAim',
      description: 'Play our free 3D aim trainer in browser with no download. Practice flicking, tracking, and crosshair placement for CS2, Valorant, and Apex Legends.',
    },
    es: {
      title: '3D Aim Trainer - Práctica de Puntería FPS en 3D Gratis | FixedAim',
      description: 'Practica flicking, tracking y precisión en un entorno FPS 3D real online. Mejora tu puntería para Valorant, CS2 y Apex sin descargas.',
    },
    pt: {
      title: '3D Aim Trainer - Treino de Mira FPS 3D Grátis | FixedAim',
      description: 'Pratique flicking, tracking e precisão em um ambiente FPS 3D real online. Evolua sua mira no Valorant, CS2 e Apex sem downloads.',
    },
    de: {
      title: '3D Aim Trainer - Kostenloses 3D FPS Aim-Training | FixedAim',
      description: 'Trainiere Flicking, Tracking und Zielpräzision in einer echten 3D-FPS-Umgebung online. Optimiere dein Aim für Valorant, CS2 und Apex.',
    },
    fr: {
      title: '3D Aim Trainer - Entraînement FPS 3D Gratuit en Ligne | FixedAim',
      description: 'Pratiquez le flicking, le tracking et la précision dans un véritable environnement FPS 3D en ligne pour Valorant, CS2 et Apex.',
    },
    ja: {
      title: '3Dエイムトレーナー - 無料ブラウザ3D FPS練習 | FixedAim',
      description: '本格的な3D空間のFPS環境でフリック、トラッキング、精密射撃を練習。Valorant、CS2、Apexのエイム向上に最適。カスタマイズ可能なターゲット、ミリ秒単位の高精度トラッキング、インスタント セッション分析により、信頼性の高い FPS マッスル メモリーを構築します。',
    },
    id: {
      title: '3D Aim Trainer - Latihan Aim FPS 3D Gratis Online | FixedAim',
      description: 'Latih flicking, tracking, dan presisi target di lingkungan FPS 3D nyata. Tingkatkan aim Anda untuk Valorant, CS2, dan Apex tanpa unduh.',
    },
    ru: {
      title: '3D Аим Тренажер - Бесплатная 3D Тренировка FPS Онлайн | FixedAim',
      description: 'Тренируйте флики, трекинг и точность в настоящей 3D FPS-среде онлайн. Прокачайте аим для Valorant, CS2 и Apex без загрузки.',
    },
    ar: {
      title: 'مدرب التصويب ثلاثي الأبعاد 3D Aim Trainer مجاني | FixedAim',
      description: 'تدرّب على Flicking و Tracking ودقة التصويب في بيئة FPS ثلاثية الأبعاد حقيقية أونلاين لتحسين أدائك في Valorant و CS2 و Apex.',
    },
    ko: {
      title: '3D 에임 트레이너 - 무료 브라우저 3D FPS 연습 | FixedAim',
      description: '실제 3D 공간 FPS 환경에서 플리킹, 트래킹, 정밀 조준을 연습하세요. 다운로드 없이 Valorant, CS2, Apex 에임을 향상시키세요. 사용자 정의 가능한 목표, 밀리초 단위의 정밀 추적 및 즉각적인 세션 분석을 통해 안정적인 FPS 머슬 메모리를 구축하세요.',
    },
    it: {
      title: '3D Aim Trainer - Browser gratuito FPS Pratica di mira | FixedAim',
      description:
        'Esercitati a sfogliare, tracciare e mirare con precisione in un vero ambiente spaziale 3D FPS online. Migliora la tua mira in Valorant, CS2 e Apex senza download.',
    },
    tr: {
      title: '3D Aim Trainer - Ücretsiz Tarayıcı FPS Nişan Alma Alıştırması | FixedAim',
      description:
        'Çevrimiçi olarak gerçek bir 3D uzamsal FPS ortamda hafifçe vurma, izleme ve hedef hassasiyeti alıştırmaları yapın. Valorant, CS2 ve Apex\'te sıfır indirmeyle hedefinizi artırın.',
    },
    zh: {
      title: '3D Aim Trainer - 免费浏览器 FPS 瞄准练习 | FixedAim',
      description:
        '在真实的 3D 空间 FPS 环境中在线练习轻弹、跟踪和目标精度。零下载，提升您在 Valorant、CS2 和 Apex 中的目标。通过可定制的目标、毫秒级精确跟踪和即时会话分析来构建可靠的 FPS 肌肉记忆。优化灵敏度，比较反应百分位数，并在浏览器中每天练习，无需下载。',
    },
    hi: {
      title: '3D Aim Trainer - मुफ़्त ब्राउज़र FPS लक्ष्य अभ्यास | FixedAim',
      description:
        'वास्तविक 3D स्थानिक FPS वातावरण में ऑनलाइन फ़्लिकिंग, ट्रैकिंग और लक्ष्य सटीकता का अभ्यास करें। शून्य डाउनलोड के साथ वैलोरेंट, सीएस2 और एपेक्स में अपना लक्ष्य बढ़ाएं।',
    },
  },
  'key-visualizer': {
    en: {
      title: 'Keyboard Visualizer & Keystroke Viewer Online | FixedAim',
      description: 'Free online keyboard visualizer, keystroke viewer, and live keyboard tracker. Display pressed keys on screen for OBS streaming, gaming, and key testing—no download.',
    },
    es: {
      title: 'Visualizador de Teclas - Teclado en Vivo Online | FixedAim',
      description: 'Visualiza cada pulsación en tiempo real con un teclado completo de 104 teclas, teclado numérico y flechas. Ideal para streamers y pruebas NKRO.',
    },
    pt: {
      title: 'Visualizador de Teclas - Display de Teclado ao Vivo | FixedAim',
      description: 'Veja cada tecla pressionada em tempo real em um teclado completo de 104 teclas. Perfeito para streamers, digitadores e testes NKRO.',
    },
    de: {
      title: 'Tasten-Visualisierer - Live Tastatureingaben Online | FixedAim',
      description: 'Sieh jeden Tastenanschlag in Echtzeit auf einer vollständigen 104-Tasten-Tastatur. Perfekt für Streamer, Vielschreiber und NKRO-Tests.',
    },
    fr: {
      title: 'Visualiseur de Touches - Clavier en Direct en Ligne | FixedAim',
      description: 'Visualisez chaque frappe en temps réel sur un clavier complet de 104 touches. Idéal pour les streamers, dactylos et tests NKRO.',
    },
    ja: {
      title: 'キービジュアライザー - リアルタイムキー入力表示 | FixedAim',
      description: 'フル104キー配列・テンキー・矢印キーの打鍵をリアルタイム表示。配信者やタイピスト、NKROテストに最適。ソフトウェアをインストールせずに、ミリ秒単位の即時フィードバック、キーごとの精度メトリクス、完全なブラウザベースのハードウェア診断を取得します。',
    },
    id: {
      title: 'Visualisasi Tombol - Tampilan Keyboard Langsung | FixedAim',
      description: 'Lihat setiap tombol yang ditekan secara real-time dengan keyboard penuh 104 tombol. Cocok untuk streamer, pengetik, dan cek NKRO.',
    },
    ru: {
      title: 'Визуализатор Клавиш - Отображение Нажатий Онлайн | FixedAim',
      description: 'Отслеживайте каждое нажатие в реальном времени на полной 104-клавишной клавиатуре. Идеально для стримеров и проверки NKRO.',
    },
    ar: {
      title: 'عارض المفاتيح - عرض ضغطات لوحة المفاتيح مباشرة | FixedAim',
      description: 'شاهد كل ضغطة مفتاح في الوقت الفعلي على لوحة مفاتيح كاملة من 104 مفاتيح. مثالي للبث المباشر واختبار NKRO. مقاييس ضغط المفاتيح في الوقت الفعلي بدون تثبيت.',
    },
    ko: {
      title: '키 비주얼라이저 - 실시간 키보드 입력 표시 | FixedAim',
      description: '104키 풀배열 키보드와 숫자패드 입력을 실시간으로 시각화합니다. 스트리머와 NKRO 테스트에 완벽합니다. 소프트웨어를 설치하지 않고도 즉각적인 밀리초 피드백, 키별 정확도 지표 및 전체 브라우저 기반 하드웨어 진단을 얻을 수 있습니다.',
    },
    it: {
      title: 'Visualizzatore tasti - Visualizzazione in tempo reale della sequenza di tasti | FixedAim',
      description:
        'Visualizza ogni sequenza di tasti visualizzata in tempo reale grazie alla tastiera completa da 104 tasti, al tastierino numerico e ai tasti freccia. Perfetto per streamer, dattilografi e appassionati di tastiere.',
    },
    tr: {
      title: 'Tuş Görüntüleyici - Çevrimiçi Canlı Tuş Vuruşu Gösterimi | FixedAim',
      description:
        'Tam 104 tuşlu klavye, Numpad ve Ok tuşlarıyla her tuş vuruşunun gerçek zamanlı olarak görselleştirildiğini görün. Yayıncılar, daktilolar ve klavye tutkunları için mükemmeldir.',
    },
    zh: {
      title: 'Key Visualizer - 在线实时按键显示 | FixedAim',
      description:
        '使用完整的 104 键键盘、数字键盘和箭头键实时查看可视化的每次击键。非常适合主播、打字员和键盘爱好者。无需安装软件即可获得即时毫秒反馈、每个按键的准确性指标以及基于浏览器的完整硬件诊断。非常适合机械键盘、竞技 FPS 玩家和寻求准确浏览器诊断的快速打字员。',
    },
    hi: {
      title: 'मुख्य विज़ुअलाइज़र - लाइव कीस्ट्रोक डिस्प्ले ऑनलाइन | FixedAim',
      description:
        'पूर्ण 104-कुंजी कीबोर्ड, नमपैड और एरो कुंजियों के साथ वास्तविक समय में देखे गए प्रत्येक कीस्ट्रोक को देखें। स्ट्रीमर, टाइपिस्ट और कीबोर्ड उत्साही लोगों के लिए बिल्कुल सही।',
    },
  },
  'spacebar': {
    en: {
      title: 'Spacebar Counter - Free Spacebar Speed Test Online | FixedAim',
      description: 'Test your spacebar speed online. Master butterfly spacebar tapping, jitter click counter on spacebar, and train for Minecraft, rhythm games, and FPS.',
    },
    es: {
      title: 'Contador de Barra Espaciadora - Test de Velocidad | FixedAim',
      description: 'Mide tu velocidad con la barra espaciadora online. Practica butterfly y jitter tapping para Minecraft, juegos de ritmo y FPS.',
    },
    pt: {
      title: 'Contador de Barra de Espaço - Teste de Velocidade | FixedAim',
      description: 'Teste sua velocidade na barra de espaço online. Domine butterfly e jitter tapping para Minecraft, jogos de ritmo e FPS. Métricas de pressionamento de tecla em tempo.',
    },
    de: {
      title: 'Leertasten-Zähler - Kostenloser Spacebar Speed Test | FixedAim',
      description: 'Teste deine Leertasten-Geschwindigkeit online. Trainiere Butterfly- und Jitter-Tapping für Minecraft, Rhythmusspiele und FPS.',
    },
    fr: {
      title: 'Compteur Barre Espace - Test de Vitesse en Ligne | FixedAim',
      description: 'Testez votre vitesse sur la barre espace en ligne. Maîtrisez le butterfly et jitter tapping pour Minecraft, jeux de rythme et FPS.',
    },
    ja: {
      title: 'スペースバー連打カウンター - 無料連打速度テスト | FixedAim',
      description: 'スペースバーの連打速度をオンライン測定。Minecraftや音ゲー、FPS向けのバタフライ・ジッター連打をトレーニング。ソフトウェアをインストールせずに、ミリ秒単位の即時フィードバック、キーごとの精度メトリクス、完全なブラウザベースのハードウェア診断を取得します。',
    },
    id: {
      title: 'Penghitung Spasi - Tes Kecepatan Spacebar Online | FixedAim',
      description: 'Uji kecepatan menekan tombol spasi secara online. Latih teknik butterfly dan jitter untuk Minecraft, game ritme, dan FPS.',
    },
    ru: {
      title: 'Счётчик Пробела - Бесплатный Тест Скорости Пробела | FixedAim',
      description: 'Проверьте скорость нажатия пробела онлайн. Тренируйте баттерфляй и джиттер для Minecraft, ритм-игр и FPS. Показатели нажатия клавиш в реальном времени без установки.',
    },
    ar: {
      title: 'عداد زر المسافة - اختبار سرعة Spacebar مجاناً | FixedAim',
      description: 'اختبر سرعة الضغط على زر المسافة أونلاين. تدرّب على Butterfly و Jitter لألعاب Minecraft وألعاب الإيقاع و FPS. مقاييس ضغط المفاتيح في الوقت الفعلي بدون تثبيت.',
    },
    ko: {
      title: '스페이스바 카운터 - 무료 스페이스바 속도 테스트 | FixedAim',
      description: '온라인에서 스페이스바 연타 속도를 측정하세요. 마인크래프트, 리듬 게임, FPS를 위한 버터플라이 및 지터 연타를 연습하세요. 소프트웨어를 설치하지 않고도 즉각적인 밀리초 피드백, 키별 정확도 지표 및 전체 브라우저 기반 하드웨어 진단을 얻을 수 있습니다.',
    },
    it: {
      title: 'Contatore barra spaziatrice: test online gratuito della velocità della barra spaziatrice | FixedAim',
      description:
        'Metti alla prova la velocità della barra spaziatrice online. Padroneggia il tocco della farfalla sulla barra spaziatrice, il contatore dei clic jitter sulla barra spaziatrice e allenati per Minecraft, giochi ritmici e FPS.',
    },
    tr: {
      title: 'Ara Çubuğu Sayacı - Ücretsiz Ara Çubuğu Hız Testi Çevrimiçi | FixedAim',
      description:
        'Boşluk çubuğu hızınızı çevrimiçi olarak test edin. Kelebek boşluk çubuğuna dokunmada, boşluk çubuğundaki titreşim tıklama sayacında ustalaşın ve Minecraft, ritim oyunları ve FPS için eğitim alın.',
    },
    zh: {
      title: '空格键计数器 - 免费在线空格键速度测试 | FixedAim',
      description:
        '在线测试你的空格键速度。掌握蝴蝶空格键敲击、空格键上的抖动点击计数器，并进行 Minecraft、节奏游戏和 FPS 的训练。无需安装软件即可获得即时毫秒反馈、每个按键的准确性指标以及基于浏览器的完整硬件诊断。非常适合机械键盘、竞技 FPS 玩家和寻求准确浏览器诊断的快速打字员。',
    },
    hi: {
      title: 'स्पेसबार काउंटर - निःशुल्क स्पेसबार स्पीड टेस्ट ऑनलाइन | FixedAim',
      description:
        'अपनी स्पेसबार गति का ऑनलाइन परीक्षण करें। मास्टर बटरफ्लाई स्पेसबार टैपिंग, स्पेसबार पर जिटर क्लिक काउंटर, और Minecraft, रिदम गेम्स और FPS के लिए प्रशिक्षण।',
    },
  },
  'double-click': {
    en: {
      title: 'Mouse Double Click Test - Detect Switch Chatter | FixedAim',
      description: 'Test your mouse switches for accidental double-clicking defects. Detect faulty microswitches in real time and verify debounce timings with live diagnostics.',
    },
    es: {
      title: 'Test de Doble Clic del Ratón - Detectar Fallos de Switch | FixedAim',
      description: 'Comprueba si los switches de tu ratón hacen doble clic accidental. Detecta microswitches defectuosos y analiza tiempos de debounce en vivo.',
    },
    pt: {
      title: 'Teste de Clique Duplo do Mouse - Detectar Defeitos | FixedAim',
      description: 'Teste os switches do seu mouse contra cliques duplos acidentais. Detecte microswitches com defeito e verifique o debounce em tempo real.',
    },
    de: {
      title: 'Maus Doppelklick-Test - Switch-Defekte Erkennen | FixedAim',
      description: 'Prüfe deine Mausschalter auf ungewollte Doppelklicks (Switch Chatter). Erkenne defekte Mikroschalter und miss Debounce-Zeiten live.',
    },
    fr: {
      title: 'Test Double Clic Souris - Détecter les Défauts de Switch | FixedAim',
      description: 'Testez les switchs de votre souris pour détecter les doubles clics accidentels et vérifiez le temps de rebond (debounce) en direct.',
    },
    ja: {
      title: 'マウスチャタリングテスト - ダブルクリック故障診断 | FixedAim',
      description: 'マウスのスイッチに意図しないダブルクリック（チャタリング）が発生していないかリアルタイム診断。デバウンス間隔も検証可能。リアルタイムのクリック テレメトリ、一貫性グラフ、e スポーツ グレードのハードウェア診断をブラウザで即座に表示します。',
    },
    id: {
      title: 'Tes Double Click Mouse - Deteksi Kerusakan Switch | FixedAim',
      description: 'Uji switch mouse Anda untuk mendeteksi double click tidak sengaja. Temukan microswitch bermasalah dan cek waktu debounce secara langsung.',
    },
    ru: {
      title: 'Тест Дабл-Клика Мыши - Проверка Микриков | FixedAim',
      description: 'Проверьте кнопки мыши на случайные двойные клики (дабл-клик). Диагностируйте неисправные микропереключатели и время дребезга онлайн.',
    },
    ar: {
      title: 'اختبار النقر المزدوج للفأرة - كشف أعطال السويتش | FixedAim',
      description: 'افحص أزرار الفأرة لاكتشاف النقر المزدوج العرضي (Switch Chatter) وفحص أزمنة Debounce بتشخيص مباشر. القياس الفوري للماوس في الوقت الفعلي بدون أي تنزيلات.',
    },
    ko: {
      title: '마우스 더블클릭 테스트 - 스위치 채터링 진단 | FixedAim',
      description: '마우스 스위치의 의도치 않은 더블클릭 불량을 실시간으로 확인하세요. 마이크로스위치 결함과 디바운스 간격을 정밀 진단합니다. 실시간 클릭 원격 분석, 일관성 그래프, e스포츠 등급 하드웨어 진단을 브라우저에서 즉시 확인하세요.',
    },
    it: {
      title: 'Test del doppio clic del mouse: rileva le vibrazioni dell\'interruttore | FixedAim',
      description:
        'Metti alla prova gli interruttori del tuo mouse per verificare la presenza di difetti dovuti al doppio clic accidentale. Rileva microinterruttori difettosi in tempo reale e verifica i tempi di antirimbalzo con la diagnostica in tempo reale.',
    },
    tr: {
      title: 'Fare Çift Tıklama Testi - Anahtar Konuşmasını Algılama | FixedAim',
      description:
        'Fare anahtarlarınızı yanlışlıkla çift tıklama hatalarına karşı test edin. Arızalı mikro anahtarları gerçek zamanlı olarak tespit edin ve canlı teşhis ile geri dönüş zamanlamalarını doğrulayın.',
    },
    zh: {
      title: '鼠标双击测试 - 检测开关颤动 | FixedAim',
      description:
        '测试鼠标开关是否存在意外的双击缺陷。实时检测有故障的微动开关，并通过实时诊断验证去抖时序。通过实时遥测图表、即时个人最佳跟踪和零下载来分析开关反跳时序、轮询稳定性和点击一致性。测量毫秒响应，及早检测硬件故障，并免费在线测试您的游戏鼠标性能。',
    },
    hi: {
      title: 'माउस डबल क्लिक टेस्ट - स्विच चैटर का पता लगाएं | FixedAim',
      description:
        'आकस्मिक डबल-क्लिक दोषों के लिए अपने माउस स्विच का परीक्षण करें। वास्तविक समय में दोषपूर्ण माइक्रोस्विच का पता लगाएं और लाइव डायग्नोस्टिक्स के साथ डिबाउंस टाइमिंग को सत्यापित करें।',
    },
  },
  'scroll-test': {
    en: {
      title: 'Scroll Speed Test - Mouse Wheel Speed Checker | FixedAim',
      description: 'Measure how fast your mouse wheel scrolls. Check scroll lines per second and see if your mouse wheel is performing at its best.',
    },
    es: {
      title: 'Test de Velocidad de Scroll - Rueda del Ratón | FixedAim',
      description: 'Mide qué tan rápido desplaza la rueda de tu ratón. Comprueba líneas por segundo y evalúa el rendimiento de tu scroll. Telemetría instantánea del mouse en tiempo.',
    },
    pt: {
      title: 'Teste de Velocidade de Scroll - Roda do Mouse | FixedAim',
      description: 'Meça a velocidade da roda de rolagem do seu mouse. Verifique linhas por segundo e avalie o desempenho do scroll. Telemetria instantânea do mouse em tempo real com.',
    },
    de: {
      title: 'Scroll-Geschwindigkeitstest - Mausrad Tester Online | FixedAim',
      description: 'Miss, wie schnell dein Mausrad scrollt. Prüfe Scroll-Zeilen pro Sekunde und teste die Präzision deines Mausrads. Sofortige Echtzeit-Maustelemetrie ohne Downloads.',
    },
    fr: {
      title: 'Test de Vitesse de Défilement - Molette de Souris | FixedAim',
      description: 'Mesurez la vitesse de défilement de votre molette de souris. Vérifiez les lignes par seconde et testez sa réactivité. Télémétrie instantanée de la souris en temps.',
    },
    ja: {
      title: 'スクロール速度テスト - マウスホイール計測 | FixedAim',
      description: 'マウスホイールのスクロール速度を測定。1秒あたりのスクロール量やホイールの反応状態をチェックできます。スイッチのデバウンス タイミング、ポーリングの安定性、およびクリックの一貫性をリアルタイム テレメトリ チャート、瞬時の自己ベスト追跡、ゼロ ダウンロードで分析します。',
    },
    id: {
      title: 'Tes Kecepatan Scroll - Penguji Roda Mouse | FixedAim',
      description: 'Ukur seberapa cepat roda scroll mouse Anda berputar. Cek baris per detik dan pastikan performa scroll mouse Anda optimal.',
    },
    ru: {
      title: 'Тест Скорости Скролла - Проверка Колесика Мыши | FixedAim',
      description: 'Измерьте скорость прокрутки колесика мыши. Проверьте количество строк в секунду и оцените работу энкодера. Мгновенная телеметрия мыши в реальном времени без.',
    },
    ar: {
      title: 'اختبار سرعة التمرير - فحص عجلة الفأرة | FixedAim',
      description: 'قس سرعة تمرير عجلة الفأرة لديك. تحقق من عدد الأسطر في الثانية وتأكد من كفاءة أداء عجلة الفأرة. القياس الفوري للماوس في الوقت الفعلي بدون أي تنزيلات.',
    },
    ko: {
      title: '스크롤 속도 테스트 - 마우스 휠 속도 측정기 | FixedAim',
      description: '마우스 휠의 스크롤 속도를 측정하세요. 초당 스크롤 라인 수와 휠 인코더 성능을 바로 확인할 수 있습니다. 실시간 원격 측정 차트, 즉각적인 개인 최고 기록 및 제로 다운로드를 통해 스위치 디바운스 타이밍, 폴링 안정성 및 클릭 일관성을 분석합니다.',
    },
    it: {
      title: 'Test della velocità di scorrimento: controllo della velocità della rotellina del mouse | FixedAim',
      description:
        'Misura la velocità di scorrimento della rotellina del mouse. Controlla le linee di scorrimento al secondo e verifica se la rotellina del mouse funziona al meglio.',
    },
    tr: {
      title: 'Kaydırma Hızı Testi - Fare Tekerleği Hız Denetleyicisi | FixedAim',
      description:
        'Fare tekerleğinizin ne kadar hızlı kaydırıldığını ölçün. Saniye başına kaydırma çizgilerini kontrol edin ve fare tekerleğinizin en iyi performansı gösterip göstermediğini görün.',
    },
    zh: {
      title: '滚动速度测试 - 鼠标滚轮速度检查器 | FixedAim',
      description:
        '测量鼠标滚轮滚动的速度。检查每秒滚动行数并查看鼠标滚轮是否处于最佳状态。通过实时遥测图表、即时个人最佳跟踪和零下载来分析开关反跳时序、轮询稳定性和点击一致性。测量毫秒响应，及早检测硬件故障，并免费在线测试您的游戏鼠标性能。',
    },
    hi: {
      title: 'स्क्रॉल स्पीड टेस्ट - माउस व्हील स्पीड चेकर | FixedAim',
      description:
        'मापें कि आपका माउस व्हील कितनी तेजी से स्क्रॉल करता है। प्रति सेकंड स्क्रॉल लाइनों की जांच करें और देखें कि आपका माउस व्हील अपना सर्वश्रेष्ठ प्रदर्शन कर रहा है या नहीं।',
    },
  },
  'mouse-accuracy': {
    en: {
      title: 'Mouse Accuracy Test - Aim Precision & DPI Tracker | FixedAim',
      description: 'Measure your mouse tracking precision, cursor tremor, and path efficiency. Discover your ideal DPI setting and elevate your gaming aim consistency online.',
    },
    es: {
      title: 'Test de Precisión del Ratón - Puntería y DPI | FixedAim',
      description: 'Mide la precisión de seguimiento de tu ratón, temblor del cursor y eficiencia de trayectoria. Encuentra tu DPI ideal online.',
    },
    pt: {
      title: 'Teste de Precisão do Mouse - Mira e Rastreador DPI | FixedAim',
      description: 'Meça a precisão de rastreamento do mouse, tremor do cursor e eficiência de trajeto. Descubra seu DPI ideal online. Telemetria instantânea do mouse em tempo real com.',
    },
    de: {
      title: 'Maus-Genauigkeitstest - Aim-Präzision & DPI-Check | FixedAim',
      description: 'Miss deine Maus-Tracking-Präzision, Cursor-Ruhigkeit und Pfadeffizienz. Finde deine ideale DPI-Einstellung online. Sofortige Echtzeit-Maustelemetrie ohne Downloads.',
    },
    fr: {
      title: 'Test de Précision Souris - Suivi de Visée et DPI | FixedAim',
      description: 'Mesurez la précision de suivi de votre souris, la stabilité du curseur et trouvez votre DPI idéal en ligne. Télémétrie instantanée de la souris en temps réel sans.',
    },
    ja: {
      title: 'マウス精度テスト - エイム正確性＆DPIチェック | FixedAim',
      description: 'マウスのトラッキング精度、カーソルのブレ、移動効率を測定。最適なDPI設定を見つけてエイム安定性を高めましょう。スイッチのデバウンス タイミング、ポーリングの安定性、およびクリックの一貫性をリアルタイム テレメトリ チャート、瞬時の自己ベスト追跡、ゼロ ダウンロードで分析します。',
    },
    id: {
      title: 'Tes Akurasi Mouse - Presisi Aim & Pelacak DPI | FixedAim',
      description: 'Ukur presisi pelacakan mouse, kestabilan kursor, dan efisiensi jalur. Temukan pengaturan DPI ideal Anda secara online. Telemetri mouse real-time instan tanpa unduhan.',
    },
    ru: {
      title: 'Тест Точности Мыши - Контроль Курсора и DPI | FixedAim',
      description: 'Измерьте точность ведения мыши, дрожание курсора и эффективность траектории. Подберите идеальный DPI онлайн. Мгновенная телеметрия мыши в реальном времени без.',
    },
    ar: {
      title: 'اختبار دقة الفأرة - تتبع التصويب و DPI | FixedAim',
      description: 'قس دقة تتبع الفأرة وثبات المؤشر وكفاءة المسار. اكتشف إعداد DPI المثالي وارفع ثبات تصويبك أونلاين. القياس الفوري للماوس في الوقت الفعلي بدون أي تنزيلات.',
    },
    ko: {
      title: '마우스 정확도 테스트 - 에임 정밀도 및 DPI 측정 | FixedAim',
      description: '마우스 트래킹 정밀도, 커서 떨림, 경로 효율성을 측정하세요. 이상적인 DPI 설정을 찾고 에임 일관성을 높이세요. 실시간 클릭 원격 분석, 일관성 그래프, e스포츠 등급 하드웨어 진단을 브라우저에서 즉시 확인하세요.',
    },
    it: {
      title: 'Test di precisione del mouse: precisione di mira e tracker DPI | FixedAim',
      description:
        'Misura la precisione del tracciamento del mouse, il tremore del cursore e l\'efficienza del percorso. Scopri la tua impostazione DPI ideale e migliora la coerenza del tuo obiettivo di gioco online.',
    },
    tr: {
      title: 'Fare Doğruluğu Testi - Hedef Hassasiyeti ve DPI İzleyici | FixedAim',
      description:
        'Fare izleme hassasiyetinizi, imleç titremesini ve yol verimliliğinizi ölçün. İdeal DPI ayarınızı keşfedin ve çevrimiçi oyun hedef tutarlılığınızı yükseltin.',
    },
    zh: {
      title: '鼠标精度测试 - 瞄准精度和 DPI 跟踪器 | FixedAim',
      description:
        '测量鼠标跟踪精度、光标颤动和路径效率。发现您理想的 DPI 设置并提高您在线游戏目标的一致性。通过实时遥测图表、即时个人最佳跟踪和零下载来分析开关反跳时序、轮询稳定性和点击一致性。测量毫秒响应，及早检测硬件故障，并免费在线测试您的游戏鼠标性能。',
    },
    hi: {
      title: 'माउस सटीकता परीक्षण - लक्ष्य परिशुद्धता और DPI ट्रैकर | FixedAim',
      description:
        'अपने माउस ट्रैकिंग परिशुद्धता, कर्सर कंपन और पथ दक्षता को मापें। अपनी आदर्श DPI सेटिंग खोजें और अपने गेमिंग लक्ष्य की निरंतरता को ऑनलाइन बढ़ाएं।',
    },
  },
  'accuracy': {
    en: {
      title: 'Keyboard Accuracy Test - Stop Typos & Track Errors | FixedAim',
      description: 'Test and improve your keyboard typing precision with our free Keyboard Accuracy Test. Track per-key error rates and eliminate typos with actionable data.',
    },
    es: {
      title: 'Test de Precisión de Teclado - Reduce Errores | FixedAim',
      description: 'Evalúa y mejora tu precisión al escribir con nuestro test gratuito. Detecta fallos por tecla y elimina errores tipográficos.',
    },
    pt: {
      title: 'Teste de Precisão do Teclado - Reduza Erros | FixedAim',
      description: 'Teste e melhore sua precisão de digitação gratuitamente. Acompanhe taxas de erro por tecla e elimine erros. Diagnóstico de navegador rápido e gratuito com.',
    },
    de: {
      title: 'Tastatur-Genauigkeitstest - Tippfehler Analysieren | FixedAim',
      description: 'Teste und verbessere deine Tippgenauigkeit kostenlos. Erkenne Fehlerquoten pro Taste und reduziere Tippfehler gezielt. Schnelle, kostenlose Browserdiagnose mit.',
    },
    fr: {
      title: 'Test de Précision Clavier - Suivi des Erreurs | FixedAim',
      description: 'Testez et améliorez votre précision de frappe gratuitement. Analysez votre taux d’erreur par touche et éliminez les fautes.',
    },
    ja: {
      title: 'キーボード正確性テスト - タイプミス分析 | FixedAim',
      description: '無料のキーボード正確性テストでタイピング精度を向上。キーごとのエラー率を把握してタイプミスを減らしましょう。リアルタイムのブラウザ分析、明確なベンチマーク、登録不要で速度、精度、ハードウェアの応答性を測定します。あらゆるデバイスで信頼できるオンライン テスト ツールを求めるゲーマーや一般ユーザー向けに設計されています。',
    },
    id: {
      title: 'Tes Akurasi Keyboard - Kurangi Salah Ketik | FixedAim',
      description: 'Uji dan tingkatkan presisi mengetik Anda dengan tes gratis ini. Lacak tingkat kesalahan per tombol dan kurangi typo. Diagnostik browser yang cepat dan gratis dengan.',
    },
    ru: {
      title: 'Тест Точности Клавиатуры - Анализ Опечаток | FixedAim',
      description: 'Проверьте и улучшите точность печати с бесплатным тестом. Отслеживайте ошибки по каждой клавише и избавьтесь от опечаток.',
    },
    ar: {
      title: 'اختبار دقة لوحة المفاتيح - تقليل الأخطاء الإملائية | FixedAim',
      description: 'اختبر وحسّن دقة الكتابة مجاناً. تتبع نسبة الأخطاء لكل مفتاح وتخلص من الأخطاء ببيانات دقيقة. تشخيص سريع ومجاني للمتصفح مع نتائج فورية.',
    },
    ko: {
      title: '키보드 정확도 테스트 - 오타 방지 및 오류 추적 | FixedAim',
      description: '무료 키보드 정확도 테스트로 타이핑 정밀도를 높이세요. 키별 오류율을 추적해 오타를 효과적으로 줄일 수 있습니다. 실시간 브라우저 분석, 명확한 벤치마크, 등록 필요 없이 속도, 정밀도, 하드웨어 응답성을 측정하세요.',
    },
    it: {
      title: 'Test di precisione della tastiera: interrompi errori di battitura e traccia errori | FixedAim',
      description:
        'Metti alla prova e migliora la precisione di digitazione della tastiera con il nostro test gratuito di precisione della tastiera. Tieni traccia dei tassi di errore per tasto ed elimina gli errori di battitura con dati utilizzabili.',
    },
    tr: {
      title: 'Klavye Doğruluğu Testi - Yazım Hatalarını Durdurun ve Hataları Takip Edin | FixedAim',
      description:
        'Ücretsiz Klavye Doğruluğu Testimizle klavye yazma hassasiyetinizi test edin ve geliştirin. İşlem yapılabilir verilerle tuş başına hata oranlarını izleyin ve yazım hatalarını ortadan kaldırın.',
    },
    zh: {
      title: '键盘准确性测试 - 停止拼写错误和跟踪错误 | FixedAim',
      description:
        '使用我们的免费键盘精度测试来测试和提高您的键盘打字精度。跟踪每个键的错误率并通过可操作的数据消除拼写错误。通过实时浏览器分析、清晰的基准测试和零注册来衡量您的速度、精度和硬件响应能力。专为在任何设备上寻求可靠在线测试工具的游戏玩家和日常用户而设计。',
    },
    hi: {
      title: 'कीबोर्ड सटीकता परीक्षण - टाइपो को रोकें और त्रुटियों को ट्रैक करें | FixedAim',
      description:
        'हमारे निःशुल्क कीबोर्ड सटीकता परीक्षण के साथ अपने कीबोर्ड टाइपिंग सटीकता का परीक्षण करें और उसमें सुधार करें। प्रति-कुंजी त्रुटि दरों को ट्रैक करें और कार्रवाई योग्य डेटा के साथ टाइपो को समाप्त करें।',
    },
  },
  'internet-speed': {
    en: {
      title: 'Internet Speed Test – Check Download, Upload & Ping | FixedAim',
      description: 'Free internet speed test — measure download, upload, ping, jitter & packet loss in seconds. No sign-up needed. Start your speed test now on FixedAim.',
    },
    es: {
      title: 'Test de Velocidad de Internet – Descarga, Subida y Ping | FixedAim',
      description: 'Test de velocidad de internet gratis: mide descarga, subida, ping, jitter y pérdida de paquetes en segundos sin registro.',
    },
    pt: {
      title: 'Teste de Velocidade da Internet – Download, Upload e Ping | FixedAim',
      description: 'Teste de velocidade grátis: meça download, upload, ping, jitter e perda de pacotes em segundos sem cadastro. Diagnóstico preciso do navegador com métricas de.',
    },
    de: {
      title: 'Internet Speed Test – Download, Upload & Ping Prüfen | FixedAim',
      description: 'Kostenloser Internet-Speedtest: Miss Download, Upload, Ping, Jitter und Paketverlust in Sekunden ohne Anmeldung. Präzise Browserdiagnose mit Live-Stabilitätsmetriken.',
    },
    fr: {
      title: 'Test de Débit Internet – Download, Upload et Ping | FixedAim',
      description: 'Test de débit gratuit : mesurez téléchargement, envoi, ping, jitter et perte de paquets en quelques secondes sans inscription.',
    },
    ja: {
      title: 'インターネット速度テスト – 下り・上り・Ping測定 | FixedAim',
      description: '無料の回線速度テスト。ダウンロード、アップロード、Ping、Jitter、パケットロスを数秒で計測。登録不要。ライブメトリクス、安定性グラフ、ゼロダウンロードを使用して、ブラウザベースの正確なハードウェアおよびネットワーク診断を実行します。',
    },
    id: {
      title: 'Tes Kecepatan Internet – Cek Download, Upload & Ping | FixedAim',
      description: 'Tes kecepatan internet gratis — ukur download, upload, ping, jitter & packet loss dalam hitungan detik tanpa daftar. Diagnostik browser yang akurat dengan metrik.',
    },
    ru: {
      title: 'Тест Скорости Интернета – Скачивание, Отдача и Пинг | FixedAim',
      description: 'Бесплатный спидтест: измерьте скорость загрузки, отдачи, пинг, джиттер и потерю пакетов за секунды без регистрации. Точная диагностика браузера с использованием.',
    },
    ar: {
      title: 'اختبار سرعة الإنترنت – فحص التحميل والرفع و Ping | FixedAim',
      description: 'اختبار سرعة إنترنت مجاني — قس التحميل والرفع و Ping و Jitter وفقدان الحزم في ثوانٍ بدون تسجيل. تشخيصات دقيقة للمتصفح باستخدام مقاييس الاستقرار المباشرة.',
    },
    ko: {
      title: '인터넷 속도 테스트 – 다운로드, 업로드 및 Ping 측정 | FixedAim',
      description: '무료 인터넷 속도 측정기 — 다운로드, 업로드, Ping, Jitter, 패킷 손실을 가입 없이 몇 초 만에 확인하세요. 실시간 지표, 안정성 그래프, 다운로드 제로를 통해 정확한 브라우저 기반 하드웨어 및 네트워크 진단을 실행하세요.',
    },
    it: {
      title: 'Test velocità Internet: controlla download, caricamento e ping | FixedAim',
      description:
        'Test gratuito della velocità Internet: misura download, caricamento, ping, jitter e perdita di pacchetti in pochi secondi. Non è necessaria la registrazione. Inizia subito il test della velocità su FixedAim.',
    },
    tr: {
      title: 'İnternet Hız Testi – İndirmeyi, Yüklemeyi ve Ping\'i Kontrol Edin | FixedAim',
      description:
        'Ücretsiz internet hız testi — indirme, yükleme, ping, titreşim ve paket kaybını saniyeler içinde ölçün. Kayıt olmanıza gerek yok. Hız testinizi şimdi FixedAim üzerinden başlatın.',
    },
    zh: {
      title: '互联网速度测试 – 检查下载、上传和 Ping | FixedAim',
      description:
        '免费互联网速度测试 — 在几秒钟内测量下载、上传、ping、抖动和数据包丢失。无需注册。现在开始在 FixedAim 上进行速度测试。通过实时指标、稳定性图表和零下载运行准确的基于浏览器的硬件和网络诊断。立即免费检测任何台式机、笔记本电脑或移动设备上的瓶颈、坏点或抖动。',
    },
    hi: {
      title: 'इंटरनेट स्पीड टेस्ट - डाउनलोड, अपलोड और पिंग की जांच करें | FixedAim',
      description:
        'नि:शुल्क इंटरनेट स्पीड परीक्षण - डाउनलोड, अपलोड, पिंग, जिटर और पैकेट हानि को सेकंडों में मापें। किसी साइन-अप की आवश्यकता नहीं है. अपना गति परीक्षण अभी FixedAim पर प्रारंभ करें।',
    },
  },
  'speaker-test': {
    en: {
      title: 'Speaker Test Online – Left, Right, Bass & Frequency Check | FixedAim',
      description: 'Free online speaker test. Check left and right channels, bass, frequency sweep, pink noise and phase in seconds. Works for speakers and headphones.',
    },
    es: {
      title: 'Test de Altavoces Online – Izquierdo, Derecho y Graves | FixedAim',
      description: 'Prueba gratuita de altavoces y auriculares online. Verifica canal izquierdo y derecho, graves, barrido de frecuencias y fase.',
    },
    pt: {
      title: 'Teste de Alto-Falantes Online – Esquerdo, Direito e Graves | FixedAim',
      description: 'Teste grátis de caixas de som e fones online. Verifique canais esquerdo e direito, graves, varredura de frequência e fase.',
    },
    de: {
      title: 'Lautsprecher-Test Online – Links, Rechts, Bass & Frequenz | FixedAim',
      description: 'Kostenloser Lautsprecher- und Kopfhörertest online. Prüfe linken/rechten Kanal, Bass, Frequenzgang, Rosa Rauschen und Phase.',
    },
    fr: {
      title: 'Test Haut-Parleurs en Ligne – Gauche, Droite et Basses | FixedAim',
      description: 'Test gratuit pour enceintes et écouteurs en ligne. Vérifiez les canaux gauche/droite, basses, balayage de fréquence et phase.',
    },
    ja: {
      title: 'スピーカーテスト – 左右チャンネル・重低音・周波数チェック | FixedAim',
      description: '無料のオンラインスピーカー・ヘッドホンテスト。左右バランス、重低音、周波数スイープ、ピンクノイズ、位相を即座に確認。リアルタイムのブラウザ分析、明確なベンチマーク、登録不要で速度、精度、ハードウェアの応答性を測定します。あらゆるデバイスで信頼できるオンライン テスト ツールを求めるゲーマーや一般ユーザー向けに設計されています。',
    },
    id: {
      title: 'Tes Speaker Online – Cek Kiri, Kanan, Bass & Frekuensi | FixedAim',
      description: 'Tes speaker dan headphone online gratis. Periksa channel kiri dan kanan, bass, sapuan frekuensi, dan fase dalam hitungan detik.',
    },
    ru: {
      title: 'Тест Динамиков Онлайн – Левый, Правый, Бас и Частоты | FixedAim',
      description: 'Бесплатный тест колонок и наушников онлайн. Проверьте левый и правый каналы, бас, частотный диапазон, розовый шум и фазу.',
    },
    ar: {
      title: 'اختبار السماعات أونلاين – فحص اليسار واليمين والباس والترددات | FixedAim',
      description: 'اختبار مجاني للسماعات وسماعات الرأس أونلاين. افحص القناة اليسرى واليمنى والباس وتدرج الترددات والطور في ثوانٍ. تشخيص سريع ومجاني للمتصفح مع نتائج فورية.',
    },
    ko: {
      title: '스피커 테스트 온라인 – 좌우 채널, 베이스 및 주파수 확인 | FixedAim',
      description: '무료 온라인 스피커 및 헤드폰 테스트. 좌우 채널, 저음 베이스, 주파수 스윕, 핑크 노이즈, 위상을 몇 초 만에 점검하세요. 다운로드할 필요 없이 정확한 실시간 지표, 즉각적인 브라우저 진단, 자세한 성능 통찰력을 얻으세요.',
    },
    it: {
      title: 'Test degli altoparlanti online: controllo sinistro, destro, bassi e frequenza | FixedAim',
      description:
        'Test del relatore online gratuito. Controlla i canali sinistro e destro, i bassi, lo spostamento di frequenza, il rumore rosa e la fase in pochi secondi. Funziona con altoparlanti e cuffie.',
    },
    tr: {
      title: 'Çevrimiçi Hoparlör Testi – Sol, Sağ, Bas ve Frekans Kontrolü | FixedAim',
      description:
        'Ücretsiz çevrimiçi konuşmacı testi. Sol ve sağ kanalları, basları, frekans taramasını, pembe gürültüyü ve fazı saniyeler içinde kontrol edin. Hoparlörler ve kulaklıklar için çalışır.',
    },
    zh: {
      title: '扬声器在线测试 – 左、右、低音和频率检查 | FixedAim',
      description:
        '免费在线扬声器测试。检查左右声道、低音、频率扫描、粉红噪声和相位（以秒为单位）。适用于扬声器和耳机。通过实时浏览器分析、清晰的基准测试和零注册来衡量您的速度、精度和硬件响应能力。专为在任何设备上寻求可靠在线测试工具的游戏玩家和日常用户而设计。',
    },
    hi: {
      title: 'स्पीकर टेस्ट ऑनलाइन - बाएँ, दाएँ, बास और फ़्रीक्वेंसी जाँच | FixedAim',
      description:
        'नि:शुल्क ऑनलाइन स्पीकर परीक्षण। सेकंड में बाएँ और दाएँ चैनल, बास, फ़्रीक्वेंसी स्वीप, गुलाबी शोर और चरण की जाँच करें। स्पीकर और हेडफोन के लिए काम करता है।',
    },
  },
  'dead-pixel-test': {
    en: {
      title: 'Dead Pixel Test - Check Stuck, Hot & Dead Screen Pixels | FixedAim',
      description: 'Free online dead pixel test for monitors, laptops, and phones. Inspect stuck, hot, and dead pixels with solid color screens and a built-in pixel fixer.',
    },
    es: {
      title: 'Test de Píxeles Muertos - Detectar Píxeles Dañados | FixedAim',
      description: 'Test gratuito de píxeles muertos para monitores, portátiles y móviles. Detecta píxeles atascados o muertos con pantallas de colores y reparador.',
    },
    pt: {
      title: 'Teste de Dead Pixel - Verificar Pixels Mortos na Tela | FixedAim',
      description: 'Teste grátis de pixels mortos para monitores, notebooks e celulares. Inspecione pixels travados e mortos com telas sólidas.',
    },
    de: {
      title: 'Pixelfehler-Test - Tote & Hängende Pixel Prüfen | FixedAim',
      description: 'Kostenloser Pixelfehler-Test für Monitore, Laptops und Handys. Finde tote oder hängende Pixel mit Vollbildfarben und Pixel-Fixer.',
    },
    fr: {
      title: 'Test Pixels Morts - Vérifier Votre Écran en Ligne | FixedAim',
      description: 'Test gratuit de pixels morts pour écrans, ordinateurs portables et téléphones. Détectez pixels bloqués ou morts avec outil de réparation.',
    },
    ja: {
      title: 'ドット抜けテスト - 画面の常時点灯・黒点チェック | FixedAim',
      description: 'モニター、ノートPC、スマホ用の無料ドット抜けテスト。単色全画面表示で輝点・滅点を検査し、修復ツールも利用可能。リアルタイムのブラウザ分析、明確なベンチマーク、登録不要で速度、精度、ハードウェアの応答性を測定します。あらゆるデバイスで信頼できるオンライン テスト ツールを求めるゲーマーや一般ユーザー向けに設計されています。',
    },
    id: {
      title: 'Tes Dead Pixel - Cek Piksel Mati & Macet di Layar | FixedAim',
      description: 'Tes dead pixel online gratis untuk monitor, laptop, dan ponsel. Periksa piksel mati atau macet dengan layar warna solid.',
    },
    ru: {
      title: 'Тест Битых Пикселей - Проверка Экрана Онлайн | FixedAim',
      description: 'Бесплатный тест битых и застрявших пикселей для мониторов, ноутбуков и телефонов с заливкой цветами и функцией восстановления.',
    },
    ar: {
      title: 'اختبار البكسلات الميتة - فحص عيوب الشاشة أونلاين | FixedAim',
      description: 'اختبار مجاني للبكسلات الميتة للشاشات واللابتوب والهواتف. افحص البكسلات العالقة والميتة بشاشات ألوان كاملة وأداة إصلاح مدمجة.',
    },
    ko: {
      title: '불량 화소 테스트 - 모니터 데드 픽셀 확인 | FixedAim',
      description: '모니터, 노트북, 스마트폰용 무료 불량 화소 테스트. 단색 전체 화면으로 데드 픽셀과 스턱 픽셀을 검사하고 복구해 보세요. 다운로드할 필요 없이 정확한 실시간 지표, 즉각적인 브라우저 진단, 자세한 성능 통찰력을 얻으세요.',
    },
    it: {
      title: 'Test pixel morti: controlla i pixel dello schermo bloccati, caldi e morti | FixedAim',
      description:
        'Test online gratuito dei pixel morti per monitor, laptop e telefoni. Ispeziona i pixel bloccati, caldi e morti con schermi a colori solidi e un riparatore di pixel integrato.',
    },
    tr: {
      title: 'Ölü Piksel Testi - Sıkışmış, Sıcak ve Ölü Ekran Piksellerini Kontrol Edin | FixedAim',
      description:
        'Monitörler, dizüstü bilgisayarlar ve telefonlar için ücretsiz çevrimiçi ölü piksel testi. Düz renkli ekranlar ve yerleşik piksel sabitleyiciyle sıkışmış, sıcak ve ölü pikselleri inceleyin.',
    },
    zh: {
      title: '坏点测试 - 检查卡住、热和坏的屏幕像素 | FixedAim',
      description:
        '针对显示器、笔记本电脑和手机的免费在线坏点测试。使用纯色屏幕和内置像素修复器检查卡住、热点和坏点。通过实时浏览器分析、清晰的基准测试和零注册来衡量您的速度、精度和硬件响应能力。专为在任何设备上寻求可靠在线测试工具的游戏玩家和日常用户而设计。',
    },
    hi: {
      title: 'डेड पिक्सेल टेस्ट - रुके हुए, हॉट और डेड स्क्रीन पिक्सेल की जाँच करें | FixedAim',
      description:
        'मॉनिटर, लैपटॉप और फ़ोन के लिए निःशुल्क ऑनलाइन डेड पिक्सेल परीक्षण। ठोस रंग स्क्रीन और एक अंतर्निर्मित पिक्सेल फिक्सर के साथ अटके, गर्म और मृत पिक्सेल का निरीक्षण करें।',
    },
  },
  'hz-test': {
    en: {
      title: 'Screen Refresh Rate (Hz) & Page Speed Test Online | FixedAim',
      description: 'Free online screen refresh rate (Hz) test and page speed audit. Test monitor Hz, FPS, input delay, reaction time, Core Web Vitals, and CPU performance.',
    },
    es: {
      title: 'Test de Tasa de Refresco (Hz) y FPS del Monitor | FixedAim',
      description: 'Test gratuito de frecuencia de actualización (Hz) y rendimiento. Mide los Hz del monitor, FPS, latencia de entrada y CPU online.',
    },
    pt: {
      title: 'Teste de Taxa de Atualização (Hz) e FPS do Monitor | FixedAim',
      description: 'Teste grátis de taxa de atualização (Hz) online. Verifique os Hz do monitor, FPS, atraso de entrada e desempenho da CPU.',
    },
    de: {
      title: 'Bildwiederholrate (Hz) & FPS Monitor-Test Online | FixedAim',
      description: 'Kostenloser Monitor-Hz- und Geschwindigkeitstest online. Prüfe Bildwiederholrate (Hz), FPS, Input-Delay und CPU-Leistung.',
    },
    fr: {
      title: 'Test Fréquence Écran (Hz) et FPS en Ligne | FixedAim',
      description: 'Test gratuit de taux de rafraîchissement (Hz) en ligne. Vérifiez les Hz de votre écran, FPS, latence d’entrée et CPU. Diagnostics précis du navigateur avec des.',
    },
    ja: {
      title: 'リフレッシュレート (Hz) ＆FPS測定テスト | FixedAim',
      description: '無料のモニターリフレッシュレート（Hz）テスト。画面のHz、FPS、入力遅延、CPUパフォーマンスをリアルタイム計測。ライブメトリクス、安定性グラフ、ゼロダウンロードを使用して、ブラウザベースの正確なハードウェアおよびネットワーク診断を実行します。',
    },
    id: {
      title: 'Tes Refresh Rate Layar (Hz) & FPS Monitor Online | FixedAim',
      description: 'Tes refresh rate monitor (Hz) online gratis. Ukur Hz layar, FPS, input delay, dan performa CPU secara instan. Diagnostik browser yang akurat dengan metrik stabilitas langsung.',
    },
    ru: {
      title: 'Тест Герцовки Экрана (Hz) и FPS Монитора Онлайн | FixedAim',
      description: 'Бесплатный онлайн-тест частоты обновления экрана (Hz). Проверьте герцовку монитора, FPS, задержку ввода и производительность.',
    },
    ar: {
      title: 'اختبار معدل تحديث الشاشة (Hz) و FPS أونلاين | FixedAim',
      description: 'اختبار مجاني لمعدل تحديث الشاشة (Hz) والسرعة أونلاين. افحص تردد الشاشة، FPS، تأخر الإدخال، وأداء المعالج. تشخيصات دقيقة للمتصفح باستخدام مقاييس الاستقرار المباشرة.',
    },
    ko: {
      title: '화면 주사율 (Hz) 및 FPS 테스트 온라인 | FixedAim',
      description: '무료 온라인 모니터 주사율(Hz) 테스트. 모니터 Hz, FPS, 입력 지연, CPU 성능을 실시간으로 측정하세요. 실시간 지표, 안정성 그래프, 다운로드 제로를 통해 정확한 브라우저 기반 하드웨어 및 네트워크 진단을 실행하세요.',
    },
    it: {
      title: 'Frequenza di aggiornamento dello schermo (Hz) e test della velocità della pagina online | FixedAim',
      description:
        'Test online gratuito della frequenza di aggiornamento dello schermo (Hz) e controllo della velocità della pagina. Monitorare il test Hz, FPS, ritardo di ingresso, tempo di reazione, Core Web Vitals e prestazioni della CPU.',
    },
    tr: {
      title: 'Ekran Yenileme Hızı (Hz) ve Çevrimiçi Sayfa Hızı Testi | FixedAim',
      description:
        'Ücretsiz çevrimiçi ekran yenileme hızı (Hz) testi ve sayfa hızı denetimi. Monitörü Hz, FPS, giriş gecikmesini, tepki süresini, Önemli Web Verilerini ve CPU performansını test edin.',
    },
    zh: {
      title: '屏幕刷新率（Hz）和页面速度在线测试 | FixedAim',
      description:
        '免费在线屏幕刷新率（Hz）测试和页面速度审核。测试监视器 Hz、FPS、输入延迟、反应时间、Core Web Vitals 和 CPU 性能。通过实时指标、稳定性图表和零下载运行准确的基于浏览器的硬件和网络诊断。立即免费检测任何台式机、笔记本电脑或移动设备上的瓶颈、坏点或抖动。',
    },
    hi: {
      title: 'स्क्रीन रिफ्रेश रेट (Hz) और पेज स्पीड टेस्ट ऑनलाइन | FixedAim',
      description:
        'मुफ़्त ऑनलाइन स्क्रीन रिफ्रेश रेट (Hz) टेस्ट और पेज स्पीड ऑडिट। परीक्षण मॉनिटर Hz, FPS, इनपुट विलंब, प्रतिक्रिया समय, कोर वेब वाइटल्स और सीपीयू प्रदर्शन।',
    },
  },
  'memory-test': {
    en: {
      title: 'Free Online Memory Test: 4 Brain Games to Train Memory | FixedAim',
      description: 'Take the free memory test on FixedAim. Play four online memory games: card match, pattern echo, number span and spatial recall. Track your best scores and train your focus.',
    },
    es: {
      title: 'Test de Memoria Online Gratis: 4 Juegos Mentales | FixedAim',
      description: 'Realiza el test de memoria gratis en FixedAim. Juega cuatro retos mentales: parejas, secuencia de patrones, números y memoria espacial.',
    },
    pt: {
      title: 'Teste de Memória Online Grátis: 4 Jogos Cerebrais | FixedAim',
      description: 'Faça o teste de memória grátis no FixedAim. Jogue 4 desafios: pares de cartas, eco de padrões, números e memória espacial.',
    },
    de: {
      title: 'Kostenloser Gedächtnistest: 4 Gehirntraining-Spiele | FixedAim',
      description: 'Mache den kostenlosen Gedächtnistest auf FixedAim. Vier Spiele für Konzentration: Kartenpaare, Muster-Echo, Zahlenspanne und Raumgedächtnis.',
    },
    fr: {
      title: 'Test de Mémoire Gratuit en Ligne : 4 Jeux Cérébraux | FixedAim',
      description: 'Faites le test de mémoire gratuit sur FixedAim : paires de cartes, écho de motifs, suite de chiffres et mémoire spatiale.',
    },
    ja: {
      title: '無料記憶力テスト：脳を鍛える4つの記憶ゲーム | FixedAim',
      description: 'FixedAimの無料記憶力テスト。カード合わせ、パターン記憶、数字スパン、空間記憶の4つのゲームで集中力と記憶力を鍛えよう。瞬時のリーダーボードとスムーズなブラウザ ゲームプレイで、反射神経、視覚的集中力、マルチタスクのスピードに挑戦してください。',
    },
    id: {
      title: 'Tes Memori Online Gratis: 4 Game Latih Otak | FixedAim',
      description: 'Ikuti tes memori gratis di FixedAim. Mainkan 4 game memori: cocokkan kartu, pola, urutan angka, dan ingatan spasial. Game keterampilan browser yang lancar dengan.',
    },
    ru: {
      title: 'Бесплатный Тест Памяти: 4 Игры для Тренировки Мозга | FixedAim',
      description: 'Пройдите бесплатный тест памяти на FixedAim. Четыре режима: поиск пар, повтор паттернов, запоминание чисел и пространственная память.',
    },
    ar: {
      title: 'اختبار الذاكرة المجاني أونلاين: 4 ألعاب لتقوية التركيز | FixedAim',
      description: 'خض اختبار الذاكرة المجاني على FixedAim. العب 4 ألعاب لتدريب العقل: مطابقة البطاقات، تسلسل الأنماط، حفظ الأرقام، والذاكرة المكانية.',
    },
    ko: {
      title: '무료 온라인 기억력 테스트: 4가지 두뇌 트레이닝 게임 | FixedAim',
      description: 'FixedAim의 무료 기억력 테스트에 도전하세요. 카드 짝 맞추기, 패턴 기억, 숫자 암기, 공간 기억 4가지 게임으로 집중력을 키우세요. 즉각적인 순위표와 원활한 브라우저 게임 플레이를 통해 반사 신경, 시각적 집중력 및 멀티태스킹 속도에 도전해보세요.',
    },
    it: {
      title: 'Test di memoria online gratuito: 4 giochi cerebrali per allenare la memoria | FixedAim',
      description:
        'Effettua il test della memoria libera su FixedAim. Gioca a quattro giochi di memoria online: abbinamento di carte, eco di modelli, intervallo di numeri e richiamo spaziale. Tieni traccia dei tuoi punteggi migliori e allena la tua concentrazione.',
    },
    tr: {
      title: 'Ücretsiz Çevrimiçi Hafıza Testi: Hafızayı Geliştirmek için 4 Zeka Oyunu | FixedAim',
      description:
        'FixedAim üzerinde boş hafıza testini yapın. Dört çevrimiçi hafıza oyunu oynayın: kart eşleştirme, desen yankısı, sayı aralığı ve uzaysal hatırlama. En iyi puanlarınızı takip edin ve odaklanmanızı geliştirin.',
    },
    zh: {
      title: '免费在线记忆力测试：4 个训练记忆力的脑力游戏 | FixedAim',
      description:
        '进行 FixedAim 上的可用内存测试。玩四种在线记忆游戏：卡片匹配、图案回响、数字跨度和空间回忆。跟踪您的最佳成绩并训练您的注意力。通过即时排行榜和流畅的浏览器游戏来挑战您的反应能力、视觉焦点和多任务处理速度。争夺更高的排名，提高反应速度，并在桌面或移动设备上随时享受无延迟的技能训练。',
    },
    hi: {
      title: 'नि:शुल्क ऑनलाइन मेमोरी टेस्ट: मेमोरी को प्रशिक्षित करने के लिए 4 ब्रेन गेम्स | FixedAim',
      description:
        'FixedAim पर निःशुल्क मेमोरी परीक्षण लें। चार ऑनलाइन मेमोरी गेम खेलें: कार्ड मैच, पैटर्न इको, नंबर स्पैन और स्थानिक रिकॉल। अपने सर्वोत्तम स्कोर को ट्रैक करें और अपना ध्यान केंद्रित करें।',
    },
  },
  'space-defense': {
    en: {
      title: 'Space Defense - Meteor Shooter & CPS Aim Game | FixedAim',
      description: 'Defend your spaceship from meteor swarms in this arcade shooter. Train your CPS, flick aim, and reflexes with boss battles, 5 power-ups, and custom modes.',
    },
    es: {
      title: 'Space Defense - Juego Arcade de Puntería y CPS | FixedAim',
      description: 'Defiende tu nave de lluvias de meteoritos. Entrena tu CPS, flick aim y reflejos con batallas contra jefes y potenciadores.',
    },
    pt: {
      title: 'Space Defense - Jogo Arcade de Mira e CPS | FixedAim',
      description: 'Defenda sua nave contra chuvas de meteoros. Treine seu CPS, flick aim e reflexos com chefes e power-ups. Diagnóstico de navegador rápido e gratuito com resultados.',
    },
    de: {
      title: 'Space Defense - Meteor Shooter & CPS Aim-Spiel | FixedAim',
      description: 'Verteidige dein Raumschiff vor Meteoritenschwärmen. Trainiere CPS, Flick-Aim und Reflexe mit Bosskämpfen und Power-ups. Schnelle, kostenlose Browserdiagnose mit.',
    },
    fr: {
      title: 'Space Defense - Jeu Arcade de Visée et CPS | FixedAim',
      description: 'Défendez votre vaisseau contre des pluies de météorites. Entraînez votre CPS, flick aim et vos réflexes avec des boss. Diagnostics de navigateur rapides et gratuits.',
    },
    ja: {
      title: 'スペースディフェンス - 隕石シューター＆CPSエイムゲーム | FixedAim',
      description: '迫りくる隕石群から宇宙船を防衛せよ。ボス戦やパワーアップを楽しみながらCPS・フリックエイム・反射神経を鍛えるゲーム。リアルタイムのブラウザ分析、明確なベンチマーク、登録不要で速度、精度、ハードウェアの応答性を測定します。あらゆるデバイスで信頼できるオンライン テスト ツールを求めるゲーマーや一般ユーザー向けに設計されています。',
    },
    id: {
      title: 'Space Defense - Game Tembak Meteor & Latih CPS Aim | FixedAim',
      description: 'Pertahankan pesawat luar angkasa Anda dari hujan meteor. Latih CPS, flick aim, dan refleks dengan pertarungan bos dan power-up.',
    },
    ru: {
      title: 'Space Defense - Космический Шутер для CPS и Аима | FixedAim',
      description: 'Защитите корабль от метеоритных роев. Тренируйте CPS, флик-аим и рефлексы в битвах с боссами и бонусами. Быстрая бесплатная диагностика браузера с мгновенными результатами.',
    },
    ar: {
      title: 'Space Defense - لعبة تصويب النيازك وتدريب CPS | FixedAim',
      description: 'دافع عن مركبتك الفضائية ضد أسراب النيازك. تدرّب على CPS والتصويب السريع وردود الفعل مع معارك الزعماء. تشخيص سريع ومجاني للمتصفح مع نتائج فورية.',
    },
    ko: {
      title: '스페이스 디펜스 - 운석 슈팅 & CPS 에임 게임 | FixedAim',
      description: '운석 떼로부터 우주선을 방어하세요. 보스전과 파워업을 즐기며 CPS, 플릭 에임, 반사 신경을 훈련할 수 있습니다. 다운로드할 필요 없이 정확한 실시간 지표, 즉각적인 브라우저 진단, 자세한 성능 통찰력을 얻으세요.',
    },
    it: {
      title: 'Difesa spaziale: sparatutto in meteoriti e gioco di mira CPS | FixedAim',
      description:
        'Difendi la tua astronave dagli sciami di meteoriti in questo sparatutto arcade. Allena il tuo CPS, la mira e i riflessi con battaglie contro i boss, 5 potenziamenti e modalità personalizzate.',
    },
    tr: {
      title: 'Uzay Savunması - Meteor Atıcı ve CPS Nişan Alma Oyunu | FixedAim',
      description:
        'Bu arcade nişancı oyununda uzay geminizi meteor sürülerine karşı koruyun. Boss savaşları, 5 güçlendirme ve özel modlarla CPS, hızlı nişan alma ve reflekslerinizi geliştirin.',
    },
    zh: {
      title: '太空防御 - 流星射击和 CPS 瞄准游戏 | FixedAim',
      description:
        '在这款街机射击游戏中，保卫你的宇宙飞船免受流星群的袭击。通过 Boss 战、5 个强化道具和自定义模式来训练你的 CPS、轻弹瞄准和反应能力。通过零下载获得准确的实时指标、即时浏览器诊断和详细的性能见解。专为在任何设备上寻求可靠在线测试工具的游戏玩家和日常用户而设计。',
    },
    hi: {
      title: 'अंतरिक्ष रक्षा - उल्का निशानेबाज और CPS लक्ष्य खेल | FixedAim',
      description:
        'इस आर्केड शूटर में उल्का झुंड से अपने अंतरिक्ष यान की रक्षा करें। बॉस लड़ाइयों, 5 पावर-अप और कस्टम मोड के साथ अपने CPS, फ्लिक उद्देश्य और सजगता को प्रशिक्षित करें।',
    },
  },
  'voyager-game': {
    en: {
      title: 'Voyager Game - Space Endurance Arcade & CPS Trainer | FixedAim',
      description: 'Navigate the Voyager spaceship through cosmic asteroid fields. Boost your CPS and reflex endurance with power-ups, boss battles, and unlockable achievements.',
    },
    es: {
      title: 'Voyager Game - Arcade Espacial y Entrenador CPS | FixedAim',
      description: 'Pilota la nave Voyager entre campos de asteroides. Mejora tu resistencia CPS y reflejos con potenciadores, jefes y logros.',
    },
    pt: {
      title: 'Voyager Game - Arcade Espacial e Treinador de CPS | FixedAim',
      description: 'Guie a nave Voyager por campos de asteroides. Aumente sua resistência de CPS e reflexos com chefes e conquistas. Diagnóstico de navegador rápido e gratuito com.',
    },
    de: {
      title: 'Voyager Game - Weltraum-Arcade & CPS-Ausdauertrainer | FixedAim',
      description: 'Steuere die Voyager durch Asteroidenfelder. Verbessere deine CPS-Ausdauer und Reflexe mit Power-ups und Bosskämpfen. Schnelle, kostenlose Browserdiagnose mit.',
    },
    fr: {
      title: 'Voyager Game - Arcade Spatiale et Entraînement CPS | FixedAim',
      description: 'Pilotez le vaisseau Voyager à travers des champs d’astéroïdes. Boostez votre endurance CPS et vos réflexes. Diagnostics de navigateur rapides et gratuits avec des.',
    },
    ja: {
      title: 'ボイジャーゲーム - 宇宙耐久アーケード＆CPSトレーナー | FixedAim',
      description: '小惑星帯を駆け抜けるボイジャー宇宙船ゲーム。パワーアップやボス戦を通じてCPS持久力と反射神経を鍛えよう。リアルタイムのブラウザ分析、明確なベンチマーク、登録不要で速度、精度、ハードウェアの応答性を測定します。あらゆるデバイスで信頼できるオンライン テスト ツールを求めるゲーマーや一般ユーザー向けに設計されています。',
    },
    id: {
      title: 'Voyager Game - Arcade Ketahanan Luar Angkasa & CPS | FixedAim',
      description: 'Kendalikan pesawat Voyager melewati medan asteroid. Tingkatkan daya tahan CPS dan refleks dengan power-up dan bos. Diagnostik browser yang cepat dan gratis dengan.',
    },
    ru: {
      title: 'Voyager Game - Космическая Аркада и Тренажер CPS | FixedAim',
      description: 'Проведите корабль Voyager через астероидные поля. Прокачайте выносливость CPS и рефлексы с бонусами и боссами. Быстрая бесплатная диагностика браузера с мгновенными.',
    },
    ar: {
      title: 'لعبة Voyager - أركيد الفضاء وتدريب تحمل CPS | FixedAim',
      description: 'وجّه مركبة Voyager عبر حقول الكويكبات. طوّر قوة تحمل CPS وردود أفعالك مع معارك الزعماء والإنجازات. تشخيص سريع ومجاني للمتصفح مع نتائج فورية.',
    },
    ko: {
      title: '보이저 게임 - 우주 내구 아케이드 & CPS 트레이너 | FixedAim',
      description: '소행성 지대를 통과해 보이저 우주선을 조종하세요. 파워업과 보스전으로 CPS 지구력과 반사 신경을 향상시키세요. 실시간 브라우저 분석, 명확한 벤치마크, 등록 필요 없이 속도, 정밀도, 하드웨어 응답성을 측정하세요.',
    },
    it: {
      title: 'Gioco Voyager - Arcade di resistenza spaziale e CPS Trainer | FixedAim',
      description:
        'Naviga con l\'astronave Voyager attraverso i campi di asteroidi cosmici. Potenzia la tua CPS e la tua resistenza ai riflessi con potenziamenti, battaglie contro i boss e obiettivi sbloccabili.',
    },
    tr: {
      title: 'Voyager Oyunu - Uzayda Dayanıklılık Arcade ve CPS Eğitmen | FixedAim',
      description:
        'Voyager uzay gemisini kozmik asteroit alanlarında gezdirin. Güçlendirmeler, boss savaşları ve kilidi açılabilir başarılarla CPS ve refleks dayanıklılığınızı artırın.',
    },
    zh: {
      title: 'Voyager Game - 太空耐力街机和 CPS 训练师 | FixedAim',
      description:
        '驾驶航行者号宇宙飞船穿越宇宙小行星带。通过强化道具、Boss 战和可解锁的成就来提高你的 CPS 和反射耐力。通过实时浏览器分析、清晰的基准测试和零注册来衡量您的速度、精度和硬件响应能力。专为在任何设备上寻求可靠在线测试工具的游戏玩家和日常用户而设计。',
    },
    hi: {
      title: 'वोयाजर गेम - अंतरिक्ष सहनशक्ति आर्केड और CPS ट्रेनर | FixedAim',
      description:
        'ब्रह्मांडीय क्षुद्रग्रह क्षेत्रों के माध्यम से वोयाजर अंतरिक्ष यान को नेविगेट करें। पावर-अप, बॉस लड़ाइयों और अनलॉक करने योग्य उपलब्धियों के साथ अपने CPS और रिफ्लेक्स सहनशक्ति को बढ़ाएं।',
    },
  },
  'f1-reaction': {
    en: {
      title: 'F1 Reaction Test - Formula 1 Race Start Simulator | FixedAim',
      description: 'Simulate an authentic F1 lights-out race start. Measure your reaction time in milliseconds like a real Formula 1 driver.',
    },
    es: {
      title: 'Test de Reacción F1 - Simulador de Salida Fórmula 1 | FixedAim',
      description: 'Simula una salida oficial de F1 al apagarse las luces. Mide tu tiempo de reacción en milisegundos como un piloto de Fórmula 1.',
    },
    pt: {
      title: 'Teste de Reação F1 - Simulador de Largada Fórmula 1 | FixedAim',
      description: 'Simule uma largada real de F1 quando as luzes se apagam. Meça seu tempo de reação em milissegundos como um piloto. Diagnóstico de navegador rápido e gratuito com.',
    },
    de: {
      title: 'F1 Reaktionstest - Formel-1 Rennstart Simulator | FixedAim',
      description: 'Simuliere einen echten F1-Rennstart beim Erlöschen der Ampeln. Miss deine Reaktionszeit in Millisekunden wie ein Formel-1-Fahrer.',
    },
    fr: {
      title: 'Test de Réaction F1 - Simulateur de Départ Formule 1 | FixedAim',
      description: 'Simulez un vrai départ de F1 à l’extinction des feux. Mesurez votre temps de réaction en millisecondes comme un pilote. Diagnostics de navigateur rapides et.',
    },
    ja: {
      title: 'F1反応速度テスト - フォーミュラ1スタートシミュレーター | FixedAim',
      description: '本格的なF1シグナルブラックアウトを再現。本物のF1ドライバーのようにミリ秒単位でスタート反応速度を計測しよう。リアルタイムのブラウザ分析、明確なベンチマーク、登録不要で速度、精度、ハードウェアの応答性を測定します。あらゆるデバイスで信頼できるオンライン テスト ツールを求めるゲーマーや一般ユーザー向けに設計されています。',
    },
    id: {
      title: 'Tes Reaksi F1 - Simulator Start Balapan Formula 1 | FixedAim',
      description: 'Simulasikan start balapan F1 asli saat lampu padam. Ukur waktu reaksi Anda dalam milidetik seperti pembalap Formula 1. Diagnostik browser yang cepat dan gratis.',
    },
    ru: {
      title: 'F1 Тест Реакции - Симулятор Старта Формулы 1 | FixedAim',
      description: 'Симулируйте настоящий старт гонки Ф1 по погасшим огням. Измерьте время реакции в миллисекундах как пилот Формулы 1. Быстрая бесплатная диагностика браузера с.',
    },
    ar: {
      title: 'اختبار رد فعل F1 - محاكي انطلاقة سباق فورمولا 1 | FixedAim',
      description: 'جرّب محاكاة حقيقية لانطلاقة سباق F1 عند انطفاء الأضواء. قس سرعة رد فعلك بالمللي ثانية كسائق فورمولا 1. تشخيص سريع ومجاني للمتصفح مع نتائج فورية.',
    },
    ko: {
      title: 'F1 반응 속도 테스트 - 포뮬러 1 스타트 시뮬레이터 | FixedAim',
      description: '실제 F1 레이스 스타트 신호를 시뮬레이션하세요. F1 드라이버처럼 밀리초 단위로 출발 반응 시간을 측정해 보세요. 다운로드할 필요 없이 정확한 실시간 지표, 즉각적인 브라우저 진단, 자세한 성능 통찰력을 얻으세요.',
    },
    it: {
      title: 'F1 Test di reazione - Simulatore di partenza di gara di Formula 1 | FixedAim',
      description:
        'Simula un\'autentica partenza di gara F1 a luci spente. Misura il tuo tempo di reazione in millisecondi come un vero pilota di Formula 1.',
    },
    tr: {
      title: 'F1 Reaksiyon Testi - Formula 1 Yarışı Başlangıç ​​Simülatörü | FixedAim',
      description:
        'Gerçek bir F1 ışıklar kapalı yarış başlangıcını simüle edin. Gerçek bir Formula 1 sürücüsü gibi reaksiyon sürenizi milisaniye cinsinden ölçün.',
    },
    zh: {
      title: 'F1 反应测试 - 一级方程式赛车起步模拟器 | FixedAim',
      description:
        '模拟真实的 F1 熄灯比赛开始。像真正的一级方程式赛车手一样以毫秒为单位测量您的反应时间。通过实时浏览器分析、清晰的基准测试和零注册来衡量您的速度、精度和硬件响应能力。专为在任何设备上寻求可靠在线测试工具的游戏玩家和日常用户而设计。',
    },
    hi: {
      title: 'F1 रिएक्शन टेस्ट - फॉर्मूला 1 रेस स्टार्ट सिम्युलेटर | FixedAim',
      description:
        'एक प्रामाणिक F1 लाइट-आउट रेस प्रारंभ का अनुकरण करें। वास्तविक फ़ॉर्मूला 1 ड्राइवर की तरह अपने प्रतिक्रिया समय को मिलीसेकंड में मापें।',
    },
  },
  'cps-rush': {
    en: {
      title: 'CPS Rush - Click Speed Platformer Game | FixedAim',
      description: 'Play CPS Rush online — power your runner\'s speed and jump height with your CPS. Master jitter clicking and butterfly clicking in this intense click speed game.',
    },
    es: {
      title: 'CPS Rush - Juego de Plataformas y Velocidad de Clic | FixedAim',
      description: 'Juega CPS Rush online: impulsa la velocidad y salto de tu corredor con tus CPS. Domina jitter clicking y butterfly clicking.',
    },
    pt: {
      title: 'CPS Rush - Jogo de Plataforma de Velocidade de Clique | FixedAim',
      description: 'Jogue CPS Rush online — controle velocidade e salto com seus CPS. Domine jitter clicking e butterfly clicking neste desafio.',
    },
    de: {
      title: 'CPS Rush - Klickgeschwindigkeits-Platformer | FixedAim',
      description: 'Spiele CPS Rush online: Treibe Tempo und Sprunghöhe deines Läufers mit deinen CPS an. Meistere Jitter- und Butterfly-Clicking.',
    },
    fr: {
      title: 'CPS Rush - Jeu de Plateforme et Vitesse de Clic | FixedAim',
      description: 'Jouez à CPS Rush en ligne : propulsez votre coureur grâce à votre CPS. Maîtrisez le jitter clicking et butterfly clicking.',
    },
    ja: {
      title: 'CPSラッシュ - クリック速度プラットフォームゲーム | FixedAim',
      description: 'クリック速度（CPS）がランナーのスピードとジャンプ力になるアクションゲーム。ジッターやバタフライクリックを極めよう。リアルタイムのブラウザ分析、明確なベンチマーク、登録不要で速度、精度、ハードウェアの応答性を測定します。あらゆるデバイスで信頼できるオンライン テスト ツールを求めるゲーマーや一般ユーザー向けに設計されています。',
    },
    id: {
      title: 'CPS Rush - Game Platformer Kecepatan Klik | FixedAim',
      description: 'Mainkan CPS Rush online — tenagai kecepatan dan lompatan pelari dengan CPS Anda. Kuasai jitter clicking dan butterfly clicking.',
    },
    ru: {
      title: 'CPS Rush - Платформер на Скорость Клика | FixedAim',
      description: 'Играйте в CPS Rush онлайн — скорость и высота прыжка зависят от вашего CPS. Освойте jitter и butterfly clicking. Быстрая бесплатная диагностика браузера с.',
    },
    ar: {
      title: 'CPS Rush - لعبة منصات تعتمد على سرعة النقر | FixedAim',
      description: 'العب CPS Rush أونلاين — عزز سرعة العداء وارتفاع قفزه بمعدل CPS الخاص بك. أتقن Jitter و Butterfly Clicking. تشخيص سريع ومجاني للمتصفح مع نتائج فورية.',
    },
    ko: {
      title: 'CPS 러시 - 클릭 속도 플랫포머 게임 | FixedAim',
      description: '온라인에서 CPS 러시를 플레이하세요 — CPS로 캐릭터의 속도와 점프력을 높이고 지터 및 버터플라이 클릭을 마스터하세요. 다운로드할 필요 없이 정확한 실시간 지표, 즉각적인 브라우저 진단, 자세한 성능 통찰력을 얻으세요.',
    },
    it: {
      title: 'CPS Rush - Gioco platform veloce con clic | FixedAim',
      description:
        'Gioca a CPS Rush online: aumenta la velocità del tuo corridore e salta in altezza con il tuo CPS. Padroneggia il clic jitter e il clic a farfalla in questo intenso gioco di velocità del clic.',
    },
    tr: {
      title: 'CPS Rush - Tıklama Hızı Platform Oyunu | FixedAim',
      description:
        'CPS Rush\'ı çevrimiçi oynayın — koşucunuzun hızını ve atlama yüksekliğini CPS\'inizle güçlendirin. Bu yoğun tıklama hızı oyununda titreşimli tıklama ve kelebek tıklamada ustalaşın.',
    },
    zh: {
      title: 'CPS Rush - 点击速度平台游戏 | FixedAim',
      description:
        '在线玩 CPS Rush — 使用 CPS 增强跑步者的速度和跳跃高度。在这款激烈的点击速度游戏中掌握抖动点击和蝴蝶点击。通过零下载获得准确的实时指标、即时浏览器诊断和详细的性能见解。专为在任何设备上寻求可靠在线测试工具的游戏玩家和日常用户而设计。',
    },
    hi: {
      title: 'CPS रश - क्लिक स्पीड प्लेटफ़ॉर्मर गेम | FixedAim',
      description:
        'CPS रश ऑनलाइन खेलें - अपने CPS के साथ अपने धावक की गति और कूद की ऊंचाई को बढ़ाएं। इस गहन क्लिक स्पीड गेम में मास्टर जिटर क्लिकिंग और बटरफ्लाई क्लिकिंग।',
    },
  },
  'apm-drill': {
    en: {
      title: 'APM Drill - Actions Per Minute Speed Test Online | FixedAim',
      description: 'Measure your actions per minute with surgical precision. Free online APM speed test and drill with real-time analytics, grid modes, and keyboard speed trainer.',
    },
    es: {
      title: 'APM Drill - Test de Acciones Por Minuto Online | FixedAim',
      description: 'Mide tus acciones por minuto (APM) con precisión quirúrgica. Entrenamiento APM gratis con analíticas en vivo y modos de cuadrícula.',
    },
    pt: {
      title: 'APM Drill - Teste de Ações Por Minuto Online | FixedAim',
      description: 'Meça suas ações por minuto (APM) com precisão cirúrgica. Treino APM grátis com gráficos em tempo real e modos de grade. Diagnóstico de navegador rápido e gratuito.',
    },
    de: {
      title: 'APM Drill - Actions Per Minute Speedtest Online | FixedAim',
      description: 'Miss deine Actions Per Minute (APM) präzise. Kostenloser APM-Test und Drill mit Live-Analyse, Rastermodi und Tastatur-Speedtrainer.',
    },
    fr: {
      title: 'APM Drill - Test Actions Par Minute en Ligne | FixedAim',
      description: 'Mesurez vos actions par minute (APM) avec précision. Test et entraînement APM gratuit avec analyses en direct et modes grille.',
    },
    ja: {
      title: 'APMドリル - 1分間アクション数（APM）測定ツール | FixedAim',
      description: 'APM（Actions Per Minute）を精密に計測。リアルタイム分析、グリッドモード、キーボード速度トレーニングを備えた無料ツール。ダウンロードなしで、正確なリアルタイムのメトリクス、即時のブラウザ診断、および詳細なパフォーマンスの洞察を取得します。',
    },
    id: {
      title: 'APM Drill - Tes Kecepatan Aksi Per Menit Online | FixedAim',
      description: 'Ukur aksi per menit (APM) Anda dengan presisi tinggi. Latihan dan tes APM gratis dengan analitik langsung dan mode grid.',
    },
    ru: {
      title: 'APM Drill - Тест Действий в Минуту Онлайн | FixedAim',
      description: 'Измерьте свои действия в минуту (APM) с высокой точностью. Бесплатный APM-тренажер с аналитикой в реальном времени и сеткой.',
    },
    ar: {
      title: 'APM Drill - اختبار الإجراءات في الدقيقة أونلاين | FixedAim',
      description: 'قس معدل الإجراءات في الدقيقة (APM) بدقة متناهية. تمرين APM مجاني مع تحليلات فورية وأوضاع شبكة وتدريب سرعة لوحة المفاتيح.',
    },
    ko: {
      title: 'APM 드릴 - 분당 행동 수 속도 테스트 온라인 | FixedAim',
      description: '분당 행동 수(APM)를 정밀하게 측정하세요. 실시간 분석, 그리드 모드, 키보드 속도 훈련을 제공하는 무료 온라인 APM 테스트입니다. 다운로드할 필요 없이 정확한 실시간 지표, 즉각적인 브라우저 진단, 자세한 성능 통찰력을 얻으세요.',
    },
    it: {
      title: 'APM Esercitazione - Test di velocità di azioni al minuto online | FixedAim',
      description:
        'Misura le tue azioni al minuto con precisione chirurgica. Test di velocità online gratuito APM ed esercitazione con analisi in tempo reale, modalità griglia e trainer di velocità della tastiera.',
    },
    tr: {
      title: 'APM Drill - Dakika Başına Eylem Hız Testi Çevrimiçi | FixedAim',
      description:
        'Dakikadaki eylemlerinizi cerrahi hassasiyetle ölçün. Gerçek zamanlı analizler, ızgara modları ve klavye hız eğitmeni ile ücretsiz çevrimiçi APM hız testi ve alıştırmaları.',
    },
    zh: {
      title: 'APM 练习 - 每分钟动作数在线速度测试 | FixedAim',
      description:
        '以外科手术般的精确度测量您每分钟的动作。免费在线 APM 速度测试和练习，具有实时分析、网格模式和键盘速度训练器。通过零下载获得准确的实时指标、即时浏览器诊断和详细的性能见解。专为在任何设备上寻求可靠在线测试工具的游戏玩家和日常用户而设计。',
    },
    hi: {
      title: 'APM ड्रिल - क्रियाएँ प्रति मिनट गति परीक्षण ऑनलाइन | FixedAim',
      description:
        'सर्जिकल परिशुद्धता के साथ प्रति मिनट अपने कार्यों को मापें। रीयल-टाइम एनालिटिक्स, ग्रिड मोड और कीबोर्ड स्पीड ट्रेनर के साथ मुफ्त ऑनलाइन APM स्पीड टेस्ट और ड्रिल।',
    },
  },
  'space-waves': {
    en: {
      title: 'Space Waves - Arcade Dodge & Timing Game | FixedAim',
      description: 'Play Space Waves online — a fast-paced geometric dodging arcade game. Time your wave frequency and elevation to navigate through challenging cosmic obstacles.',
    },
    es: {
      title: 'Space Waves - Juego Arcade de Esquivar y Ritmo | FixedAim',
      description: 'Juega Space Waves online: un arcade geométrico rápido donde debes controlar la onda y esquivar obstáculos cósmicos con precisión.',
    },
    pt: {
      title: 'Space Waves - Jogo Arcade de Desvio e Timing | FixedAim',
      description: 'Jogue Space Waves online — um jogo arcade geométrico veloz. Controle a onda com timing perfeito para desviar dos obstáculos.',
    },
    de: {
      title: 'Space Waves - Arcade Ausweich- & Timing-Spiel | FixedAim',
      description: 'Spiele Space Waves online: ein rasantes geometrisches Arcade-Spiel. Steuere die Welle mit perfektem Timing durch kosmische Hindernisse.',
    },
    fr: {
      title: 'Space Waves - Jeu Arcade d’Esquive et Timing | FixedAim',
      description: 'Jouez à Space Waves en ligne : un jeu d’arcade géométrique rapide. Maîtrisez le timing de votre vague pour éviter les obstacles.',
    },
    ja: {
      title: 'スペースウェーブ - アーケード回避＆タイミングゲーム | FixedAim',
      description: 'オンラインでSpace Wavesをプレイ。幾何学的な宇宙の障害物を波の動きとタイミング操作で駆け抜けるハイスピードゲーム。ダウンロードなしで、正確なリアルタイムのメトリクス、即時のブラウザ診断、および詳細なパフォーマンスの洞察を取得します。',
    },
    id: {
      title: 'Space Waves - Game Arcade Menghindar & Timing | FixedAim',
      description: 'Mainkan Space Waves online — game arcade geometris cepat. Atur timing gelombang Anda untuk melewati rintangan kosmik. Diagnostik browser yang cepat dan gratis.',
    },
    ru: {
      title: 'Space Waves - Аркада на Уклонение и Тайминг | FixedAim',
      description: 'Играйте в Space Waves онлайн — динамичную геометрическую аркаду. Управляйте волной с точным таймингом среди космических преград.',
    },
    ar: {
      title: 'Space Waves - لعبة أركيد المراوغة والتوقيت | FixedAim',
      description: 'العب Space Waves أونلاين — لعبة أركيد هندسية سريعة. اضبط توقيت الموجة لتفادي العقبات الفضائية بدقة. تشخيص سريع ومجاني للمتصفح مع نتائج فورية.',
    },
    ko: {
      title: '스페이스 웨이브 - 아케이드 회피 & 타이밍 게임 | FixedAim',
      description: '온라인에서 Space Waves를 플레이하세요 — 빠른 템포의 기하학 아케이드 게임에서 파동 타이밍을 맞춰 장애물을 피하세요. 다운로드할 필요 없이 정확한 실시간 지표, 즉각적인 브라우저 진단, 자세한 성능 통찰력을 얻으세요.',
    },
    it: {
      title: 'Onde spaziali - Gioco arcade di schivata e cronometraggio | FixedAim',
      description:
        'Gioca a Space Waves online: un frenetico gioco arcade di schivate geometriche. Cronometra la frequenza e l\'elevazione delle tue onde per navigare attraverso impegnativi ostacoli cosmici.',
    },
    tr: {
      title: 'Uzay Dalgaları - Arcade Dodge ve Zamanlama Oyunu | FixedAim',
      description:
        'Hızlı tempolu, geometrik bir kaçma arcade oyunu olan Space Waves\'i çevrimiçi oynayın. Zorlu kozmik engellerden geçmek için dalga frekansınızı ve yükselişinizi zamanlayın.',
    },
    zh: {
      title: 'Space Waves - 街机躲避和计时游戏| Space Waves FixedAim',
      description:
        '在线玩《Space Waves》——一款快节奏的几何躲避街机游戏。计算你的波频率和高度，以穿越具有挑战性的宇宙障碍。通过零下载获得准确的实时指标、即时浏览器诊断和详细的性能见解。专为在任何设备上寻求可靠在线测试工具的游戏玩家和日常用户而设计。',
    },
    hi: {
      title: 'स्पेस वेव्स - आर्केड डॉज और टाइमिंग गेम | FixedAim',
      description:
        'स्पेस वेव्स ऑनलाइन खेलें - एक तेज़ गति वाला ज्यामितीय चकमा देने वाला आर्केड गेम। चुनौतीपूर्ण ब्रह्मांडीय बाधाओं के माध्यम से नेविगेट करने के लिए अपनी तरंग आवृत्ति और ऊंचाई का समय निर्धारित करें।',
    },
  },
  'blog': {
    en: {
      title: 'FixedAim Blog - Gaming Guides, Reflex Tips & Benchmark Updates',
      description: 'Explore pro gaming guides, reflex improvement strategies, hardware calibration tips, and benchmark updates from the esports engineering team at FixedAim.',
    },
    es: {
      title: 'Blog de FixedAim - Guías Gaming, Reflejos y Hardware',
      description: 'Explora guías pro gaming, estrategias para mejorar reflejos, calibración de hardware y novedades de FixedAim. Diagnóstico de navegador rápido y gratuito con.',
    },
    pt: {
      title: 'Blog FixedAim - Guias Gamer, Reflexos e Hardware',
      description: 'Explore guias profissionais de gaming, dicas de reflexo, calibração de periféricos e atualizações de benchmark no FixedAim.',
    },
    de: {
      title: 'FixedAim Blog - Gaming-Guides, Reflex-Tipps & Benchmarks',
      description: 'Entdecke Pro-Gaming-Guides, Strategien für schnellere Reflexe, Hardware-Kalibrierung und Benchmark-Updates von FixedAim.',
    },
    fr: {
      title: 'Blog FixedAim - Guides Gaming, Réflexes et Matériel',
      description: 'Découvrez des guides gaming pro, conseils pour améliorer vos réflexes, calibration matérielle et actualités FixedAim. Diagnostics de navigateur rapides et gratuits.',
    },
    ja: {
      title: 'FixedAimブログ - ゲーミングガイド・反射神経・デバイス知識',
      description: 'プロゲーミングガイド、反射神経向上トレーニング、デバイスの最適化、ベンチマーク最新情報をFixedAimチームがお届けします。ダウンロードなしで、正確なリアルタイムのメトリクス、即時のブラウザ診断、および詳細なパフォーマンスの洞察を取得します。',
    },
    id: {
      title: 'Blog FixedAim - Panduan Gaming, Tips Refleks & Benchmark',
      description: 'Jelajahi panduan gaming pro, strategi melatih refleks, tips kalibrasi hardware, dan pembaruan benchmark dari tim FixedAim.',
    },
    ru: {
      title: 'Блог FixedAim - Гайды по Геймингу, Реакции и Железу',
      description: 'Читайте профессиональные гайды по геймингу, советы по развитию реакции, настройке периферии и новости от команды FixedAim.',
    },
    ar: {
      title: 'مدونة FixedAim - أدلة الألعاب ونصائح رد الفعل والعتاد',
      description: 'استكشف أدلة الألعاب الاحترافية، استراتيجيات تحسين رد الفعل، نصائح معايرة الأجهزة، وتحديثات الأداء من فريق FixedAim. تشخيص سريع ومجاني للمتصفح مع نتائج فورية.',
    },
    ko: {
      title: 'FixedAim 블로그 - 게이밍 가이드, 반응속도 팁 및 벤치마크',
      description: '프로 게이밍 가이드, 반사 신경 향상 전략, 하드웨어 보정 팁, FixedAim 벤치마크 업데이트를 확인하세요. 실시간 브라우저 분석, 명확한 벤치마크, 등록 필요 없이 속도, 정밀도, 하드웨어 응답성을 측정하세요.',
    },
    it: {
      title: 'FixedAim Blog: guide di gioco, suggerimenti Reflex e aggiornamenti benchmark',
      description:
        'Esplora guide di gioco professionali, strategie di miglioramento dei riflessi, suggerimenti per la calibrazione dell\'hardware e aggiornamenti sui benchmark dal team di ingegneri degli eSport di FixedAim.',
    },
    tr: {
      title: 'FixedAim Blog - Oyun Kılavuzları, Refleks İpuçları ve Karşılaştırma Güncellemeleri',
      description:
        'FixedAim adresindeki e-spor mühendislik ekibinin sunduğu profesyonel oyun kılavuzlarını, refleks iyileştirme stratejilerini, donanım kalibrasyon ipuçlarını ve kıyaslama güncellemelerini keşfedin.',
    },
    zh: {
      title: 'FixedAim 博客 - 游戏指南、Reflex 技巧和基准更新',
      description:
        '探索职业游戏指南、反射改进策略、硬件校准技巧以及来自 FixedAim 电子竞技工程团队的基准更新。通过实时浏览器分析、清晰的基准测试和零注册来衡量您的速度、精度和硬件响应能力。专为在任何设备上寻求可靠在线测试工具的游戏玩家和日常用户而设计。',
    },
    hi: {
      title: 'FixedAim ब्लॉग - गेमिंग गाइड, रिफ्लेक्स टिप्स और बेंचमार्क अपडेट',
      description:
        'FixedAim पर ईस्पोर्ट्स इंजीनियरिंग टीम से प्रो गेमिंग गाइड, रिफ्लेक्स सुधार रणनीतियाँ, हार्डवेयर कैलिब्रेशन टिप्स और बेंचमार्क अपडेट देखें।',
    },
  },
  'contact': {
    en: {
      title: 'Contact Us - Feedback, Inquiries & Support | FixedAim',
      description: 'Have questions, suggestions, or bug reports? Contact the FixedAim team to get support, share feedback, or inquire about our free gaming benchmark suite.',
    },
    es: {
      title: 'Contacto - Soporte, Sugerencias y Consultas | FixedAim',
      description: '¿Tienes dudas, sugerencias o reportes de errores? Contacta con el equipo de FixedAim para recibir soporte o enviar comentarios.',
    },
    pt: {
      title: 'Contato - Suporte, Sugestões e Feedback | FixedAim',
      description: 'Tem dúvidas, sugestões ou encontrou um bug? Entre em contato com a equipe do FixedAim para suporte ou feedback. Diagnóstico de navegador rápido e gratuito com.',
    },
    de: {
      title: 'Kontakt - Support, Feedback & Anfragen | FixedAim',
      description: 'Fragen, Vorschläge oder Fehlermeldungen? Kontaktiere das FixedAim-Team für Support, Feedback oder allgemeine Anfragen. Schnelle, kostenlose Browserdiagnose mit.',
    },
    fr: {
      title: 'Contact - Support, Suggestions et Demandes | FixedAim',
      description: 'Des questions, suggestions ou bugs à signaler ? Contactez l’équipe FixedAim pour obtenir de l’aide ou partager votre avis.',
    },
    ja: {
      title: 'お問い合わせ - サポート・ご意見・ご要望 | FixedAim',
      description: 'ご質問、ご提案、不具合の報告はFixedAimチームまでお気軽にお問い合わせください。ダウンロードなしで、正確なリアルタイムのメトリクス、即時のブラウザ診断、および詳細なパフォーマンスの洞察を取得します。あらゆるデバイスで信頼できるオンライン テスト ツールを求めるゲーマーや一般ユーザー向けに設計されています。',
    },
    id: {
      title: 'Hubungi Kami - Dukungan, Masukan & Pertanyaan | FixedAim',
      description: 'Punya pertanyaan, saran, atau laporan bug? Hubungi tim FixedAim untuk dukungan dan masukan terkait alat benchmark kami. Diagnostik browser yang cepat dan gratis.',
    },
    ru: {
      title: 'Контакты - Поддержка, Отзывы и Предложения | FixedAim',
      description: 'Есть вопросы, предложения или сообщения об ошибках? Свяжитесь с командой FixedAim для получения поддержки и обратной связи.',
    },
    ar: {
      title: 'اتصل بنا - الدعم الفني والملاحظات والاستفسارات | FixedAim',
      description: 'هل لديك أسئلة أو اقتراحات أو بلاغات عن أخطاء؟ تواصل مع فريق FixedAim للحصول على الدعم ومشاركة رأيك. تشخيص سريع ومجاني للمتصفح مع نتائج فورية.',
    },
    ko: {
      title: '문의하기 - 피드백, 질문 및 지원 | FixedAim',
      description: '질문, 제안 또는 버그 제보가 있으신가요? FixedAim 팀에 연락해 지원과 피드백을 공유해 주세요. 다운로드할 필요 없이 정확한 실시간 지표, 즉각적인 브라우저 진단, 자세한 성능 통찰력을 얻으세요. 모든 장치에서 안정적인 온라인 테스트 도구를 찾는 게이머와 일반 사용자를 위해 설계되었습니다.',
    },
    it: {
      title: 'Contattaci - Feedback, richieste e supporto | FixedAim',
      description:
        'Hai domande, suggerimenti o segnalazioni di bug? Contatta il team FixedAim per ottenere supporto, condividere feedback o informazioni sulla nostra suite di benchmark di gioco gratuita.',
    },
    tr: {
      title: 'Bize Ulaşın - Geri Bildirim, Sorular ve Destek | FixedAim',
      description:
        'Sorularınız, önerileriniz veya hata raporlarınız mı var? Destek almak, geri bildirim paylaşmak veya ücretsiz oyun kıyaslama paketimiz hakkında bilgi almak için FixedAim ekibiyle iletişime geçin.',
    },
    zh: {
      title: '联系我们 - 反馈、查询和支持 | FixedAim',
      description:
        '有问题、建议或错误报告吗？联系 FixedAim 团队以获得支持、分享反馈或询问我们的免费游戏基准套件。通过实时浏览器分析、清晰的基准测试和零注册来衡量您的速度、精度和硬件响应能力。专为在任何设备上寻求可靠在线测试工具的游戏玩家和日常用户而设计。',
    },
    hi: {
      title: 'हमसे संपर्क करें - प्रतिक्रिया, पूछताछ और सहायता | FixedAim',
      description:
        'क्या आपके पास प्रश्न, सुझाव या बग रिपोर्ट हैं? समर्थन प्राप्त करने, फीडबैक साझा करने या हमारे निःशुल्क गेमिंग बेंचमार्क सूट के बारे में पूछताछ करने के लिए FixedAim टीम से संपर्क करें।',
    },
  },
  'privacy-policy': {
    en: {
      title: 'Privacy Policy - Data Protection & Security | FixedAim',
      description: 'Read the FixedAim Privacy Policy to understand how we collect, use, and protect your information across our free gaming benchmark and reflex test platform.',
    },
    es: {
      title: 'Política de Privacidad - Protección de Datos | FixedAim',
      description: 'Lee la Política de Privacidad de FixedAim para saber cómo recopilamos, usamos y protegemos tu información en nuestra plataforma.',
    },
    pt: {
      title: 'Política de Privacidade - Proteção de Dados | FixedAim',
      description: 'Leia a Política de Privacidade do FixedAim para entender como coletamos, usamos e protegemos suas informações. Diagnóstico de navegador rápido e gratuito com.',
    },
    de: {
      title: 'Datenschutzerklärung - Datenschutz & Sicherheit | FixedAim',
      description: 'Lies die Datenschutzerklärung von FixedAim, um zu erfahren, wie wir Daten auf unserer kostenlosen Benchmark-Plattform schützen.',
    },
    fr: {
      title: 'Politique de Confidentialité - Protection des Données | FixedAim',
      description: 'Consultez la Politique de Confidentialité de FixedAim pour comprendre comment nous protégeons vos données sur notre plateforme.',
    },
    ja: {
      title: 'プライバシーポリシー - 個人情報保護方針 | FixedAim',
      description: 'FixedAimのプライバシーポリシーをご確認ください。無料ゲームベンチマークプラットフォームにおけるデータ保護方針を説明します。ダウンロードなしで、正確なリアルタイムのメトリクス、即時のブラウザ診断、および詳細なパフォーマンスの洞察を取得します。',
    },
    id: {
      title: 'Kebijakan Privasi - Perlindungan & Keamanan Data | FixedAim',
      description: 'Baca Kebijakan Privasi FixedAim untuk memahami bagaimana kami mengumpulkan, menggunakan, dan melindungi informasi Anda. Diagnostik browser yang cepat dan gratis.',
    },
    ru: {
      title: 'Политика Конфиденциальности - Защита Данных | FixedAim',
      description: 'Ознакомьтесь с Политикой Конфиденциальности FixedAim: как мы собираем, используем и защищаем информацию пользователей. Быстрая бесплатная диагностика браузера с.',
    },
    ar: {
      title: 'سياسة الخصوصية - حماية البيانات والأمان | FixedAim',
      description: 'اقرأ سياسة الخصوصية الخاصة بـ FixedAim لمعرفة كيفية جمع معلوماتك واستخدامها وحمايتها عبر منصتنا المجانية. تشخيص سريع ومجاني للمتصفح مع نتائج فورية.',
    },
    ko: {
      title: '개인정보 처리방침 - 데이터 보호 및 보안 | FixedAim',
      description: 'FixedAim 개인정보 처리방침을 읽고 무료 게이밍 벤치마크 플랫폼에서 정보를 수집, 사용 및 보호하는 방법을 확인하세요. 다운로드할 필요 없이 정확한 실시간 지표, 즉각적인 브라우저 진단, 자세한 성능 통찰력을 얻으세요.',
    },
    it: {
      title: 'Informativa sulla privacy - Protezione e sicurezza dei dati | FixedAim',
      description:
        'Leggi l\'Informativa sulla privacy FixedAim per comprendere come raccogliamo, utilizziamo e proteggiamo le tue informazioni nel nostro benchmark di gioco gratuito e nella nostra piattaforma di reflex test.',
    },
    tr: {
      title: 'Gizlilik Politikası - Veri Koruma ve Güvenlik | FixedAim',
      description:
        'Ücretsiz oyun kıyaslama ve refleks testi platformumuzda bilgilerinizi nasıl topladığımızı, kullandığımızı ve koruduğumuzu anlamak için FixedAim Gizlilik Politikasını okuyun.',
    },
    zh: {
      title: '隐私政策 - 数据保护和安全 | FixedAim',
      description:
        '阅读 FixedAim 隐私政策，了解我们如何在我们的免费游戏基准测试和反射测试平台上收集、使用和保护您的信息。通过实时浏览器分析、清晰的基准测试和零注册来衡量您的速度、精度和硬件响应能力。专为在任何设备上寻求可靠在线测试工具的游戏玩家和日常用户而设计。',
    },
    hi: {
      title: 'गोपनीयता नीति - डेटा सुरक्षा एवं सुरक्षा | FixedAim',
      description:
        'यह समझने के लिए कि हम अपने मुफ़्त गेमिंग बेंचमार्क और रिफ्लेक्स टेस्ट प्लेटफ़ॉर्म पर आपकी जानकारी कैसे एकत्र करते हैं, उपयोग करते हैं और उसकी सुरक्षा कैसे करते हैं, FixedAim गोपनीयता नीति पढ़ें।',
    },
  },
  'terms': {
    en: {
      title: 'Terms of Service - User Agreement & Rules | FixedAim',
      description: 'Read the FixedAim Terms of Service. Understand the rules, user agreements, and acceptable use policies governing our free online gaming benchmark tools.',
    },
    es: {
      title: 'Términos de Servicio - Acuerdo de Usuario y Reglas | FixedAim',
      description: 'Lee los Términos de Servicio de FixedAim. Conoce las reglas, acuerdos de usuario y políticas de uso de nuestras herramientas.',
    },
    pt: {
      title: 'Termos de Serviço - Acordo de Usuário e Regras | FixedAim',
      description: 'Leia os Termos de Serviço do FixedAim. Entenda as regras, acordos de usuário e políticas de uso aceitável da plataforma.',
    },
    de: {
      title: 'Nutzungsbedingungen - Regeln & Vereinbarungen | FixedAim',
      description: 'Lies die Nutzungsbedingungen von FixedAim. Erfahre mehr über Regeln, Vereinbarungen und Richtlinien für unsere Online-Tools.',
    },
    fr: {
      title: 'Conditions d’Utilisation - Règles et Accord Utilisateur | FixedAim',
      description: 'Consultez les Conditions d’Utilisation de FixedAim pour connaître les règles et politiques encadrant nos outils en ligne.',
    },
    ja: {
      title: '利用規約 - ユーザー規約とルール | FixedAim',
      description: 'FixedAimの利用規約をご確認ください。無料オンラインベンチマークツールのご利用に関する規約とルールを定めています。リアルタイムのブラウザ分析、明確なベンチマーク、登録不要で速度、精度、ハードウェアの応答性を測定します。あらゆるデバイスで信頼できるオンライン テスト ツールを求めるゲーマーや一般ユーザー向けに設計されています。',
    },
    id: {
      title: 'Ketentuan Layanan - Perjanjian & Aturan Pengguna | FixedAim',
      description: 'Baca Ketentuan Layanan FixedAim untuk memahami aturan, perjanjian pengguna, dan kebijakan penggunaan alat benchmark kami.',
    },
    ru: {
      title: 'Условия Использования - Пользовательское Соглашение | FixedAim',
      description: 'Прочитайте Условия Использования FixedAim: правила, соглашения и допустимое использование наших бесплатных онлайн-инструментов.',
    },
    ar: {
      title: 'شروط الخدمة - اتفاقية المستخدم والقواعد | FixedAim',
      description: 'اقرأ شروط الخدمة الخاصة بـ FixedAim لفهم القواعد واتفاقيات المستخدم وسياسات الاستخدام المقبول لأدواتنا المجانية. تشخيص سريع ومجاني للمتصفح مع نتائج فورية.',
    },
    ko: {
      title: '이용약관 - 사용자 계약 및 규칙 | FixedAim',
      description: 'FixedAim 이용약관을 확인하세요. 무료 온라인 게이밍 벤치마크 도구 이용에 적용되는 규칙과 정책을 안내합니다. 다운로드할 필요 없이 정확한 실시간 지표, 즉각적인 브라우저 진단, 자세한 성능 통찰력을 얻으세요.',
    },
    it: {
      title: 'Termini di servizio - Contratto e regole per l\'utente | FixedAim',
      description:
        'Leggi i Termini di servizio FixedAim. Comprendere le regole, i contratti con gli utenti e le politiche di utilizzo accettabile che regolano i nostri strumenti di benchmark gratuiti dei giochi online.',
    },
    tr: {
      title: 'Hizmet Şartları - Kullanıcı Sözleşmesi ve Kurallar | FixedAim',
      description:
        'FixedAim Hizmet Şartlarını okuyun. Ücretsiz çevrimiçi oyun karşılaştırma araçlarımızın tabi olduğu kuralları, kullanıcı sözleşmelerini ve kabul edilebilir kullanım politikalarını anlayın.',
    },
    zh: {
      title: '服务条款 - 用户协议和规则 | FixedAim',
      description:
        '阅读 FixedAim 服务条款。了解管理我们免费在线游戏基准工具的规则、用户协议和可接受的使用政策。通过实时浏览器分析、清晰的基准测试和零注册来衡量您的速度、精度和硬件响应能力。专为在任何设备上寻求可靠在线测试工具的游戏玩家和日常用户而设计。',
    },
    hi: {
      title: 'सेवा की शर्तें - उपयोगकर्ता अनुबंध और नियम | FixedAim',
      description:
        'FixedAim सेवा की शर्तें पढ़ें। हमारे मुफ़्त ऑनलाइन गेमिंग बेंचमार्क टूल को नियंत्रित करने वाले नियमों, उपयोगकर्ता समझौतों और स्वीकार्य उपयोग नीतियों को समझें।',
    },
  },
  'edpi-calculator': {
    en: {
      title: 'eDPI Calculator & Sensitivity Converter | FixedAim',
      description:
        'Calculate your exact eDPI and cm/360, convert mouse sensitivity between FPS games, compare two setups, and keep the same aim feel at any DPI.',
    },
    es: {
      title: 'eDPI Calculadora y conversor de sensibilidad | FixedAim',
      description:
        'Calcule eDPI y cm/360, convierta la sensibilidad entre juegos FPS, compare configuraciones y encuentre la sensibilidad para cualquier DPI.',
    },
    pt: {
      title: 'eDPI Calculadora e Conversor de Sensibilidade | FixedAim',
      description:
        'Calcule eDPI e cm/360, converta a sensibilidade entre jogos FPS, compare configurações e encontre a sensibilidade para qualquer DPI.',
    },
    de: {
      title: 'eDPI Rechner und Empfindlichkeitsumrechner | FixedAim',
      description:
        'Berechnen Sie eDPI und cm/360, konvertieren Sie die Empfindlichkeit zwischen FPS-Spielen, vergleichen Sie Setups und ermitteln Sie die Empfindlichkeit für jedes DPI.',
    },
    fr: {
      title: 'eDPI Calculatrice et convertisseur de sensibilité | FixedAim',
      description:
        'Calculez eDPI et cm/360, convertissez la sensibilité entre les jeux FPS, comparez les configurations et trouvez le sens de n\'importe quel DPI.',
    },
    ja: {
      title: 'eDPI 計算機＆感度コンバーター | FixedAim',
      description:
        'eDPI と cm/360 を計算し、FPS ゲーム間の感度を変換し、セットアップを比較して、DPI の感度を見つけます。カスタマイズ可能なターゲット、ミリ秒単位の高精度トラッキング、インスタント セッション分析により、信頼性の高い FPS マッスル メモリーを構築します。',
    },
    id: {
      title: 'eDPI Kalkulator & Konverter Sensitivitas | FixedAim',
      description:
        'Hitung eDPI dan cm/360, konversi sensitivitas antara game FPS, bandingkan pengaturan, dan temukan sen untuk DPI mana pun.',
    },
    ru: {
      title: 'eDPI Калькулятор и конвертер чувствительности | [Х0Х]',
      description:
        'Рассчитайте eDPI и cm/360, преобразуйте чувствительность между играми FPS, сравните настройки и найдите чувствительность для любого DPI.',
    },
    ar: {
      title: 'eDPI الآلة الحاسبة ومحول الحساسية | FixedAim',
      description:
        'قم بحساب eDPI وcm/360، وتحويل الحساسية بين ألعاب FPS، ومقارنة الإعدادات والعثور على الاستشعار لأي DPI. تدريب ذاكرة العضلات FPS بدقة مللي ثانية.',
    },
    ko: {
      title: 'eDPI 계산기 및 감도 변환기 | FixedAim',
      description:
        'eDPI 및 cm/360를 계산하고, FPS 게임 간의 감도를 변환하고, 설정을 비교하고, DPI에 대한 감도를 찾습니다. 사용자 정의 가능한 목표, 밀리초 단위의 정밀 추적 및 즉각적인 세션 분석을 통해 안정적인 FPS 머슬 메모리를 구축하세요.',
    },
    it: {
      title: 'eDPI Calcolatrice e convertitore di sensibilità | FixedAim',
      description:
        'Calcola eDPI e cm/360, converti la sensibilità tra i giochi FPS, confronta le configurazioni e trova la sensibilità per qualsiasi DPI.',
    },
    tr: {
      title: 'eDPI Hesap Makinesi ve Hassasiyet Dönüştürücü | FixedAim',
      description:
        'eDPI ve cm/360\'i hesaplayın, FPS oyunlar arasındaki hassasiyeti dönüştürün, ayarları karşılaştırın ve herhangi bir DPI için duyarlılığı bulun.',
    },
    zh: {
      title: 'eDPI 计算器和灵敏度转换器 | FixedAim',
      description:
        '计算 eDPI 和 cm/360，转换 FPS 游戏之间的灵敏度，比较设置并找到任何 DPI 的灵敏度。通过可定制的目标、毫秒级精确跟踪和即时会话分析来构建可靠的 FPS 肌肉记忆。优化灵敏度，比较反应百分位数，并在浏览器中每天练习，无需下载。',
    },
    hi: {
      title: 'eDPI कैलकुलेटर और संवेदनशीलता कनवर्टर | FixedAim',
      description:
        'eDPI और cm/360 की गणना करें, FPS गेम्स के बीच संवेदनशीलता को परिवर्तित करें, सेटअप की तुलना करें और किसी भी DPI के लिए सेंस ढूंढें।',
    },
  },
  'keyboard-latency': {
    en: {
      title: 'Keyboard Latency Test - Check Input Lag Online | FixedAim',
      description:
        'Free online keyboard latency test. Check input lag, key hold time, reaction time, tap speed, chatter and rollover right in your browser. No downloads.',
    },
    es: {
      title: 'Prueba de latencia del teclado: compruebe el retraso de entrada y el tiempo de respuesta de las teclas en línea | FixedAim',
      description:
        'Prueba de latencia de teclado online gratuita. Verifique el retraso de entrada, el tiempo de pulsación de tecla, el tiempo de reacción, la velocidad de pulsación, la conversación y el desplazamiento directamente en su navegador. Sin descargas.',
    },
    pt: {
      title: 'Teste de latência do teclado – Verifique o atraso de entrada e o tempo de resposta das teclas online | FixedAim',
      description:
        'Teste online gratuito de latência do teclado. Verifique o atraso de entrada, o tempo de espera da tecla, o tempo de reação, a velocidade do toque, a vibração e o rollover diretamente no seu navegador. Sem downloads.',
    },
    de: {
      title: 'Tastaturlatenztest – Eingabeverzögerung und Tastenreaktionszeit online prüfen | FixedAim',
      description:
        'Kostenloser Online-Tastaturlatenztest. Überprüfen Sie Eingabeverzögerung, Tastenhaltezeit, Reaktionszeit, Tippgeschwindigkeit, Chatter und Rollover direkt in Ihrem Browser. Keine Downloads.',
    },
    fr: {
      title: 'Test de latence du clavier – Vérifiez le décalage d\'entrée et le temps de réponse des touches en ligne | FixedAim',
      description:
        'Test de latence du clavier en ligne gratuit. Vérifiez le décalage d\'entrée, le temps de maintien des touches, le temps de réaction, la vitesse de frappe, le bavardage et le survol directement dans votre navigateur. Aucun téléchargement.',
    },
    ja: {
      title: 'キーボード遅延テスト - 入力遅延とキー応答時間をオンラインでチェック | FixedAim',
      description:
        '無料のオンラインキーボード遅延テスト。入力ラグ、キーホールド時間、反応時間、タップ速度、チャタリング、ロールオーバーをブラウザで直接確認できます。ダウンロードはありません。ソフトウェアをインストールせずに、ミリ秒単位の即時フィードバック、キーごとの精度メトリクス、完全なブラウザベースのハードウェア診断を取得します。',
    },
    id: {
      title: 'Tes Latensi Keyboard – Periksa Jeda Input & Waktu Respons Tombol Online | FixedAim',
      description:
        'Tes latensi keyboard online gratis. Periksa jeda input, waktu tahan tombol, waktu reaksi, kecepatan ketuk, obrolan, dan rollover langsung di browser Anda. Tidak ada unduhan.',
    },
    ru: {
      title: 'Тест задержки клавиатуры – проверьте задержку ввода и время отклика клавиш онлайн | [Х0Х]',
      description:
        'Бесплатный онлайн-тест задержки клавиатуры. Проверьте задержку ввода, время удержания клавиш, время реакции, скорость нажатия, болтовню и опрокидывание прямо в браузере. Никаких загрузок.',
    },
    ar: {
      title: 'اختبار زمن وصول لوحة المفاتيح – التحقق من تأخر الإدخال ووقت استجابة المفتاح عبر الإنترنت | FixedAim',
      description:
        'اختبار زمن وصول لوحة المفاتيح مجانًا عبر الإنترنت. تحقق من تأخر الإدخال، ووقت تعليق المفتاح، ووقت رد الفعل، وسرعة النقر، والدردشة، والتمرير مباشرة في متصفحك. لا التنزيلات.',
    },
    ko: {
      title: '키보드 대기 시간 테스트 – 온라인으로 입력 지연 및 키 응답 시간 확인 | FixedAim',
      description:
        '무료 온라인 키보드 대기 시간 테스트. 입력 지연, 키 보유 시간, 반응 시간, 탭 속도, 채터링 및 롤오버를 브라우저에서 바로 확인하세요. 다운로드가 없습니다. 소프트웨어를 설치하지 않고도 즉각적인 밀리초 피드백, 키별 정확도 지표 및 전체 브라우저 기반 하드웨어 진단을 얻을 수 있습니다.',
    },
    it: {
      title: 'Test di latenza della tastiera: verifica online il ritardo di input e il tempo di risposta dei tasti | FixedAim',
      description:
        'Test online gratuito della latenza della tastiera. Controlla il ritardo di input, il tempo di attesa dei tasti, il tempo di reazione, la velocità del tocco, le chiacchiere e il rollover direttamente nel tuo browser. Nessun download.',
    },
    tr: {
      title: 'Klavye Gecikme Testi – Giriş Gecikmesini ve Anahtar Tepki Süresini Çevrimiçi Kontrol Edin | FixedAim',
      description:
        'Ücretsiz çevrimiçi klavye gecikme testi. Giriş gecikmesini, tuş tutma süresini, tepki süresini, dokunma hızını, sohbeti ve rollover\'ı doğrudan tarayıcınızdan kontrol edin. İndirme yok.',
    },
    zh: {
      title: '键盘延迟测试 – 在线检查输入延迟和按键响应时间 | FixedAim',
      description:
        '免费在线键盘延迟测试。直接在浏览器中检查输入延迟、按键保持时间、反应时间、点击速度、颤动和翻转。没有下载。无需安装软件即可获得即时毫秒反馈、每个按键的准确性指标以及基于浏览器的完整硬件诊断。非常适合机械键盘、竞技 FPS 玩家和寻求准确浏览器诊断的快速打字员。',
    },
    hi: {
      title: 'कीबोर्ड लेटेंसी टेस्ट - इनपुट लैग और कुंजी प्रतिक्रिया समय ऑनलाइन जांचें | FixedAim',
      description:
        'मुफ़्त ऑनलाइन कीबोर्ड विलंबता परीक्षण. सीधे अपने ब्राउज़र में इनपुट लैग, कुंजी पकड़ने का समय, प्रतिक्रिया समय, टैप गति, चैटर और रोलओवर की जांच करें। कोई डाउनलोड नहीं.',
    },
  },
  'mouse-sensitivity': {
    en: {
      title: 'Mouse Sensitivity Converter for FPS Games | FixedAim',
      description:
        'Free mouse sensitivity converter for Valorant, CS2, Apex Legends, Fortnite, Warzone, Overwatch 2, and PUBG using exact cm/360 and eDPI.',
    },
    es: {
      title: 'Convertidor de sensibilidad del mouse: mantenga su puntería constante en todos los juegos | FixedAim',
      description:
        'Conversor gratuito de sensibilidad del ratón. Transfiera su configuración de puntería exacta entre Valorant, CS2, Apex, Fortnite, Warzone, Overwatch 2, Rainbow Six Siege, Destiny 2 y PUBG usando cm/360 y eDPI.',
    },
    pt: {
      title: 'Conversor de sensibilidade do mouse: mantenha sua mira consistente em todos os jogos | FixedAim',
      description:
        'Conversor gratuito de sensibilidade do mouse. Transfira suas configurações exatas de mira entre Valorant, CS2, Apex, Fortnite, Warzone, Overwatch 2, Rainbow Six Siege, Destiny 2 e PUBG usando cm/360 e eDPI.',
    },
    de: {
      title: 'Maus-Empfindlichkeitskonverter: Halten Sie Ihr Ziel in jedem Spiel konstant | FixedAim',
      description:
        'Kostenloser Konverter für die Mausempfindlichkeit. Übertragen Sie Ihre genauen Zieleinstellungen zwischen Valorant, CS2, Apex, Fortnite, Warzone, Overwatch 2, Rainbow Six Siege, Destiny 2 und PUBG mit cm/360 und eDPI.',
    },
    fr: {
      title: 'Convertisseur de sensibilité de la souris : gardez votre objectif cohérent à chaque jeu | FixedAim',
      description:
        'Convertisseur gratuit de sensibilité de la souris. Transférez vos paramètres de visée exacts entre Valorant, CS2, Apex, Fortnite, Warzone, Overwatch 2, Rainbow Six Siege, Destiny 2 et PUBG en utilisant cm/360 et eDPI.',
    },
    ja: {
      title: 'FPS用マウス感度コンバーター | FixedAim',
      description:
        '無料のマウス感度コンバーター。 cm/360 と eDPI を使用して、Valorant、CS2、Apex、Fortnite、Warzone、Overwatch 2、Rainbow Six Siege、Destiny 2、PUBG の間で正確な照準設定を転送します。',
    },
    id: {
      title: 'Konverter Sensitivitas Mouse: Jaga Bidikan Anda Konsisten di Setiap Game | FixedAim',
      description:
        'Konverter sensitivitas mouse gratis. Transfer pengaturan bidikan tepat Anda antara Valorant, CS2, Apex, Fortnite, Warzone, Overwatch 2, Rainbow Six Siege, Destiny 2 dan PUBG menggunakan cm/360 dan eDPI.',
    },
    ru: {
      title: 'Конвертер чувствительности мыши: сохраняйте постоянство прицеливания в каждой игре | [Х0Х]',
      description:
        'Бесплатный конвертер чувствительности мыши. Перенесите точные настройки прицеливания между Valorant, CS2, Apex, Fortnite, Warzone, Overwatch 2, Rainbow Six Siege, Destiny 2 и PUBG с помощью cm/360 и eDPI.',
    },
    ar: {
      title: 'محول حساسية الماوس: حافظ على ثبات هدفك في كل لعبة | FixedAim',
      description:
        'محول حساسية الماوس مجانا. انقل إعدادات التصويب الدقيقة بين Valorant وCS2 وApex وFortnite وWarzone وOverwatch 2 وRainbow Six Siege وDestiny 2 وPUBG باستخدام cm/360 وeDPI.',
    },
    ko: {
      title: '마우스 감도 변환기: 모든 게임에서 일관성 있는 조준 유지 | FixedAim',
      description:
        '무료 마우스 감도 변환기. cm/360 및 eDPI를 사용하여 Valorant, CS2, Apex, Fortnite, Warzone, Overwatch 2, Rainbow Six Siege, Destiny 2 및 PUBG 간에 정확한 조준 설정을 전송합니다.',
    },
    it: {
      title: 'Convertitore di sensibilità del mouse: mantieni la mira coerente in ogni gioco | FixedAim',
      description:
        'Convertitore gratuito della sensibilità del mouse. Trasferisci le tue esatte impostazioni di mira tra Valorant, CS2, Apex, Fortnite, Warzone, Overwatch 2, Rainbow Six Siege, Destiny 2 e PUBG utilizzando cm/360 e eDPI.',
    },
    tr: {
      title: 'Fare Hassasiyeti Dönüştürücü: Her Oyunda Hedefinizi Tutarlı Tutun | FixedAim',
      description:
        'Ücretsiz fare duyarlılığı dönüştürücü. Tam hedef ayarlarınızı cm/360 ve eDPI kullanarak Valorant, CS2, Apex, Fortnite, Warzone, Overwatch 2, Rainbow Six Siege, Destiny 2 ve PUBG arasında aktarın.',
    },
    zh: {
      title: '鼠标灵敏度转换器：在每场游戏中保持目标一致 | FixedAim',
      description:
        '免费鼠标灵敏度转换器。使用 cm/360 和 eDPI 在 Valorant、CS2、Apex、Fortnite、Warzone、Overwatch 2、Rainbow Six Siege、Destiny 2 和 PUBG 之间传输精确的目标设置。',
    },
    hi: {
      title: 'माउस संवेदनशीलता कनवर्टर: प्रत्येक गेम में अपना लक्ष्य एक समान रखें | FixedAim',
      description:
        'मुफ़्त माउस संवेदनशीलता कनवर्टर। cm/360 और eDPI का उपयोग करके अपनी सटीक लक्ष्य सेटिंग को Valorant, CS2, एपेक्स, Fortnite, Warzone, Overwatch 2, Rainbow Six Siege, Destiny 2 और PUBG के बीच स्थानांतरित करें।',
    },
  },
  'about-us': {
    en: {
      title: 'About Us — Free Gaming Diagnostics & Aim Lab | FixedAim',
      description:
        'Learn about FixedAim, our mission to provide free, zero-download browser tools for CPS testing, aim training, keyboard latency checks, and peripheral benchmarks worldwide.',
    },
    es: {
      title: 'Acerca de nosotros: laboratorio de puntería y diagnóstico de juegos gratuito | FixedAim',
      description:
        'Conozca más sobre FixAim, nuestra misión de proporcionar herramientas de navegador gratuitas y sin descarga para pruebas de CPS, entrenamiento de puntería.',
    },
    pt: {
      title: 'Sobre nós - Diagnóstico de jogos grátis e laboratório de mira | FixedAim',
      description:
        'Saiba mais sobre a FixedAim, nossa missão de fornecer ferramentas de navegador gratuitas e sem download para testes de CPS, treinamento de mira, verificações de.',
    },
    de: {
      title: 'Über uns – Kostenlose Gaming-Diagnose und Aim Lab | FixedAim',
      description:
        'Erfahren Sie mehr über FixedAim, unsere Mission, weltweit kostenlose Browser-Tools ohne Download für CPS-Tests, Zieltraining, Tastaturlatenzprüfungen und.',
    },
    fr: {
      title: 'À propos de nous — Diagnostics de jeu gratuits et laboratoire d\'objectifs | FixedAim',
      description:
        'Découvrez FixedAim, notre mission consistant à fournir des outils de navigation gratuits et sans téléchargement pour les tests CPS, la formation à la visée, les.',
    },
    ja: {
      title: '私たちについて — 無料のゲーム診断とエイム ラボ | FixedAim',
      description:
        'CPS テスト、エイム トレーニング、キーボード レイテンシー チェック、周辺機器ベンチマーク用の無料、ダウンロード不要のブラウザ ツールを世界中に提供するという私たちの使命である、FixedAim について学びましょう。登録不要で、あらゆるデスクトップまたはモバイル デバイスから、高速で無料のブラウザベースのゲーム。',
    },
    id: {
      title: 'Tentang Kami — Diagnostik Game Gratis & Lab Tujuan | FixedAim',
      description:
        'Pelajari tentang FixedAim, misi kami untuk menyediakan alat browser gratis tanpa unduhan untuk pengujian CPS, pelatihan bidik, pemeriksaan latensi keyboard, dan.',
    },
    ru: {
      title: 'О нас — Бесплатная игровая диагностика и лаборатория прицеливания | FixedAim',
      description:
        'Узнайте о FixAim, нашей миссии по предоставлению бесплатных браузерных инструментов, не требующих загрузки, для тестирования CPS, тренировки прицеливания.',
    },
    ar: {
      title: 'من نحن — مختبر تشخيص الألعاب والهدف المجاني | FixedAim',
      description:
        'تعرف على FixedAim، مهمتنا توفير أدوات متصفح مجانية بدون تنزيل لاختبار CPS، والتدريب على التصويب، وفحص زمن استجابة لوحة المفاتيح، ومعايير الأداء الطرفية في جميع.',
    },
    ko: {
      title: '회사 소개 — 무료 게임 진단 및 목표 연구소 | FixedAim',
      description:
        '전 세계적으로 CPS 테스트, 조준 훈련, 키보드 대기 시간 확인 및 주변 장치 벤치마크를 위한 다운로드가 필요 없는 무료 브라우저 도구를 제공하려는 당사의 사명인 FixAim에 대해 알아보세요. 등록할 필요 없이 모든 데스크탑이나 모바일 장치에서 빠르고 무료 브라우저 기반 게임 도구에.',
    },
    it: {
      title: 'Chi siamo: diagnostica di gioco gratuita e Aim Lab | FixedAim',
      description:
        'Scopri FixedAim, la nostra missione di fornire strumenti browser gratuiti e senza download per test CPS, formazione sulla mira, controlli della latenza della.',
    },
    tr: {
      title: 'Hakkımızda — Ücretsiz Oyun Teşhisi ve Aim Laboratuvarı | FixedAim',
      description:
        'Dünya çapında CPS testi, nişan eğitimi, klavye gecikme kontrolleri ve çevre birimi kıyaslamaları için ücretsiz, sıfır indirmeli tarayıcı araçları sağlama.',
    },
    zh: {
      title: '关于我们 — 免费游戏诊断和目标实验室 | FixedAim',
      description:
        '了解 FixAim，我们的使命是为全球 CPS 测试、瞄准训练、键盘延迟检查和外设基准测试提供免费、零下载的浏览器工具。零注册即可在任何桌面或移动设备上访问快速、免费的基于浏览器的游戏工具。',
    },
    hi: {
      title: 'हमारे बारे में - निःशुल्क गेमिंग डायग्नोस्टिक्स और ऐम लैब | FixedAim',
      description:
        'दुनिया भर में सीपीएस परीक्षण, लक्ष्य प्रशिक्षण, कीबोर्ड विलंबता जांच और परिधीय बेंचमार्क के लिए मुफ्त, शून्य-डाउनलोड ब्राउज़र टूल प्रदान करने के हमारे मिशन.',
    },
  },
  'cookie-policy': {
    en: {
      title: 'Cookie Policy — Local Storage & Privacy Controls | FixedAim',
      description:
        'Read the FixedAim Cookie Policy to understand how we use browser localStorage for saved scores, Google Analytics, Google AdSense cookies, and how to manage your preferences.',
    },
    es: {
      title: 'Política de cookies: almacenamiento local y controles de privacidad | FixedAim',
      description:
        'Lea la Política de cookies de FixAim para comprender cómo utilizamos el almacenamiento local del navegador para las puntuaciones guardadas, Google Analytics, las.',
    },
    pt: {
      title: 'Política de Cookies – Armazenamento Local e Controles de Privacidade | FixedAim',
      description:
        'Leia a Política de Cookies da FixedAim para entender como usamos o armazenamento local do navegador para pontuações salvas, Google Analytics, cookies do Google.',
    },
    de: {
      title: 'Cookie-Richtlinie – Lokale Speicherung und Datenschutzkontrollen | FixedAim',
      description:
        'Lesen Sie die Cookie-Richtlinie von FixedAim, um zu verstehen, wie wir Browser LocalStorage für gespeicherte Ergebnisse, Google Analytics und Google.',
    },
    fr: {
      title: 'Politique en matière de cookies — Stockage local et contrôles de confidentialité | FixedAim',
      description:
        'Lisez la politique en matière de cookies de FixedAim pour comprendre comment nous utilisons le stockage local du navigateur pour les scores enregistrés, Google.',
    },
    ja: {
      title: 'Cookie ポリシー — ローカル ストレージとプライバシー管理 | FixedAim',
      description:
        '保存されたスコア、Google Analytics、Google AdSense Cookie にブラウザーの localStorage がどのように使用されるか、およびユーザーの設定を管理する方法については、FixedAim Cookie ポリシーをお読みください。',
    },
    id: {
      title: 'Kebijakan Cookie — Penyimpanan Lokal & Kontrol Privasi | FixedAim',
      description:
        'Baca Kebijakan Cookie FixedAim untuk memahami bagaimana kami menggunakan Penyimpanan lokal browser untuk skor yang disimpan, Google Analytics, cookie Google.',
    },
    ru: {
      title: 'Политика использования файлов cookie — локальное хранилище и контроль конфиденциальности | FixedAim',
      description:
        'Прочтите Политику использования файлов cookie FixAim, чтобы понять, как мы используем localStorage браузера для сохраненных результатов, Google Analytics, файлы.',
    },
    ar: {
      title: 'سياسة ملفات تعريف الارتباط - ضوابط التخزين والخصوصية المحلية | FixedAim',
      description:
        'اقرأ سياسة ملفات تعريف الارتباط FixedAim لفهم كيفية استخدامنا للتخزين المحلي للمتصفح للنتائج المحفوظة، وGoogle Analytics، وملفات تعريف الارتباط Google AdSense،.',
    },
    ko: {
      title: '쿠키 정책 — 로컬 저장 및 개인 정보 보호 제어 | FixedAim',
      description:
        '저장된 점수, Google Analytics, Google AdSense 쿠키를 위해 브라우저 localStorage를 사용하는 방법과 귀하의 기본 설정을 관리하는 방법을 이해하려면 FixAim 쿠키 정책을 읽으십시오.',
    },
    it: {
      title: 'Politica sui cookie: archiviazione locale e controlli sulla privacy | FixedAim',
      description:
        'Leggi la Politica sui cookie di FixedAim per capire come utilizziamo il localStorage del browser per i punteggi salvati, Google Analytics, i cookie di Google.',
    },
    tr: {
      title: 'Çerez Politikası — Yerel Depolama ve Gizlilik Kontrolleri | FixedAim',
      description:
        'Kaydedilen puanlar için tarayıcı localStorage\'ı, Google Analytics\'i, Google AdSense çerezlerini nasıl kullandığımızı ve tercihlerinizi nasıl yöneteceğinizi.',
    },
    zh: {
      title: 'Cookie 政策 — 本地存储和隐私控制 | FixedAim',
      description:
        '阅读 FixAim Cookie 政策，了解我们如何使用浏览器本地存储来保存分数、Google Analytics、Google AdSense cookie，以及如何管理您的首选项。零注册即可在任何桌面或移动设备上访问快速、免费的基于浏览器的游戏工具。',
    },
    hi: {
      title: 'कुकी नीति - स्थानीय भंडारण और गोपनीयता नियंत्रण | FixedAim',
      description:
        'हम सहेजे गए स्कोर, Google Analytics, Google AdSense कुकीज़ और अपनी प्राथमिकताओं को प्रबंधित करने के लिए ब्राउज़र लोकलस्टोरेज का उपयोग कैसे करते हैं, यह समझने के.',
    },
  },
  'disclaimer': {
    en: {
      title: 'Disclaimer — Measurement Accuracy & Terms | FixedAim',
      description:
        'Read the FixedAim Disclaimer covering browser-based hardware and network test accuracy, ergonomic guidance, third-party game trademarks, advertisements, and liability limits.',
    },
    es: {
      title: 'Descargo de responsabilidad: términos y precisión de las mediciones | FixedAim',
      description:
        'Lea el descargo de responsabilidad de FixAim que cubre la precisión de las pruebas de red y hardware basadas en navegador, orientación ergonómica, marcas.',
    },
    pt: {
      title: 'Isenção de responsabilidade – precisão e termos da medição | FixedAim',
      description:
        'Leia o aviso de isenção de responsabilidade da FixedAim que cobre hardware baseado em navegador e precisão de testes de rede, orientação ergonômica, marcas.',
    },
    de: {
      title: 'Haftungsausschluss – Messgenauigkeit und Bedingungen | FixedAim',
      description:
        'Lesen Sie den FixedAim-Haftungsausschluss, der sich auf die Genauigkeit von browserbasierten Hardware- und Netzwerktests, ergonomische Hinweise, Spielmarken.',
    },
    fr: {
      title: 'Avis de non-responsabilité — Précision des mesures et conditions | FixedAim',
      description:
        'Lisez la clause de non-responsabilité de FixedAim concernant la précision des tests de matériel et de réseau basés sur le navigateur, les conseils ergonomiques.',
    },
    ja: {
      title: '免責事項 — 測定精度と条件 | FixedAim',
      description:
        'ブラウザベースのハードウェアとネットワークのテストの精度、人間工学に基づいたガイダンス、サードパーティのゲームの商標、広告、および責任の制限について説明するFixedAimの免責事項をお読みください。登録不要で、あらゆるデスクトップまたはモバイル デバイスから、高速で無料のブラウザベースのゲーム ツールにアクセスできます。',
    },
    id: {
      title: 'Penafian — Akurasi & Ketentuan Pengukuran | FixedAim',
      description:
        'Baca Penafian FixedAim yang mencakup akurasi pengujian perangkat keras dan jaringan berbasis browser, panduan ergonomis, merek dagang game pihak ketiga, iklan.',
    },
    ru: {
      title: 'Отказ от ответственности — точность измерений и условия | FixedAim',
      description:
        'Прочтите заявление об отказе от ответственности компании FixAim, касающееся точности тестирования оборудования и сети на основе браузера, рекомендаций по.',
    },
    ar: {
      title: 'إخلاء المسؤولية - دقة القياس وشروطه | FixedAim',
      description:
        'اقرأ إخلاء مسؤولية FixedAim الذي يغطي دقة اختبار الأجهزة والشبكة المستندة إلى المتصفح، والإرشادات المريحة، والعلامات التجارية لألعاب الطرف الثالث، والإعلانات،.',
    },
    ko: {
      title: '면책 조항 — 측정 정확도 및 용어 | FixedAim',
      description:
        '브라우저 기반 하드웨어 및 네트워크 테스트 정확도, 인체공학적 지침, 타사 게임 상표, 광고 및 책임 제한을 다루는 FixAim 면책조항을 읽어보세요. 등록할 필요 없이 모든 데스크탑이나 모바일 장치에서 빠르고 무료 브라우저 기반 게임 도구에 액세스하세요.',
    },
    it: {
      title: 'Dichiarazione di non responsabilità: accuratezza e termini della misurazione | FixedAim',
      description:
        'Leggi la Dichiarazione di non responsabilità di FixedAim che copre l\'accuratezza dei test di rete e hardware basati su browser, indicazioni ergonomiche, marchi.',
    },
    tr: {
      title: 'Sorumluluk Reddi — Ölçüm Doğruluğu ve Şartlar | FixedAim',
      description:
        'Tarayıcı tabanlı donanım ve ağ testi doğruluğunu, ergonomi kılavuzunu, üçüncü taraf oyun ticari markalarını, reklamları ve sorumluluk sınırlarını kapsayan FixAim.',
    },
    zh: {
      title: '免责声明 — 测量精度和术语 | FixedAim',
      description:
        '阅读 FixAim 免责声明，涵盖基于浏览器的硬件和网络测试准确性、人体工程学指导、第三方游戏商标、广告和责任限制。零注册即可在任何桌面或移动设备上访问快速、免费的基于浏览器的游戏工具。',
    },
    hi: {
      title: 'अस्वीकरण - माप सटीकता और शर्तें | FixedAim',
      description:
        'ब्राउज़र-आधारित हार्डवेयर और नेटवर्क परीक्षण सटीकता, एर्गोनोमिक मार्गदर्शन, तृतीय-पक्ष गेम ट्रेडमार्क, विज्ञापन और दायित्व सीमा को कवर करने वाले फिक्स्डएआईएम.',
    },
  },
  'mouse-packet-loss': {
    en: {
      title: 'Wireless Mouse Packet Loss Test: Check Stutter & Polling Rate | FixedAim',
      description:
        'Free online wireless mouse packet loss test. Check mouse stutter, polling rate, jitter and input gaps in your browser, then learn how to fix them.',
    },
    es: {
      title: 'Prueba de pérdida de paquetes del ratón inalámbrico: Stutter y Polling Rate | FixedAim',
      description:
        'Prueba gratuita online de pérdida de paquetes para ratón inalámbrico. Detecta tirones, polling rate, jitter y saltos de entrada en tu navegador.',
    },
    pt: {
      title: 'Teste de perda de pacotes do mouse sem fio: Stutter e Polling Rate | FixedAim',
      description:
        'Teste gratuito online de perda de pacotes para mouse sem fio. Verifique travamentos, polling rate, jitter e falhas de entrada no navegador.',
    },
    de: {
      title: 'Funkmaus-Paketverlust-Test: Ruckler & Polling Rate prüfen | FixedAim',
      description:
        'Kostenloser Online-Test für Paketverlust bei kabellosen Mäusen. Prüfe Maus-Ruckler, Polling Rate, Jitter und Eingabelücken direkt im Browser.',
    },
    fr: {
      title: 'Test de perte de paquets souris sans fil : Stutter et Polling Rate | FixedAim',
      description:
        'Test en ligne gratuit de perte de paquets pour souris sans fil. Vérifiez les saccades, le polling rate, le jitter et les coupures dans votre navigateur.',
    },
    ja: {
      title: 'ワイヤレスマウス パケットロステスト：カクつき・ポーリングレート診断 | FixedAim',
      description:
        '無料のオンラインワイヤレスマウス・パケットロステスト。ブラウザ上でカクつき、ポーリングレート、ジッター、入力抜けを測定して改善方法を確認できます。',
    },
    id: {
      title: 'Tes Packet Loss Mouse Wireless: Cek Stutter & Polling Rate | FixedAim',
      description:
        'Tes packet loss mouse wireless online gratis. Cek stutter, polling rate, jitter, dan jeda input langsung di browser beserta cara memperbaikinya.',
    },
    ru: {
      title: 'Тест потери пакетов беспроводной мыши: статтеры и Polling Rate | FixedAim',
      description:
        'Бесплатный онлайн-тест потери пакетов беспроводной мыши. Проверьте статтеры, частоту опроса, джиттер и пропуски ввода прямо в браузере.',
    },
    ar: {
      title: 'اختبار فقدان حزم الماوس اللاسلكي: فحص التقطيع ومعدل Polling Rate | FixedAim',
      description:
        'اختبار مجاني عبر الإنترنت لفقدان حزم الماوس اللاسلكي. افحص التقطيع ومعدل Polling Rate والاهتزاز وفجوات الإدخال مباشرة في المتصفح مع طرق الإصلاح.',
    },
    ko: {
      title: '무선 마우스 패킷 손실 테스트: 끊김 및 폴링 레이트 확인 | FixedAim',
      description:
        '무료 온라인 무선 마우스 패킷 손실 테스트. 브라우저에서 마우스 끊김, 폴링 레이트, 지터 및 입력 누락을 측정하고 해결 방법을 확인하세요.',
    },
    it: {
      title: 'Test perdita pacchetti mouse wireless: Stutter e Polling Rate | FixedAim',
      description:
        'Test online gratuito di perdita pacchetti per mouse wireless. Controlla stutter, polling rate, jitter e ritardi di input direttamente nel browser.',
    },
    tr: {
      title: 'Kablosuz Fare Paket Kaybı Testi: Takılma ve Polling Rate | FixedAim',
      description:
        'Ücretsiz çevrimiçi kablosuz fare paket kaybı testi. Tarayıcınızda fare takılması, polling rate, jitter ve giriş boşluklarını test edin ve çözümünü öğrenin.',
    },
    zh: {
      title: '无线鼠标丢包测试：检测卡顿与回报率 (Polling Rate) | FixedAim',
      description:
        '免费在线无线鼠标丢包测试。直接在浏览器中检测鼠标卡顿、回报率 (Hz)、抖动和输入断触，并了解如何快速修复连接问题。',
    },
    hi: {
      title: 'वायरलेस माउस पैकेट लॉस टेस्ट: स्टटर और Polling Rate जांचें | FixedAim',
      description:
        'मुफ़्त ऑनलाइन वायरलेस माउस पैकेट लॉस टेस्ट। अपने ब्राउज़र में माउस स्टटर, Polling Rate, जिटर और इनपुट गैप की जांच करें और उन्हें ठीक करना सीखें।',
    },
  },
  'keyboard-packet-loss': {
    en: {
      title: 'Wireless Keyboard Packet Loss Test: Missed Keys & Double Typing | FixedAim',
      description:
        'Free online wireless keyboard test for missed keystrokes, double typing, stuck keys and key rollover. No download needed.',
    },
    es: {
      title: 'Prueba de pérdida de paquetes del teclado inalámbrico: teclas perdidas | FixedAim',
      description:
        'Prueba gratuita online para teclado inalámbrico: detecta pulsaciones perdidas, doble escritura, teclas atascadas y key rollover sin descargas.',
    },
    pt: {
      title: 'Teste de perda de pacotes do teclado sem fio: teclas falhando | FixedAim',
      description:
        'Teste gratuito online para teclado sem fio: detecte teclas perdidas, digitação dupla, teclas presas e key rollover direto no navegador.',
    },
    de: {
      title: 'Kabellose Tastatur Paketverlust-Test: Verpasste Tasten & Doppelklicks | FixedAim',
      description:
        'Kostenloser Online-Test für kabellose Tastaturen: erkenne verpasste Tastenanschläge, Doppeltippen, klemmende Tasten und Key Rollover im Browser.',
    },
    fr: {
      title: 'Test de perte de paquets clavier sans fil : touches manquées | FixedAim',
      description:
        'Test en ligne gratuit pour clavier sans fil : détectez les frappes manquées, la double frappe, les touches bloquées et le key rollover sans téléchargement.',
    },
    ja: {
      title: 'ワイヤレスキーボード パケットロステスト：入力抜け・チャタリング診断 | FixedAim',
      description:
        '無料のオンラインワイヤレスキーボードテスト。キー入力抜け、チャタリング（二重入力）、キーの張り付き、ロールオーバーをブラウザで確認できます。',
    },
    id: {
      title: 'Tes Packet Loss Keyboard Wireless: Tombol Terlewat & Double Typing | FixedAim',
      description:
        'Tes keyboard wireless online gratis untuk mendeteksi tombol terlewat, double typing, tombol macet, dan key rollover tanpa perlu unduhan.',
    },
    ru: {
      title: 'Тест потери пакетов беспроводной клавиатуры: пропуски и двойные нажатия | FixedAim',
      description:
        'Бесплатный онлайн-тест беспроводной клавиатуры на пропущенные нажатия, двойной ввод, залипающие клавиши и key rollover без скачивания.',
    },
    ar: {
      title: 'اختبار فقدان حزم الكيبورد اللاسلكي: المفاتيح المفقودة والكتابة المزدوجة | FixedAim',
      description:
        'اختبار مجاني عبر الإنترنت للوحة المفاتيح اللاسلكية لاكتشاف الضغطات المفقودة والكتابة المزدوجة والمفاتيح العالقة و key rollover بدون تحميل.',
    },
    ko: {
      title: '무선 키보드 패킷 손실 테스트: 키 누락 및 중복 입력 확인 | FixedAim',
      description:
        '무료 온라인 무선 키보드 테스트. 키 입력 누락, 중복 입력(채터링), 키 걸림 및 키 롤오버를 다운로드 없이 브라우저에서 바로 확인하세요.',
    },
    it: {
      title: 'Test perdita pacchetti tastiera wireless: tasti persi e doppia digitazione | FixedAim',
      description:
        'Test online gratuito per tastiera wireless per rilevare tasti persi, doppia digitazione, tasti bloccati e key rollover direttamente nel browser.',
    },
    tr: {
      title: 'Kablosuz Klavye Paket Kaybı Testi: Eksik Tuşlar ve Çift Yazma | FixedAim',
      description:
        'Eksik tuş vuruşları, çift yazma, takılı tuşlar ve key rollover için ücretsiz çevrimiçi kablosuz klavye testi. İndirme gerekmez.',
    },
    zh: {
      title: '无线键盘丢包测试：漏键与双击检测 | FixedAim',
      description:
        '免费在线无线键盘测试，直接在浏览器中检测漏键、双击连击、卡键和全键无冲 (NKRO)，无需下载安装任何软件。',
    },
    hi: {
      title: 'वायरलेस कीबोर्ड पैकेट लॉस टेस्ट: छूटी कुंजियाँ और डबल टाइपिंग | FixedAim',
      description:
        'छूटी हुई कुंजियों, डबल टाइपिंग, अटकी हुई कुंजियों और key rollover के लिए मुफ़्त ऑनलाइन वायरलेस कीबोर्ड टेस्ट। कोई डाउनलोड नहीं।',
    },
  },
};
