import type { GuideLocale } from "@/i18n/translations";
import { isolateAmounts } from "@/lib/money";
import type { Situation } from "@/content/guide-slugs";
import { situationsAr } from "./situations/ar";
import { situationsDe } from "./situations/de";
import { situationsEs } from "./situations/es";
import { situationsFr } from "./situations/fr";
import { situationsIt } from "./situations/it";
import { situationsPt } from "./situations/pt";
import { situationsRu } from "./situations/ru";

export type SituationCopy = {
  title: string;
  lead: string;
  stepsTitle: string;
  /** `image` is a screenshot name under public/images/app/<locale>. */
  steps: { image: string; alt: string; title: string; text: string }[];
  factsTitle: string;
  facts: { title: string; text: string }[];
  readTitle: string;
  readText: string;
  faqTitle: string;
  faq: { q: string; a: string }[];
};

const tr = {
  noApp: "Sorun değil, adını yazıp gruba ekle. İsterse sonra bağlantıyla, QR'la ya da 6 haneli kodla katılır ve kendi adını sahiplenir.",
  noMoney: "Hayır. Orti para taşımaz. Ödemeyi bankadan ya da elden kendin yaparsın, sonra uygulamada kaydedersin.",
  offline: "Bir şey olmaz. Orti çevrimdışı da çalışır, harcamanı girmeye devam edersin.",
  payStep: "Orti para taşımaz. Ödemeyi bankadan ya da elden yap, uygulamada kaydet; hesap kapanır.",
  splitAlt: "Orti bölüşüm ekranı: Eşit, Tutar ve Yüzde seçenekleri, kişi başı pay",
  payAlt: "Orti ödeme kaydetme ekranı: Ali'den sana 1.600 lira",
  scanText: "Tutarı yaz ya da fişi tara; tutar, kategori ve tarih kendi dolsun.",
};

const en = {
  noApp: "No problem, add them to the group by name. If they like, they can join later with a link, a QR code or a 6-digit code and claim their own name.",
  noMoney: "No. Orti doesn't move money. You pay by bank or in cash yourself, then record it in the app.",
  offline: "Nothing breaks. Orti works offline too, so you keep adding expenses.",
  payStep: "Orti doesn't move money. Pay by bank or in cash and record it in the app; you're settled up.",
  splitAlt: "Orti's split screen: the Equal, Amount and Percent options and each person's share",
  payAlt: "Orti's record payment screen: $160 from Ali to you",
  scanText: "Type the amount or scan the receipt; the amount, category and date fill themselves in.",
};

export const situationLabels = {
  tr: { crumb: "Sayfa yolu", others: "Diğer durumlar" },
  en: { crumb: "Breadcrumb", others: "Other situations" },
  de: { crumb: "Seitenpfad", others: "Andere Situationen" },
  es: { crumb: "Ruta de navegación", others: "Otras situaciones" },
  fr: { crumb: "Fil d'Ariane", others: "Autres situations" },
  it: { crumb: "Percorso della pagina", others: "Altre situazioni" },
  pt: { crumb: "Caminho da página", others: "Outras situações" },
  ru: { crumb: "Путь по сайту", others: "Другие ситуации" },
  ar: { crumb: "مسار الصفحة", others: "مواقف أخرى" },
} as const satisfies Record<GuideLocale, unknown>;

