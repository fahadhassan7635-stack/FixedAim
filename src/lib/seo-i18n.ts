import type { Metadata } from 'next';
import { INDEXED_LANGS, isLangIndexed, NON_DEFAULT_LANGS, withLangPath, type Lang } from './i18n';
import {
  TOOL_EDITORIAL_META,
  TOOL_EDITORIAL_ROUTE_PATHS,
  type ToolAndEditorialRouteKey,
  type RouteMeta,
} from './seo-i18n-tools';

export const SITE_URL = 'https://fixedaim.com';

export const ALL_LANGS: Lang[] = ['en', ...NON_DEFAULT_LANGS];

export const OG_LOCALES: Record<Lang, string> = {
  en: 'en_US',
  es: 'es_ES',
  pt: 'pt_BR',
  de: 'de_DE',
  fr: 'fr_FR',
  ja: 'ja_JP',
  id: 'id_ID',
  ru: 'ru_RU',
  ar: 'ar_SA',
  ko: 'ko_KR',
  it: 'it_IT',
  tr: 'tr_TR',
  zh: 'zh_CN',
  hi: 'hi_IN',
};

export type Phase2RouteKey =
  | 'home'
  | 'keyboard'
  | 'mouse'
  | 'aim'
  | 'games'
  | 'benchmark'
  | 'device';

export type RouteKey = Phase2RouteKey | ToolAndEditorialRouteKey;

export const PHASE2_ROUTE_PATHS: Record<Phase2RouteKey, string> = {
  home: '/',
  keyboard: '/keyboard',
  mouse: '/mouse',
  aim: '/aim',
  games: '/games',
  benchmark: '/benchmark',
  device: '/device',
};

export const ALL_ROUTE_PATHS: Record<RouteKey, string> = {
  ...PHASE2_ROUTE_PATHS,
  ...TOOL_EDITORIAL_ROUTE_PATHS,
};

