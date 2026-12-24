import type { ToolCopy } from "../tools";

export const toolsPt: ToolCopy = {
  ui: {
    title: "Calculadoras grátis",
    others: "Outras calculadoras",
    note: "Os números são um exemplo: escreva os seus por cima. Tudo é calculado no seu navegador; o que você digita não é enviado nem salvo.",
    clear: "Limpar o exemplo",
    remove: "Remover",
    copy: "Copiar o resultado",
    copied: "Copiado",
    how: "Como é calculado",
    faq: "Perguntas",
    read: "Continue lendo",
  },
  split: {
    meta: { title: "Dividir gastos entre amigos: calculadora online · Orti", description: "Calculadora online grátis: anote quem pagou o quê e veja quem deve quanto a quem, com poucos pagamentos. Sem cadastro, no navegador." },
    name: "Dividir gastos entre amigos",
    card: "Várias despesas, várias pessoas: quem paga a quem, e quanto.",
    title: "Calculadora para dividir gastos entre amigos",
    lead: "Anote quem pagou o quê. A calculadora encontra a parte de cada pessoa e diz quem deve quanto a quem. Sem cadastro.",
    f: {
      people: "Pessoas", name: "Nome", person: "Pessoa {n}", addPerson: "Adicionar pessoa",
      expenses: "Despesas", what: "Com o quê", amount: "Valor", paidBy: "Quem pagou", sharedBy: "Quem participa?", addExpense: "Adicionar despesa",
      result: "Quem paga a quem", pay: "{from} paga {amount} para {to}", even: "Ninguém deve nada a ninguém.", total: "Total", paid: "Pagou", share: "Parte",
      example: ["Hotel", "Mercado", "Táxi"],
    },
    how: [
      { title: "Cada despesa é dividida", text: "A despesa é dividida igualmente entre as pessoas marcadas abaixo dela. Se alguém não estava, desmarque: essa pessoa não paga nada por ela." },
      { title: "O que pagou menos a parte", text: "Do que cada pessoa pagou, tira-se a parte dela. Acima de zero, tem a receber; abaixo de zero, está devendo." },
      { title: "Poucos pagamentos", text: "Quem deve mais paga a quem tem mais a receber, e assim por diante. Há sempre menos pagamentos do que pessoas." },
    ],
    faq: [
      { q: "Preciso criar uma conta?", a: "Não. A calculadora é grátis e abre no navegador, sem instalar nada." },
      { q: "A lista fica salva?", a: "Não. Ao fechar ou recarregar a página, a lista some. Antes, copie o resultado e mande para o grupo." },
      { q: "E se pagamos em moedas diferentes?", a: "Converta tudo para uma moeda só antes de digitar; a calculadora soma os números como estão. No app Orti, você registra cada despesa na moeda em que pagou." },
      { q: "E se continuam surgindo despesas?", a: "Aí é mais fácil ter uma lista em que todos possam anotar. No app Orti, quem paga adiciona a despesa, mesmo sem internet, e os 3 primeiros grupos que você criar são grátis." },
    ],
  },
  rent: {
    meta: { title: "Dividir contas proporcionalmente: renda ou quarto · Orti", description: "Divida as contas da casa ou do casal proporcionalmente à renda, ou o aluguel pelo tamanho do quarto. Grátis, sem cadastro, no navegador." },
    name: "Dividir contas proporcionalmente",
    card: "Aluguel e contas pela renda, ou aluguel pelo tamanho do quarto.",
    title: "Dividir aluguel e contas: pelo quarto ou pela renda",
    lead: "Quartos diferentes ou salários diferentes? Digite o aluguel, escolha o critério e veja quanto cada pessoa paga.",
    f: {
      modes: ["Pelo quarto", "Pela renda"], total: "Aluguel e contas por mês", rooms: "Quartos", room: "Quarto {n}", size: "Tamanho (m²)", heads: "Pessoas", addRoom: "Adicionar quarto",
      shared: "Parte do aluguel das áreas comuns (%)", sharedHint: "Cozinha, sala, banheiro: essa parte é dividida por pessoa, e o resto pelo tamanho do quarto.",
      people: "Pessoas", person: "Pessoa {n}", income: "Renda por mês", addPerson: "Adicionar pessoa", name: "Nome", roomName: "Nome", result: "Quanto cada um paga", each: "{amount} por pessoa",
      example: { total: "2400", incomes: ["6000", "4000"] },
    },
    how: [
      { title: "Pelo quarto", text: "A parte das áreas comuns é dividida pelo número de pessoas da casa. O resto vai para os quartos conforme o tamanho: um quarto com o dobro do tamanho paga o dobro dessa parte." },
      { title: "Duas pessoas no mesmo quarto", text: "Coloque 2 como número de pessoas desse quarto. A parte do quarto continua sendo uma só, mas as duas contam nas áreas comuns." },
      { title: "Pela renda", text: "A renda de cada pessoa é dividida pela soma das rendas. Quem ganha 60% do total paga 60% do aluguel e das contas." },
    ],
    faq: [
      { q: "O que é mais justo: quarto ou renda?", a: "Entre quem só divide a casa, é mais fácil concordar com o tamanho do quarto, porque ninguém precisa dizer quanto ganha. Casais e amigos próximos com salários muito diferentes costumam preferir a renda. Decidam juntos antes de escolher os quartos." },
      { q: "Quanto do aluguel é área comum?", a: "Não existe regra fixa. Metade é um bom começo; se a sala é grande e os quartos são pequenos, aumentem a porcentagem." },
      { q: "Renda bruta ou líquida?", a: "Qualquer uma serve, desde que todos usem a mesma. A líquida está mais perto do que cada pessoa pode gastar de verdade." },
      { q: "Como um casal divide as contas proporcionalmente?", a: "Some as contas do mês, escolha \"Pela renda\" e digite as duas rendas. Cada um paga a mesma porcentagem das contas que tem na renda do casal." },
    ],
  },
  fuel: {
    meta: { title: "Dividir gasolina da viagem: calculadora por pessoa · Orti", description: "Calcule a gasolina da viagem por km, some pedágio e estacionamento e divida entre quem vai no carro. Grátis e sem cadastro." },
    name: "Dividir a gasolina da viagem",
    card: "Gasolina, pedágio e estacionamento da viagem, por pessoa.",
    title: "Calcular e dividir a gasolina da viagem",
    lead: "Digite a distância, quantos km por litro o carro faz e o preço do litro: veja quanto custa a viagem e quanto cada pessoa paga.",
    f: {
      units: [
        { id: "kml", label: "km/L", distance: "Distância (km)", consumption: "Consumo (km por litro)", price: "Preço do litro", volume: "L", example: ["450", "12", "6"] },
        { id: "metric", label: "L/100 km", distance: "Distância (km)", consumption: "Consumo (L/100 km)", price: "Preço do litro", volume: "L", example: ["450", "8", "6"] },
      ],
      unitLabel: "Unidade", extras: "Pedágio e estacionamento", people: "Pessoas no carro, com quem dirige", round: "Ida e volta (o dobro da distância)", driver: "Quem dirige também paga",
      result: "Por pessoa", used: "Gasolina", fuelCost: "Custo da gasolina", total: "Total", text: "Gasolina {fuel}, pedágio e estacionamento {extras}, total {total}. Por pessoa: {each}.",
    },
    how: [
      { title: "Gasolina da viagem", text: "A distância dividida pelos quilômetros que o carro faz por litro dá os litros. Com o consumo em L/100 km, multiplica-se a distância por ele e divide-se por 100." },
      { title: "Gasolina mais pedágio", text: "Os litros são multiplicados pelo preço do litro. Depois entram o pedágio e o estacionamento." },
      { title: "Dividido entre quem paga", text: "O total é dividido igualmente entre quem vai no carro. Se quem dirige não paga, divide-se só entre os passageiros." },
    ],
    faq: [
      { q: "Quem dirige também paga a gasolina?", a: "O grupo decide. Há quem deixe o motorista de fora porque o carro se desgasta, e há quem divida entre todos. Combinem antes do primeiro tanque." },
      { q: "Como sei quantos km por litro meu carro faz?", a: "Muitos carros mostram a média no painel. Ou encha o tanque duas vezes: divida os quilômetros rodados pelos litros do segundo abastecimento." },
      { q: "E se alguém for só na ida?", a: "Calculem a ida e a volta separadamente, cada uma com o número de pessoas que estavam no carro." },
    ],
  },
};