/** The three situation pages. Turkish is the approved prototype text; English is a rewrite; the other languages are in content/situations. */
export const situationCopy: Record<GuideLocale, Record<Situation, SituationCopy>> = {
  tr: {
    tatil: {
      title: "Tatil biter, hesap kalmasın.",
      lead: "Otel, benzin, market, akşam yemekleri: kim ödediyse girer, Orti böler. Dönüşte kimin kime ne kadar ödeyeceği hazırdır.",
      stepsTitle: "Tatil masrafı bölme, dört adımda",
      steps: [
        { image: "06-invite-preview", alt: "Orti davet ekranı: Ege Tatili grubunda isimlerden birini seçip katılma", title: "Grubu kur, isimleri yaz", text: "Arkadaşların uygulamayı indirmek zorunda değil. Sonra bağlantıyla, QR'la ya da 6 haneli kodla katılır, kendi adını sahiplenir." },
        { image: "04-add-expense", alt: "Orti harcama ekleme ekranı: 2.180 liralık akşam yemeği, dört kişi eşit", title: "Ödeyen harcamayı girer", text: tr.scanText },
        { image: "03-group-detail", alt: "Orti grup ekranı: Ali sana 1.600 lira borçlu", title: "Kim kime borçlu, hep görünür", text: "Her harcamadan sonra hesap güncellenir. Tatilin ortasında bile kimse merak etmez." },
        { image: "03b-group-settled", alt: "Orti grup ekranı: Hesap kapandı", title: "Dönüşte en az ödemeyle kapat", text: "Orti düğümü çözer. Ödemeyi bankadan ya da elden yap, kaydet; hesap kapanır." },
      ],
      factsTitle: "Tatile özel dertler",
      facts: [
        { title: "Yurt dışındaysan", text: "Harcamayı hangi parayla yaptıysan onunla gir. Orti'de 30'dan fazla para birimi var." },
        { title: "Telefon çekmiyorsa", text: "Dağda, teknede, uçakta: internet yokken de harcamanı girersin." },
        { title: "Ortak kasa tutuyorsanız", text: "Herkes baştan bir tutar koyar, küçük harcamalar oradan çıkar. Orti'de grubun ortak kasası var." },
        { title: "Herkes her şeye dahil değilse", text: "Tekne turuna iki kişi mi gitti? Harcamayı yalnızca gidenler arasında böl: eşit, tutarla ya da yüzdeyle." },
      ],
      readTitle: "Yola çıkmadan oku",
      readText: "Beş kısa rehber: hazırlık listesi, karar tabloları ve rakamlı örnekler.",
      faqTitle: "Tatil soruları",
      faq: [
        { q: "Yurt dışında başka parayla harcarsak?", a: "Harcamayı hangi parayla yaptıysan onunla girersin. Orti'de 30'dan fazla para birimi var." },
        { q: "İnternet çekmezse ne olur?", a: tr.offline },
        { q: "Arkadaşım uygulamayı indirmezse?", a: tr.noApp },
        { q: "Orti parayı kendisi mi gönderiyor?", a: tr.noMoney },
      ],
    },
    ev: {
      title: "Ay sonu gelsin, kimse hesap sormasın.",
      lead: "Kira, faturalar, ortak market: kim ödediyse girer, Orti böler. Ay sonunda kimin kime ne kadar ödeyeceği hazırdır.",
      stepsTitle: "Ev masrafı bölüşme, dört adımda",
      steps: [
        { image: "02-groups", alt: "Orti gruplar ekranı: Ege Tatili, Ev Arkadaşları ve Cuma Yemeği grupları", title: "Ev için bir grup kur", text: "Ev arkadaşlarını adlarıyla ekle. İsteyen sonra bağlantıyla, QR'la ya da 6 haneli kodla katılır." },
        { image: "04-add-expense", alt: "Orti harcama ekleme ekranı: tutar, kategori ve bölüşüm", title: "Faturayı ödeyen girer", text: tr.scanText },
        { image: "04b-split", alt: tr.splitAlt, title: "Paylar eşit değilse ayarla", text: "Odalar farklıysa ya da biri o ay evde yoksa Tutar ya da Yüzde ile böl." },
        { image: "07-record-payment", alt: tr.payAlt, title: "Ay sonunda öde, kaydet", text: tr.payStep },
      ],
      factsTitle: "Eve özel dertler",
      facts: [
        { title: "Odalar eşit değilse", text: "Kirayı Tutar ya da Yüzde ile böl; herkes payını baştan bilsin." },
        { title: "Market fişi uzunsa", text: "Fişi tara; tutar, kategori ve tarih kendi dolsun." },
        { title: "Eve biri taşınırsa", text: "Yeni geleni adıyla ekle. Uygulamayı indirmesini beklemene gerek yok; sonra katılıp adını sahiplenir." },
        { title: "Ev tek grubun değilse", text: "Ev, tatil, arkadaşlar: kurduğun ilk 3 grup ücretsiz." },
      ],
      readTitle: "Ev arkadaşınla oku",
      readText: "Beş kısa rehber: fatura, market, kira, taşınma ve depozito.",
      faqTitle: "Ev soruları",
      faq: [
        { q: "Ev arkadaşım uygulamayı indirmezse?", a: tr.noApp },
        { q: "Kirayı eşit bölmek zorunda mıyız?", a: "Zorunda değilsin. Bir harcamayı eşit, tutarla ya da yüzdeyle bölebilirsin." },
        { q: "Kaç harcama, kaç kişi ekleyebilirim?", a: "İstediğin kadar. Ücretsiz tarafta harcama ve kişi sayısı sınırsız." },
        { q: "Orti parayı kendisi mi gönderiyor?", a: tr.noMoney },
      ],
    },
    arkadas: {
      title: "Hesap gelsin, keyif kaçmasın.",
      lead: "Cuma yemeği, ortak hediye, kahveler: kim ödediyse girer, Orti böler. Küçük hesaplar birikmeden kapanır.",
      stepsTitle: "Hesap bölüşme, dört adımda",
      steps: [
        { image: "11-receipt-scan", alt: "Orti harcama ekleme ekranı: Market kategorisi seçili, dört kişi eşit", title: "Hesap gelince fişi tara", text: "Tutar, kategori ve tarih kendi dolsun. İstersen elle yaz." },
        { image: "04b-split", alt: tr.splitAlt, title: "Eşit mi, yediğine göre mi?", text: "Eşit, Tutar ya da Yüzde: masaya hangisi uyuyorsa onu seç." },
        { image: "14-friend-detail", alt: "Orti arkadaş ekranı: Ali'yle üç ortak grup, Ali sana 2.980,50 lira borçlu", title: "Kiminle ne durumdasın, görünür", text: "Bir arkadaşınla ortak gruplarınızdaki bakiye tek ekranda durur." },
        { image: "07-record-payment", alt: tr.payAlt, title: "Ödeyince kaydet", text: tr.payStep },
      ],
      factsTitle: "Arkadaş masasına özel dertler",
      facts: [
        { title: "Herkes aynı şeyi yemediyse", text: "Hesabı Tutar ile böl; pahalı tabak sipariş edene yazılsın." },
        { title: "Hep aynı kişi ödüyorsa", text: "Her ödemeyi gir; kimin önde olduğunu rakam söylesin." },
        { title: "Borcu hatırlatmak zor geliyorsa", text: "Altı tonda hazır hatırlatma mesajı var: Nazik, Samimi, Esprili, Kısa, Kanka, Resmî. Göndermeden önce düzenlersin." },
        { title: "Borçlar düğüm olduysa", text: "Orti gruptaki borçları en az ödemeye indirir, kimin kime göndereceğini söyler." },
      ],
      readTitle: "Masaya oturmadan oku",
      readText: "Beş kısa rehber: hazır mesajlar, karar tabloları ve rakamlı örnekler.",
      faqTitle: "Arkadaş grubu soruları",
      faq: [
        { q: "Arkadaşım uygulamayı indirmezse?", a: tr.noApp },
        { q: "Hesabı eşit bölmek zorunda mıyız?", a: "Zorunda değilsin. Bir harcamayı eşit, tutarla ya da yüzdeyle bölebilirsin." },
        { q: "İnternet çekmezse ne olur?", a: tr.offline },
        { q: "Orti parayı kendisi mi gönderiyor?", a: tr.noMoney },
      ],
    },
  },
  en: {
    tatil: {
      title: "The trip ends. The bill shouldn't hang around.",
      lead: "Hotel, fuel, groceries, dinners: whoever pays adds it, and Orti splits it. By the time you're home, who pays whom, and how much, is ready.",
      stepsTitle: "Split trip expenses in four steps",
      steps: [
        { image: "06-invite-preview", alt: "Orti's invite screen: joining the Lisbon Trip group by picking one of the names", title: "Set up the group, type the names", text: "Your friends don't have to download the app. They can join later with a link, a QR code or a 6-digit code and claim their own name." },
        { image: "04-add-expense", alt: "Orti's add expense screen: amount, category and how it is split", title: "Whoever pays adds the expense", text: en.scanText },
        { image: "03-group-detail", alt: "Orti's group screen: Ali owes you $160", title: "Who owes whom is always in view", text: "The sums update after every expense. Even in the middle of the trip, nobody has to wonder." },
        { image: "03b-group-settled", alt: "Orti's group screen: Settled up", title: "Back home, settle with the fewest payments", text: "Orti untangles the knot. Pay by bank or in cash, record it, and you're settled up." },
      ],
      factsTitle: "Things that come up on trips",
      facts: [
        { title: "If you're abroad", text: "Enter each expense in the currency you paid in. Orti has more than 30 currencies." },
        { title: "If there's no signal", text: "Up a mountain, on a boat, on a plane: you can add expenses with no internet." },
        { title: "If you keep a kitty", text: "Everyone puts in an amount up front, and the small costs come out of it. Orti has a shared kitty for the group." },
        { title: "If not everyone is in on everything", text: "Only two of you took the boat trip? Split that expense between the ones who went: equally, by amount or by percent." },
      ],
      readTitle: "Read before you set off",
      readText: "Five short guides: a prep list, decision tables and worked examples with real numbers.",
      faqTitle: "Trip questions",
      faq: [
        { q: "What if we spend in another currency abroad?", a: "You enter each expense in the currency you paid in. Orti has more than 30 currencies." },
        { q: "What if there's no signal?", a: en.offline },
        { q: "What if my friend doesn't download the app?", a: en.noApp },
        { q: "Does Orti send the money itself?", a: en.noMoney },
      ],
    },
    ev: {
      title: "The month ends, and nobody has to chase anybody.",
      lead: "Rent, bills, shared groceries: whoever pays adds it, and Orti splits it. At the end of the month, who pays whom, and how much, is ready.",
      stepsTitle: "Split rent and bills in four steps",
      steps: [
        { image: "02-groups", alt: "Orti's groups screen: the Lisbon Trip, Flatmates and Friday Dinner groups", title: "Set up a group for the flat", text: "Add your flatmates by name. Anyone who likes can join later with a link, a QR code or a 6-digit code." },
        { image: "04-add-expense", alt: "Orti's add expense screen: amount, category and how it is split", title: "Whoever pays the bill adds it", text: en.scanText },
        { image: "04b-split", alt: en.splitAlt, title: "Adjust when the shares aren't equal", text: "If the rooms are different, or someone is away that month, split by Amount or Percent." },
        { image: "07-record-payment", alt: en.payAlt, title: "Pay at the end of the month, record it", text: en.payStep },
      ],
      factsTitle: "Things that come up at home",
      facts: [
        { title: "If the rooms aren't equal", text: "Split the rent by Amount or Percent, so everyone knows their share from the start." },
        { title: "If the grocery receipt is long", text: "Scan it; the amount, category and date fill themselves in." },
        { title: "If someone moves in", text: "Add the newcomer by name. No need to wait for them to download the app; they can join later and claim their name." },
        { title: "If the flat isn't your only group", text: "Home, trips, friends: the first 3 groups you create are free." },
      ],
      readTitle: "Read it with your flatmate",
      readText: "Five short guides: bills, groceries, rent, moving and the deposit.",
      faqTitle: "Flatmate questions",
      faq: [
        { q: "What if my flatmate doesn't download the app?", a: en.noApp },
        { q: "Do we have to split the rent equally?", a: "You don't. You can split any expense equally, by amount or by percent." },
        { q: "How many expenses and people can I add?", a: "As many as you like. On the free side, expenses and people are unlimited." },
        { q: "Does Orti send the money itself?", a: en.noMoney },
      ],
    },
    arkadas: {
      title: "The bill arrives. The mood stays.",
      lead: "Friday dinner, a group gift, coffees: whoever pays adds it, and Orti splits it. Small debts get settled before they pile up.",
      stepsTitle: "Split the bill in four steps",
      steps: [
        { image: "11-receipt-scan", alt: "Orti's add expense screen: the Groceries category picked, split equally between four people", title: "Scan the receipt when the bill comes", text: "The amount, category and date fill themselves in. Or type them yourself if you prefer." },
        { image: "04b-split", alt: en.splitAlt, title: "Equally, or by what you ate?", text: "Equal, Amount or Percent: pick whichever suits the table." },
        { image: "14-friend-detail", alt: "Orti's friend screen: three shared groups with Ali, and $190.65 owed to you", title: "See where you stand with each friend", text: "Your balance with a friend, across the groups you share, sits on one screen." },
        { image: "07-record-payment", alt: en.payAlt, title: "Record it once it's paid", text: en.payStep },
      ],
      factsTitle: "Things that come up among friends",
      facts: [
        { title: "If not everyone ate the same", text: "Split the bill by Amount, so the pricey dish goes to whoever ordered it." },
        { title: "If the same person always pays", text: "Add every payment, and let the numbers say who is ahead." },
        { title: "If asking feels awkward", text: "There are ready-made reminder messages in six tones, from gentle to formal. You can edit them before you send." },
        { title: "If the debts have turned into a knot", text: "Orti brings the group's debts down to the fewest payments and tells you who sends what to whom." },
      ],
      readTitle: "Read before you sit down",
      readText: "Five short guides: ready-to-send messages, decision tables and worked examples with real numbers.",
      faqTitle: "Friend group questions",
      faq: [
        { q: "What if my friend doesn't download the app?", a: en.noApp },
        { q: "Do we have to split the bill equally?", a: "You don't. You can split any expense equally, by amount or by percent." },
        { q: "What if there's no signal?", a: en.offline },
        { q: "Does Orti send the money itself?", a: en.noMoney },
      ],
    },
  },
  de: situationsDe,
  es: situationsEs,
  fr: situationsFr,
  it: situationsIt,
  pt: situationsPt,
  ru: situationsRu,
  ar: isolateAmounts(situationsAr),
};
