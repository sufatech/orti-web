import type { ToolCopy } from "../tools";

export const toolsTr: ToolCopy = {
  ui: {
    title: "Ücretsiz hesaplama araçları",
    others: "Diğer araçlar",
    note: "Rakamlar örnek; üstüne kendininkini yaz. Hesap tarayıcında yapılır: yazdıkların gönderilmez, kaydedilmez.",
    clear: "Örneği temizle",
    remove: "Çıkar",
    copy: "Sonucu kopyala",
    copied: "Kopyalandı",
    how: "Nasıl hesaplanıyor?",
    faq: "Sorular",
    read: "Devamını oku",
  },
  split: {
    meta: { title: "Ortak harcama hesaplama: kim kime ne kadar öder? · Orti", description: "Ücretsiz online hesap bölüştürme: kim ne ödediyse yaz, kimin kime ne kadar ödeyeceğini gör. Üyelik yok, tarayıcıda çalışır." },
    name: "Ortak harcama hesaplama",
    card: "Birden çok harcama, birden çok kişi: kim kime ne kadar ödeyecek?",
    title: "Ortak harcama hesaplama",
    lead: "Kim ne ödediyse yaz. Araç herkesin payını bulur, kimin kime ne kadar ödeyeceğini söyler. Üyelik gerekmez.",
    f: {
      people: "Kişiler", name: "Ad", person: "{n}. kişi", addPerson: "Kişi ekle",
      expenses: "Harcamalar", what: "Ne için", amount: "Tutar", paidBy: "Ödeyen", sharedBy: "Kimler dahil?", addExpense: "Harcama ekle",
      result: "Kim kime ödeyecek", pay: "{from} → {to}: {amount}", even: "Kimse kimseye borçlu değil.", total: "Toplam", paid: "Ödediği", share: "Payı",
      example: ["Otel", "Market", "Taksi"],
    },
    how: [
      { title: "Her harcama bölünür", text: "Harcama, altında işaretli kişiler arasında eşit bölünür. O sırada orada olmayanın işaretini kaldır; o harcamadan pay almaz." },
      { title: "Ödediğinden payı çıkar", text: "Her kişinin ödediğinden payı çıkarılır. Sonuç artıysa alacaklıdır, eksiyse borçludur." },
      { title: "Az sayıda ödeme", text: "En çok borcu olan en çok alacağı olana öder, sıra böyle ilerler. Ödeme sayısı her zaman kişi sayısından azdır." },
    ],
    faq: [
      { q: "Üye olmam gerekir mi?", a: "Hayır. Araç ücretsizdir, tarayıcıda açılır, bir şey kurman gerekmez." },
      { q: "Liste kaydediliyor mu?", a: "Hayır. Sayfayı kapatınca ya da yenileyince liste silinir. Önce sonucu kopyalayıp gruba gönder." },
      { q: "Alman usulü hesaptan farkı ne?", a: "Alman usulünde herkes kendi payını baştan öder. Burada biri herkes adına ödemiştir; araç sonradan kimin kime ne kadar vereceğini bulur." },
      { q: "Harcamalar devam ediyorsa?", a: "O zaman herkesin ekleyebildiği bir liste daha kolay. Orti uygulamasında ödeyen harcamayı girer, internet yokken de çalışır, kurduğun ilk 3 grup ücretsizdir." },
    ],
  },
  rent: {
    meta: { title: "Kira bölüşme hesaplama: odaya ya da gelire göre · Orti", description: "Kirayı oda büyüklüğüne, kira ve faturaları gelire göre böl. Ortak alanı ve iki kişilik odayı da hesaba katar. Ücretsiz, üyelik yok." },
    name: "Kira bölüşme hesaplama",
    card: "Kirayı oda büyüklüğüne, kira ve faturaları gelire göre böl.",
    title: "Kira bölüşme hesaplama: odaya ya da gelire göre",
    lead: "Odalar mı farklı, maaşlar mı? Kirayı yaz, neye göre böleceğini seç, kimin ne kadar ödeyeceğini gör.",
    f: {
      modes: ["Odaya göre", "Gelire göre"], total: "Aylık kira ve faturalar", rooms: "Odalar", room: "{n}. oda", size: "Büyüklük (m²)", heads: "Kişi", addRoom: "Oda ekle",
      shared: "Kiranın ortak alana düşen kısmı (%)", sharedHint: "Mutfak, salon, banyo: bu kısım kişi sayısına, kalanı oda büyüklüğüne göre bölünür.",
      people: "Kişiler", person: "{n}. kişi", income: "Aylık gelir", addPerson: "Kişi ekle", name: "Ad", roomName: "Ad", result: "Kim ne kadar öder", each: "kişi başı {amount}",
      example: { total: "30000", incomes: ["60000", "40000"] },
    },
    how: [
      { title: "Odaya göre", text: "Ortak alana düşen kısım evdeki kişi sayısına bölünür. Kalanı odalara büyüklüğüne göre dağılır: iki kat büyük oda, bu kısmın iki katını öder." },
      { title: "Bir odada iki kişi", text: "O odanın kişi sayısını 2 yap. Oda payı tek oda payı olarak kalır, ortak alanda ise ikisi de sayılır." },
      { title: "Gelire göre", text: "Herkesin geliri, gelirlerin toplamına bölünür. Toplam gelirin yüzde 60'ını kazanan, kira ve faturaların yüzde 60'ını öder." },
    ],
    faq: [
      { q: "Hangisi daha adil: oda mı, gelir mi?", a: "Ev arkadaşları arasında oda büyüklüğünde anlaşmak daha kolaydır; kimse maaşını söylemek zorunda kalmaz. Çiftler ve maaşları çok farklı yakın arkadaşlar geliri seçebilir. Odalar seçilmeden önce birlikte karar verin." },
      { q: "Kiranın ne kadarı ortak alan sayılır?", a: "Sabit bir kural yok. Yarısı iyi bir başlangıçtır; salon büyük, odalar küçükse oranı artırın." },
      { q: "Faturaları da böyle bölebilir miyiz?", a: "Evet. Toplama ekleyin ya da ayrı hesaplayın: kirayı odaya göre, elektrik, su ve interneti eşit bölmek de bir yoldur." },
      { q: "Kira artınca ne yapacağız?", a: "Yeni kirayı yazmanız yeterli; oranlar aynı kalır, herkesin payı aynı oranda artar." },
    ],
  },
  fuel: {
    meta: { title: "Yakıt masrafı hesaplama ve kişi başı bölme · Orti", description: "Yol masrafını hesapla: mesafe, tüketim ve litre fiyatını yaz, otoyol ücretini ekle, kişi başı ne düştüğünü gör. Ücretsiz, üyelik yok." },
    name: "Yakıt masrafı hesaplama",
    card: "Yolun yakıtı, otoyol ve otoparkı: kişi başı ne düşer?",
    title: "Yakıt masrafı hesaplama ve bölüşme",
    lead: "Mesafeyi, aracın tüketimini ve litre fiyatını yaz. Yolun kaça geldiğini ve kişi başı ne düştüğünü gör.",
    f: {
      units: [{ id: "metric", label: "L/100 km", distance: "Mesafe (km)", consumption: "Tüketim (100 km'de litre)", price: "Yakıtın litre fiyatı", volume: "L", example: ["450", "7", "60"] }],
      unitLabel: "Birim", extras: "Otoyol, köprü, otopark", people: "Arabadaki kişi sayısı, sürücü dahil", round: "Gidiş dönüş (mesafeyi ikiyle çarp)", driver: "Sürücü de pay ödesin",
      result: "Kişi başı", used: "Yakıt", fuelCost: "Yakıt tutarı", total: "Toplam", text: "Yakıt {fuel}, otoyol ve otopark {extras}, toplam {total}. Kişi başı: {each}.",
    },
    how: [
      { title: "Yolun yakıtı", text: "Mesafe, 100 kilometredeki tüketimle çarpılıp 100'e bölünür. Çıkan sayı, yolda yakılan litredir." },
      { title: "Yakıt tutarı ve geçişler", text: "Litre, litre fiyatıyla çarpılır. Üstüne otoyol, köprü ve otopark ücreti eklenir." },
      { title: "Ödeyenlere bölünür", text: "Toplam, arabadakilere eşit bölünür. Sürücüyü muaf tutarsanız yalnızca yolculara bölünür." },
    ],
    faq: [
      { q: "Araç sahibi de yakıt parası öder mi?", a: "Grubun kararı. Aracı yıprandığı için onu muaf tutan da var, herkese eşit bölen de. İlk depodan önce konuşun." },
      { q: "Aracımın tüketimini nereden bulurum?", a: "Çoğu araç ortalama tüketimi yol bilgisayarında gösterir. Ya da depoyu iki kez doldur: ikinci dolumdaki litreyi aradaki kilometreye bölüp 100 ile çarp." },
      { q: "Biri yalnızca gidişte arabadaysa?", a: "Gidişi ve dönüşü ayrı ayrı hesaplayın; her birinde o yolda arabada olan kişi sayısını yazın." },
    ],
  },
};
