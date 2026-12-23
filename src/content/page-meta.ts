import type { GuideLocale, Locale } from "@/i18n/translations";

/**
 * Search titles and descriptions of the pages that are not guides, in the words people search with in each
 * language. One intent per page, so the pages do not compete:
 *   home                app for shared expenses ("split expenses app")
 *   situation-tatil     splitting the costs of a trip
 *   situation-ev        rent, bills and groceries between flatmates
 *   situation-arkadas   splitting a bill between friends
 * The guides (content/guides-meta) answer single questions. Titles stay within 60 characters, descriptions within 155.
 */
export type PageText = { title: string; description: string };

export const pageMeta: Record<"home" | "situation-tatil" | "situation-ev" | "situation-arkadas" | "contact" | "delete-account", Record<GuideLocale, PageText>> = {
  home: {
    tr: { title: "Orti: Ortak harcama ve masraf bölüşme uygulaması", description: "Ortak harcamaları yaz; Orti bölsün, kimin kime ne kadar borçlu olduğunu tek cümleyle söylesin. Tatil, ev ve arkadaş grupları için, hesap açmadan." },
    en: { title: "Orti: Split expenses and see who owes whom", description: "An app for shared expenses: add what you paid, and Orti splits it and tells you who owes whom, in one sentence. For trips, flats and friends." },
    de: { title: "Orti: App zum Ausgaben teilen – wer schuldet wem?", description: "Gemeinsame Ausgaben eintragen, Orti teilt sie auf und sagt in einem Satz, wer wem wie viel schuldet. Für Urlaub, WG und Freunde, ohne Konto." },
    es: { title: "Orti: app para dividir gastos entre amigos", description: "Apunta los gastos compartidos: Orti los divide y te dice en una frase quién debe a quién y cuánto. Para viajes, piso y amigos, sin crear cuenta." },
    fr: { title: "Orti : l'appli pour partager les dépenses entre amis", description: "Note les dépenses communes : Orti les partage et dit en une phrase qui doit combien à qui. Pour les voyages, la coloc et les amis, sans compte." },
    it: { title: "Orti: app per dividere le spese tra amici", description: "Segna le spese condivise: Orti le divide e ti dice in una frase chi deve a chi e quanto. Per viaggi, casa e amici, senza creare un account." },
    pt: { title: "Orti: app para dividir despesas em grupo", description: "Anote as despesas do grupo: o Orti divide e diz em uma frase quem deve a quem e quanto. Para viagens, casa e amigos, sem criar conta." },
    ru: { title: "Orti: учёт общих расходов и кто кому должен", description: "Записывайте общие расходы: Orti разделит их и одной фразой скажет, кто кому и сколько должен. Для поездок, квартиры и друзей, без аккаунта." },
    ar: { title: "Orti: تطبيق تقسيم المصاريف بين الأصدقاء", description: "سجّل المصاريف المشتركة، فيقسّمها Orti ويقول لك في جملة واحدة من يدين لمن وكم. للرحلات والسكن والأصدقاء، دون إنشاء حساب." },
  },
  "situation-tatil": {
    tr: { title: "Tatil masrafı bölme: kim kime ne kadar öder? · Orti", description: "Tatilde ortak masrafları bölüşmek: grubu kur, ödeyen harcamayı girsin, dönüşte kimin kime ne kadar ödeyeceği hazır olsun." },
    en: { title: "Split trip expenses with friends · Orti", description: "Splitting shared costs on a group trip: set up the group, add expenses in any currency, and settle up with the fewest payments when you're back." },
    de: { title: "Urlaubskosten teilen: Reisekosten in der Gruppe · Orti", description: "Reisekosten in der Gruppe aufteilen: Gruppe erstellen, Ausgaben in jeder Währung eintragen und zu Hause mit wenigen Zahlungen abrechnen." },
    es: { title: "Dividir gastos de viaje en grupo · Orti", description: "Reparte los gastos de un viaje con amigos: crea el grupo, añade gastos en cualquier moneda y, a la vuelta, saldad con pocos pagos." },
    fr: { title: "Partager les frais de voyage entre amis · Orti", description: "Partage des frais d'un voyage à plusieurs : crée le groupe, ajoute les dépenses dans n'importe quelle devise et réglez au retour en peu de paiements." },
    it: { title: "Dividere le spese di viaggio con gli amici · Orti", description: "Le spese di un viaggio di gruppo: crea il gruppo, aggiungi le spese in qualsiasi valuta e al rientro saldate con pochi pagamenti." },
    pt: { title: "Dividir despesas de viagem em grupo · Orti", description: "Divida os gastos de uma viagem com amigos: crie o grupo, adicione despesas em qualquer moeda e, na volta, acertem com poucos pagamentos." },
    ru: { title: "Как разделить расходы в поездке с друзьями · Orti", description: "Общие расходы в поездке: создайте группу, записывайте траты в любой валюте, а дома рассчитайтесь минимальным числом платежей." },
    ar: { title: "تقسيم مصاريف الرحلة والسفر الجماعي · Orti", description: "تقسيم مصاريف السفر مع الأصدقاء: أنشئ المجموعة، وأضف المصاريف بأي عملة، ثم سوِّ الحساب بعد العودة بأقل عدد من الدفعات." },
  },
  "situation-ev": {
    tr: { title: "Ev arkadaşıyla kira, fatura ve masraf bölüşme · Orti", description: "Ev arkadaşlarıyla kira, fatura ve market masrafı: ödeyen girer, Orti böler, ay sonunda kimin kime ne kadar ödeyeceği hazır olur." },
    en: { title: "Split rent and bills with roommates · Orti", description: "Rent, bills and groceries with flatmates or roommates: whoever pays adds it, Orti splits it, and the sums are ready at the end of the month." },
    de: { title: "WG-Kosten teilen: Miete, Strom, Einkauf · Orti", description: "Miete, Nebenkosten und Einkauf in der WG: Wer zahlt, trägt es ein, Orti teilt auf, und am Monatsende steht fest, wer wem wie viel zahlt." },
    es: { title: "Gastos de piso compartido: alquiler y facturas · Orti", description: "Alquiler, facturas y compra entre compañeros de piso: quien paga lo añade, Orti lo divide y a fin de mes las cuentas están hechas." },
    fr: { title: "Dépenses en colocation : loyer, factures, courses · Orti", description: "Loyer, factures et courses entre colocs : la personne qui paie ajoute la dépense, Orti partage, et les comptes sont prêts à la fin du mois." },
    it: { title: "Dividere le spese tra coinquilini · Orti", description: "Affitto, bollette e spesa tra coinquilini: chi paga aggiunge la spesa, Orti divide, e a fine mese i conti di casa sono pronti." },
    pt: { title: "Dividir contas da casa e da república · Orti", description: "Aluguel, contas e mercado com quem mora com você: quem paga adiciona, o Orti divide, e no fim do mês o acerto está pronto." },
    ru: { title: "Как делить расходы с соседями по квартире · Orti", description: "Аренда, коммуналка и продукты с соседями: кто заплатил, тот записал, Orti разделил, и в конце месяца расчёт готов." },
    ar: { title: "تقسيم الإيجار والفواتير بين شركاء السكن · Orti", description: "الإيجار والفواتير والبقالة مع شركاء السكن: من يدفع يضيف المصروف، وOrti يقسّمه، والحساب جاهز في نهاية الشهر." },
  },
  "situation-arkadas": {
    tr: { title: "Arkadaşlarla hesap bölüşme: kim ne kadar öder? · Orti", description: "Yemek, hediye, kahve: hesabı eşit ya da yediğine göre bölüş. Ödeyen girer, Orti böler, küçük borçlar birikmeden kapanır." },
    en: { title: "Split the bill with friends · Orti", description: "Dinners, gifts and coffees with friends: split the bill evenly or by what each person had, and settle small debts before they pile up." },
    de: { title: "Rechnung teilen mit Freunden · Orti", description: "Essen, Geschenke, Kaffee: die Rechnung gleichmäßig oder nach Bestellung teilen und kleine Schulden begleichen, bevor sie sich ansammeln." },
    es: { title: "Dividir la cuenta entre amigos · Orti", description: "Cenas, regalos, cafés: divide la cuenta a partes iguales o según lo que pidió cada uno, y salda las deudas pequeñas antes de que se acumulen." },
    fr: { title: "Partager l'addition entre amis · Orti", description: "Dîners, cadeaux, cafés : partage l'addition à parts égales ou selon les commandes, et règle les petites dettes avant qu'elles ne s'accumulent." },
    it: { title: "Dividere il conto tra amici · Orti", description: "Cene, regali, caffè: dividi il conto alla romana o in base a cosa ha preso ognuno, e salda i piccoli debiti prima che si accumulino." },
    pt: { title: "Dividir a conta com os amigos · Orti", description: "Jantares, presentes, cafés: rache a conta igualmente ou pelo que cada um pediu, e acerte as dívidas pequenas antes que se acumulem." },
    ru: { title: "Разделить счёт с друзьями · Orti", description: "Ужин, подарок, кофе: разделите счёт поровну или по заказам и закройте мелкие долги, пока они не накопились." },
    ar: { title: "تقسيم الفاتورة بين الأصدقاء · Orti", description: "عشاء أو هدية أو قهوة: قسّم الفاتورة بالتساوي أو بحسب طلب كل واحد، وسدّد الديون الصغيرة قبل أن تتراكم." },
  },
  contact: {
    tr: { title: "İletişim · Orti", description: "Orti ekibine e-postayla ulaş: support@orti.app" },
    en: { title: "Contact · Orti", description: "Reach the Orti team by email: support@orti.app" },
    de: { title: "Kontakt · Orti", description: "So erreichst du das Orti-Team per E-Mail: support@orti.app" },
    es: { title: "Contacto · Orti", description: "Escribe al equipo de Orti por correo: support@orti.app" },
    fr: { title: "Nous contacter · Orti", description: "Joins l'équipe d'Orti par e-mail : support@orti.app" },
    it: { title: "Contatti · Orti", description: "Scrivi al team di Orti via e-mail: support@orti.app" },
    pt: { title: "Contato · Orti", description: "Fale com a equipe do Orti por e-mail: support@orti.app" },
    ru: { title: "Контакты · Orti", description: "Напишите команде Orti: support@orti.app" },
    ar: { title: "اتصل بنا · Orti", description: "راسل فريق Orti بالبريد الإلكتروني: support@orti.app" },
  },
  "delete-account": {
    tr: { title: "Hesap silme · Orti", description: "Orti hesabını ve kişisel verilerini uygulamadan ya da e-postayla nasıl sileceğin." },
    en: { title: "Delete account · Orti", description: "How to delete your Orti account and personal data, in the app or by email." },
    de: { title: "Konto löschen · Orti", description: "So löschst du dein Orti-Konto und deine persönlichen Daten, in der App oder per E-Mail." },
    es: { title: "Eliminar cuenta · Orti", description: "Cómo eliminar tu cuenta de Orti y tus datos personales, desde la app o por correo." },
    fr: { title: "Supprimer le compte · Orti", description: "Comment supprimer ton compte Orti et tes données personnelles, dans l'appli ou par e-mail." },
    it: { title: "Elimina account · Orti", description: "Come eliminare il tuo account Orti e i tuoi dati personali, dall'app o via e-mail." },
    pt: { title: "Excluir conta · Orti", description: "Como excluir sua conta no Orti e seus dados pessoais, pelo app ou por e-mail." },
    ru: { title: "Удаление аккаунта · Orti", description: "Как удалить аккаунт Orti и личные данные: в приложении или по почте." },
    ar: { title: "حذف الحساب · Orti", description: "كيف تحذف حسابك في Orti وبياناتك الشخصية، من التطبيق أو بالبريد الإلكتروني." },
  },
};

/** The legal texts exist in two languages. */
export const legalMeta: Record<"privacy" | "terms", Record<Locale, PageText>> = {
  privacy: {
    tr: { title: "Gizlilik Politikası · Orti", description: "Orti gizlilik politikası ve kişisel verilerin işlenmesine ilişkin aydınlatma metni." },
    en: { title: "Privacy Policy · Orti", description: "Orti's privacy policy and notice on the processing of personal data." },
  },
  terms: {
    tr: { title: "Kullanım Koşulları · Orti", description: "Orti uygulamasını ve web sitesini kullanırken geçerli olan koşullar." },
    en: { title: "Terms of Service · Orti", description: "The terms that apply when you use the Orti app and website." },
  },
};
