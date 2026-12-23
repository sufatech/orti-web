import type { GuideLocale } from "@/i18n/translations";
import { contactLocal } from "./contact-local";
import { deleteLocal } from "./delete-local";

/** Copy for the small pages: contact, delete account, and the frame around the legal texts. */

const contact = {
  tr: {
    title: "Bir şey mi takıldı? Yaz.",
    lead: "Soru, hata, fikir, şikâyet: hepsini okuyoruz. Form doldurmak yok, doğrudan e-posta at.",
    reply: "En geç 24 saat içinde yanıtlanır.",
    write: "E-posta yaz",
    topicsTitle: "Sık gelen konular",
    /** `faq` is the index of the home page question the card opens; `page` links to a page instead. */
    topics: [
      { faq: 0, title: "Orti para gönderiyor mu?", text: "Kısa cevap: hayır. Uzunu Sorular'da." },
      { faq: 7, title: "Hesabımı silmek istiyorum", text: "Uygulamadan ya da e-postayla, adım adım." },
      { faq: 6, title: "Verilerim ne oluyor?", text: "Neyi topluyoruz, neyi toplamıyoruz." },
      { faq: 5, title: "Ücretsiz mi, Pro mu?", text: "İlk 3 grubun ücretsiz. Aradaki farka bak." },
    ],
  },
  en: {
    title: "Stuck on something? Write to us.",
    lead: "Questions, bugs, ideas, complaints: we read them all. No form to fill in, just send an email.",
    reply: "We reply within 24 hours at the latest.",
    write: "Write an email",
    topicsTitle: "What people often write about",
    topics: [
      { faq: 0, title: "Does Orti send money?", text: "Short answer: no. The long one is in Questions." },
      { faq: 7, title: "I want to delete my account", text: "From the app or by email, step by step." },
      { faq: 6, title: "What happens to my data?", text: "What we collect, and what we don't." },
      { faq: 5, title: "Free or Pro?", text: "Your first 3 groups are free. See the difference." },
    ],
  },
};

export type ContactCopy = (typeof contact)["tr"];
export const contactCopy: Record<GuideLocale, ContactCopy> = { ...contact, ...contactLocal };

const deletion = {
  tr: {
    title: "Hesabını ve verilerini sil",
    lead: "İki yolu var: uygulamanın içinden ya da e-postayla. Hangisini seçersen seç, silme geri alınamaz.",
    app: {
      title: "Uygulamanın içinden",
      note: "En hızlı yol.",
      /** [before, bold, after] */
      steps: [
        ["Orti'yi aç ve giriş yap."],
        ["Ayarlar ekranına git."],
        ["En alttaki ", "Hesabımı Sil", " seçeneğine dokun."],
        ["Uyarıyı oku, onaylamak için ", "SİL", " yaz."],
      ],
    },
    mail: {
      title: "E-postayla",
      note: "Uygulamaya erişemiyorsan.",
      text: ["Orti'ye kayıtlı e-posta adresinden ", " adresine yaz. Kimliğini doğrulamak için ek bilgi isteyebiliriz. Talebini en geç 30 gün içinde yanıtlarız."],
      button: "Silme talebi e-postası oluştur",
      subject: "Hesap Silme Talebi",
      body: "Merhaba,\n\nOrti hesabımın ve hesabıma bağlı kişisel verilerimin silinmesini talep ediyorum.\n\nNot: Bu e-posta, Orti'ye kayıtlı e-posta adresimden gönderilmiştir.",
    },
    warn: ["Hesap silme geri alınamaz.", " Bekleme ya da geri alma süresi yok."],
    deleted: {
      title: "Silinenler",
      items: ["E-posta adresin, telefon numaran, profil fotoğrafın, kullanıcı adın ve giriş kayıtların", "Yalnızca sana ait kayıtlar ve bu kayıtlara bağlı dosyalar", "Oturumların ve bildirim token'ların"],
    },
    kept: {
      title: "Gruplarda kalanlar",
      text: "Grup ortak bir kayıt defteri; diğer üyelerin bakiyeleri doğru kalsın diye bazı kayıtlar yerinde durur.",
      items: [
        "Gruplardaki harcama, tutar, açıklama, not ve gruba eklediğin fiş görselleri grubun kaydı olarak kalır.",
        "Gruplarda yalnızca görünen adın kalır; e-posta, telefon ya da başka iletişim bilgisi kalmaz.",
        "Bu kayıtlar grup silinene kadar saklanır.",
      ],
      ask: ["Belirli bir fişin ya da adının tümüyle kaldırılmasını ", " üzerinden isteyebilirsin."],
    },
    more: ["Ayrıntılar ", "Gizlilik Politikası'nın 9. bölümünde", "."],
  },
  en: {
    title: "Delete your account and data",
    lead: "There are two ways: inside the app, or by email. Whichever you choose, deletion can't be undone.",
    app: {
      title: "Inside the app",
      note: "The quickest way.",
      steps: [["Open Orti and sign in."], ["Go to Settings."], ["Tap ", "Delete My Account", " at the very bottom."], ["Read the warning, then type ", "DELETE", " to confirm."]],
    },
    mail: {
      title: "By email",
      note: "If you can't get into the app.",
      text: ["From the email address registered with Orti, write to ", ". We may ask for more information to confirm it's you. We answer requests within 30 days at the latest."],
      button: "Start a deletion request email",
      subject: "Account Deletion Request",
      body: "Hello,\n\nI request the deletion of my Orti account and the personal data linked to it.\n\nNote: This email is sent from the email address registered with Orti.",
    },
    warn: ["Deleting your account can't be undone.", " There is no waiting or restore period."],
    deleted: {
      title: "What is deleted",
      items: ["Your email address, phone number, profile photo, username and sign-in records", "Records that belong only to you, and the files attached to them", "Your sessions and notification tokens"],
    },
    kept: {
      title: "What stays in groups",
      text: "A group is a shared record; some entries stay where they are so the other members' balances remain correct.",
      items: [
        "Expenses, amounts, descriptions, notes and the receipt images you added to a group stay as the group's record.",
        "Only your display name stays in groups; no email, phone or other contact details.",
        "These records are kept until the group itself is deleted.",
      ],
      ask: ["You can ask for a specific receipt or your name to be removed completely via ", "."],
    },
    more: ["The details are in ", "section 9 of the Privacy Policy", "."],
  },
};

