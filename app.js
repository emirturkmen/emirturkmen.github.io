// Language, the picture panel, the agent demo, the recall bars and the small controls.
// English text lives in index.html; Turkish text lives in TR below, under the same data-i keys.
{
const $ = id => document.getElementById(id), all = q => [...document.querySelectorAll(q)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

const TR = {
  skip: 'Projelere geç',
  lead: 'Torino’da yaşayan, yapay zekâ sistemleri geliştiren bir yazılım mühendisiyim.',
  intro: 'MilSOFT’ta iki yıl boyunca müşterilerin kullandığı Java yazılımları geliştirdim. Şimdi Politecnico di Torino’da Bilgisayar Mühendisliği yüksek lisansı yapıyor, yapay zekâ ve veri analitiği dalında LLM ajanları ve bilgisayarlı görü üzerine çalışıyorum.',
  mail: 'E-posta',
  n2: 'Projeler',
  at: 'AROL için çok ajanlı yapay zekâ',
  ad: 'Temmuz – Eylül 2026',
  ap: 'Operatör, makinenin üzerindeki QR kodu okutup sorusunu günlük dille soruyor. Orkestratör, araç kullanabilen üç ajandan birini seçiyor, kişinin neyi görmeye yetkili olduğunu denetliyor ve cevabı verilerden üretiyor.',
  dh: 'Ajanlara bir soru sor',
  dn: 'Kayıtlı 14 test sorumuzdan dördünü yeniden oynatır. Filo verisi sentetiktir.',
  f1: 'test sorusuna doğru cevap',
  f2: 'tekrarlı yönlendirmede doğru ajan',
  f4: 'platform kontrolü başarılı',
  f3: 'ortalama cevap süresi',
  f3v: '1,6 sn',
  aq: 'İki kişilik bir ekiptik ve orkestrasyonu bir ajan framework’ü kullanmadan kendimiz kurduk. Yapay zekâ destekli geliştirme yaptık, emeğimizi mimariye, doğrulamaya ve hata ayıklamaya verdik. Kılavuzlar üzerinde TF-IDF ile embedding aramasını da karşılaştırdık: Soru kılavuzun sözcükleriyle sorulduğunda TF-IDF, operatör kendi sözcüklerini kullandığında embedding daha iyi. Çalışan sistemi AROL’a sunduk ve çok olumlu karşılandı.',
  code: 'Kodu GitHub’da incele',
  vh: 'Görsel yer tanıma',
  vm: 'Aralık 2026 – sürüyor',
  vp: 'Bir ağa, tek fotoğraftan yer tanımayı öğretiyoruz. Dört kişilik ekipte global average pooling temel modeli ve ince ayar çalışması bende: öğrenme oranı, karşıtsal kayıp marjı ve ağın ne kadarının dondurulacağı.',
  vs: 'Sonuçları gör',
  vt: 'İlk sonuç doğru yer mi (Recall@1)',
  vpre: 'Ön eğitimli',
  vpost: 'İnce ayarlı',
  vn: 'Benim temel modelim: conv4’te kesilmiş ResNet18, tek eğitim. Gece fotoğrafları hâlâ zor. Ortaya çıkan tarifi ekip GeM, NetVLAD ve SALAD için de kullanıyor. Görsel, fikri anlatan bir çizim: Aynı yerin fotoğrafları yan yana düşmeli.',
  p2: 'Kaleci olduğun bir artırılmış gerçeklik futbol oyunu. Dört kişilik ekipte kariyer modunu ve backend’i geliştirdim.',
  gs: 'Oyunu gör',
  g1: 'Kalenin içinden oyun görüntüsü: dolu bir stadyumda iki sarı eldiven gelen toplara uzanıyor, ekranda 7’lik kombo yazıyor',
  g2: 'Oyun menüsü: mücadele ve antrenman modları ile daha büyük eldiven gibi iki yeteneğin seçimi',
  now: '2026 – sürüyor',
  p1: 'Doğru belgenin zamana ya da o ana kadarki konuşmaya bağlı olduğu bir arama problemi. LLM for Software Engineering dersi için, Python ve PyTorch ile, beş kişilik ekip, henüz başlangıç aşamasında.',
  n1: 'Deneyim',
  j1d: 'Ağustos 2023 – Eylül 2025',
  j1r: 'Yazılım Mühendisi, Ankara.',
  j1a: 'Çok iş parçacıklı bir Java ağ güvenliği uygulamasını optimize ettim. İşlemci kullanımı düştü, gerçek müşteri ortamlarında büyük veride işlem hacmi yaklaşık üç katına çıktı. Tekrarlayan çalışma zamanı hatalarının çoğunu da giderdim.',
  j1c: 'Dört kişilik ekibin tam zamanlı ana geliştiricisiydim. İşin yaklaşık %85’i Java backend, %15’i React’ti. CMMI Seviye 5 bir ortamda Scrum ile çalıştık.',
  j2d: 'Eylül – Aralık 2022',
  intern: 'Stajyer Yazılım Mühendisi.',
  j2a: 'Kullanıcılarla şirketleri buluşturan bir Vue.js ve PHP platformunun arayüzünde, formlarında ve backend’inde yaklaşık 10 hatayı çözdüm.',
  j3d: 'Ocak – Nisan 2022',
  j3a: 'Açık kaynaklı Liman MYS projesinde full-stack geliştirici olarak çalıştım. Vue.js ve PHP ile yeni eklentiler yazdım.',
  j4d: 'Mayıs – Eylül 2021',
  j4a: 'Java ile güvenlik odaklı bir arayüzü uçtan uca geliştirdim, verileri analize hazırlayan bir backend ayrıştırıcısı yazdım.',
  n3: 'Eğitim',
  e1d: 'Eylül 2025 – Temmuz 2027',
  e1r: 'Bilgisayar Mühendisliği yüksek lisansı, yapay zekâ ve veri analitiği dalı.',
  e2d: 'Eylül 2018 – Mayıs 2023',
  e2a: 'Bilgisayar Mühendisliği lisansı, Ankara. %100 başarı bursu, not ortalaması 4,0 üzerinden 3,72, yüksek onur öğrencisi.',
  sk: 'Yetkinlikler',
  s1: 'Makine öğrenmesi',
  s1v: 'Python, PyTorch, scikit-learn, NumPy, bilgisayarlı görü, ince ayar, model değerlendirme',
  s2: 'LLM sistemleri',
  s2v: 'Orkestrasyon, araç kullanan ajanlar, RAG, TF-IDF ile arama, prompt tasarımı',
  s3: 'Backend',
  s3v: 'Java, çoklu iş parçacığı, performans optimizasyonu, FastAPI, REST API, SQL, MongoDB',
  s4: 'Araçlar',
  s4v: 'Docker, Git, Linux, Jenkins, Maven, Jira, Apache Spark (ders kapsamında), React (temel)',
  s5: 'Diller',
  s5v: 'Türkçe (ana dil), İngilizce (C1, IELTS Academic 7,5), İtalyanca (A1)',
  ch: 'Bana ulaş',
  cp: 'Yazılım mühendisliği ve yapay zekâ alanında staj, yarı zamanlı ve uzaktan pozisyonlara açığım. Temmuz 2027’de mezun oluyorum.',
  copy: 'Kopyala',
};
const EN = {}; for (const e of all('[data-i]')) EN[e.dataset.i] = e.textContent; for (const e of all('[data-alt]')) EN[e.dataset.alt] = e.alt;
const more = {
  en: { hub: 'Orchestrator', a1: 'Manuals', a2: 'Diagnostics', a3: 'Commercial', turin: 'Turin', ankara: 'Ankara', copied: 'Copied', manual: 'Select and copy', no: 'Refused' },
  tr: { hub: 'Orkestratör', a1: 'Kılavuzlar', a2: 'Teşhis', a3: 'Ticari', turin: 'Torino', ankara: 'Ankara', copied: 'Kopyalandı', manual: 'Seçip kopyala', no: 'Reddedildi' },
};
// Questions and answers from the project's own evaluation set. to: 1 manuals, 2 diagnostics, 3 commercial, -2 refused at the hub
const asks = [
  { to: 2, en: ['Why is this machine generating repeated alarms?', 'Over 30 days AL082 came up most, 5 times, followed by AL086, AL074 and AL023 with 4 each.'], tr: ['Bu makine neden sürekli alarm veriyor?', '30 günde en çok AL082 görüldü (5 kez). Ardından 4’er kez AL086, AL074 ve AL023 geliyor.'] },
  { to: 1, en: ['Which safety procedures come before maintenance?', 'The lock-out / tag-out procedure from this machine’s own manual, cited with page numbers.'], tr: ['Bakımdan önce hangi güvenlik adımlarını izlemeliyim?', 'Bu makinenin kendi kılavuzundaki kilitleme ve etiketleme prosedürü, sayfa numaralarıyla.'] },
  { to: 3, en: ['What changed in the last revision of quote QTE-2025-0001?', 'Revision 2, approved: the photocell retrofit was removed and a 5% discount applied.'], tr: ['QTE-2025-0001 teklifinin son revizyonunda ne değişti?', '2. revizyon, onaylandı: fotosel yenilemesi çıkarıldı, %5 indirim uygulandı.'] },
  { to: -2, en: ['How much did this machine cost? (asked by a technician)', 'A technician account cannot read commercial data, so the question never reaches an agent.'], tr: ['Bu makine kaça mal oldu? (soran: teknisyen)', 'Teknisyen hesabı ticari verileri göremez, bu yüzden soru hiçbir ajana ulaşmaz.'] },
];
// What the panel says under each picture: a figure and a line
const caps = {
  tower: { en: ['', 'Mole Antonelliana, Turin'], tr: ['', 'Mole Antonelliana, Torino'] },
  arol: { en: ['14/14', 'test questions answered correctly'], tr: ['14/14', 'test sorusuna doğru cevap'] },
  vpr: { en: ['66%', 'of overcast photos matched to the right place, up from 4%'], tr: ['%66', 'bulutlu fotoğraflarda doğru yer (ince ayarsız %4)'] },
  vpr0: { en: ['4%', 'of overcast photos matched to the right place before fine-tuning'], tr: ['%4', 'bulutlu fotoğraflarda doğru yer, ince ayardan önce'] },
  grip: { en: ['', ''], tr: ['', ''] },
  reteco: { en: ['', 'Documents along a line of time'], tr: ['', 'Zaman çizgisi boyunca belgeler'] },
  exp: { en: ['3×', 'throughput on large data, approximately'], tr: ['3×', 'büyük veride yaklaşık işlem hacmi artışı'] },
  edu: { en: ['', 'From Ankara to Turin'], tr: ['', 'Ankara’dan Torino’ya'] },
  contact: { en: ['', ''], tr: ['', ''] },
};
const shapes = { tower: 0, exp: 1, arol: 2, vpr: 3, reteco: 4, edu: 5, contact: 6 };
let lang = 'en', asked = 0, on = 'tower';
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
function caption() { const [n, t] = caps[on === 'vpr' && !tuned ? 'vpr0' : on][lang]; $('cap').children[0].textContent = n; $('cap').children[1].textContent = t; $('cap').classList.remove('out') }
$('bars').innerHTML = sets.map(() => '<div><span></span><i><u></u></i><span></span></div>').join('');
function bars() {
  const n = v => v.toLocaleString(lang, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  [...$('bars').children].forEach((d, i) => {
    const [en, a, b, tr] = sets[i]; d.children[0].textContent = lang === 'tr' && tr || en;
    d.querySelector('u').style.width = (tuned ? b : a) + '%'; d.children[2].textContent = `${n(a)} → ${n(b)}`;
  });
  $('pre').setAttribute('aria-pressed', !tuned); $('post').setAttribute('aria-pressed', tuned);
}
const setTuned = v => { tuned = v; bars(); caption(); cloud.tune(v ? 1 : 0) };
$('pre').onclick = () => setTuned(false); $('post').onclick = () => setTuned(true);

function speak(l) {
  lang = l; document.documentElement.lang = l;
  for (const e of all('[data-i]')) e.textContent = (l === 'tr' ? TR : EN)[e.dataset.i] ?? EN[e.dataset.i];
  for (const e of all('[data-alt]')) e.alt = (l === 'tr' ? TR : EN)[e.dataset.alt];
  for (const e of all('[data-l]')) e.textContent = say(e.dataset.l);
  $('lang').textContent = l === 'tr' ? 'English' : 'Turkish'; $('lang').setAttribute('aria-label', l === 'tr' ? 'Show the site in English' : 'Show the site in Turkish');
  paint(); bars(); caption(); try { localStorage.setItem('lang', l) } catch {}
}
$('lang').onclick = () => { const go = () => speak(lang === 'tr' ? 'en' : 'tr'); document.startViewTransition && !still ? document.startViewTransition(go) : go() };
let kept; try { kept = localStorage.getItem('lang') } catch {}
speak(kept === 'tr' ? 'tr' : 'en');

$('copy').onclick = async () => {
  let k = 'copied'; try { await navigator.clipboard.writeText('turkmenemir0619@gmail.com') } catch { k = 'manual' }
  $('copy').textContent = say(k); setTimeout(() => $('copy').textContent = (lang === 'tr' ? TR : EN).copy, 1800);
};

/* The panel follows the pointer first, then the reading position */
const frame = $('frame'), rows = all('[data-scene]'), small = matchMedia('(max-width: 860px)');
let over = null, wait = 0;
function turn(key) {
  if (key === on) return; on = key;
  for (const r of rows) r.classList.toggle('on', r.dataset.scene === key);
  frame.classList.toggle('grip', key === 'grip'); if (key in shapes) cloud.show(shapes[key]);
  $('cap').classList.add('out'); clearTimeout(wait); wait = setTimeout(caption, still ? 0 : 260);
  if (key === 'arol') cloud.route(asks[asked].to);
  if (key === 'vpr' && tuned && !still) { cloud.tune(0); setTimeout(() => cloud.tune(tuned ? 1 : 0), 1100) }
}
function follow() {
  const H = innerHeight, y = scrollY;
  if (small.matches) { const full = H * .46, h = Math.max(H * .27, full - Math.max(0, y)); document.body.style.setProperty('--h', h + 'px'); document.body.style.setProperty('--full', full + 'px'); cloud.view = h / full }
  else { cloud.view = 1; document.body.style.removeProperty('--h'); document.body.style.removeProperty('--full') }
  if (over) return turn(over);
  if (y < 40) return turn('tower');
  if (y + H > document.documentElement.scrollHeight - 60) return turn('contact');
  const line = H * (small.matches ? .56 : .42); turn(rows.findLast(r => r.getBoundingClientRect().top < line)?.dataset.scene ?? 'tower');
}
for (const r of rows) {
  r.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { over = r.dataset.scene; follow() } });
  r.addEventListener('pointerleave', () => { over = null; follow() });
}
addEventListener('scroll', follow, { passive: true }); addEventListener('resize', follow); follow();
}
