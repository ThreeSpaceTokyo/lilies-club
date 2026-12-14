'use strict';
const FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSc3_VLrCbSNAV0RtIOHN-ixf-ETmNg_Tu8T0DYoa43ecmJRCw/viewform';
const translations = {
  "ja": {
    "q1": "恋愛のため？ 友人としても参加できますか？",
    "a1": "どちらも歓迎です。希望をフォームで教えてください。ご紹介の際はその希望を尊重します。恋愛に発展することを求めるものではありません。",
    "q2": "創作の経験は必要ですか？",
    "a2": "必要ありません。初心者も、経験のある方も歓迎です。好奇心と、一緒に何かを試してみたい気持ちを持ってきてください。",
    "q3": "お金はかかりますか？",
    "a3": "参加費は無料です。材料費・交通費・施設利用料などがかかる場合は、お二人の予算に合うよう事前に相談してください。",
    "q4": "どこで、いつ会いますか？",
    "a4": "東京・トロント・バルセロナで、同じ都市の方をご紹介します。双方が紹介を受け入れた後、お二人で日時を決めます。初回は公共の場所で会いましょう。共通の言語を考慮しておつなぎします。",
    "q5": "申し込んだ後はどうなりますか？",
    "a5": "回答を確認し、合いそうなお相手が見つかった場合にメールでご連絡します。小さな実験のため、ご紹介や返信時期をお約束することはできません。紹介を辞退することもできます。",
    "q6": "個人情報や作品は公開されますか？",
    "a6": "回答は運営者が確認し、公開プロフィールにはしません。連絡先の共有は双方の同意後に行います。展示・撮影・体験談の公開は、それぞれ別途許可を確認します。参加は18歳以上の方が対象です。",
    "headline": "いつもと違う、<em>出会いを。</em>",
    "intro": "誰かと出会って。一緒につくって。世界に届けよう。",
    "apply": "申し込む",
    "detailsNav": "詳細",
    "homeNav": "ホーム",
    "skip": "本文へ",
    "welcome": "東京・トロント・バルセロナ · 参加無料 · 初心者歓迎 · 18歳以上",
    "deadline": "第1回の申し込み締め切り：2027年3月1日",

    "waitlist": "ほかの地域にお住まいですか？ 今後の開催に向けたウェイティングリストにご登録ください。",
    "invitation": "誰かを知るきっかけが、一緒に何かをつくることだったら。",
    "invitationBody": "詩を書いたり、写真を撮ったり、ちょっと不思議な短編映画をつくったり。Lilies Clubは、二人をつなぐ創作デートの実験です。友情が芽生えるかもしれない。恋が始まるかもしれない。ただ、いい午後になるだけでも。アーティストを名乗る必要はありません。好奇心があれば、それで十分。",
    "process": "あなたのことを少し教えてください。興味や希望、共通の言語を考えながら、私たちが一組ずつご紹介します。双方が紹介を受け入れたら、公共の場所で会う日時を決めて、一緒に何かをつくってみましょう。",
    "exhibition": "よければ、一緒につくったものを私たちに送ってください。2027年夏、東京とトロントで作品の一部を展示する計画です。作品の応募は任意で、展示前には制作者お二人の同意を確認します。",
    "joinTitle": "新しい出会いを、ここから。",
    "joinNote": "東京・トロント・バルセロナ · 18歳以上 · 参加無料",
    "practical": "参加にあたって",
    "footer": "出会いと創作の、小さな実験。2027年。",
    "back": "ページのはじめへ",
    "formNote": "申し込みフォームは英語です。ブラウザの翻訳機能を使って、ご希望の言語で回答できます。"
  },
  "es": {
    "headline": "Una <em>cita</em> diferente.",
    "intro": "Conoce a alguien. Cread algo juntos. Mostradlo al mundo.",
    "apply": "Inscríbete",
    "detailsNav": "Detalles",
    "homeNav": "Inicio",
    "skip": "Ir al contenido",
    "welcome": "Tokio · Toronto · Barcelona · Participación gratuita · Principiantes bienvenidos · Mayores de 18 años",
    "deadline": "Primera ronda: inscríbete hasta el 1 de marzo de 2027.",

    "waitlist": "¿Vives en otro lugar? Inscríbete en la lista de espera para futuras ciudades.",
    "invitation": "¿Y si conocer a alguien empezara por crear algo juntos?",
    "invitationBody": "Un poema. Una fotografía. Un cortometraje un poco extraño. Lilies Club reúne a dos personas para una cita creativa. Puede ser el comienzo de una amistad, de un romance o, simplemente, una buena tarde. No hace falta considerarse artista. Basta con tener curiosidad.",
    "process": "Cuéntanos un poco sobre ti. Buscamos afinidades personalmente, teniendo en cuenta vuestros intereses, preferencias e idiomas compartidos. Si ambas personas aceptáis la presentación, acordad cuándo encontraros en un lugar público y cread algo juntos.",
    "exhibition": "Si os apetece, podéis enviarnos lo que creéis juntos. Estamos preparando exposiciones de obras seleccionadas en Tokio y Toronto para el verano de 2027. Presentar una obra es opcional, y pediremos permiso a ambas personas antes de exponerla.",
    "joinTitle": "Todo empieza con una presentación.",
    "joinNote": "Tokio · Toronto · Barcelona · Mayores de 18 años · Participación gratuita",
    "practical": "Algunos detalles prácticos",
    "footer": "Un experimento independiente para conocerse y crear. 2027.",
    "back": "Volver al principio",
    "formNote": "El formulario está en inglés. Puedes traducirlo con tu navegador y responder en el idioma que prefieras.",
    "q1": "¿Es para una relación romántica o una amistad?",
    "a1": "Ambas opciones son bienvenidas. Indica a qué tipo de conexión estás abierto y lo tendremos en cuenta. No hay ninguna expectativa de romance.",
    "q2": "¿Tengo que ser artista?",
    "a2": "No. Tanto principiantes como personas con experiencia son bienvenidas. Trae curiosidad y ganas de probar algo juntos.",
    "q3": "¿Tiene algún coste?",
    "a3": "La participación es gratuita. Elegid una actividad que se ajuste a ambos presupuestos y acordad antes cualquier gasto de materiales, transporte o espacios.",
    "q4": "¿Dónde y cuándo nos encontraremos?",
    "a4": "Las presentaciones son entre personas de Tokio, Toronto o Barcelona que estén en la misma ciudad. Tras aceptar la presentación, acordáis la fecha. El primer encuentro debe ser en un lugar público. Tenemos en cuenta los idiomas compartidos.",
    "q5": "¿Qué pasa después de inscribirme?",
    "a5": "Revisaremos tus respuestas y te escribiremos si encontramos una posible conexión. Somos un pequeño experimento, así que no podemos garantizar una presentación ni una fecha de respuesta. Puedes rechazar una presentación.",
    "q6": "¿Qué ocurre con mi privacidad?",
    "a6": "La solicitud es para el equipo organizador, no un perfil público. Solo compartimos los datos de contacto cuando ambas personas aceptan. Exponer, grabar y compartir vuestra historia requieren permisos independientes. La participación es para mayores de 18 años."
  },
  "ca": {
    "headline": "Una <em>cita</em> diferent.",
    "intro": "Coneix algú. Creeu alguna cosa junts. Mostreu-la al món.",
    "apply": "Inscriu-t’hi",
    "detailsNav": "Detalls",
    "homeNav": "Inici",
    "skip": "Ves al contingut",
    "welcome": "Tòquio · Toronto · Barcelona · Participació gratuïta · Principiants benvinguts · Majors de 18 anys",
    "deadline": "Primera ronda: inscriu-t’hi fins a l’1 de març de 2027.",

    "waitlist": "Vius en un altre lloc? Apunta’t a la llista d’espera per a futures ciutats.",
    "invitation": "I si conèixer algú comencés per crear alguna cosa junts?",
    "invitationBody": "Un poema. Una fotografia. Un curtmetratge una mica estrany. Lilies Club reuneix dues persones per a una cita creativa. Pot ser el començament d’una amistat, d’un romanç o, simplement, una bona tarda. No cal considerar-se artista. N’hi ha prou amb tenir curiositat.",
    "process": "Explica’ns una mica qui ets. Busquem afinitats personalment, tenint en compte els vostres interessos, preferències i llengües compartides. Si totes dues persones accepteu la presentació, acordeu quan trobar-vos en un lloc públic i creeu alguna cosa junts.",
    "exhibition": "Si us ve de gust, ens podeu enviar el que creeu junts. Estem preparant exposicions d’obres seleccionades a Tòquio i Toronto per a l’estiu del 2027. Presentar una obra és opcional, i demanarem permís a totes dues persones abans d’exposar-la.",
    "joinTitle": "Tot comença amb una presentació.",
    "joinNote": "Tòquio · Toronto · Barcelona · Majors de 18 anys · Participació gratuïta",
    "practical": "Alguns detalls pràctics",
    "footer": "Un experiment independent per conèixer-se i crear. 2027.",
    "back": "Torna al principi",
    "formNote": "El formulari és en anglès. El pots traduir amb el navegador i respondre en la llengua que prefereixis.",
    "q1": "És per a una relació romàntica o una amistat?",
    "a1": "Totes dues opcions són benvingudes. Indica quin tipus de connexió busques i ho tindrem en compte. No hi ha cap expectativa de romanç.",
    "q2": "Cal ser artista?",
    "a2": "No. Tant principiants com persones amb experiència són benvingudes. Porta curiositat i ganes de provar alguna cosa junts.",
    "q3": "Té algun cost?",
    "a3": "La participació és gratuïta. Trieu una activitat que s’ajusti a tots dos pressupostos i acordeu abans qualsevol despesa de materials, transport o espais.",
    "q4": "On i quan ens trobarem?",
    "a4": "Les presentacions són entre persones de Tòquio, Toronto o Barcelona que siguin a la mateixa ciutat. Després d’acceptar la presentació, acordeu la data. La primera trobada ha de ser en un lloc públic. Tenim en compte les llengües compartides.",
    "q5": "Què passa després d’inscriure’m?",
    "a5": "Revisarem les teves respostes i t’escriurem si trobem una possible connexió. Som un petit experiment, de manera que no podem garantir una presentació ni una data de resposta. Pots rebutjar una presentació.",
    "q6": "Què passa amb la meva privacitat?",
    "a6": "La sol·licitud és per a l’equip organitzador, no un perfil públic. Només compartim les dades de contacte quan totes dues persones hi estan d’acord. Exposar, gravar i compartir la vostra història requereixen permisos independents. La participació és per a majors de 18 anys."
  }
};
translations.ja.applicationNote = '第1回の申し込み締め切り：2027年3月1日。2027年夏に展示を計画中。';
translations.es.applicationNote = 'Primera ronda: inscríbete hasta el 1 de marzo de 2027. Exposiciones previstas para el verano de 2027.';
translations.ca.applicationNote = 'Primera ronda: inscriu-t’hi fins a l’1 de març de 2027. Exposicions previstes per a l’estiu del 2027.';
const elements = [...document.querySelectorAll('[data-i]')];
const en = Object.fromEntries(elements.map(el => [el.dataset.i, el.innerHTML]));
function setLanguage(language) {
 const lang = ['en','ja','es','ca'].includes(language) ? language : 'en';
 const copy = lang === 'en' ? en : translations[lang];
 document.documentElement.lang = lang;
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
