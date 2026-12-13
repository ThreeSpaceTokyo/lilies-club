'use strict';
// Set this to the published Google Form responder URL. Never use the edit URL.
const FORM_URL_EN = 'https://docs.google.com/forms/d/e/1FAIpQLSc3_VLrCbSNAV0RtIOHN-ixf-ETmNg_Tu8T0DYoa43ecmJRCw/viewform';
const ja = {
 cities:'東京・トロント',headline:'いつもと違う、<br><em>出会いを。</em>',intro:'誰かと出会って。<br>一緒につくって。<br>その先は、なりゆきで。',apply:'創作の出会いに申し込む',welcome:'参加無料。初心者も歓迎。',caption:'予想外のことが起こる余白を。',experiment:'出会いと創作の、小さな実験',invitationLabel:'お誘い',invitationTitle:'誰かを知るきっかけが、<br>一緒に何かをつくることだったら。',invitationBody:'詩を書いたり、写真を撮ったり、ちょっと不思議な短編映画をつくったり。Lilies Clubは、二人をつなぐ創作デートの実験です。友情が芽生えるかもしれない。恋が始まるかもしれない。ただ、いい午後になるだけでも。',experience:'アーティストを名乗る必要はありません。好奇心があれば、それで十分。',howLabel:'参加の流れ',howTitle:'二人で、<br>新しい何かを。',step1Title:'あなたのことを、少し。',step1:'参加する都市、希望する出会い、やってみたいことを教えてください。過去の作品の共有は任意です。',step2Title:'私たちが、おつなぎします。',step2:'JiaとEthanが、興味や言語、予定を考えながら、一組ずつご紹介します。会ってみるかどうかは、お二人それぞれが決められます。',step3Title:'会って、つくって、遊んで。',step3:'公共の場所で待ち合わせて、一緒に何かをつくってみましょう。小さく始めても、脱線しても。傑作にする必要はありません。',summer:'2027年夏・展示を計画中',exhibitTitle:'一緒につくったものを、<br>誰かに届ける。',exhibitBody:'Liliesの出会いから生まれた作品の一部を、東京とトロントで展示する計画です。二人が何かを始めたときに生まれる、小さな記録として。',exhibitNote:'作品の応募は任意です。展示前には制作者お二人の同意を確認します。会場・日程は後日お知らせします。',faqTitle:'気になること。',q1:'恋愛のため？ 友人としても参加できますか？',a1:'どちらも歓迎です。希望をフォームで教えてください。ご紹介の際はその希望を尊重します。恋愛に発展することを求めるものではありません。',q2:'創作の経験は必要ですか？',a2:'必要ありません。初心者も、経験のある方も歓迎です。好奇心と、一緒に何かを試してみたい気持ちを持ってきてください。',q3:'お金はかかりますか？',a3:'参加費は無料です。材料費・交通費・施設利用料などがかかる場合は、お二人の予算に合うよう事前に相談してください。',q4:'どこで、いつ会いますか？',a4:'東京またはトロントで、同じ都市の方をご紹介します。双方が紹介を受け入れた後、お二人で日時を決めます。初回は公共の場所で会いましょう。東京では日本語・英語に対応し、共通の言語を考慮しておつなぎします。',q5:'申し込んだ後はどうなりますか？',a5:'回答を確認し、合いそうなお相手が見つかった場合にメールでご連絡します。小さな実験のため、ご紹介や返信時期をお約束することはできません。紹介を辞退することもできます。',q6:'個人情報や作品は公開されますか？',a6:'回答は運営者が確認し、公開プロフィールにはしません。連絡先の共有は双方の同意後に行います。展示・撮影・体験談の公開は、それぞれ別途許可を確認します。参加は18歳以上の方が対象です。',joinLabel:'偶然に、少しだけ場所をあけて',joinTitle:'新しい出会いを、<br><em>ここから。</em>',joinNote:'東京・トロント／18歳以上／参加無料',formPending:'申し込みフォームを準備中です。公開まで少しお待ちください。',footer:'Jia LiuとEthan Coleによる、小さな実験。<br>東京・トロント、2027年。',back:'ページのはじめへ'
};
Object.assign(ja, {
 headline:'いつもと違う、<em>出会いを。</em>',
 intro:'誰かと出会って。一緒につくって。その先は、なりゆきで。',
 welcome:'参加無料。初心者歓迎。18歳以上。',
 invitation:'誰かを知るきっかけが、一緒に何かをつくることだったら。',
 invitationBody:'詩を書いたり、写真を撮ったり、ちょっと不思議な短編映画をつくったり。Lilies Clubは、二人をつなぐ創作デートの実験です。友情が芽生えるかもしれない。恋が始まるかもしれない。ただ、いい午後になるだけでも。アーティストを名乗る必要はありません。好奇心があれば、それで十分。',
 process:'まずは、あなたのことを少し教えてください。参加する都市、希望する出会い、やってみたいこと。JiaとEthanが、興味や言語、予定を考えながら、一組ずつご紹介します。会ってみるかどうかは、お二人それぞれが決められます。',
 making:'そこからは、公共の場所で待ち合わせて、一緒に何かをつくってみましょう。小さく始めても、脱線しても。傑作にする必要はありません。東京では日本語・英語に対応し、共通の言語を考慮しておつなぎします。',
 exhibition:'一緒に過ごした午後から、誰かに届けたいものが生まれるかもしれません。2027年夏、Lilies Clubの出会いから生まれた作品の一部を、東京とトロントで展示する計画です。作品の応募は任意で、展示前には制作者お二人の同意を確認します。会場・日程は後日お知らせします。',
 joinTitle:'新しい出会いを、ここから。',
 practical:'参加にあたって',
 footer:'Jia LiuとEthan Coleによる、小さな実験。東京・トロント、2027年。'
});
Object.assign(ja, {
 apply:'申し込む', detailsNav:'詳細', homeNav:'ホーム', skip:'本文へ',
 welcome:'東京・トロント · 参加無料 · 初心者歓迎 · 18歳以上',
 process:'あなたのことを少し教えてください。JiaとEthanが、興味や言語、予定を考えながら、一組ずつご紹介します。双方が紹介を受け入れたら、公共の場所で会う日時を決めて、一緒に何かをつくってみましょう。',
 exhibition:'よければ、一緒につくったものを私たちに送ってください。2027年夏、東京とトロントで作品の一部を展示する計画です。作品の応募は任意で、展示前には制作者お二人の同意を確認します。'
});
const FORM_URLS = {
 en: FORM_URL_EN,
 ja: 'https://docs.google.com/forms/d/e/1FAIpQLScmOUyPFzupbecTNWj8rKwUH7KhXfP3YpypBmnXW7RUYkB8Hg/viewform?hl=ja'
};
const elements = [...document.querySelectorAll('[data-i]')];
const en = Object.fromEntries(elements.map(el => [el.dataset.i, el.innerHTML]));
function setLanguage(language) {
 const lang = language === 'ja' ? 'ja' : 'en';
 const copy = lang === 'ja' ? ja : en;
 document.documentElement.lang = lang;
 elements.forEach(el => { el.innerHTML = copy[el.dataset.i] || en[el.dataset.i]; });
 document.querySelectorAll('[data-lang]').forEach(button => button.setAttribute('aria-pressed',String(button.dataset.lang === lang)));
 document.querySelectorAll('.apply').forEach(link => { link.href = FORM_URLS[lang]; });
 document.querySelectorAll('[data-page]').forEach(link => { link.href = link.dataset.page + '?lang=' + lang; });
 const details = document.body.classList.contains('details-page');
 document.title = details ? (lang === 'ja' ? '詳細 — Lilies Club' : 'Details — Lilies Club') : (lang === 'ja' ? 'Lilies Club — いつもと違う出会い' : 'Lilies Club — A different kind of date');
 try { localStorage.setItem('lilies-language',lang); const url = new URL(location.href); url.searchParams.set('lang',lang); history.replaceState(null,'',url); } catch (_) {}
}
document.querySelectorAll('[data-lang]').forEach(button => button.addEventListener('click',() => setLanguage(button.dataset.lang)));
let saved; try { saved = localStorage.getItem('lilies-language'); } catch (_) {}
setLanguage(new URLSearchParams(location.search).get('lang') || saved || 'en');
