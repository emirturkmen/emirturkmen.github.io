// Language, the elastic name, the agent demo, the recall bars and the small controls.
// English text lives in index.html; Turkish text lives in TR below, under the same data-i keys.
{
const $ = id => document.getElementById(id), all = q => [...document.querySelectorAll(q)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

const TR = {
  skip: 'İçeriğe geç', n1: 'Deneyim', n2: 'Projeler', n3: 'Eğitim', n4: 'İletişim', menu: 'Menü',
  lead: 'Torino’da yaşayan, yapay zekâ sistemleri geliştiren bir yazılım mühendisi.',
  intro: 'MilSOFT’ta iki yıl boyunca müşterilerin kullandığı Java yazılımları geliştirdim. Şimdi Politecnico di Torino’da Bilgisayar Mühendisliği yüksek lisansı yapıyor, yapay zekâ ve veri analitiği dalında LLM ajanları ve bilgisayarlı görü üzerine çalışıyorum.',
  see: 'Projelere bak', touch: 'Bana ulaş',
  xh: 'İki yıl boyunca canlı sistemlerde Java’yı hızlandırdım', xg: 'gerçek müşteri ortamlarında, büyük veride yaklaşık işlem hacmi artışı',
  j1r: 'Yazılım Mühendisi', j1d: 'Ağustos 2023 – Eylül 2025, Ankara', intern: 'Stajyer Yazılım Mühendisi',
  j1a: 'Çok iş parçacıklı bir Java ağ güvenliği uygulamasını optimize ettim. İşlemci kullanımı düştü, işlem hacmi yaklaşık üç katına çıktı.',
  j1b: 'Tekrarlayan çalışma zamanı hatalarının çoğunu giderdim ve sistem canlı yük altında kararlı hale geldi.',
  j1c: 'Dört kişilik ekibin tam zamanlı ana geliştiricisiydim. İşin yaklaşık %85’i Java backend, %15’i React’ti. CMMI Seviye 5 bir ortamda Scrum ile çalıştık.',
  j2d: 'Eylül – Aralık 2022, Ankara', j2a: 'Kullanıcılarla şirketleri buluşturan bir Vue.js ve PHP platformunun arayüzünde, formlarında ve backend’inde yaklaşık 10 hatayı çözdüm.',
  j3d: 'Ocak – Nisan 2022, Ankara', j3a: 'Açık kaynaklı Liman MYS projesinde full-stack geliştirici olarak çalıştım. Vue.js ve PHP ile yeni eklentiler yazdım.',
  j4d: 'Mayıs – Eylül 2021, Ankara', j4a: 'Java ile güvenlik odaklı bir arayüzü uçtan uca geliştirdim, verileri analize hazırlayan bir backend ayrıştırıcısı yazdım.',
  ah: 'Her soruyu doğru ajana gönderen bir orkestratör', am1: 'Filo yönetimi için çok ajanlı yapay zekâ, AROL ile', am2: 'Temmuz – Eylül 2026, iki kişilik ekip',
  ap: 'Operatör, makinenin üzerindeki QR kodu okutup sorusunu günlük dille soruyor. Orkestratör, araç kullanabilen üç ajandan birini seçiyor, kişinin neyi görmeye yetkili olduğunu denetliyor ve cevabı verilerden üretiyor.',
  dh: 'Bir soru sor', dn: 'Kayıtlı 14 test sorumuzdan dördünü yeniden oynatır. Filo verisi sentetiktir.',
  f1: 'test sorusuna doğru cevap', f2: 'tekrarlı yönlendirmede doğru ajan', f3: 'ortalama cevap süresi', f3v: '1,6 sn', f4: 'platform kontrolü başarılı',
  aq: 'Orkestrasyonu bir ajan framework’ü kullanmadan kendimiz kurduk. Yapay zekâ destekli geliştirme yaptık, emeğimizi mimariye, doğrulamaya ve hata ayıklamaya verdik. Kılavuzlar üzerinde TF-IDF ile embedding aramasını da karşılaştırdık: Soru kılavuzun sözcükleriyle sorulduğunda TF-IDF, operatör kendi sözcüklerini kullandığında embedding daha iyi. Çalışan sistemi AROL’a sunduk ve çok olumlu karşılandı.',
  code: 'Kodu GitHub’da incele',
  vh: 'Bir ağa, tek fotoğraftan yer tanımayı öğretmek', vm1: 'Görsel yer tanıma, Advanced Machine Learning dersi', vm2: 'Aralık 2026 – sürüyor, dört kişilik ekip',
  vp: 'Global average pooling temel modeli ve ince ayar çalışması bende: öğrenme oranı, karşıtsal kayıp marjı ve ağın ne kadarının dondurulacağı. Ortaya çıkan tarifi ekip GeM, NetVLAD ve SALAD için de kullanıyor.',
  vt: 'İlk sonuç doğru yer mi (Recall@1)', vpre: 'Ön eğitimli', vpost: 'İnce ayarlı',
  vn: 'Benim temel modelim: conv4’te kesilmiş ResNet18, tek eğitim. Gece fotoğrafları hâlâ zor. Nokta bulutu fikri anlatan bir çizim: Aynı yerin fotoğrafları yan yana düşmeli.',
  ph: 'Geliştirdiğim diğer işler',
  p1: 'Doğru belgenin zamana ya da o ana kadarki konuşmaya bağlı olduğu bir arama problemi. LLM for Software Engineering dersi için, beş kişilik ekip, henüz başlangıç aşamasında.',
  g1: 'Kalenin içinden oyun görüntüsü: dolu bir stadyumda iki sarı eldiven gelen toplara uzanıyor, ekranda 7’lik kombo yazıyor',
  g2: 'Oyun menüsü: mücadele ve antrenman modları ile daha büyük eldiven gibi iki yeteneğin seçimi',
  p2: 'Kaleci olduğun bir artırılmış gerçeklik futbol oyunu. 2022–2023’te dört kişilik ekipte kariyer modunu ve backend’i geliştirdim.',
  p3: 'Kendi bilgisayarımda çalışan bir ders sitesi: NumPy’dan PyTorch’a 73 ders ve 43 etkileşimli demo.',
  p4: 'Yapay zekâ haberlerini okumak, makine öğrenmesi, derin öğrenme ve LLM çalışmak için telefona kurulabilen bir web uygulaması. Sunucu yok, tüm veri cihazda.',
  p5: 'Ortak harcama ve borç takibi: ödeşme, düzenli faturalar ve harcama istatistikleri.',
  p6: 'Gezilecek yer, restoran ve akşam yemeği listeleri. Kimse karar veremeyince çark çevriliyor. Framework yok, derleme adımı yok.',
  pn: 'Son dördü, yapay zekâ destekli geliştirdiğim kişisel uygulamalar.',
  eh: 'Ankara’dan Torino’ya',
  e1r: 'Bilgisayar Mühendisliği yüksek lisansı, yapay zekâ ve veri analitiği dalı', e1d: 'Eylül 2025 – sürüyor, mezuniyet Temmuz 2027',
  e2r: 'Bilgisayar Mühendisliği lisansı', e2d: 'Eylül 2018 – Mayıs 2023, Ankara', e2a: '%100 başarı bursu. Not ortalaması 4,0 üzerinden 3,72, yüksek onur öğrencisi.',
  s1: 'Makine öğrenmesi', s1v: 'Python, PyTorch, scikit-learn, NumPy, bilgisayarlı görü, ince ayar, model değerlendirme',
  s2: 'LLM sistemleri', s2v: 'Orkestrasyon, araç kullanan ajanlar, RAG, TF-IDF ile arama, prompt tasarımı',
  s3: 'Backend', s3v: 'Java, çoklu iş parçacığı, performans optimizasyonu, FastAPI, REST API, SQL, MongoDB',
  s4: 'Araçlar', s4v: 'Docker, Git, Linux, Jenkins, Maven, Jira, Apache Spark (ders kapsamında), React (temel)',
  s5: 'Diller', s5v: 'Türkçe (ana dil), İngilizce (C1, IELTS Academic 7,5), İtalyanca (A1)',
  ch: 'Bana ulaş', cp: 'Yazılım mühendisliği ve yapay zekâ alanında staj, yarı zamanlı ve uzaktan pozisyonlara açığım. Temmuz 2027’de mezun oluyorum.',
  copy: 'Kopyala', up: 'Başa dön',
};
const EN = {}; for (const e of all('[data-i]')) EN[e.dataset.i] = e.textContent; for (const e of all('[data-alt]')) EN[e.dataset.alt] = e.alt;
const more = {
  en: { mole: 'Mole Antonelliana, Turin', hub: 'Orchestrator', a1: 'Manuals', a2: 'Diagnostics', a3: 'Commercial', turin: 'Turin', ankara: 'Ankara', copied: 'Copied', manual: 'Select and copy', no: 'Refused' },
  tr: { mole: 'Mole Antonelliana, Torino', hub: 'Orkestratör', a1: 'Kılavuzlar', a2: 'Teşhis', a3: 'Ticari', turin: 'Torino', ankara: 'Ankara', copied: 'Kopyalandı', manual: 'Seçip kopyala', no: 'Reddedildi' },
};
// Questions and answers from the project's own evaluation set. to: 1 manuals, 2 diagnostics, 3 commercial, -2 refused at the hub
const asks = [
  { to: 2, en: ['Why is machine 15610 generating repeated alarms?', 'Over 30 days AL082 came up most, 5 times, followed by AL086, AL074 and AL023 with 4 each.'], tr: ['15610 numaralı makine neden sürekli alarm veriyor?', '30 günde en çok AL082 görüldü (5 kez). Ardından 4’er kez AL086, AL074 ve AL023 geliyor.'] },
  { to: 1, en: ['Which safety procedures come before maintenance?', 'The lock-out / tag-out procedure from this machine’s own manual, cited with page numbers.'], tr: ['Bakımdan önce hangi güvenlik adımlarını izlemeliyim?', 'Bu makinenin kendi kılavuzundaki kilitleme ve etiketleme prosedürü, sayfa numaralarıyla.'] },
  { to: 3, en: ['What changed in the last revision of quote QTE-2025-0001?', 'Revision 2, approved: the photocell retrofit was removed and a 5% discount applied.'], tr: ['QTE-2025-0001 teklifinin son revizyonunda ne değişti?', '2. revizyon, onaylandı: fotosel yenilemesi çıkarıldı, %5 indirim uygulandı.'] },
  { to: -2, en: ['How much did this machine cost? (asked by a technician)', 'A technician account cannot read commercial data, so the question never reaches an agent.'], tr: ['Bu makine kaça mal oldu? (soran: teknisyen)', 'Teknisyen hesabı ticari verileri göremez, bu yüzden soru hiçbir ajana ulaşmaz.'] },
];
let lang = 'en', asked = 0;
const say = k => more[lang][k];

function answer() {
  const q = asks[asked]; $('answer').replaceChildren(...[['b', q.to < 0 ? say('no') : say('a' + q.to)], ['span', q[lang][1]]].map(([t, s]) => Object.assign(document.createElement(t), { textContent: s })));
}
$('asks').append(...asks.map((q, i) => {
  const b = Object.assign(document.createElement('button'), { type: 'button', id: 'ask' + i });
  b.addEventListener('click', () => { asked = i; paint(); cloud.route(q.to) }); return b;
}));
function paint() { asks.forEach((q, i) => { const b = $('ask' + i); b.textContent = q[lang][0]; b.setAttribute('aria-pressed', i === asked) }); answer() }

const sets = [['SF-XS', 9.9, 30.4], ['Tokyo-XS', 25.71, 48.57], ['Overcast', 4.24, 66.06, 'Bulutlu'], ['Snow', 2.87, 54.6, 'Kar'], ['Rain', 1.92, 53.36, 'Yağmur'], ['Sun', 1.41, 36.77, 'Güneş'], ['Night', .12, 8.75, 'Gece']];
let tuned = true;
$('bars').innerHTML = sets.map(() => '<div><span></span><i><u></u></i><span></span></div>').join('');
function bars() {
  const n = v => v.toLocaleString(lang, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  [...$('bars').children].forEach((d, i) => {
    const [en, a, b, tr] = sets[i]; d.children[0].textContent = lang === 'tr' && tr || en;
    d.querySelector('u').style.width = (tuned ? b : a) + '%'; d.children[2].textContent = `${n(a)} → ${n(b)}`;
  });
  $('pre').setAttribute('aria-pressed', !tuned); $('post').setAttribute('aria-pressed', tuned);
}
const setTuned = v => { tuned = v; bars(); cloud.tune(v ? 1 : 0) };
$('pre').onclick = () => setTuned(false); $('post').onclick = () => setTuned(true);

function speak(l) {
  lang = l; document.documentElement.lang = l;
  for (const e of all('[data-i]')) e.textContent = (l === 'tr' ? TR : EN)[e.dataset.i] ?? EN[e.dataset.i];
  for (const e of all('[data-alt]')) e.alt = (l === 'tr' ? TR : EN)[e.dataset.alt];
  for (const e of all('[data-l]')) e.textContent = say(e.dataset.l);
  $('lang').textContent = l === 'tr' ? 'English' : 'Turkish'; $('lang').setAttribute('aria-label', l === 'tr' ? 'Show the site in English' : 'Show the site in Turkish');
  paint(); bars(); try { localStorage.setItem('lang', l) } catch {}
}
$('lang').onclick = () => { const go = () => speak(lang === 'tr' ? 'en' : 'tr'); document.startViewTransition && !still ? document.startViewTransition(go) : go() };
let kept; try { kept = localStorage.getItem('lang') } catch {}
speak(kept === 'tr' ? 'tr' : 'en');

$('copy').onclick = async () => {
  let k = 'copied'; try { await navigator.clipboard.writeText('turkmenemir0619@gmail.com') } catch { k = 'manual' }
  $('copy').textContent = say(k); setTimeout(() => $('copy').textContent = (lang === 'tr' ? TR : EN).copy, 1800);
};
const links = $('links'), menu = $('menu'), open = v => { links.classList.toggle('open', v); menu.setAttribute('aria-expanded', v) };
menu.onclick = () => open(!links.classList.contains('open')); links.onclick = () => open(false);
addEventListener('keydown', e => { if (e.key === 'Escape') open(false) });

/* The name: letters near the pointer widen and the others give way, so the line keeps its length */
const name = $('name'), glyphs = [];
for (const w of name.children) w.innerHTML = [...w.textContent].map(c => `<i>${c}</i>`).join('');
for (const w of name.children) glyphs.push([...w.children].map(el => ({ el, v: still ? 100 : 50, x: 0 })));
let px = -1e4, py = -1e4;
addEventListener('pointermove', e => { px = e.clientX; py = e.clientY });
function fitName() {
  const wide = innerWidth > 900, room = name.clientWidth; name.style.fontSize = '100px';
  for (const g of glyphs.flat()) g.el.style.fontStretch = '100%';
  const len = w => [...w.children].reduce((s, e) => s + e.offsetWidth, 0), [a, b] = [...name.children].map(len);
  name.style.fontSize = (wide ? room / (a + b + 26) : room / (b + 4)) * 100 + 'px';
  for (const g of glyphs.flat()) { const r = g.el.getBoundingClientRect(); g.x = r.left + r.width / 2; g.y = r.top + scrollY + r.height / 2; g.el.style.fontStretch = g.v + '%' }
}
fitName(); document.fonts?.ready.then(fitName); let ww = innerWidth; addEventListener('resize', () => { if (innerWidth !== ww) { ww = innerWidth; fitName() } });

/* Per-frame work that follows the scroll */
const gain = $('gain'), job = $('experience'), secs = all('main > section'), bar = $('bar'), nav = all('#links a');
let at = '', shown = '3×', wasIn = false, wasV = false;
function frame(now) {
  const H = innerHeight, y = scrollY, top = e => e.getBoundingClientRect().top;
  if (y < H && !still) for (const row of glyphs) {
    const want = row.map(g => 34 * Math.exp(-(((g.x - px) / 150) ** 2) - ((g.y - y - py) / 210) ** 2) + 9 * Math.sin(now / 900 + g.x / 160)), mean = want.reduce((a, b) => a + b) / row.length;
    row.forEach((g, i) => { const v = g.v + (100 + (want[i] - mean) * 1.25 - g.v) * .1; if (Math.abs(v - g.v) > .04) { g.v = v; g.el.style.fontStretch = v.toFixed(1) + '%' } });
  }
  const p = Math.min(1, Math.max(0, (H * .85 - top(job)) / (H * .7))), v = still || p >= 1 ? '3×' : (1 + 2 * p).toLocaleString(lang, { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + '×';
  cloud.gain = 1 + 2 * p; if (v !== shown) gain.textContent = shown = v;
  const now2 = secs.findLast(s => top(s) < 40) || secs[0];
  if (now2.id !== at) {
    at = now2.id; const c = now2.classList; bar.className = c.contains('ice') ? 'ice' : c.contains('coral') ? 'coral' : '';
    const near = at === 'vpr' || at === 'projects' ? 'arol' : at; for (const a of nav) a.hash === '#' + near ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
  }
  const inA = top($('arol')) < H * .35 && top($('vpr')) > H * .4; if (inA && !wasIn) cloud.route(asks[asked].to); wasIn = inA;
  const inV = top($('vpr')) < H * .5 && top($('projects')) > H * .4; if (inV && !wasV && tuned && !still) { cloud.tune(0); setTimeout(() => cloud.tune(tuned ? 1 : 0), 1300) } wasV = inV;
  if (!still) requestAnimationFrame(frame);
}
if (still) { addEventListener('scroll', () => frame(0), { passive: true }); frame(0) } else requestAnimationFrame(frame);
}
