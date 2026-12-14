'use strict';
const FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSc3_VLrCbSNAV0RtIOHN-ixf-ETmNg_Tu8T0DYoa43ecmJRCw/viewform';
const translations = {
  "ja": {
    "q1": "友だちづくり？ それとも恋愛？",
    "a1": "今回の出会いで求めるつながりを、フォームで「友情」か「恋愛」から一つ選んでください。同じ希望を持つ方をご紹介します。その後どんな関係になるかは、お二人次第です。",
    "q2": "創作の経験は必要ですか？",
    "a2": "必要ありません。初心者も、経験のある方も歓迎です。好奇心と、一緒に何かを試してみたい気持ちを持ってきてください。",
    "q3": "お金はかかりますか？",
    "a3": "参加費は無料です。材料費・交通費・施設利用料などがかかる場合は、お二人の予算に合うよう事前に相談してください。",
    "q4": "どこで、いつ会いますか？",
    "a4": "東京・トロント・バルセロナで、同じ都市の方をご紹介します。双方が紹介を受け入れた後、お二人で日時を決めます。初回は公共の場所で会いましょう。共通の言語を考慮しておつなぎします。",
    "q5": "申し込んだ後はどうなりますか？",
    "a5": "回答を確認し、合いそうなお相手が見つかった場合にメールでご連絡します。小さな実験のため、ご紹介や返信時期をお約束することはできません。紹介を辞退することもできます。",
    "q6": "個人情報や作品は公開されますか？",
    "a6": "回答は運営者が確認し、公開プロフィールにはしません。連絡先は、お二人とも同意した場合にのみ共有します。展示・撮影・体験談の公開は、それぞれ事前に別途ご本人の同意をいただきます。参加は18歳以上の方が対象です。",
    "headline": "いつもと違う、<em>出会いを。</em>",
    "intro": "誰かと出会って。一緒につくって。世界に届けよう。",
    "apply": "申し込む",
    "detailsNav": "詳細",
    "homeNav": "ホーム",
    "skip": "本文へ",
    "welcome": "東京・トロント・バルセロナ · 参加無料 · 初心者歓迎 · 18歳以上",
    "deadline": "第1回の申し込み締め切り：2027年3月1日",
    "waitlist": "ほかの地域にお住まいですか？ 同じフォームで「Other」を選び、都市名をご記入ください。今後の開催地のウェイティングリストに登録されます。",
    "invitation": "誰かを知るきっかけが、一緒に何かをつくることだったら。",
    "invitationBody": "詩を書いたり、写真を撮ったり、ちょっと不思議な短編映画をつくったり。Lilies Clubは、二人をつなぐ創作デートの実験です。友情が芽生えるかもしれない。恋が始まるかもしれない。ただ、いい午後になるだけでも。アーティストを名乗る必要はありません。好奇心があれば、それで十分。",
    "process": "あなたのことを少し教えてください。興味や希望、共通の言語を考えながら、私たちが一組ずつご紹介します。双方が紹介を受け入れたら、公共の場所で会う日時を決めて、一緒に何かをつくってみましょう。",
    "exhibition": "よければ、一緒につくったものを私たちに送ってください。2027年夏、東京とトロントで、寄せられた作品の中から選んだものを展示する計画です。作品の応募は任意で、展示前には制作者お二人の同意を確認します。",
    "joinTitle": "新しい出会いを、ここから。",
    "joinNote": "東京・トロント・バルセロナ · 18歳以上 · 参加無料",
    "practical": "参加にあたって",
    "footer": "出会いと創作の、小さな実験。2027年。",
    "formNote": "申し込みフォームは英語です。ブラウザの翻訳機能をご利用いただけます。回答はお好きな言語でどうぞ。"
  },
  "es": {
    "headline": "Una <em>cita</em> diferente.",
    "intro": "Conoce a alguien. Cread algo juntos. Mostradlo al mundo.",
    "apply": "Inscríbete",
    "detailsNav": "Detalles",
    "homeNav": "Inicio",
    "skip": "Ir al contenido",
    "welcome": "Tokio · Toronto · Barcelona · Participación gratuita · No hace falta experiencia · 18+",
    "deadline": "Primera ronda: inscríbete hasta el 1 de marzo de 2027.",
    "waitlist": "¿Vives en otro lugar? Elige «Other» en el mismo formulario e indica tu ciudad para apuntarte a la lista de espera para futuras ciudades.",
    "invitation": "¿Y si conocer a alguien empezara por crear algo juntos?",
    "invitationBody": "Un poema. Una fotografía. Un cortometraje un poco extraño. Lilies Club reúne a dos personas para una cita creativa. Puede ser el comienzo de una amistad, de un romance o, simplemente, una buena tarde. No hace falta considerarse artista. Basta con tener curiosidad.",
    "process": "Cuéntanos un poco sobre ti. Buscamos a alguien compatible contigo: revisamos personalmente cada solicitud, teniendo en cuenta intereses, preferencias e idiomas en común. Si las dos personas aceptáis la presentación, acordad cuándo quedar en un lugar público y cread algo juntos.",
    "exhibition": "Si os apetece, podéis enviarnos lo que hayáis creado juntos. Tenemos previsto organizar exposiciones de obras seleccionadas en Tokio y Toronto para el verano de 2027. Enviar una obra es opcional, y pediremos permiso a ambas personas antes de exponerla.",
    "joinTitle": "Todo empieza con una presentación.",
    "joinNote": "Tokio · Toronto · Barcelona · 18+ · Participación gratuita",
    "practical": "Algunos detalles prácticos",
    "footer": "Un experimento independiente para conocerse y crear. 2027.",
    "formNote": "El formulario está en inglés. Puedes traducirlo con tu navegador y responder en el idioma que prefieras.",
    "q1": "¿Amistad o algo romántico?",
    "a1": "Elige una opción en el formulario según lo que busques en esta presentación: amistad o algo romántico. Te presentaremos a alguien que busque el mismo tipo de conexión. Lo que surja después depende de las dos personas.",
    "q2": "¿Tengo que ser artista?",
    "a2": "No. Tanto principiantes como personas con experiencia son bienvenidas. Trae curiosidad y ganas de probar algo juntos.",
    "q3": "¿Tiene algún coste?",
    "a3": "La participación es gratuita. Elegid una actividad que se ajuste a ambos presupuestos y acordad antes cualquier gasto de materiales, transporte o espacios.",
    "q4": "¿Dónde y cuándo quedamos?",
    "a4": "Las presentaciones son entre personas de Tokio, Toronto o Barcelona que estén en la misma ciudad. Tras aceptar la presentación, acordáis la fecha. El primer encuentro debe ser en un lugar público. Tenemos en cuenta los idiomas compartidos.",
    "q5": "¿Qué pasa después de inscribirme?",
    "a5": "Revisaremos tus respuestas y te escribiremos si encontramos a alguien con quien podrías encajar. Somos un pequeño experimento, así que no podemos garantizar una presentación ni una fecha de respuesta. Puedes rechazar una presentación.",
    "q6": "¿Qué ocurre con mi privacidad?",
    "a6": "La solicitud es para el equipo organizador; no es un perfil público. Solo compartimos los datos de contacto cuando ambas personas aceptan. Para exponer, grabar o compartir tu historia, pediremos permiso por separado en cada caso. Para participar debes tener 18 años o más."
  },
  "ca": {
    "headline": "Una <em>cita</em> diferent.",
    "intro": "Coneix algú. Creeu alguna cosa junts. Mostreu-la al món.",
    "apply": "Inscriu-t’hi",
    "detailsNav": "Detalls",
    "homeNav": "Inici",
    "skip": "Ves al contingut",
    "welcome": "Tòquio · Toronto · Barcelona · Participació gratuïta · No cal experiència · 18+",
    "deadline": "Primera ronda: inscriu-t’hi fins a l’1 de març de 2027.",
    "waitlist": "Vius en un altre lloc? Tria «Other» al mateix formulari i indica la teva ciutat per apuntar-te a la llista d’espera per a futures ciutats.",
    "invitation": "I si conèixer algú comencés per crear alguna cosa junts?",
    "invitationBody": "Un poema. Una fotografia. Un curtmetratge una mica estrany. Lilies Club reuneix dues persones per a una cita creativa. Pot ser el començament d’una amistat, d’una història d’amor o, simplement, una bona tarda. No cal considerar-se artista. N’hi ha prou amb tenir curiositat.",
    "process": "Explica’ns una mica qui ets. Busquem algú compatible amb tu: revisem personalment cada sol·licitud, tenint en compte interessos, preferències i llengües en comú. Si totes dues persones accepteu la presentació, acordeu quan quedar en un lloc públic i creeu alguna cosa junts.",
    "exhibition": "Si us ve de gust, ens podeu enviar el que creeu junts. Tenim previst organitzar exposicions d’obres seleccionades a Tòquio i Toronto per a l’estiu del 2027. Enviar una obra és opcional, i demanarem permís a totes dues persones abans d’exposar-la.",
    "joinTitle": "Tot comença amb una presentació.",
    "joinNote": "Tòquio · Toronto · Barcelona · 18+ · Participació gratuïta",
    "practical": "Alguns detalls pràctics",
    "footer": "Un experiment independent per conèixer-se i crear. 2027.",
    "formNote": "El formulari és en anglès. El pots traduir amb el navegador i respondre en la llengua que prefereixis.",
    "q1": "Amistat o alguna cosa romàntica?",
    "a1": "Tria una opció al formulari segons el que busquis en aquesta presentació: amistat o alguna cosa romàntica. Et presentarem algú que busqui el mateix tipus de connexió. El que sorgeixi després depèn de totes dues persones.",
    "q2": "Cal ser artista?",
    "a2": "No. Tant principiants com persones amb experiència són benvingudes. Porta curiositat i ganes de provar alguna cosa junts.",
    "q3": "Té algun cost?",
    "a3": "La participació és gratuïta. Trieu una activitat que s’ajusti a tots dos pressupostos i acordeu abans qualsevol despesa de materials, transport o espais.",
    "q4": "On i quan ens trobarem?",
    "a4": "Les presentacions són entre persones de Tòquio, Toronto o Barcelona que siguin a la mateixa ciutat. Després d’acceptar la presentació, acordeu la data. La primera trobada ha de ser en un lloc públic. Tenim en compte les llengües compartides.",
    "q5": "Què passa després d’inscriure’m?",
    "a5": "Revisarem les teves respostes i t’escriurem si trobem algú amb qui podries encaixar. Som un petit experiment, de manera que no podem garantir una presentació ni una data de resposta. Pots rebutjar una presentació.",
    "q6": "Què passa amb la meva privacitat?",
    "a6": "La sol·licitud és per a l’equip organitzador; no és un perfil públic. Només compartim les dades de contacte quan totes dues persones hi estan d’acord. Per exposar, gravar o compartir la teva història, demanarem permís per separat en cada cas. Per participar has de tenir 18 anys o més."
  }
};
translations.ja.applicationNote = '第1回の申し込み締め切り：2027年3月1日。2027年夏に展示を計画中。';
translations.es.applicationNote = 'Primera ronda: inscríbete hasta el 1 de marzo de 2027. Exposiciones previstas para el verano de 2027.';
translations.ca.applicationNote = 'Primera ronda: inscriu-t’hi fins a l’1 de març de 2027. Exposicions previstes per a l’estiu del 2027.';
const accessibleLabels = {
  "en": {
    "home": "Lilies Club home",
    "nav": "Main navigation",
    "about": "About Lilies Club",
    "photo": "Two hands holding flowering branches against a dark background"
  },
  "ja": {
    "home": "Lilies Club ホーム",
    "nav": "メインナビゲーション",
    "about": "Lilies Clubについて",
    "photo": "暗い背景の前で、花の咲いた枝を持つ二つの手"
  },
  "es": {
    "home": "Inicio de Lilies Club",
    "nav": "Navegación principal",
    "about": "Sobre Lilies Club",
    "photo": "Dos manos sostienen ramas en flor sobre un fondo oscuro"
  },
  "ca": {
    "home": "Inici de Lilies Club",
    "nav": "Navegació principal",
    "about": "Sobre Lilies Club",
    "photo": "Dues mans sostenen branques florides sobre un fons fosc"
  }
};
const elements = [...document.querySelectorAll('[data-i]')];
const en = Object.fromEntries(elements.map(el => [el.dataset.i, el.innerHTML]));
function setLanguage(language) {
 const lang = ['en','ja','es','ca'].includes(language) ? language : 'en';
 const copy = lang === 'en' ? en : translations[lang];
 document.documentElement.lang = lang;
 const labels = accessibleLabels[lang];
 document.querySelectorAll('.wordmark').forEach(el => el.setAttribute('aria-label', labels.home));
 document.querySelector('nav')?.setAttribute('aria-label', labels.nav);
 document.querySelector('.story')?.setAttribute('aria-label', labels.about);
 document.querySelector('.opening-image img')?.setAttribute('alt', labels.photo);
 elements.forEach(el => { el.innerHTML = copy[el.dataset.i] || en[el.dataset.i]; });
 document.querySelectorAll('[data-lang]').forEach(button => button.setAttribute('aria-pressed',String(button.dataset.lang === lang)));
 document.querySelectorAll('.apply').forEach(link => { link.href = FORM_URL; });
 document.querySelectorAll('[data-page]').forEach(link => { link.href = link.dataset.page + '?lang=' + lang; });
 const details = document.body.classList.contains('details-page');
 document.title = details ? ({en:'Details',ja:'詳細',es:'Detalles',ca:'Detalls'}[lang] + ' — Lilies Club') : 'Lilies Club — ' + ({en:'A different kind of date',ja:'いつもと違う出会い',es:'Una cita diferente',ca:'Una cita diferent'}[lang]);
 try { localStorage.setItem('lilies-language',lang); const url = new URL(location.href); url.searchParams.set('lang',lang); history.replaceState(null,'',url); } catch (_) {}
}
document.querySelectorAll('[data-lang]').forEach(button => button.addEventListener('click',() => setLanguage(button.dataset.lang)));
let saved; try { saved = localStorage.getItem('lilies-language'); } catch (_) {}
setLanguage(new URLSearchParams(location.search).get('lang') || saved || 'en');