export const LOCALIZED_META: Record<Phase2RouteKey, Record<Lang, RouteMeta>> = {
  home: {
    en: {
      title: 'FixedAim - Free CPS Test, Aim Trainer & Typing Test',
      description:
        'The ultimate free platform to test clicking speed, typing WPM, reaction time, and aim precision. No signup needed. Play, test, and improve instantly.',
    },
    es: {
      title: 'FixedAim - Test de CPS Gratis, Aim Trainer y Test de Velocidad de Escritura',
      description:
        'La plataforma gratuita definitiva para probar tu CPS, velocidad de escritura WPM, tiempo de reacción y puntería. Sin registro. Juega y mejora al instante.',
    },
    pt: {
      title: 'FixedAim - Teste de CPS Grátis, Aim Trainer e Teste de Digitação Online',
      description:
        'A plataforma gratuita definitiva para testar velocidade de cliques (CPS), digitação WPM, tempo de reação e precisão de mira. Sem cadastro.',
    },
    de: {
      title: 'FixedAim - Kostenloser CPS Test, Aim Trainer & Tippgeschwindigkeitstest',
      description:
        'Die kostenlose Plattform für CPS Test, Typing WPM, Reaktionszeit und Aim-Präzision. Keine Anmeldung nötig. Sofort im Browser testen und verbessern.',
    },
    fr: {
      title: 'FixedAim - Test CPS Gratuit, Aim Trainer et Test de Vitesse de Frappe',
      description:
        'La plateforme gratuite ultime pour tester votre CPS, vitesse de frappe WPM, temps de réaction et précision de visée. Sans inscription.',
    },
    ja: {
      title: 'FixedAim - 無料CPSテスト・エイムトレーナー・タイピング速度テスト',
      description:
        'クリック速度（CPS）、タイピングWPM、反応速度、エイム精度を無料で測定できる究極のブラウザプラットフォーム。登録不要で今すぐプレイ。ハードウェアの応答性をテストし、FPS の筋肉の記憶をトレーニングし、瞬時のリアルタイム分析とダウンロードなしでスコアを世界的な e スポーツ ベンチマークと比較します。',
    },
    id: {
      title: 'FixedAim - Tes CPS Gratis, Aim Trainer & Tes Kecepatan Mengetik Online',
      description:
        'Platform gratis terbaik untuk menguji kecepatan klik (CPS), mengetik WPM, waktu reaksi, dan akurasi aim. Tanpa daftar, langsung main di browser.',
    },
    ru: {
      title: 'FixedAim - Бесплатный CPS Тест, Аим Тренажёр и Тест Скорости Печати',
      description:
        'Бесплатная платформа для проверки скорости кликов (CPS), печати WPM, времени реакции и точности аима. Без регистрации, прямо в браузере.',
    },
    ar: {
      title: 'FixedAim - اختبار CPS مجاني ومدرب التصويب واختبار سرعة الكتابة',
      description:
        'المنصة المجانية الأفضل لاختبار سرعة النقر (CPS)، سرعة الكتابة WPM، وقت رد الفعل، ودقة التصويب. بدون تسجيل، العب وحسّن أداءك فوراً.',
    },
    ko: {
      title: 'FixedAim - 무료 CPS 테스트, 에임 트레이너 & 타자 속도 테스트',
      description:
        '클릭 속도(CPS), 타자 WPM, 반응속도, 에임 정밀도를 무료로 측정하는 최고의 게이밍 플랫폼. 회원가입 없이 브라우저에서 바로 테스트하세요. 점수를 글로벌 e스포츠 벤치마크와 비교하고 모든 브라우저에서 일일 개선 사항을 추적하세요.',
    },
    it: {
      title: 'FixedAim - CPS Test, Aim Trainer gratuiti e test di velocità di digitazione online',
      description:
        'La piattaforma gratuita definitiva per testare la velocità di clic, la digitazione di WPM, il tempo di reazione e la precisione di mira. Non è necessaria alcuna registrazione. Gioca, prova e migliora istantaneamente.',
    },
    tr: {
      title: 'FixedAim - Ücretsiz CPS Test, Aim Trainer ve Çevrimiçi Yazma Hız Testi',
      description:
        'Tıklama hızını, WPM yazmayı, tepki süresini ve nişan alma hassasiyetini test etmek için mükemmel ücretsiz platform. Kayıt olmanıza gerek yok. Anında oynayın, test edin ve geliştirin.',
    },
    zh: {
      title: 'FixedAim - 免费 CPS Test、Aim Trainer 和在线打字速度测试',
      description:
        '用于测试点击速度、输入 WPM、反应时间和瞄准精度的终极免费平台。无需注册。立即玩耍、测试和改进。将您的分数与全球电子竞技基准进行比较，并在任何浏览器中跟踪每日进步。通过实时图表、个人最佳跟踪和零注册，在 PC 或移动设备上运行准确的浏览器诊断。',
    },
    hi: {
      title: 'FixedAim - मुफ़्त CPS Test, Aim Trainer और टाइपिंग स्पीड टेस्ट ऑनलाइन',
      description:
        'क्लिक गति, टाइपिंग WPM, प्रतिक्रिया समय और लक्ष्य परिशुद्धता का परीक्षण करने के लिए अंतिम निःशुल्क प्लेटफ़ॉर्म। किसी साइनअप की आवश्यकता नहीं. खेलें, परीक्षण करें और तुरंत सुधार करें।',
    },
  },

  keyboard: {
    en: {
      title: 'Keyboard Testing Tools - WPM, NKRO & Accuracy | FixedAim',
      description:
        'Test and benchmark your keyboard performance online. Free typing speed tests, N-Key Rollover ghosting detector, spacebar counter, and accuracy drills.',
    },
    es: {
      title: 'Herramientas de Teclado - WPM, NKRO y Precisión | FixedAim',
      description:
        'Prueba y evalúa el rendimiento de tu teclado online. Tests de velocidad WPM, detector N-Key Rollover (NKRO), contador de barra espaciadora y precisión.',
    },
    pt: {
      title: 'Ferramentas de Teclado - WPM, NKRO e Precisão | FixedAim',
      description:
        'Teste e avalie o desempenho do seu teclado online. Testes de digitação WPM, detector N-Key Rollover (NKRO), contador de espaço e treinos de precisão.',
    },
    de: {
      title: 'Tastatur-Test-Tools - WPM, NKRO & Genauigkeit | FixedAim',
      description:
        'Teste deine Tastatur online. Kostenlose WPM-Tipptests, N-Key Rollover (NKRO) Ghosting-Detektor, Leertasten-Zähler und Genauigkeitsübungen.',
    },
    fr: {
      title: 'Outils de Test Clavier - WPM, NKRO & Précision | FixedAim',
      description:
        'Testez les performances de votre clavier en ligne. Tests de frappe WPM gratuits, détecteur N-Key Rollover (NKRO), compteur espace et précision.',
    },
    ja: {
      title: 'キーボードテストツール - WPM・NKRO・正確性測定 | FixedAim',
      description:
        'オンラインでキーボード性能を測定。無料のタイピング速度（WPM）テスト、N-Key Rollover（NKRO）チェッカー、スペースバー連打、正確性ドリル。ソフトウェアをインストールせずに、ミリ秒単位の即時フィードバック、キーごとの精度メトリクス、完全なブラウザベースのハードウェア診断を取得します。',
    },
    id: {
      title: 'Alat Tes Keyboard - WPM, NKRO & Akurasi | FixedAim',
      description:
        'Uji performa keyboard Anda secara online. Tes kecepatan mengetik WPM gratis, detektor N-Key Rollover (NKRO), penghitung spasi, dan latihan akurasi.',
    },
    ru: {
      title: 'Инструменты для Клавиатуры - WPM, NKRO и Точность | FixedAim',
      description:
        'Тестируйте клавиатуру онлайн: бесплатный тест скорости печати WPM, проверка N-Key Rollover (NKRO), счётчик пробела и тренажёры точности.',
    },
    ar: {
      title: 'أدوات اختبار لوحة المفاتيح - WPM و NKRO والدقة | FixedAim',
      description:
        'اختبر أداء لوحة المفاتيح أونلاين. اختبارات سرعة الكتابة WPM مجاناً، كاشف N-Key Rollover (NKRO)، عداد المسافة، وتدريبات الدقة.',
    },
    ko: {
      title: '키보드 테스트 도구 - WPM, NKRO 및 정확도 | FixedAim',
      description:
        '온라인으로 키보드 성능을 테스트하세요. 무료 타자 속도 WPM 테스트, N-Key Rollover(NKRO) 동시입력 감지기, 스페이스바 카운터 및 정확도 훈련. 소프트웨어를 설치하지 않고도 즉각적인 밀리초 피드백, 키별 정확도 지표 및 전체 브라우저 기반 하드웨어 진단을 얻을 수 있습니다.',
    },
    it: {
      title: 'Strumenti di test della tastiera: WPM, NKRO e precisione | FixedAim',
      description:
        'Testa e confronta online le prestazioni della tua tastiera. Test gratuiti di velocità di digitazione, rilevatore di ghosting N-Key Rollover, contatore della barra spaziatrice ed esercizi di precisione.',
    },
    tr: {
      title: 'Klavye Test Araçları - WPM, NKRO ve Doğruluk | FixedAim',
      description:
        'Klavye performansınızı çevrimiçi olarak test edin ve karşılaştırın. Ücretsiz yazma hızı testleri, N-Key Rollover gölgelenme dedektörü, boşluk çubuğu sayacı ve doğruluk tatbikatları.',
    },
    zh: {
      title: '键盘测试工具 - WPM、NKRO 和准确性 | FixedAim',
      description:
        '在线测试和基准测试您的键盘性能。免费打字速度测试、N-Key Rollover重影检测器、空格键计数器和准确性练习。无需安装软件即可获得即时毫秒反馈、每个按键的准确性指标以及基于浏览器的完整硬件诊断。非常适合机械键盘、竞技 FPS 玩家和寻求准确浏览器诊断的快速打字员。',
    },
    hi: {
      title: 'कीबोर्ड परीक्षण उपकरण - WPM, NKRO और सटीकता | FixedAim',
      description:
        'अपने कीबोर्ड के प्रदर्शन का ऑनलाइन परीक्षण और बेंचमार्क करें। नि:शुल्क टाइपिंग गति परीक्षण, एन-की रोलओवर घोस्टिंग डिटेक्टर, स्पेसबार काउंटर और सटीकता अभ्यास।',
    },
  },

  mouse: {
    en: {
      title: 'Mouse Testing Tools - CPS, Scroll & Double-Click | FixedAim',
      description:
        'Test your mouse switch latency, double-click chatter, scroll wheel speed, and clicking speed (CPS). Free browser diagnostics for competitive gamers.',
    },
    es: {
      title: 'Herramientas de Ratón - CPS, Scroll y Doble Clic | FixedAim',
      description:
        'Prueba la latencia de los switches de tu ratón, el doble clic accidental, la velocidad de scroll y tu CPS (Drag Clicking, Jitter Clicking). Gratis.',
    },
    pt: {
      title: 'Ferramentas de Mouse - CPS, Scroll e Duplo Clique | FixedAim',
      description:
        'Teste a latência do switch do mouse, duplo clique acidental, velocidade de scroll e CPS (Drag Clicking, Jitter Clicking). Diagnóstico grátis no navegador.',
    },
    de: {
      title: 'Maus-Test-Tools - CPS, Scroll & Doppelklick | FixedAim',
      description:
        'Teste Maustasten-Latenz, Doppelklick-Chatter, Mausrad-Geschwindigkeit und Klickgeschwindigkeit (CPS, Drag Clicking, Jitter Clicking) kostenlos im Browser.',
    },
    fr: {
      title: 'Outils de Test Souris - CPS, Molette & Double-Clic | FixedAim',
      description:
        'Testez la latence des switchs de souris, le double-clic, la vitesse de molette et votre CPS (Drag Clicking, Jitter Clicking) gratuitement en ligne.',
    },
    ja: {
      title: 'マウステストツール - CPS・スクロール・チャタリング | FixedAim',
      description:
        'マウスのスイッチ遅延、チャタリング（ダブルクリック）、スクロール速度、CPS（Drag Clicking・Jitter Clicking）をブラウザで無料診断。リアルタイムのクリック テレメトリ、一貫性グラフ、e スポーツ グレードのハードウェア診断をブラウザで即座に表示します。',
    },
    id: {
      title: 'Alat Tes Mouse - CPS, Scroll & Double-Click | FixedAim',
      description:
        'Uji latensi switch mouse, double-click chatter, kecepatan scroll wheel, dan kecepatan klik CPS (Drag Clicking, Jitter Clicking) gratis di browser.',
    },
    ru: {
      title: 'Инструменты для Мыши - CPS, Скролл и Дабл-Клик | FixedAim',
      description:
        'Проверьте задержку переключателей мыши, дабл-клик, скорость колеса прокрутки и скорость кликов CPS (Drag Clicking, Jitter Clicking) бесплатно.',
    },
    ar: {
      title: 'أدوات اختبار الفأرة - CPS والتمرير والنقر المزدوج | FixedAim',
      description:
        'اختبر استجابة أزرار الفأرة، النقر المزدوج، سرعة عجلة التمرير، وسرعة النقر CPS (Drag Clicking و Jitter Clicking) مجاناً عبر المتصفح.',
    },
    ko: {
      title: '마우스 테스트 도구 - CPS, 스크롤 & 더블클릭 | FixedAim',
      description:
        '마우스 스위치 지연 시간, 더블클릭 채터링, 스크롤 휠 속도 및 클릭 속도(CPS, Drag Clicking, Jitter Clicking)를 브라우저에서 무료로 진단하세요. 다운로드가 필요 없는 즉각적인 실시간 마우스 원격 측정.',
    },
    it: {
      title: 'Strumenti di test del mouse: CPS, scorri e fai doppio clic | FixedAim',
      description:
        'Metti alla prova la latenza del cambio del mouse, la vibrazione del doppio clic, la velocità della rotella di scorrimento e la velocità del clic (CPS). Diagnostica del browser gratuita per i giocatori competitivi.',
    },
    tr: {
      title: 'Fare Test Araçları - CPS, Kaydırma ve Çift Tıklama | FixedAim',
      description:
        'Fare anahtarı gecikmenizi, çift tıklama sesini, kaydırma tekerleği hızınızı ve tıklama hızınızı (CPS) test edin. Rekabetçi oyuncular için ücretsiz tarayıcı teşhisi.',
    },
    zh: {
      title: '鼠标测试工具 - CPS、滚动和双击 | FixedAim',
      description:
        '测试鼠标切换延迟、双击颤动、滚轮速度和单击速度 (CPS)。为竞技游戏玩家提供免费浏览器诊断。通过实时遥测图表、即时个人最佳跟踪和零下载来分析开关反跳时序、轮询稳定性和点击一致性。测量毫秒响应，及早检测硬件故障，并免费在线测试您的游戏鼠标性能。',
    },
    hi: {
      title: 'माउस परीक्षण उपकरण - CPS, स्क्रॉल करें और डबल-क्लिक करें | FixedAim',
      description:
        'अपने माउस स्विच विलंबता का परीक्षण करें, डबल-क्लिक चैटर, स्क्रॉल व्हील स्पीड और क्लिकिंग स्पीड (CPS) का परीक्षण करें। प्रतिस्पर्धी गेमर्स के लिए निःशुल्क ब्राउज़र डायग्नोस्टिक्स।',
    },
  },

  aim: {
    en: {
      title: 'Aim & Reaction Tools - Free Reflex Trainers | FixedAim',
      description:
        'Improve your flicking, tracking, and reaction times with free browser aim trainers. Benchmark your FPS reflexes and motor precision with zero download.',
    },
    es: {
      title: 'Herramientas de Puntería y Reacción - Entrenadores Gratis | FixedAim',
      description:
        'Mejora tu flicking, tracking y tiempo de reacción con entrenadores de puntería 2D y 3D gratuitos. Mide tus reflejos FPS sin descargas.',
    },
    pt: {
      title: 'Ferramentas de Mira e Reação - Treinadores Grátis | FixedAim',
      description:
        'Melhore seu flicking, tracking e tempo de reação com treinadores de mira 2D e 3D gratuitos no navegador. Avalie seus reflexos de FPS sem baixar nada.',
    },
    de: {
      title: 'Aim- & Reaktionstools - Kostenlose Reflex-Trainer | FixedAim',
      description:
        'Verbessere Flicking, Tracking und Reaktionszeit mit kostenlosen 2D- und 3D-Aim-Trainern im Browser. Teste deine FPS-Reflexe ohne Download.',
    },
    fr: {
      title: 'Outils de Visée et Réaction - Entraîneurs Gratuits | FixedAim',
      description:
        'Améliorez votre flicking, tracking et temps de réaction avec nos entraîneurs de visée 2D et 3D gratuits. Testez vos réflexes FPS sans téléchargement.',
    },
    ja: {
      title: 'エイム＆反応速度ツール - 無料反射神経トレーナー | FixedAim',
      description:
        'ブラウザで遊べる無料の2D・3Dエイムトレーナーでフリック、トラッキング、反応速度を鍛えよう。ダウンロード不要でFPSの反射神経を測定。カスタマイズ可能なターゲット、ミリ秒単位の高精度トラッキング、インスタント セッション分析により、信頼性の高い FPS マッスル メモリーを構築します。',
    },
    id: {
      title: 'Alat Aim & Reaksi - Pelatih Refleks Gratis | FixedAim',
      description:
        'Tingkatkan flicking, tracking, dan waktu reaksi Anda dengan pelatih aim 2D & 3D gratis di browser. Uji refleks FPS Anda tanpa download.',
    },
    ru: {
      title: 'Аим и Реакция - Бесплатные Тренажёры Рефлексов | FixedAim',
      description:
        'Улучшайте флики, трекинг и время реакции с бесплатными 2D и 3D аим-тренажёрами в браузере. Проверьте свои FPS-рефлексы без скачивания.',
    },
    ar: {
      title: 'أدوات التصويب ورد الفعل - مدربو ردود الفعل مجاناً | FixedAim',
      description:
        'حسّن سرعة التصويب والتتبع ووقت رد الفعل مع مدربي التصويب 2D و 3D المجانيين في المتصفح. اختبر ردود أفعالك لألعاب FPS بدون تحميل.',
    },
    ko: {
      title: '에임 및 반응속도 도구 - 무료 반사신경 트레이너 | FixedAim',
      description:
        '무료 브라우저 2D 및 3D 에임 트레이너로 플릭, 트래킹 및 반응속도를 향상시키세요. 다운로드 없이 FPS 반사신경과 정밀도를 측정할 수 있습니다. 사용자 정의 가능한 목표, 밀리초 단위의 정밀 추적 및 즉각적인 세션 분석을 통해 안정적인 FPS 머슬 메모리를 구축하세요.',
    },
    it: {
      title: 'Strumenti di mira e reazione - Istruttori di riflessi gratuiti | FixedAim',
      description:
        'Migliora i tempi di scorrimento, tracciamento e reazione con i trainer gratuiti per la mira del browser. Confronta i tuoi riflessi FPS e la precisione motoria con zero download.',
    },
    tr: {
      title: 'Nişan Alma ve Tepki Araçları - Ücretsiz Refleks Eğitmenleri | FixedAim',
      description:
        'Ücretsiz tarayıcı hedefleme eğitmenleriyle kaydırma, takip ve tepki sürelerinizi iyileştirin. Sıfır indirmeyle FPS reflekslerinizi ve motor hassasiyetinizi karşılaştırın.',
    },
    zh: {
      title: '瞄准和反应工具 - 免费反射训练器 | FixedAim',
      description:
        '使用免费的浏览器瞄准训练器提高您的滑动、跟踪和反应时间。通过零下载对您的 FPS 反应和运动精度进行基准测试。通过可定制的目标、毫秒级精确跟踪和即时会话分析来构建可靠的 FPS 肌肉记忆。优化灵敏度，比较反应百分位数，并在浏览器中每天练习，无需下载。',
    },
    hi: {
      title: 'उद्देश्य एवं प्रतिक्रिया उपकरण - निःशुल्क रिफ्लेक्स प्रशिक्षक | FixedAim',
      description:
        'मुफ़्त ब्राउज़र उद्देश्य प्रशिक्षकों के साथ अपने फ़्लिकिंग, ट्रैकिंग और प्रतिक्रिया समय में सुधार करें। शून्य डाउनलोड के साथ अपनी FPS सजगता और मोटर परिशुद्धता को बेंचमार्क करें।',
    },
  },

  games: {
    en: {
      title: 'Free Browser Skill Games - Arcade Reflex Tests | FixedAim',
      description:
        'Play free browser arcade and reflex skill games on FixedAim. Challenge your spatial awareness, multi-target defense, and focus with zero signup needed.',
    },
    es: {
      title: 'Juegos Arcade de Habilidad Gratis en el Navegador | FixedAim',
      description:
        'Juega gratis a juegos arcade de reflejos y habilidad en FixedAim. Desafía tu percepción espacial, defensa multiobjetivo y concentración sin registro.',
    },
    pt: {
      title: 'Jogos Arcade de Habilidade Grátis no Navegador | FixedAim',
      description:
        'Jogue jogos arcade gratuitos de reflexo e habilidade no FixedAim. Desafie sua percepção espacial, defesa multi-alvo e foco sem cadastro.',
    },
    de: {
      title: 'Kostenlose Browser-Skill-Games - Arcade Reflex-Tests | FixedAim',
      description:
        'Spiele kostenlose Arcade- und Reflex-Spiele direkt im Browser auf FixedAim. Trainiere Raumwahrnehmung, Multitasking und Fokus ohne Anmeldung.',
    },
    fr: {
      title: 'Jeux d’Adresse Gratuits par Navigateur - Tests Arcade | FixedAim',
      description:
        'Jouez gratuitement aux jeux arcade d’adresse et de réflexes sur FixedAim. Travaillez votre perception spatiale et votre concentration sans inscription.',
    },
    ja: {
      title: '無料ブラウザスキルゲーム - アーケード反射神経テスト | FixedAim',
      description:
        '登録不要で遊べるFixedAimの無料アーケード＆反射神経ゲーム。空間認識力、マルチターゲット防衛、集中力とAPMを楽しく鍛えよう。瞬時のリーダーボードとスムーズなブラウザ ゲームプレイで、反射神経、視覚的集中力、マルチタスクのスピードに挑戦してください。',
    },
    id: {
      title: 'Game Skill Browser Gratis - Tes Refleks Arcade | FixedAim',
      description:
        'Mainkan game arcade refleks dan skill gratis di FixedAim. Tantang kesadaran spasial, pertahanan multi-target, dan fokus Anda tanpa daftar.',
    },
    ru: {
      title: 'Бесплатные Браузерные Игры на Реакцию и Скилл | FixedAim',
      description:
        'Играйте в бесплатные аркадные игры на реакцию и APM в FixedAim. Тренируйте пространственное мышление и концентрацию без регистрации.',
    },
    ar: {
      title: 'ألعاب مهارة مجانية عبر المتصفح - اختبارات أركيد | FixedAim',
      description:
        'العب ألعاب الأركيد وردود الفعل المجانية على FixedAim. تحدَّ إدراكك المكاني وسرعة استجابتك وتركيزك بدون الحاجة للتسجيل. ألعاب مهارات المتصفح السلسة مع تتبع النتائج المباشرة.',
    },
    ko: {
      title: '무료 브라우저 스킬 게임 - 아케이드 반사신경 테스트 | FixedAim',
      description:
        'FixedAim에서 무료 브라우저 아케이드 및 반사신경 게임을 플레이하세요. 회원가입 없이 공간 지각력, 다중 타겟 방어 및 APM을 훈련하세요. 즉각적인 순위표와 원활한 브라우저 게임 플레이를 통해 반사 신경, 시각적 집중력 및 멀티태스킹 속도에 도전해보세요.',
    },
    it: {
      title: 'Giochi di abilità browser gratuiti - Test sui riflessi arcade | FixedAim',
      description:
        'Gioca gratuitamente ai giochi arcade e di abilità riflessiva su browser su FixedAim. Sfida la tua consapevolezza spaziale, la difesa multi-bersaglio e la concentrazione senza bisogno di registrazione.',
    },
    tr: {
      title: 'Ücretsiz Tarayıcı Beceri Oyunları - Arcade Refleks Testleri | FixedAim',
      description:
        'FixedAim\'te ücretsiz tarayıcı atari ve refleks beceri oyunlarını oynayın. Hiçbir kayıt gerektirmeden mekansal farkındalığınıza, çoklu hedef savunmanıza ve odaklanmanıza meydan okuyun.',
    },
    zh: {
      title: '免费浏览器技能游戏 - 街机反应测试 | FixedAim',
      description:
        '在 FixedAim 上玩免费的浏览器街机游戏和反射技能游戏。零注册即可挑战您的空间意识、多目标防御和专注力。通过即时排行榜和流畅的浏览器游戏来挑战您的反应能力、视觉焦点和多任务处理速度。争夺更高的排名，提高反应速度，并在桌面或移动设备上随时享受无延迟的技能训练。',
    },
    hi: {
      title: 'निःशुल्क ब्राउज़र कौशल खेल - आर्केड रिफ्लेक्स टेस्ट | FixedAim',
      description:
        'FixedAim पर निःशुल्क ब्राउज़र आर्केड और रिफ्लेक्स कौशल गेम खेलें। अपनी स्थानिक जागरूकता, बहु-लक्ष्य रक्षा और आवश्यक शून्य साइनअप के साथ फोकस को चुनौती दें।',
    },
  },

  benchmark: {
    en: {
      title: 'Benchmark Hub – Internet Speed Test | FixedAim',
      description:
        'Benchmark your internet connection speed with real-time download, upload, ping, jitter & packet loss tests. Free, no sign-up required — FixedAim.',
    },
    es: {
      title: 'Centro de Benchmark – Test de Velocidad de Internet | FixedAim',
      description:
        'Evalúa la velocidad de tu conexión con pruebas en tiempo real de descarga, subida, ping, jitter y pérdida de paquetes. Gratis y sin registro.',
    },
    pt: {
      title: 'Central de Benchmark – Teste de Velocidade da Internet | FixedAim',
      description:
        'Avalie sua conexão com testes em tempo real de download, upload, ping, jitter e perda de pacotes. Grátis e sem cadastro no FixedAim.',
    },
    de: {
      title: 'Benchmark Hub – Internet-Geschwindigkeitstest | FixedAim',
      description:
        'Teste deine Internetverbindung mit Echtzeit-Messungen für Download, Upload, Ping, Jitter und Paketverlust. Kostenlos und ohne Anmeldung.',
    },
    fr: {
      title: 'Hub Benchmark – Test de Débit Internet | FixedAim',
      description:
        'Évaluez votre connexion internet en temps réel : téléchargement, envoi, ping, gigue (jitter) et perte de paquets. Gratuit et sans inscription.',
    },
    ja: {
      title: 'ベンチマークハブ – インターネット回線速度テスト | FixedAim',
      description:
        'ダウンロード・アップロード速度、Ping遅延、ジッター、パケットロスをリアルタイムで計測。登録不要・無料のFixedAimベンチマーク。ライブメトリクス、安定性グラフ、ゼロダウンロードを使用して、ブラウザベースの正確なハードウェアおよびネットワーク診断を実行します。',
    },
    id: {
      title: 'Pusat Benchmark – Tes Kecepatan Internet | FixedAim',
      description:
        'Uji kecepatan koneksi internet Anda dengan tes download, upload, ping, jitter & packet loss secara real-time. Gratis tanpa daftar.',
    },
    ru: {
      title: 'Центр Бенчмарков – Тест Скорости Интернета | FixedAim',
      description:
        'Проверьте скорость интернета: загрузка, отдача, пинг, джиттер и потеря пакетов в реальном времени. Бесплатно и без регистрации.',
    },
    ar: {
      title: 'مركز قياس الأداء – اختبار سرعة الإنترنت | FixedAim',
      description:
        'قس سرعة اتصالك بالإنترنت مع اختبارات التحميل والرفع والـ Ping والـ Jitter وفقدان الحزم في الوقت الفعلي. مجاني وبدون تسجيل.',
    },
    ko: {
      title: '벤치마크 허브 – 인터넷 속도 테스트 | FixedAim',
      description:
        '실시간 다운로드, 업로드, 핑(Ping), 지터(Jitter) 및 패킷 손실 테스트로 인터넷 연결 속도를 측정하세요. 무료이며 회원가입이 필요 없습니다. 실시간 안정성 지표를 통해 정확한 브라우저 진단을 제공합니다.',
    },
    it: {
      title: 'Hub di riferimento – Test della velocità Internet | FixedAim',
      description:
        'Confronta la velocità della tua connessione Internet con test di download, caricamento, ping, jitter e perdita di pacchetti in tempo reale. Gratuito, nessuna registrazione richiesta: FixedAim.',
    },
    tr: {
      title: 'Karşılaştırma Merkezi – İnternet Hız Testi | FixedAim',
      description:
        'İnternet bağlantı hızınızı gerçek zamanlı indirme, yükleme, ping, titreşim ve paket kaybı testleriyle karşılaştırın. Ücretsiz, kaydolmaya gerek yok — FixedAim.',
    },
    zh: {
      title: 'Benchmark Hub – 互联网速度测试 | FixedAim',
      description:
        '通过实时下载、上传、ping、抖动和丢包测试来衡量您的互联网连接速度。免费，无需注册 - FixedAim。通过实时指标、稳定性图表和零下载运行准确的基于浏览器的硬件和网络诊断。立即免费检测任何台式机、笔记本电脑或移动设备上的瓶颈、坏点或抖动。',
    },
    hi: {
      title: 'बेंचमार्क हब - इंटरनेट स्पीड टेस्ट | FixedAim',
      description:
        'वास्तविक समय डाउनलोड, अपलोड, पिंग, जिटर और पैकेट हानि परीक्षणों के साथ अपने इंटरनेट कनेक्शन की गति को बेंचमार्क करें। नि:शुल्क, कोई साइन-अप आवश्यक नहीं - FixedAim।',
    },
  },

  device: {
    en: {
      title: 'Device Test & Hardware Diagnostics Hub | FixedAim',
      description:
        'Test your PC, monitor, laptop, and smartphone hardware online. Free tests for screen refresh rate (Hz), dead pixels, speakers, mic, mouse, and keyboard.',
    },
    es: {
      title: 'Centro de Diagnóstico de Dispositivos y Hardware | FixedAim',
      description:
        'Prueba el hardware de tu PC, monitor, portátil o móvil online. Tests gratis de tasa de refresco (Hz), píxeles muertos, altavoces, ratón y teclado.',
    },
    pt: {
      title: 'Central de Diagnóstico de Dispositivos e Hardware | FixedAim',
      description:
        'Teste o hardware do seu PC, monitor, notebook e celular online. Testes grátis de taxa de atualização (Hz), dead pixels, alto-falantes, mouse e teclado.',
    },
    de: {
      title: 'Gerätetest & Hardware-Diagnose Hub | FixedAim',
      description:
        'Teste PC-, Monitor-, Laptop- und Smartphone-Hardware online. Kostenlose Tests für Bildwiederholrate (Hz), Pixelfehler, Lautsprecher, Maus & Tastatur.',
    },
    fr: {
      title: 'Hub Diagnostics Matériel & Appareils | FixedAim',
      description:
        'Testez le matériel de votre PC, écran, portable ou smartphone en ligne. Tests gratuits de fréquence (Hz), pixels morts, haut-parleurs, souris et clavier.',
    },
    ja: {
      title: 'デバイステスト＆ハードウェア診断ハブ | FixedAim',
      description:
        'PC、モニター、ノートPC、スマホのハードウェアをオンライン診断。リフレッシュレート（Hz）、ドット抜け、スピーカー、マウス、キーボードを無料テスト。ライブメトリクス、安定性グラフ、ゼロダウンロードを使用して、ブラウザベースの正確なハードウェアおよびネットワーク診断を実行します。',
    },
    id: {
      title: 'Pusat Tes Perangkat & Diagnostik Hardware | FixedAim',
      description:
        'Uji hardware PC, monitor, laptop, dan smartphone Anda secara online. Tes gratis refresh rate (Hz), dead pixel, speaker, mouse, dan keyboard.',
    },
    ru: {
      title: 'Центр Тестирования Устройств и Диагностики | FixedAim',
      description:
        'Проверьте ПК, монитор, ноутбук и смартфон онлайн. Бесплатные тесты герцовки (Hz), битых пикселей, динамиков, мыши и клавиатуры.',
    },
    ar: {
      title: 'مركز فحص الجهاز وتشخيص العتاد | FixedAim',
      description:
        'اختبر عتاد الحاسوب والشاشة واللابتوب والهاتف أونلاين. اختبارات مجانية لمعدل التحديث (Hz)، البكسلات الميتة، السماعات، الفأرة، ولوحة المفاتيح.',
    },
    ko: {
      title: '장치 테스트 및 하드웨어 진단 허브 | FixedAim',
      description:
        'PC, 모니터, 노트북 및 스마트폰 하드웨어를 온라인으로 테스트하세요. 화면 주사율(Hz), 불량 화소, 스피커, 마우스, 키보드 무료 진단. 실시간 지표, 안정성 그래프, 다운로드 제로를 통해 정확한 브라우저 기반 하드웨어 및 네트워크 진단을 실행하세요.',
    },
    it: {
      title: 'Hub di test del dispositivo e diagnostica hardware | FixedAim',
      description:
        'Metti alla prova online l\'hardware del tuo PC, monitor, laptop e smartphone. Test gratuiti per frequenza di aggiornamento dello schermo (Hz), pixel morti, altoparlanti, microfono, mouse e tastiera.',
    },
    tr: {
      title: 'Cihaz Testi ve Donanım Tanılama Merkezi | FixedAim',
      description:
        'PC\'nizi, monitörünüzü, dizüstü bilgisayarınızı ve akıllı telefon donanımınızı çevrimiçi olarak test edin. Ekran yenileme hızı (Hz), ölü pikseller, hoparlörler, mikrofon, fare ve klavye için ücretsiz testler.',
    },
    zh: {
      title: '设备测试和硬件诊断中心| FixedAim',
      description:
        '在线测试您的电脑、显示器、笔记本电脑和智能手机硬件。免费测试屏幕刷新率 (Hz)、坏点、扬声器、麦克风、鼠标和键盘。通过实时指标、稳定性图表和零下载运行准确的基于浏览器的硬件和网络诊断。立即免费检测任何台式机、笔记本电脑或移动设备上的瓶颈、坏点或抖动。',
    },
    hi: {
      title: 'डिवाइस परीक्षण एवं हार्डवेयर डायग्नोस्टिक्स हब | FixedAim',
      description:
        'अपने पीसी, मॉनिटर, लैपटॉप और स्मार्टफोन हार्डवेयर का ऑनलाइन परीक्षण करें। स्क्रीन रिफ्रेश रेट (Hz), डेड पिक्सल, स्पीकर, माइक, माउस और कीबोर्ड के लिए निःशुल्क परीक्षण।',
    },
  },
};

