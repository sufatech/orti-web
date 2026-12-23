import type { SituationCopy } from "@/content/situations";
import type { Situation } from "@/content/guide-slugs";

const t = {
  addAlt: "Añadir gasto en Orti (en inglés): importe, categoría y cómo se divide",
  splitAlt: "Pantalla de reparto de Orti (en inglés): Igual, Importe y Porcentaje, quién entra y la parte de cada persona",
  payAlt: "Registrar un pago en Orti (en inglés): quién, a quién, cuánto",
  payStep: "Paga por transferencia o en efectivo. Luego lo registras en Orti y la deuda desaparece.",
  scanText: "Escribe el importe o escanea el recibo: el importe, la categoría y la fecha se rellenan solos.",
  noApp: "No pasa nada, añade a esa persona al grupo con su nombre. Más adelante puede unirse con un enlace, un código QR o un código de 6 dígitos y quedarse con su nombre.",
  offline: "Nada grave. Orti también funciona sin conexión, así que sigues añadiendo gastos.",
  noMoney: "No. Orti no mueve dinero. Pagas tú, por transferencia o en efectivo, y luego lo registras en la app.",
};
const noMoneyQ = "¿Orti envía el dinero?";

export const situationsEs: Record<Situation, SituationCopy> = {
  tatil: {
    title: "Se acaba el viaje. Y las cuentas también.",
    lead: "Divide los gastos del viaje sin hojas de cálculo: quien paga el hotel, la gasolina o la cena lo añade, y Orti lo reparte. Al volver a casa ya está claro quién paga a quién y cuánto.",
    stepsTitle: "Dividir los gastos de un viaje en cuatro pasos",
    steps: [
      { image: "06-invite-preview", alt: "Pantalla de invitación de Orti (en inglés): unirse al grupo «Lisbon Trip» eligiendo uno de los nombres", title: "Crea el grupo y escribe los nombres", text: "Tus amigos no tienen que descargarse la app. Pueden unirse más adelante con un enlace, un código QR o un código de 6 dígitos y quedarse con su nombre." },
      { image: "04-add-expense", alt: t.addAlt, title: "Quien paga añade el gasto", text: t.scanText },
      { image: "03-group-detail", alt: "Pantalla de grupo de Orti (en inglés): Ali te debe 160 $", title: "Siempre se ve quién debe a quién", text: "Las cuentas se actualizan con cada gasto. Ni a mitad del viaje hay que adivinar nada." },
      { image: "03b-group-settled", alt: "Pantalla de grupo de Orti (en inglés): todo saldado", title: "De vuelta en casa, saldad con pocos pagos", text: "Orti deshace el nudo. Pagad por transferencia o en efectivo, registradlo y listo." },
    ],
    factsTitle: "Lo que surge en los viajes",
    facts: [
      { title: "Si estáis en el extranjero", text: "Añade cada gasto en la moneda en la que pagaste. Orti tiene más de 30 monedas." },
      { title: "Si no hay cobertura", text: "En el monte, en un barco, en el avión: puedes añadir gastos sin internet." },
      { title: "Si ponéis un bote", text: "Cada uno pone una cantidad al principio y de ahí salen los gastos pequeños. En Orti hay una caja común para eso." },
      { title: "Si no todos se apuntan a todo", text: "¿Solo dos hicieron el paseo en barco? Dividid ese gasto entre quienes fueron: a partes iguales, por importe o por porcentaje." },
    ],
    readTitle: "Para leer antes de salir",
    readText: "Cinco guías cortas: una lista de preparación, tablas para decidir y ejemplos con números reales.",
    faqTitle: "Preguntas sobre viajes",
    faq: [
      { q: "¿Y si gastamos en otra moneda en el extranjero?", a: "Añades cada gasto en la moneda en la que pagaste. Orti tiene más de 30 monedas." },
      { q: "¿Qué pasa si no hay cobertura?", a: t.offline },
      { q: "¿Y si alguien no se descarga la app?", a: t.noApp },
      { q: noMoneyQ, a: t.noMoney },
    ],
  },
  ev: {
    title: "Llega fin de mes y nadie persigue a nadie.",
    lead: "Los gastos del piso compartido, claros: alquiler, luz, internet, la compra. Quien paga lo añade, Orti lo divide y a fin de mes ya se sabe quién paga a quién y cuánto.",
    stepsTitle: "Los gastos del piso en cuatro pasos",
    steps: [
      { image: "02-groups", alt: "Pantalla de grupos de Orti (en inglés): Lisbon Trip, Flatmates y Friday Dinner", title: "Crea un grupo para el piso", text: "Añade a tus compañeros de piso por su nombre. Quien quiera puede unirse más adelante con un enlace, un código QR o un código de 6 dígitos." },
      { image: "04-add-expense", alt: t.addAlt, title: "Quien paga la factura la añade", text: t.scanText },
      { image: "04b-split", alt: t.splitAlt, title: "Ajusta cuando las partes no son iguales", text: "Si las habitaciones son distintas o alguien estuvo fuera ese mes, dividid por importe o por porcentaje." },
      { image: "07-record-payment", alt: t.payAlt, title: "Paga a fin de mes y regístralo", text: t.payStep },
    ],
    factsTitle: "Lo que surge en casa",
    facts: [
      { title: "Si las habitaciones no son iguales", text: "Dividid el alquiler por importe o porcentaje, y cada uno sabrá su parte desde el principio." },
      { title: "Si el recibo del súper es largo", text: "Escanéalo; el importe, la categoría y la fecha se rellenan solos." },
      { title: "Si entra alguien nuevo", text: "Añade a esa persona por su nombre. No hay que esperar a que tenga la app; puede unirse más adelante y quedarse con su nombre." },
      { title: "Si el piso no es tu único grupo", text: "Piso, viajes, amigos: los 3 primeros grupos que crees son gratis." },
    ],
    readTitle: "Leedlo juntos en el piso",
    readText: "Cinco guías cortas: facturas, compra, alquiler, mudanzas y fianza.",
    faqTitle: "Preguntas del piso compartido",
    faq: [
      { q: "¿Y si mi compañero de piso no se descarga la app?", a: t.noApp },
      { q: "¿Hay que dividir el alquiler a partes iguales?", a: "No. Puedes dividir cualquier gasto a partes iguales, por importe o por porcentaje." },
      { q: "¿Cuántos gastos y personas puedo añadir?", a: "Los que quieras. En la parte gratuita, los gastos y las personas no tienen límite." },
      { q: noMoneyQ, a: t.noMoney },
    ],
  },
  arkadas: {
    title: "Llega la cuenta. Sigue el buen rollo.",
    lead: "Dividir la cuenta entre amigos: la cena del viernes, el regalo a medias, los cafés. Quien paga lo añade y Orti lo reparte, para que las deudas pequeñas no se acumulen.",
    stepsTitle: "Dividir la cuenta en cuatro pasos",
    steps: [
      { image: "11-receipt-scan", alt: "Añadir gasto en Orti (en inglés): categoría Supermercado, a partes iguales entre cuatro personas", title: "Escanea el recibo cuando llegue la cuenta", text: "El importe, la categoría y la fecha se rellenan solos. O escríbelos tú, si lo prefieres." },
      { image: "04b-split", alt: t.splitAlt, title: "¿A partes iguales o según lo que pidió cada uno?", text: "Igual, Importe o Porcentaje: elegid lo que mejor le vaya a la mesa." },
      { image: "14-friend-detail", alt: "Pantalla de un amigo en Orti (en inglés): tres grupos en común con Ali, que te debe 190,65 $", title: "Mira cómo vas con cada amigo", text: "Tu saldo con una persona, sumando los grupos que compartís, en una sola pantalla." },
      { image: "07-record-payment", alt: t.payAlt, title: "Regístralo cuando esté pagado", text: t.payStep },
    ],
    factsTitle: "Lo que surge entre amigos",
    facts: [
      { title: "Si no todos comieron lo mismo", text: "Dividid la cuenta por importe, y el plato caro lo pagará quien lo pidió." },
      { title: "Si siempre paga la misma persona", text: "Añadid cada pago y que los números digan quién ha adelantado más." },
      { title: "Si da corte pedirlo", text: "Hay recordatorios ya escritos en seis tonos, de amable a formal. Puedes cambiarlos antes de enviarlos." },
      { title: "Si las deudas son un lío", text: "Orti reduce las deudas del grupo al menor número de pagos y te dice quién envía qué a quién." },
    ],
    readTitle: "Para leer antes de sentarse a la mesa",
    readText: "Cinco guías cortas: mensajes listos para enviar, tablas para decidir y ejemplos con números reales.",
    faqTitle: "Preguntas entre amigos",
    faq: [
      { q: "¿Y si un amigo no se descarga la app?", a: t.noApp },
      { q: "¿Hay que dividir la cuenta a partes iguales?", a: "No. Puedes dividir cualquier gasto a partes iguales, por importe o por porcentaje." },
      { q: "¿Qué pasa si no hay cobertura?", a: t.offline },
      { q: noMoneyQ, a: t.noMoney },
    ],
  },
};
