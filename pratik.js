/* LernDT hesap pratiği: her seferinde yeni rakamlar */
const rnd = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const sec1 = a => a[Math.floor(Math.random() * a.length)];
const tlp = x => Math.round(x).toLocaleString("tr-TR") + " TL";
const fp = x => x.toLocaleString("tr-TR", {minimumFractionDigits: 2, maximumFractionDigits: 2});
function pKaristir(a) { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }
function seceneklerYap(dogru, yanlislar) { const set = [...new Set([dogru, ...yanlislar])].filter(x => x !== undefined).slice(0, 4); const k = pKaristir(set); return {secenekler: k, dogru: k.indexOf(dogru)}; }
const PRATIKLER = [
 {id: "lot", ad: "Kaç lot almalıyım?", acik: "%1 risk kuralıyla lot hesabı", uret() {
   const kasa = sec1([20000, 50000, 80000, 100000, 150000]), fiyat = rnd(20, 300) + sec1([0, .25, .5, .75]);
   const mesafe = Math.max(.5, Math.round(fiyat * rnd(2, 8) / 100 * 4) / 4), stop = fiyat - mesafe, risk = kasa * .01, lot = Math.floor(risk / mesafe);
   const s = seceneklerYap(String(lot), [String(lot * 10), String(Math.floor(risk / fiyat)), String(Math.floor(kasa / fiyat)), String(Math.max(1, Math.floor(lot / 10)))]);
   return {soru: `Kasan ${tlp(kasa)}. Hisse ${fp(fiyat)} TL, stopun ${fp(stop)} TL. İşlem başına kasanın %1'ini riske atarsan kaç lot alırsın?`, ...s,
     cozum: [`1) Riske atacağın para: ${tlp(kasa)} × %1 = ${tlp(risk)}`, `2) Hisse başına risk: ${fp(fiyat)} − ${fp(stop)} = ${fp(mesafe)} TL`,
             `3) Lot: ${tlp(risk)} ÷ ${fp(mesafe)} = ${lot} lot (aşağı yuvarla)`, `Stop olursan kaybın yaklaşık ${tlp(lot * mesafe)} olur, yani kasanın %1'i.`]};
 }},
 {id: "rr", ad: "Risk / ödül", acik: "Oran ve başabaş için gereken kazanma oranı", uret() {
   const risk = rnd(2, 20) * 100, k = sec1([1, 1.5, 2, 3, 4]), odul = risk * k;
   if (Math.random() < .5) {
     const s = seceneklerYap(`1'e ${String(k).replace(".", ",")}`, ["1'e 1", "1'e 2", "1'e 3", "1'e 4", "2'ye 1", "1'e 1,5"].filter(x => x !== `1'e ${String(k).replace(".", ",")}`).slice(0, 3));
     return {soru: `Stop olursan ${tlp(risk)} kaybedeceksin, hedefe gidersen ${tlp(odul)} kazanacaksın. Risk/ödül oranı ne?`, ...s,
       cozum: [`Ödül ÷ risk = ${tlp(odul)} ÷ ${tlp(risk)} = ${String(k).replace(".", ",")}`, `Yani her 1 TL riske ${String(k).replace(".", ",")} TL ödül: 1'e ${String(k).replace(".", ",")}.`]};
   }
   const oran = Math.round(100 / (1 + k));
   const s = seceneklerYap(`%${oran}`, [`%${Math.round(100 * k / (1 + k))}`, "%50", `%${Math.round(100 / k)}`, "%10"]);
   return {soru: `Risk/ödül 1'e ${String(k).replace(".", ",")}. Maliyetleri saymazsak, zarar etmemek için işlemlerinin en az yüzde kaçı kazanmalı?`, ...s,
     cozum: [`Formül: 1 ÷ (1 + ${String(k).replace(".", ",")})`, `= %${oran}`, `Örnek: 10 işlemde ${Math.ceil(oran / 10)} kazanç × ${String(k).replace(".", ",")} ≈ ${10 - Math.ceil(oran / 10)} kayıp × 1. Maliyetler bu oranı yukarı çeker.`]};
 }},
 {id: "kaldirac", ad: "Kaldıraç", acik: "Kaldıracın kazancı ve kaybı nasıl büyüttüğü", uret() {
   const tem = rnd(2, 20) * 1000, L = sec1([2, 5, 10]), h = sec1([1, 2, 3, 5, 10]), ters = Math.random() < .6;
   const poz = tem * L, sonuc = Math.min(poz * h / 100, ters ? tem : Infinity);
   const s = seceneklerYap(tlp(sonuc), [tlp(tem * h / 100), tlp(poz * h / 100 * 2), tlp(tem * L), tlp(sonuc / 2)]);
   return {soru: `${tlp(tem)} teminatla 1:${L} kaldıraç kullandın. Fiyat ${ters ? "aleyhine" : "lehine"} %${h} gitti. Kaç TL ${ters ? "kaybedersin" : "kazanırsın"}?`, ...s,
     cozum: [`1) Açtığın pozisyon: ${tlp(tem)} × ${L} = ${tlp(poz)}`, `2) %${h} hareket: ${tlp(poz)} × %${h} = ${tlp(poz * h / 100)}`,
             ters && poz * h / 100 >= tem ? `3) Ama kaybın teminatını aşamaz: teminatın tamamı (${tlp(tem)}) gider, pozisyon kapatılır.` : `3) Kaldıraçsız olsaydı sadece ${tlp(tem * h / 100)} olurdu.`]};
 }},
 {id: "maliyet", ad: "Maliyet", acik: "Sık işlemin gizli faturası", uret() {
   const tutar = rnd(1, 10) * 5000, n = sec1([1, 2, 4, 6, 10]), gun = 20, tek = tutar * .0025, top = tek * n * gun;
   const s = seceneklerYap(tlp(top), [tlp(tek), tlp(tek * n), tlp(top * 10), tlp(top / 4)]);
   return {soru: `Her işlemin ${tlp(tutar)}. Bir al-sat turu yaklaşık %0,25 maliyet (komisyon + kayma). Günde ${n} işlem yaparsan ayda (20 gün) kaç TL maliyet ödersin?`, ...s,
     cozum: [`1) Bir işlemin maliyeti: ${tlp(tutar)} × %0,25 = ${tlp(tek)}`, `2) Günde: ${tlp(tek)} × ${n} = ${tlp(tek * n)}`, `3) Ayda: × 20 gün = ${tlp(top)}`,
             "Bu parayı kazanmadan önce peşin ödüyorsun. Sık işlem yapanların sonucunu en çok bozan şey bu."]};
 }},
 {id: "tlhesap", ad: "Yüzdeyi TL'ye çevir", acik: "Fiyat değişimi paranı ne yaptı?", uret() {
   const tutar = rnd(2, 40) * 500, f1 = rnd(20, 200), deg = sec1([-15, -10, -8, -5, -3, 3, 5, 8, 10, 12, 20]), f2 = Math.round(f1 * (1 + deg / 100) * 100) / 100;
   const kz = tutar * (f2 / f1 - 1);
   const s = seceneklerYap((kz >= 0 ? "+" : "−") + tlp(Math.abs(kz)), [(kz >= 0 ? "−" : "+") + tlp(Math.abs(kz)), (kz >= 0 ? "+" : "−") + tlp(Math.abs(f2 - f1)), (kz >= 0 ? "+" : "−") + tlp(Math.abs(kz) * 10)]);
   return {soru: `${tlp(tutar)}'lik hisse aldın. Fiyat ${fp(f1)} TL'den ${fp(f2)} TL'ye ${f2 > f1 ? "çıktı" : "düştü"}. Paran ne kadar değişti?`, ...s,
     cozum: [`1) Kaç lot aldın: ${tlp(tutar)} ÷ ${fp(f1)} ≈ ${fp(tutar / f1)} lot`, `2) Hisse başına değişim: ${fp(f2)} − ${fp(f1)} = ${fp(f2 - f1)} TL`,
             `3) Toplam: ${fp(tutar / f1)} × ${fp(f2 - f1)} ≈ ${(kz >= 0 ? "+" : "−") + tlp(Math.abs(kz))}`]};
 }},
 {id: "mum", ad: "Mum okuma", acik: "Rastgele bir mumu oku", uret() {
   const o = rnd(90, 110), c = o + sec1([-6, -4, -2, 2, 4, 6]), h = Math.max(o, c) + rnd(0, 6), l = Math.min(o, c) - rnd(0, 6);
   const y = v => 20 + (h + 2 - v) / (h - l + 4) * 180, renk = c > o ? "var(--yukari)" : "var(--asagi)";
   const svg = `<svg viewBox="0 0 260 220" style="width:220px;height:auto;display:block;margin:6px 0 12px"><line x1="90" x2="90" y1="${y(h)}" y2="${y(l)}" stroke="${renk}" stroke-width="3"/>
     <rect x="70" y="${y(Math.max(o, c))}" width="40" height="${Math.max(2, Math.abs(y(o) - y(c)))}" fill="${renk}" rx="3"/>
     ${[["En yüksek", h], ["En düşük", l], [c > o ? "Kapanış" : "Açılış", Math.max(o, c)], [c > o ? "Açılış" : "Kapanış", Math.min(o, c)]].map(([a, v]) => `<text x="130" y="${y(v) + 4}" fill="var(--soluk)" font-size="12">${v}</text>`).join("")}</svg>`;
   const tur = sec1(["yon", "yuksek", "dusuk", "fitil"]);
   if (tur === "yon") { const s = seceneklerYap(c > o ? "Yükselen: kapanış açılıştan yüksek" : "Düşen: kapanış açılıştan düşük", ["Yükselen: kapanış açılıştan yüksek", "Düşen: kapanış açılıştan düşük", "Bilinemez"]);
     return {soru: "Bu mum yükselen mi, düşen mi?", svg, ...s, cozum: [`Renk ${c > o ? "yeşil" : "kırmızı"}: ${c > o ? "kapanış (" + c + ") açılıştan (" + o + ") yüksek" : "kapanış (" + c + ") açılıştan (" + o + ") düşük"}.`]}; }
   if (tur === "yuksek") { const s = seceneklerYap(String(h), [String(Math.max(o, c)), String(l), String(Math.min(o, c))]);
     return {soru: "Bu sürede görülen en yüksek fiyat kaç?", svg, ...s, cozum: ["En yüksek fiyat, üst fitilin ucu: " + h + ". Gövdenin üstü değil."]}; }
   if (tur === "dusuk") { const s = seceneklerYap(String(l), [String(Math.min(o, c)), String(h), String(Math.max(o, c))]);
     return {soru: "Bu sürede görülen en düşük fiyat kaç?", svg, ...s, cozum: ["En düşük fiyat, alt fitilin ucu: " + l + "."]}; }
   const ust = h - Math.max(o, c), alt = Math.min(o, c) - l, cevap = ust > alt ? "Üst fitil daha uzun: yukarı gidildi ama satıcılar geri itti" : alt > ust ? "Alt fitil daha uzun: aşağı inildi ama alıcılar geri aldı" : "İki fitil eşit";
   const s = seceneklerYap(cevap, ["Üst fitil daha uzun: yukarı gidildi ama satıcılar geri itti", "Alt fitil daha uzun: aşağı inildi ama alıcılar geri aldı", "İki fitil eşit"]);
   return {soru: "Fitiller ne anlatıyor?", svg, ...s, cozum: [`Üst fitil ${ust}, alt fitil ${alt} birim. Uzun fitil, fiyatın o yöne gidip geri döndüğünü gösterir.`]};
 }},
 {id: "reel", ad: "Reel getiri", acik: "Enflasyondan sonra gerçekte ne kazandın?", uret() {
   const k = sec1([10, 20, 30, 40, 50, 60, 80]), e = sec1([10, 20, 25, 30, 40, 50]), rg = Math.round(((1 + k / 100) / (1 + e / 100) - 1) * 1000) / 10;
   const y = v => (v >= 0 ? "%" : "−%") + Math.abs(v).toLocaleString("tr-TR");
   const s = seceneklerYap(y(rg), [y(k - e), y(k), y(Math.round((k + e) * 10) / 10), y(-rg)]);
   return {soru: `Bir yılda paran %${k} arttı. Aynı yıl enflasyon %${e}. Reel (gerçek) getirin yaklaşık ne?`, ...s,
     cozum: [`Formül: (1 + kazanç) ÷ (1 + enflasyon) − 1`, `= ${(1 + k / 100).toLocaleString("tr-TR")} ÷ ${(1 + e / 100).toLocaleString("tr-TR")} − 1 ≈ ${y(rg)}`,
             rg < 0 ? "Paran arttı ama alım gücün düştü." : "Basitçe çıkarmak (kazanç − enflasyon) yaklaşık sonuç verir ama yüksek oranlarda sapar."]};
 }},
 {id: "fkp", ad: "F/K hesabı", acik: "Piyasa değeri ve kârdan F/K", uret() {
   const kar = rnd(1, 12), fk = sec1([3, 4, 5, 6, 8, 10, 12, 15, 20]), pd = kar * fk;
   const s = seceneklerYap(String(fk), [String(kar), String(pd), String(Math.max(1, fk * 2)), String(Math.max(1, Math.round(fk / 2)))]);
   return {soru: `Şirketin piyasa değeri ${pd} milyar TL, yıllık net kârı ${kar} milyar TL. F/K kaç?`, ...s,
     cozum: [`F/K = piyasa değeri ÷ net kâr`, `= ${pd} ÷ ${kar} = ${fk}`, `Kabaca: bugünkü kârla şirket kendi değerini ${fk} yılda kazanır.`]};
 }},
 {id: "terim", ad: "Terim kartları", acik: "Sözlükten rastgele bir terim", uret() {
   const [t, a] = sec1(SOZLUK), yanlis = pKaristir(SOZLUK.filter(x => x[0] !== t)).slice(0, 3).map(x => x[1]);
   const s = seceneklerYap(a, yanlis);
   return {soru: `"${t}" ne demek?`, ...s, cozum: [`${t}: ${a}`]};
 }},
];
