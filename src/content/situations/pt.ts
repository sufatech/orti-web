import type { SituationCopy } from "@/content/situations";
import type { Situation } from "@/content/guide-slugs";

const t = {
  addAlt: "Adicionar despesa no Orti (em inglês): valor, categoria e como é dividida",
  splitAlt: "Tela de divisão do Orti (em inglês): Igual, Valor e Porcentagem, quem participa e a parte de cada pessoa",
  payAlt: "Registrar um pagamento no Orti (em inglês): quem, para quem, quanto",
  payStep: "Pague por Pix, transferência ou em dinheiro. Depois registre no Orti e a dívida some.",
  scanText: "Digite o valor ou escaneie a notinha: valor, categoria e data são preenchidos sozinhos.",
  noApp: "Sem problema, adicione a pessoa ao grupo pelo nome. Depois ela pode entrar com um link, um QR Code ou um código de 6 dígitos e assumir o próprio nome.",
  offline: "Nada se perde. O Orti funciona offline também, e você continua adicionando despesas.",
  noMoney: "Não. O Orti não movimenta dinheiro. Você paga por Pix, transferência ou em dinheiro e depois registra no app.",
};
const noMoneyQ = "O Orti envia o dinheiro?";

export const situationsPt: Record<Situation, SituationCopy> = {
  tatil: {
    title: "A viagem acaba. As contas também.",
    lead: "Dividir as despesas da viagem sem planilha: quem paga o hotel, a gasolina ou o jantar adiciona, e o Orti divide. Na volta, já está claro quem paga a quem, e quanto.",
    stepsTitle: "Dividir as despesas da viagem em quatro passos",
    steps: [
      { image: "06-invite-preview", alt: "Tela de convite do Orti (em inglês): entrar no grupo “Lisbon Trip” escolhendo um dos nomes", title: "Crie o grupo e escreva os nomes", text: "Seus amigos não precisam baixar o app. Eles podem entrar depois com um link, um QR Code ou um código de 6 dígitos e assumir o próprio nome." },
      { image: "04-add-expense", alt: t.addAlt, title: "Quem paga adiciona a despesa", text: t.scanText },
      { image: "03-group-detail", alt: "Tela do grupo no Orti (em inglês): Ali deve US$ 160 a você", title: "Quem deve a quem, sempre à vista", text: "As contas são atualizadas a cada despesa. Nem no meio da viagem alguém precisa adivinhar." },
      { image: "03b-group-settled", alt: "Tela do grupo no Orti (em inglês): tudo acertado", title: "Na volta, acertem com poucos pagamentos", text: "O Orti desfaz o nó. Paguem por Pix, transferência ou em dinheiro, registrem e pronto." },
    ],
    factsTitle: "O que acontece em viagem",
    facts: [
      { title: "Se vocês estão no exterior", text: "Adicione cada despesa na moeda em que pagou. O Orti tem mais de 30 moedas." },
      { title: "Se não tem sinal", text: "Na serra, no barco, no avião: dá para adicionar despesas sem internet." },
      { title: "Se vocês fazem uma caixinha", text: "Cada um coloca um valor no começo, e os gastos pequenos saem dali. No Orti existe um caixa comum para o grupo." },
      { title: "Se nem todos vão a tudo", text: "Só dois fizeram o passeio de barco? Dividam essa despesa entre quem foi: em partes iguais, por valor ou por porcentagem." },
    ],
    readTitle: "Leia antes de sair",
    readText: "Cinco guias curtos: uma lista de preparação, tabelas para decidir e exemplos com números de verdade.",
    faqTitle: "Perguntas sobre viagens",
    faq: [
      { q: "E se a gente gastar em outra moeda no exterior?", a: "Você adiciona cada despesa na moeda em que pagou. O Orti tem mais de 30 moedas." },
      { q: "E se não tiver sinal?", a: t.offline },
      { q: "E se alguém não baixar o app?", a: t.noApp },
      { q: noMoneyQ, a: t.noMoney },
    ],
  },
  ev: {
    title: "O mês acaba, e ninguém corre atrás de ninguém.",
    lead: "Dividir as contas da casa ou da república: aluguel, luz, internet, mercado. Quem paga adiciona, o Orti divide, e no fim do mês já está claro quem paga a quem, e quanto.",
    stepsTitle: "As contas da casa em quatro passos",
    steps: [
      { image: "02-groups", alt: "Tela de grupos do Orti (em inglês): Lisbon Trip, Flatmates e Friday Dinner", title: "Crie um grupo para a casa", text: "Adicione quem mora com você pelo nome. Quem quiser pode entrar depois com um link, um QR Code ou um código de 6 dígitos." },
      { image: "04-add-expense", alt: t.addAlt, title: "Quem paga a conta adiciona", text: t.scanText },
      { image: "04b-split", alt: t.splitAlt, title: "Ajuste quando as partes não são iguais", text: "Se os quartos são diferentes ou alguém passou o mês fora, dividam por valor ou por porcentagem." },
      { image: "07-record-payment", alt: t.payAlt, title: "Pague no fim do mês e registre", text: t.payStep },
    ],
    factsTitle: "O que acontece em casa",
    facts: [
      { title: "Se os quartos não são iguais", text: "Dividam o aluguel por valor ou porcentagem, e cada um sabe sua parte desde o começo." },
      { title: "Se a notinha do mercado é comprida", text: "Escaneie; valor, categoria e data são preenchidos sozinhos." },
      { title: "Se chega alguém novo", text: "Adicione a pessoa pelo nome. Não precisa esperar que ela tenha o app; ela pode entrar depois e assumir o próprio nome." },
      { title: "Se a casa não é seu único grupo", text: "Casa, viagens, amigos: os 3 primeiros grupos que você criar são grátis." },
    ],
    readTitle: "Leiam juntos em casa",
    readText: "Cinco guias curtos: contas, mercado, aluguel, mudança e caução.",
    faqTitle: "Perguntas de quem divide a casa",
    faq: [
      { q: "E se quem mora comigo não baixar o app?", a: t.noApp },
      { q: "Precisamos dividir o aluguel igualmente?", a: "Não. Qualquer despesa pode ser dividida em partes iguais, por valor ou por porcentagem." },
      { q: "Quantas despesas e pessoas posso adicionar?", a: "Quantas quiser. Na parte grátis, despesas e pessoas são ilimitadas." },
      { q: noMoneyQ, a: t.noMoney },
    ],
  },
  arkadas: {
    title: "A conta chega. O clima continua bom.",
    lead: "Dividir a conta entre amigos: o jantar de sexta, o presente em grupo, os cafés. Quem paga adiciona, o Orti divide, e as dívidas pequenas não se acumulam.",
    stepsTitle: "Rachar a conta em quatro passos",
    steps: [
      { image: "11-receipt-scan", alt: "Adicionar despesa no Orti (em inglês): categoria Supermercado, dividida igualmente entre quatro pessoas", title: "Escaneie a notinha quando a conta chegar", text: "Valor, categoria e data são preenchidos sozinhos. Ou digite, se preferir." },
      { image: "04b-split", alt: t.splitAlt, title: "Igual para todos ou cada um o seu?", text: "Igual, Valor ou Porcentagem: escolham o que combina com a mesa." },
      { image: "14-friend-detail", alt: "Tela de um amigo no Orti (em inglês): três grupos em comum com Ali, que deve US$ 190,65 a você", title: "Veja como você está com cada amigo", text: "Seu saldo com uma pessoa, somando os grupos em comum, em uma só tela." },
      { image: "07-record-payment", alt: t.payAlt, title: "Registre assim que for pago", text: t.payStep },
    ],
    factsTitle: "O que acontece entre amigos",
    facts: [
      { title: "Se nem todos comeram a mesma coisa", text: "Dividam a conta por valor, e o prato caro fica com quem pediu." },
      { title: "Se é sempre a mesma pessoa que paga", text: "Adicionem cada pagamento e deixem os números dizerem quem já pagou mais." },
      { title: "Se é chato cobrar", text: "Há lembretes prontos em seis tons, do gentil ao formal. Você pode editar antes de enviar." },
      { title: "Se as dívidas viraram um nó", text: "O Orti reduz as dívidas do grupo ao menor número de pagamentos e diz quem manda o quê para quem." },
    ],
    readTitle: "Leia antes de sentar à mesa",
    readText: "Cinco guias curtos: mensagens prontas para enviar, tabelas para decidir e exemplos com números de verdade.",
    faqTitle: "Perguntas entre amigos",
    faq: [
      { q: "E se um amigo não baixar o app?", a: t.noApp },
      { q: "Precisamos dividir a conta igualmente?", a: "Não. Qualquer despesa pode ser dividida em partes iguais, por valor ou por porcentagem." },
      { q: "E se não tiver sinal?", a: t.offline },
      { q: noMoneyQ, a: t.noMoney },
    ],
  },
};
