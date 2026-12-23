import type { LocalLanguage } from "@/i18n/translations";
import type { ContactCopy } from "@/content/pages-copy";

/** The contact page in the languages under /<language>/. `faq` is the index of the home page question. */
export const contactLocal: Record<LocalLanguage, ContactCopy> = {
  de: {
    title: "Hängst du irgendwo fest? Schreib uns.",
    lead: "Fragen, Fehler, Ideen, Beschwerden: Wir lesen alles. Kein Formular, einfach eine E-Mail.",
    reply: "Wir antworten innerhalb von höchstens 24 Stunden.",
    write: "E-Mail schreiben",
    topicsTitle: "Worum es oft geht",
    topics: [
      { faq: 0, title: "Überweist Orti Geld?", text: "Kurz gesagt: nein. Ausführlich steht es in den Fragen." },
      { faq: 7, title: "Ich möchte mein Konto löschen", text: "In der App oder per E-Mail, Schritt für Schritt." },
      { faq: 6, title: "Was passiert mit meinen Daten?", text: "Was wir erheben und was nicht." },
      { faq: 5, title: "Kostenlos oder Pro?", text: "Deine ersten 3 Gruppen sind kostenlos. Hier ist der Unterschied." },
    ],
  },
  es: {
    title: "¿Te has atascado? Escríbenos.",
    lead: "Preguntas, errores, ideas, quejas: lo leemos todo. Sin formularios, basta con un correo.",
    reply: "Respondemos en un máximo de 24 horas.",
    write: "Escribir un correo",
    topicsTitle: "Temas frecuentes",
    topics: [
      { faq: 0, title: "¿Orti envía dinero?", text: "Respuesta corta: no. La respuesta larga está en Preguntas." },
      { faq: 7, title: "Quiero eliminar mi cuenta", text: "Desde la app o por correo, paso a paso." },
      { faq: 6, title: "¿Qué pasa con mis datos?", text: "Qué recogemos y qué no." },
      { faq: 5, title: "¿Gratis o Pro?", text: "Tus 3 primeros grupos son gratis. Mira la diferencia." },
    ],
  },
  fr: {
    title: "Un souci ? Écris-nous.",
    lead: "Questions, bugs, idées, réclamations : on lit tout. Pas de formulaire, un simple e-mail suffit.",
    reply: "Réponse sous 24 heures au plus tard.",
    write: "Écrire un e-mail",
    topicsTitle: "Les sujets qui reviennent souvent",
    topics: [
      { faq: 0, title: "Orti envoie-t-il de l'argent ?", text: "En bref : non. La réponse complète est dans les Questions." },
      { faq: 7, title: "Je veux supprimer mon compte", text: "Dans l'appli ou par e-mail, étape par étape." },
      { faq: 6, title: "Que deviennent mes données ?", text: "Ce que nous collectons et ce que nous ne collectons pas." },
      { faq: 5, title: "Gratuit ou Pro ?", text: "Tes 3 premiers groupes sont gratuits. Vois la différence." },
    ],
  },
  it: {
    title: "Qualcosa non va? Scrivici.",
    lead: "Domande, errori, idee, reclami: leggiamo tutto. Niente moduli, basta un'e-mail.",
    reply: "Rispondiamo entro 24 ore al massimo.",
    write: "Scrivi un'e-mail",
    topicsTitle: "Di cosa ci scrivono spesso",
    topics: [
      { faq: 0, title: "Orti invia denaro?", text: "In breve: no. La risposta completa è tra le Domande." },
      { faq: 7, title: "Voglio eliminare il mio account", text: "Dall'app o via e-mail, passo per passo." },
      { faq: 6, title: "Che fine fanno i miei dati?", text: "Cosa raccogliamo e cosa no." },
      { faq: 5, title: "Gratis o Pro?", text: "I tuoi primi 3 gruppi sono gratis. Guarda la differenza." },
    ],
  },
  pt: {
    title: "Travou em alguma coisa? Escreva para a gente.",
    lead: "Dúvidas, erros, ideias, reclamações: lemos tudo. Sem formulário, é só mandar um e-mail.",
    reply: "Respondemos em até 24 horas.",
    write: "Escrever um e-mail",
    topicsTitle: "Assuntos mais comuns",
    topics: [
      { faq: 0, title: "O Orti envia dinheiro?", text: "Resposta curta: não. A longa está nas Perguntas." },
      { faq: 7, title: "Quero excluir minha conta", text: "Pelo app ou por e-mail, passo a passo." },
      { faq: 6, title: "O que acontece com meus dados?", text: "O que coletamos e o que não coletamos." },
      { faq: 5, title: "Grátis ou Pro?", text: "Seus 3 primeiros grupos são grátis. Veja a diferença." },
    ],
  },
  ru: {
    title: "Что-то не получается? Напишите нам.",
    lead: "Вопросы, ошибки, идеи, жалобы: мы читаем всё. Никаких форм, просто отправьте письмо.",
    reply: "Отвечаем не позднее чем через 24 часа.",
    write: "Написать письмо",
    topicsTitle: "О чём пишут чаще всего",
    topics: [
      { faq: 0, title: "Orti переводит деньги?", text: "Коротко: нет. Подробно в разделе «Вопросы»." },
      { faq: 7, title: "Хочу удалить аккаунт", text: "В приложении или по почте, по шагам." },
      { faq: 6, title: "Что происходит с моими данными?", text: "Что мы собираем и чего не собираем." },
      { faq: 5, title: "Бесплатно или Pro?", text: "Первые 3 группы бесплатны. Посмотрите, в чём разница." },
    ],
  },
  ar: {
    title: "واجهتك مشكلة؟ راسلنا.",
    lead: "أسئلة، أخطاء، أفكار، شكاوى: نقرأها كلها. لا نماذج، يكفي أن ترسل بريدًا إلكترونيًا.",
    reply: "نرد خلال 24 ساعة كحد أقصى.",
    write: "اكتب بريدًا إلكترونيًا",
    topicsTitle: "مواضيع متكررة",
    topics: [
      { faq: 0, title: "هل يرسل Orti المال؟", text: "باختصار: لا. والتفاصيل في قسم الأسئلة." },
      { faq: 7, title: "أريد حذف حسابي", text: "من التطبيق أو بالبريد الإلكتروني، خطوة بخطوة." },
      { faq: 6, title: "ماذا يحدث لبياناتي؟", text: "ما الذي نجمعه وما الذي لا نجمعه." },
      { faq: 5, title: "مجاني أم Pro؟", text: "أول 3 مجموعات لك مجانية. اطّلع على الفرق." },
    ],
  },
};
