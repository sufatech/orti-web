import type { ToolCopy } from "../tools";

export const toolsEs: ToolCopy = {
  ui: {
    title: "Calculadoras gratis",
    others: "Otras calculadoras",
    note: "Los números son un ejemplo: escribe los tuyos encima. Todo se calcula en tu navegador; lo que escribes no se envía ni se guarda.",
    clear: "Borrar el ejemplo",
    remove: "Quitar",
    copy: "Copiar el resultado",
    copied: "Copiado",
    how: "Cómo se calcula",
    faq: "Preguntas",
    read: "Seguir leyendo",
  },
  split: {
    meta: { title: "Calculadora para dividir gastos entre amigos · Orti", description: "Calculadora online gratis: escribe quién pagó qué y mira quién debe a quién y cuánto, con pocos pagos. Sin registro, en tu navegador." },
    name: "Calculadora para dividir gastos",
    card: "Varios gastos, varias personas: quién paga a quién y cuánto.",
    title: "Calculadora para dividir gastos entre amigos",
    lead: "Escribe quién pagó qué. La calculadora saca la parte de cada persona y te dice quién debe a quién. Sin registro.",
    f: {
      people: "Personas", name: "Nombre", person: "Persona {n}", addPerson: "Añadir persona",
      expenses: "Gastos", what: "En qué", amount: "Importe", paidBy: "Pagó", sharedBy: "¿Quién participa?", addExpense: "Añadir gasto",
      result: "Quién paga a quién", pay: "{from} paga {amount} a {to}", even: "Nadie debe nada a nadie.", total: "Total", paid: "Pagó", share: "Su parte",
      example: ["Hotel", "Compra", "Taxi"],
    },
    how: [
      { title: "Cada gasto se divide", text: "Un gasto se reparte a partes iguales entre las personas marcadas debajo. Si alguien no estaba, quítale la marca y no pagará nada de ese gasto." },
      { title: "Lo pagado menos su parte", text: "A lo que pagó cada persona se le resta su parte. Si sale positivo, le deben dinero; si sale negativo, debe ella." },
      { title: "Pocos pagos", text: "Quien más debe paga a quien más tiene que recibir, y así sucesivamente. Siempre hay menos pagos que personas." },
    ],
    faq: [
      { q: "¿Necesito una cuenta?", a: "No. La calculadora es gratis y se abre en el navegador, sin instalar nada." },
      { q: "¿Se guarda la lista?", a: "No. Al cerrar o recargar la página, la lista desaparece. Antes, copia el resultado y envíalo al grupo." },
      { q: "¿Y si pagamos en monedas distintas?", a: "Pasa todo a una sola moneda antes de escribirlo; la calculadora suma los números tal cual. En la app de Orti puedes añadir cada gasto en la moneda en que pagaste." },
      { q: "¿Y si siguen llegando gastos?", a: "Entonces es más cómodo tener una lista a la que todos puedan añadir. En la app de Orti, quien paga añade el gasto, también sin conexión, y los 3 primeros grupos que crees son gratis." },
    ],
  },
  rent: {
    meta: { title: "Dividir alquiler y gastos según ingresos o habitación · Orti", description: "Reparte el alquiler por tamaño de habitación, o los gastos proporcionalmente a los ingresos si uno gana más. Gratis y sin registro." },
    name: "Dividir el alquiler",
    card: "Por tamaño de habitación, o alquiler y gastos según ingresos.",
    title: "Dividir el alquiler: por habitación o según ingresos",
    lead: "¿Habitaciones distintas o sueldos distintos? Escribe el alquiler, elige el criterio y mira cuánto paga cada persona.",
    f: {
      modes: ["Por habitación", "Por ingresos"], total: "Alquiler y gastos al mes", rooms: "Habitaciones", room: "Habitación {n}", size: "Tamaño (m²)", heads: "Personas", addRoom: "Añadir habitación",
      shared: "Parte del alquiler por zonas comunes (%)", sharedHint: "Cocina, salón, baño: esta parte se divide por persona y el resto según el tamaño de la habitación.",
      people: "Personas", person: "Persona {n}", income: "Ingresos al mes", addPerson: "Añadir persona", name: "Nombre", roomName: "Nombre", result: "Cuánto paga cada uno", each: "{amount} por persona",
      example: { total: "1200", incomes: ["3000", "2000"] },
    },
    how: [
      { title: "Por habitación", text: "La parte de las zonas comunes se divide entre el número de personas de la casa. El resto se reparte según el tamaño: una habitación el doble de grande paga el doble de esa parte." },
      { title: "Dos personas en una habitación", text: "Pon 2 en las personas de esa habitación. La parte de la habitación sigue siendo una sola, pero las dos cuentan para las zonas comunes." },
      { title: "Según ingresos", text: "Los ingresos de cada persona se dividen entre los de todos. Quien gana el 60 % del total paga el 60 % del alquiler y los gastos." },
    ],
    faq: [
      { q: "¿Qué es más justo, la habitación o los ingresos?", a: "Entre compañeros de piso es más fácil acordar el tamaño, porque nadie tiene que decir cuánto gana. Las parejas y los amigos cercanos con sueldos muy distintos suelen preferir los ingresos. Decididlo juntos antes de elegir habitación." },
      { q: "¿Qué parte del alquiler son zonas comunes?", a: "No hay una regla fija. La mitad es un buen punto de partida; si el salón es grande y las habitaciones pequeñas, subid el porcentaje." },
      { q: "¿Ingresos netos o brutos?", a: "Sirven los dos, mientras todos uséis el mismo. El neto se acerca más a lo que cada persona puede gastar." },
      { q: "¿Podemos dividir así las facturas?", a: "Sí. Sumadlas al total o calculadlas aparte: el alquiler por habitación, y luz, agua e internet a partes iguales." },
    ],
  },
  fuel: {
    meta: { title: "Calculadora para dividir gasolina entre amigos · Orti", description: "Calcula la gasolina del viaje y divídela entre los que van en el coche, con peajes y aparcamiento. En L/100 km o km por litro. Sin registro." },
    name: "Dividir la gasolina",
    card: "Gasolina, peajes y aparcamiento de un viaje, por persona.",
    title: "Calculadora para dividir la gasolina del viaje",
    lead: "Escribe la distancia, el consumo y el precio por litro: verás cuánto cuesta el viaje y cuánto paga cada persona.",
    f: {
      units: [
        { id: "metric", label: "L/100 km", distance: "Distancia (km)", consumption: "Consumo (L/100 km)", price: "Precio por litro", volume: "L", example: ["450", "7", "1,60"] },
        { id: "kml", label: "km/L", distance: "Distancia (km)", consumption: "Rendimiento (km por litro)", price: "Precio por litro", volume: "L", example: ["450", "14", "24"] },
      ],
      unitLabel: "Unidad", extras: "Peajes y aparcamiento", people: "Personas en el coche, con quien conduce", round: "Ida y vuelta (el doble de distancia)", driver: "Quien conduce también paga",
      result: "Por persona", used: "Gasolina", fuelCost: "Coste de la gasolina", total: "Total", text: "Gasolina {fuel}, peajes y aparcamiento {extras}, total {total}. Por persona: {each}.",
    },
    how: [
      { title: "Gasolina del viaje", text: "Distancia por consumo, dividido entre 100: esos son los litros. Si tu coche marca kilómetros por litro, basta con dividir la distancia entre ese número." },
      { title: "Gasolina más peajes", text: "Los litros se multiplican por el precio por litro. Después se suman los peajes y el aparcamiento." },
      { title: "Entre los que pagan", text: "El total se divide a partes iguales entre quienes van en el coche. Si quien conduce no paga, se divide solo entre los demás." },
    ],
    faq: [
      { q: "¿Quien conduce también paga la gasolina?", a: "Lo decide el grupo. Hay quien no le cobra porque el coche se desgasta, y hay quien divide entre todos. Habladlo antes de llenar el primer depósito." },
      { q: "¿Dónde veo el consumo de mi coche?", a: "La mayoría de los coches muestra la media en el tablero. O llena el depósito dos veces: divide los litros de la segunda entre los kilómetros recorridos y multiplica por 100." },
      { q: "¿Y si alguien solo va a la ida?", a: "Calculad la ida y la vuelta por separado, cada una con las personas que iban en el coche." },
    ],
  },
};