export const ALL_LOCALIZED_META: Record<RouteKey, Record<Lang, RouteMeta>> = {
  ...LOCALIZED_META,
  ...TOOL_EDITORIAL_META,
};

export function buildFullUrl(path: string, lang: Lang): string {
  const localizedPath = withLangPath(path, lang);
  return localizedPath === '/' ? SITE_URL : `${SITE_URL}${localizedPath}`;
}

export function buildHreflangLanguages(path: string): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const l of INDEXED_LANGS) {
    languages[l] = buildFullUrl(path, l);
  }
  languages['x-default'] = buildFullUrl(path, 'en');
  return languages;
}

export function buildLocalizedMetadata(routeKey: RouteKey, lang: Lang): Metadata {
  const path = ALL_ROUTE_PATHS[routeKey];
  const meta = ALL_LOCALIZED_META[routeKey][lang] ?? ALL_LOCALIZED_META[routeKey].en;
  const canonicalUrl = buildFullUrl(path, lang);
  const indexed = isLangIndexed(lang);

  return {
    title: meta.title,
    description: meta.description,
    robots: indexed
      ? {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
          },
        }
      : {
          index: false,
          follow: true,
        },
    alternates: {
      canonical: canonicalUrl,
      ...(indexed ? { languages: buildHreflangLanguages(path) } : {}),
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: canonicalUrl,
      siteName: 'FixedAim',
      images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
      locale: OG_LOCALES[lang],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
      images: ['/og-image.jpg'],
    },
  };
}
