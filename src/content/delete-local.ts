import type { LocalLanguage } from "@/i18n/translations";
import type { DeleteCopy } from "@/content/pages-copy";

/**
 * The delete-account page in the languages under /<language>/. The names of the screen, the button and the word to
 * type are the app's own (profilBaslik, ekHesabiSil and deleteAccountConfirmWord in its language files).
 */
export const deleteLocal: Record<LocalLanguage, DeleteCopy> = {
  de: {
    title: "Konto und Daten löschen",
    lead: "Es gibt zwei Wege: in der App oder per E-Mail. Egal, welchen du wählst: Das Löschen lässt sich nicht rückgängig machen.",
    app: {
      title: "In der App",
      note: "Der schnellste Weg.",
      steps: [["Öffne Orti und melde dich an."], ["Geh zu deinem Profil."], ["Tippe ganz unten auf ", "Konto löschen", "."], ["Lies den Hinweis und tippe zur Bestätigung ", "LÖSCHEN", " ein."]],
    },
    mail: {
      title: "Per E-Mail",
      note: "Wenn du nicht in die App kommst.",
      text: ["Schreib von der E-Mail-Adresse, die bei Orti hinterlegt ist, an ", ". Um deine Identität zu bestätigen, fragen wir eventuell nach weiteren Angaben. Wir beantworten Anfragen innerhalb von höchstens 30 Tagen."],
      button: "E-Mail zur Löschung vorbereiten",
      subject: "Antrag auf Kontolöschung",
      body: "Hallo,\n\nich beantrage die Löschung meines Orti-Kontos und der damit verbundenen personenbezogenen Daten.\n\nHinweis: Diese E-Mail wurde von der bei Orti hinterlegten E-Mail-Adresse gesendet.",
    },
    warn: ["Das Löschen des Kontos lässt sich nicht rückgängig machen.", " Es gibt keine Wartezeit und keine Wiederherstellungsfrist."],
    deleted: {
      title: "Was gelöscht wird",
      items: ["Deine E-Mail-Adresse, Telefonnummer, dein Profilfoto, Benutzername und deine Anmeldeprotokolle", "Einträge, die nur dir gehören, und die dazugehörigen Dateien", "Deine Sitzungen und Benachrichtigungs-Token"],
    },
    kept: {
      title: "Was in Gruppen bleibt",
      text: "Eine Gruppe ist ein gemeinsames Kassenbuch. Manche Einträge bleiben stehen, damit die Salden der anderen Mitglieder stimmen.",
      items: [
        "Ausgaben, Beträge, Beschreibungen, Notizen und Belegbilder, die du einer Gruppe hinzugefügt hast, bleiben als Einträge der Gruppe erhalten.",
        "In Gruppen bleibt nur dein Anzeigename stehen, keine E-Mail-Adresse, Telefonnummer oder andere Kontaktdaten.",
        "Diese Einträge werden aufbewahrt, bis die Gruppe selbst gelöscht wird.",
      ],
      ask: ["Du kannst verlangen, dass ein bestimmter Beleg oder dein Name vollständig entfernt wird: ", "."],
    },
    more: ["Einzelheiten stehen in ", "Abschnitt 9 der Datenschutzerklärung (auf Englisch)", "."],
  },
  es: {
    title: "Elimina tu cuenta y tus datos",
    lead: "Hay dos formas: dentro de la app o por correo. Elijas la que elijas, la eliminación no se puede deshacer.",
    app: {
      title: "Dentro de la app",
      note: "La forma más rápida.",
      steps: [["Abre Orti e inicia sesión."], ["Ve a tu perfil."], ["Toca ", "Eliminar cuenta", " al final del todo."], ["Lee el aviso y escribe ", "ELIMINAR", " para confirmar."]],
    },
    mail: {
      title: "Por correo",
      note: "Si no puedes entrar en la app.",
      text: ["Desde la dirección de correo registrada en Orti, escribe a ", ". Es posible que te pidamos más datos para confirmar que eres tú. Respondemos a las solicitudes en un máximo de 30 días."],
      button: "Preparar el correo de eliminación",
      subject: "Solicitud de eliminación de cuenta",
      body: "Hola:\n\nSolicito la eliminación de mi cuenta de Orti y de los datos personales vinculados a ella.\n\nNota: Este correo se envía desde la dirección registrada en Orti.",
    },
    warn: ["La eliminación de la cuenta no se puede deshacer.", " No hay periodo de espera ni de recuperación."],
    deleted: {
      title: "Qué se elimina",
      items: ["Tu correo electrónico, número de teléfono, foto de perfil, nombre de usuario y registros de inicio de sesión", "Los registros que son solo tuyos y sus archivos adjuntos", "Tus sesiones y los tokens de notificación"],
    },
    kept: {
      title: "Qué se queda en los grupos",
      text: "Un grupo es un registro compartido; algunas entradas se quedan donde están para que los saldos de los demás sigan siendo correctos.",
      items: [
        "Los gastos, importes, descripciones, notas e imágenes de recibos que añadiste a un grupo se quedan como registro del grupo.",
        "En los grupos solo queda tu nombre visible; ni correo, ni teléfono, ni otros datos de contacto.",
        "Estos registros se conservan hasta que se elimina el grupo.",
      ],
      ask: ["Puedes pedir que se elimine por completo un recibo concreto o tu nombre escribiendo a ", "."],
    },
    more: ["Los detalles están en la ", "sección 9 de la Política de privacidad (en inglés)", "."],
  },
  fr: {
    title: "Supprimer ton compte et tes données",
    lead: "Il y a deux façons de faire : dans l'appli ou par e-mail. Dans les deux cas, la suppression est définitive.",
    app: {
      title: "Dans l'appli",
      note: "Le plus rapide.",
      steps: [["Ouvre Orti et connecte-toi."], ["Va dans ton profil."], ["Touche ", "Supprimer le compte", " tout en bas."], ["Lis l'avertissement, puis tape ", "SUPPRIMER", " pour confirmer."]],
    },
    mail: {
      title: "Par e-mail",
      note: "Si tu n'arrives pas à accéder à l'appli.",
      text: ["Depuis l'adresse e-mail enregistrée dans Orti, écris à ", ". Nous pouvons te demander des informations supplémentaires pour vérifier ton identité. Nous répondons aux demandes sous 30 jours au plus tard."],
      button: "Préparer l'e-mail de suppression",
      subject: "Demande de suppression de compte",
      body: "Bonjour,\n\nJe demande la suppression de mon compte Orti et des données personnelles qui y sont liées.\n\nNote : cet e-mail est envoyé depuis l'adresse enregistrée dans Orti.",
    },
    warn: ["La suppression du compte est définitive.", " Il n'y a ni délai d'attente ni période de restauration."],
    deleted: {
      title: "Ce qui est supprimé",
      items: ["Ton adresse e-mail, ton numéro de téléphone, ta photo de profil, ton nom d'utilisateur et tes données de connexion", "Les données qui n'appartiennent qu'à toi et les fichiers qui y sont joints", "Tes sessions et tes jetons de notification"],
    },
    kept: {
      title: "Ce qui reste dans les groupes",
      text: "Un groupe est un registre partagé ; certaines lignes restent en place pour que les soldes des autres membres soient toujours justes.",
      items: [
        "Les dépenses, montants, descriptions, notes et images de tickets que tu as ajoutés à un groupe restent dans l'historique du groupe.",
        "Dans les groupes, seul ton nom affiché reste ; ni e-mail, ni téléphone, ni autre coordonnée.",
        "Ces données sont conservées jusqu'à la suppression du groupe.",
      ],
      ask: ["Tu peux demander la suppression complète d'un ticket précis ou de ton nom en écrivant à ", "."],
    },
    more: ["Les détails se trouvent dans la ", "section 9 de la Polirecibo de confidentialité (en anglais)", "."],
  },
  it: {
    title: "Elimina il tuo account e i tuoi dati",
    lead: "Ci sono due modi: dall'app o via e-mail. Qualunque tu scelga, l'eliminazione non si può annullare.",
    app: {
      title: "Dall'app",
      note: "Il modo più rapido.",
      steps: [["Apri Orti e accedi."], ["Vai al tuo profilo."], ["Tocca ", "Elimina account", " in fondo alla pagina."], ["Leggi l'avviso, poi scrivi ", "ELIMINA", " per confermare."]],
    },
    mail: {
      title: "Via e-mail",
      note: "Se non riesci a entrare nell'app.",
      text: ["Dall'indirizzo e-mail registrato su Orti, scrivi a ", ". Potremmo chiederti altre informazioni per verificare che sia tu. Rispondiamo alle richieste entro 30 giorni al massimo."],
      button: "Prepara l'e-mail di eliminazione",
      subject: "Richiesta di eliminazione dell'account",
      body: "Ciao,\n\nchiedo l'eliminazione del mio account Orti e dei dati personali collegati.\n\nNota: questa e-mail è inviata dall'indirizzo registrato su Orti.",
    },
    warn: ["L'eliminazione dell'account non si può annullare.", " Non c'è un periodo di attesa né di ripristino."],
    deleted: {
      title: "Cosa viene eliminato",
      items: ["Il tuo indirizzo e-mail, il numero di telefono, la foto del profilo, il nome utente e i registri degli accessi", "I dati che appartengono solo a te e i file allegati", "Le tue sessioni e i token di notifica"],
    },
    kept: {
      title: "Cosa resta nei gruppi",
      text: "Un gruppo è un registro condiviso; alcune voci restano al loro posto perché i saldi degli altri membri rimangano corretti.",
      items: [
        "Le spese, gli importi, le descrizioni, le note e le immagini degli scontrini che hai aggiunto a un gruppo restano nel registro del gruppo.",
        "Nei gruppi resta solo il tuo nome visualizzato; né e-mail, né telefono, né altri contatti.",
        "Questi dati vengono conservati finché il gruppo non viene eliminato.",
      ],
      ask: ["Puoi chiedere la rimozione completa di uno scontrino o del tuo nome scrivendo a ", "."],
    },
    more: ["I dettagli sono nella ", "sezione 9 dell'Informativa sulla privacy (in inglese)", "."],
  },
  pt: {
    title: "Exclua sua conta e seus dados",
    lead: "Há dois jeitos: pelo app ou por e-mail. Seja qual for, a exclusão não pode ser desfeita.",
    app: {
      title: "Pelo app",
      note: "O jeito mais rápido.",
      steps: [["Abra o Orti e entre na sua conta."], ["Vá até o seu perfil."], ["Toque em ", "Excluir conta", " no fim da tela."], ["Leia o aviso e digite ", "EXCLUIR", " para confirmar."]],
    },
    mail: {
      title: "Por e-mail",
      note: "Se você não consegue entrar no app.",
      text: ["Do endereço de e-mail cadastrado no Orti, escreva para ", ". Podemos pedir mais informações para confirmar que é você. Respondemos aos pedidos em até 30 dias."],
      button: "Preparar o e-mail de exclusão",
      subject: "Pedido de exclusão de conta",
      body: "Olá,\n\nSolicito a exclusão da minha conta no Orti e dos dados pessoais vinculados a ela.\n\nObservação: este e-mail foi enviado do endereço cadastrado no Orti.",
    },
    warn: ["A exclusão da conta não pode ser desfeita.", " Não há período de espera nem de recuperação."],
    deleted: {
      title: "O que é excluído",
      items: ["Seu e-mail, número de telefone, foto de perfil, nome de usuário e registros de acesso", "Os registros que são só seus e os arquivos ligados a eles", "Suas sessões e tokens de notificação"],
    },
    kept: {
      title: "O que fica nos grupos",
      text: "Um grupo é um registro compartilhado; alguns itens ficam onde estão para que os saldos dos outros membros continuem certos.",
      items: [
        "Despesas, valores, descrições, notas e imagens de recibos que você adicionou a um grupo ficam como registro do grupo.",
        "Nos grupos fica só o seu nome de exibição; nenhum e-mail, telefone ou outro contato.",
        "Esses registros são mantidos até que o grupo seja excluído.",
      ],
      ask: ["Você pode pedir a remoção completa de um recibo específico ou do seu nome escrevendo para ", "."],
    },
    more: ["Os detalhes estão na ", "seção 9 da Política de Privacidade (em inglês)", "."],
  },
  ru: {
    title: "Удаление аккаунта и данных",
    lead: "Есть два способа: в приложении или по почте. В любом случае удаление нельзя отменить.",
    app: {
      title: "В приложении",
      note: "Самый быстрый способ.",
      steps: [["Откройте Orti и войдите в аккаунт."], ["Перейдите в профиль."], ["В самом низу нажмите ", "Удалить аккаунт", "."], ["Прочитайте предупреждение и введите ", "УДАЛИТЬ", " для подтверждения."]],
    },
    mail: {
      title: "По почте",
      note: "Если не получается войти в приложение.",
      text: ["С адреса, указанного в Orti, напишите на ", ". Мы можем запросить дополнительные сведения, чтобы убедиться, что это вы. Отвечаем на запросы не позднее чем через 30 дней."],
      button: "Подготовить письмо об удалении",
      subject: "Запрос на удаление аккаунта",
      body: "Здравствуйте!\n\nПрошу удалить мой аккаунт Orti и связанные с ним персональные данные.\n\nПримечание: письмо отправлено с адреса, указанного в Orti.",
    },
    warn: ["Удаление аккаунта нельзя отменить.", " Срока ожидания или восстановления нет."],
    deleted: {
      title: "Что удаляется",
      items: ["Ваш адрес почты, номер телефона, фото профиля, имя пользователя и записи о входе", "Записи, которые принадлежат только вам, и прикреплённые к ним файлы", "Ваши сеансы и токены уведомлений"],
    },
    kept: {
      title: "Что остаётся в группах",
      text: "Группа — это общий журнал расходов. Некоторые записи остаются на месте, чтобы балансы других участников оставались верными.",
      items: [
        "Расходы, суммы, описания, заметки и изображения чеков, которые вы добавили в группу, остаются в её записях.",
        "В группах остаётся только ваше отображаемое имя, без почты, телефона и других контактов.",
        "Эти записи хранятся, пока не удалена сама группа.",
      ],
      ask: ["Вы можете попросить полностью удалить конкретный чек или своё имя, написав на ", "."],
    },
    more: ["Подробности в ", "разделе 9 Политики конфиденциальности (на английском)", "."],
  },
  ar: {
    title: "احذف حسابك وبياناتك",
    lead: "هناك طريقتان: من داخل التطبيق أو بالبريد الإلكتروني. وأيًّا كانت الطريقة، لا يمكن التراجع عن الحذف.",
    app: {
      title: "من داخل التطبيق",
      note: "الطريقة الأسرع.",
      steps: [["افتح Orti وسجّل الدخول."], ["انتقل إلى الملف الشخصي."], ["اضغط ", "حذف الحساب", " في أسفل الصفحة."], ["اقرأ التنبيه، ثم اكتب ", "حذف", " للتأكيد."]],
    },
    mail: {
      title: "بالبريد الإلكتروني",
      note: "إذا تعذّر عليك دخول التطبيق.",
      text: ["من عنوان البريد الإلكتروني المسجّل في Orti، راسلنا على ", ". قد نطلب معلومات إضافية للتأكد من هويتك. نرد على الطلبات خلال 30 يومًا كحد أقصى."],
      button: "جهّز رسالة طلب الحذف",
      subject: "طلب حذف حساب",
      body: "مرحبًا،\n\nأطلب حذف حسابي في Orti والبيانات الشخصية المرتبطة به.\n\nملاحظة: أُرسلت هذه الرسالة من عنوان البريد الإلكتروني المسجّل في Orti.",
    },
    warn: ["لا يمكن التراجع عن حذف الحساب.", " لا توجد فترة انتظار ولا فترة استعادة."],
    deleted: {
      title: "ما الذي يُحذف",
      items: ["بريدك الإلكتروني ورقم هاتفك وصورة ملفك الشخصي واسم المستخدم وسجلات تسجيل الدخول", "السجلات التي تخصّك وحدك والملفات المرتبطة بها", "جلساتك ورموز الإشعارات"],
    },
    kept: {
      title: "ما الذي يبقى في المجموعات",
      text: "المجموعة سجل مشترك، وتبقى بعض القيود في مكانها كي تظل أرصدة الأعضاء الآخرين صحيحة.",
      items: [
        "المصاريف والمبالغ والأوصاف والملاحظات وصور الإيصالات التي أضفتها إلى مجموعة تبقى ضمن سجل المجموعة.",
        "لا يبقى في المجموعات سوى اسمك الظاهر، دون بريد إلكتروني أو هاتف أو أي وسيلة اتصال أخرى.",
        "تُحفظ هذه السجلات إلى أن تُحذف المجموعة نفسها.",
      ],
      ask: ["يمكنك طلب إزالة إيصال محدد أو اسمك نهائيًا بمراسلتنا على ", "."],
    },
    more: ["التفاصيل في ", "القسم 9 من سياسة الخصوصية (بالإنجليزية)", "."],
  },
};