export type DeleteCopy = (typeof deletion)["tr"];
export const deleteCopy: Record<GuideLocale, DeleteCopy> = { ...deletion, ...deleteLocal };

export const legalCopy = {
  tr: {
    contents: "İçindekiler",
    section: "bolum",
    privacy: {
      title: "Gizlilik Politikası",
      sub: "ve Kişisel Verilerin İşlenmesine İlişkin Aydınlatma Metni",
      meta: "Sürüm 2.0 · Son güncelleme: Aralık 2026",
    },
    terms: { title: "Kullanım Koşulları", sub: undefined, meta: "Sürüm 2.0 · Yürürlük tarihi: Aralık 2026" },
    /** Restates facts that are literally in the policy below; it does not replace it. The last item ends with the support address. */
    brief: {
      title: "Kısaca",
      items: [
        "Orti bir ödeme kuruluşu değil. Uygulamanın içinden para transferi yapılmaz; kart ve banka bilgisi girilmez, saklanmaz.",
        "Telefon rehberine ve GPS konumuna erişilmez.",
        "Fiş tarama tamamen cihazında yapılır. Görsel, yalnızca harcamayı kaydettiğinde sunucuya yüklenir.",
        "Veriler Almanya'daki sunucularda saklanır. Satılmaz, kiralanmaz, reklam ağlarıyla paylaşılmaz.",
      ],
      last: ["Hesabını uygulamadan ya da ", " üzerinden silebilirsin. Başvurular en geç 30 gün içinde sonuçlanır."],
    },
  },
  en: {
    contents: "Contents",
    section: "section",
    privacy: { title: "Privacy Policy", sub: "and Personal Data Processing Notice", meta: "Version 2.0 · Last updated: December 2026" },
    terms: { title: "Terms of Service", sub: undefined, meta: "Version 2.1 · Effective date: December 2026" },
    brief: {
      title: "In short",
      items: [
        "Orti is not a payment institution. No money is transferred inside the app; card and bank details are never entered or stored.",
        "Your phone contacts and GPS location are not accessed.",
        "Receipt scanning happens entirely on your device. The image is uploaded to the server only when you save the expense.",
        "Data is stored on servers in Germany. It is not sold, rented or shared with ad networks.",
      ],
      last: ["You can delete your account in the app or via ", ". Requests are completed within 30 days at the latest."],
    },
  },
};

export const notFoundCopy = {
  tr: { title: "Bu sayfa yok.", home: "Ana sayfaya git", href: "/" },
  en: { title: "This page doesn't exist.", home: "Go to the home page", href: "/en" },
};
