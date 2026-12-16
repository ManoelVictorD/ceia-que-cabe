/**
 * Ceia Que Cabe — motor do jogo (puro, sem DOM, testável).
 *
 * Monta-se a ceia de Natal/Réveillon com orçamento e convidados,
 * escolhendo um item por categoria. Os preços relativos carregam as
 * variações reais do IPCA de novembro/2026 (IBGE, divulgação de
 * 11/12/2026): alimentação +1,70% no mês, tomate +43,36%, carnes
 * +3,54% e cebola +18,40%. Os preços em reais são referência do jogo
 * (por convidado), não cotação de mercado — a variação do IPCA é o
 * dado oficial e entra no preço de cada item.
 *
 * No meio da compra, eventos de preço sobem (ou aliviam) itens, como
 * na prateleira em dezembro. No fim, compara-se com a lista original
 * (a ceia "de sempre") e explica-se cada troca.
 */

export type Categoria = 'proteina' | 'acompanhamento' | 'salada' | 'sobremesa' | 'bebida';

export interface Item {
  id: string;
  nome: string;
  categoria: Categoria;
  precoBase: number;
  satisfacao: number;
  ipca: number;
  ipcaOficial: boolean;
  nota: string;
}

export const IPCA_FONTE = 'IBGE, IPCA de novembro/2026 (divulgação de 11/12/2026)';
export const IPCA_ALIMENTACAO = 1.7;

export const CATEGORIAS: { id: Categoria; rotulo: string; icone: string }[] = [
  { id: 'proteina', rotulo: 'Prato principal', icone: '🍗' },
  { id: 'acompanhamento', rotulo: 'Acompanhamento', icone: '🍚' },
  { id: 'salada', rotulo: 'Salada e frescor', icone: '🥗' },
  { id: 'sobremesa', rotulo: 'Sobremesa', icone: '🍮' },
  { id: 'bebida', rotulo: 'Bebida', icone: '🥂' },
];

export const CATALOGO: Item[] = [
  { id: 'peru', nome: 'Peru assado tradicional', categoria: 'proteina', precoBase: 28, satisfacao: 96, ipca: 3.54, ipcaOficial: true, nota: 'O clássico da mesa — e o item que mais pesa no carrinho.' },
  { id: 'chester', nome: 'Ave natalina temperada', categoria: 'proteina', precoBase: 19, satisfacao: 90, ipca: 3.54, ipcaOficial: true, nota: 'Quase o mesmo ritual, bem menos reais por pessoa.' },
  { id: 'pernil', nome: 'Pernil suíno com ervas', categoria: 'proteina', precoBase: 14, satisfacao: 88, ipca: 3.54, ipcaOficial: true, nota: 'Rende, agrada e costuma custar metade do peru.' },
  { id: 'frango', nome: 'Frango caipira assado', categoria: 'proteina', precoBase: 10, satisfacao: 82, ipca: 3.54, ipcaOficial: true, nota: 'A troca que salva o orçamento sem esvaziar a mesa.' },
  { id: 'lentilha', nome: 'Assado de lentilha e cogumelos', categoria: 'proteina', precoBase: 8, satisfacao: 78, ipca: 1.7, ipcaOficial: false, nota: 'Opção sem carne: barata, farta e conversa com todo mundo.' },
  { id: 'farofa-pronta', nome: 'Farofa pronta premium', categoria: 'acompanhamento', precoBase: 9, satisfacao: 84, ipca: 18.4, ipcaOficial: true, nota: 'A cebola (+18,40% no mês) mora dentro dela.' },
  { id: 'farofa-caseira', nome: 'Farofa caseira de manteiga', categoria: 'acompanhamento', precoBase: 5, satisfacao: 89, ipca: 9.2, ipcaOficial: false, nota: 'Farinha, manteiga e paciência: mais gostosa e mais barata.' },
  { id: 'arroz-amendoas', nome: 'Arroz com amêndoas', categoria: 'acompanhamento', precoBase: 8, satisfacao: 86, ipca: 1.7, ipcaOficial: false, nota: 'Chique na foto, moderado no bolso.' },
  { id: 'arroz-cenoura', nome: 'Arroz com cenoura e ervas', categoria: 'acompanhamento', precoBase: 4, satisfacao: 80, ipca: 1.7, ipcaOficial: false, nota: 'Cor na mesa por uma fração do preço.' },
  { id: 'salpicao', nome: 'Salpicão completo', categoria: 'acompanhamento', precoBase: 11, satisfacao: 92, ipca: 6.5, ipcaOficial: false, nota: 'Queridinho da família — e caro quando leva tudo.' },
  { id: 'salada-tomate', nome: 'Salada de tomate e muçarela', categoria: 'salada', precoBase: 12, satisfacao: 88, ipca: 43.36, ipcaOficial: true, nota: 'Tomate +43,36% em novembro: o item que explodiu.' },
  { id: 'salada-folhas', nome: 'Folhas verdes com manga', categoria: 'salada', precoBase: 7, satisfacao: 84, ipca: 1.7, ipcaOficial: false, nota: 'Frescor de verão sem depender do tomate.' },
  { id: 'vinagrete', nome: 'Vinagrete caprichado', categoria: 'salada', precoBase: 5, satisfacao: 76, ipca: 24.0, ipcaOficial: false, nota: 'Ainda leva tomate e cebola — só que bem menos.' },
  { id: 'cenoura-beterraba', nome: 'Cenoura e beterraba raladas', categoria: 'salada', precoBase: 4, satisfacao: 74, ipca: 1.7, ipcaOficial: false, nota: 'Raiz barata, cor bonita, ninguém reclama.' },
  { id: 'panetone', nome: 'Panetone de marca famosa', categoria: 'sobremesa', precoBase: 13, satisfacao: 90, ipca: 1.7, ipcaOficial: false, nota: 'A caixa bonita cobra o presente, não só o bolo.' },
  { id: 'pave', nome: 'Pavê de chocolate da família', categoria: 'sobremesa', precoBase: 7, satisfacao: 94, ipca: 1.7, ipcaOficial: false, nota: '“É pavê ou pacumê?” — satisfação máxima, preço mínimo.' },
  { id: 'frutas', nome: 'Frutas da estação fatiadas', categoria: 'sobremesa', precoBase: 6, satisfacao: 80, ipca: 1.7, ipcaOficial: false, nota: 'Leve depois da ceia e amiga do orçamento.' },
  { id: 'gelatina', nome: 'Gelatina colorida em camadas', categoria: 'sobremesa', precoBase: 3, satisfacao: 70, ipca: 1.7, ipcaOficial: false, nota: 'A criançada aprova; o bolso também.' },
  { id: 'espumante', nome: 'Espumante importado', categoria: 'bebida', precoBase: 16, satisfacao: 92, ipca: 1.7, ipcaOficial: false, nota: 'O brinde caro que ninguém lembra no dia seguinte.' },
  { id: 'espumante-nacional', nome: 'Espumante nacional', categoria: 'bebida', precoBase: 9, satisfacao: 88, ipca: 1.7, ipcaOficial: false, nota: 'Mesma espuma, metade do preço.' },
  { id: 'suco', nome: 'Suco natural de maracujá', categoria: 'bebida', precoBase: 5, satisfacao: 82, ipca: 1.7, ipcaOficial: false, nota: 'Serve criança, motorista e quem não bebe.' },
  { id: 'refrigerante', nome: 'Refrigerante 2 litros', categoria: 'bebida', precoBase: 4, satisfacao: 75, ipca: 1.7, ipcaOficial: false, nota: 'O clássico que nunca falta — nem estoura a conta.' },
];

export const LISTA_ORIGINAL: Record<Categoria, string> = {
  proteina: 'peru',
  acompanhamento: 'farofa-pronta',
  salada: 'salada-tomate',
  sobremesa: 'panetone',
  bebida: 'espumante',
};

export type Escolhas = Record<Categoria, string>;

export interface EventoPreco {
  rodada: number;
  itemId: string;
  variacao: number;
  manchete: string;
}

const MANCHETES: { itemId: string; variacao: number; manchete: string }[] = [
  { itemId: 'salada-tomate', variacao: 18, manchete: 'Tomate sobe de novo na feira: a salada de tomate ficou ainda mais cara.' },
  { itemId: 'peru', variacao: 12, manchete: 'Últimas unidades de peru: o mercado remarcou o preço para cima.' },
  { itemId: 'farofa-pronta', variacao: 10, manchete: 'Cebola cara puxa a farofa pronta outra vez.' },
  { itemId: 'espumante', variacao: 15, manchete: 'Espumante importado remarcado na véspera da festa.' },
  { itemId: 'panetone', variacao: 9, manchete: 'Panetone de marca famosa com preço de presente.' },
  { itemId: 'pernil', variacao: -12, manchete: 'Promoção relâmpago: pernil suíno com desconto no açougue.' },
  { itemId: 'frango', variacao: -10, manchete: 'Frango caipira em oferta para quem compra para a família toda.' },
  { itemId: 'pave', variacao: -8, manchete: 'Chocolate em promoção: o pavê ficou ainda mais barato.' },
  { itemId: 'salada-folhas', variacao: -9, manchete: 'Folhas verdes da estação com preço de feira.' },
  { itemId: 'chester', variacao: 8, manchete: 'Ave natalina temperada remarcada na véspera.' },
];

export function criarRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function gerarEventos(seed: number, rodadas = 3): EventoPreco[] {
  const rng = criarRng(seed);
  const pool = [...MANCHETES];
  const eventos: EventoPreco[] = [];
  for (let rodada = 1; rodada <= rodadas && pool.length > 0; rodada++) {
    const idx = Math.floor(rng() * pool.length);
    const [sorteado] = pool.splice(idx, 1);
    eventos.push({ rodada, ...sorteado });
  }
  return eventos;
}

export function itemPorId(id: string): Item {
  const item = CATALOGO.find((i) => i.id === id);
  if (!item) throw new Error(`Item desconhecido: ${id}`);
  return item;
}

export function itensDaCategoria(categoria: Categoria): Item[] {
  return CATALOGO.filter((i) => i.categoria === categoria);
}

export function arredondar(valor: number): number {
  return Math.round(valor * 100) / 100;
}

export function precoAtual(item: Item, eventos: EventoPreco[] = []): number {
  let preco = item.precoBase * (1 + item.ipca / 100);
  for (const evento of eventos) {
    if (evento.itemId === item.id) preco *= 1 + evento.variacao / 100;
  }
  return arredondar(preco);
}

export function totalCeia(escolhas: Escolhas, convidados: number, eventos: EventoPreco[] = []): number {
  const porPessoa = CATEGORIAS.reduce(
    (soma, c) => soma + precoAtual(itemPorId(escolhas[c.id]), eventos),
    0,
  );
  return arredondar(porPessoa * convidados);
}

export function satisfacaoMedia(escolhas: Escolhas): number {
  const soma = CATEGORIAS.reduce((s, c) => s + itemPorId(escolhas[c.id]).satisfacao, 0);
  return Math.round((soma / CATEGORIAS.length) * 10) / 10;
}

export interface Avaliacao {
  total: number;
  porPessoa: number;
  satisfacao: number;
  dentroDoOrcamento: boolean;
  sobra: number;
  pontos: number;
  veredito: string;
}

export function avaliar(
  escolhas: Escolhas,
  convidados: number,
  orcamento: number,
  eventos: EventoPreco[] = [],
): Avaliacao {
  const total = totalCeia(escolhas, convidados, eventos);
  const satisfacao = satisfacaoMedia(escolhas);
  const sobra = arredondar(orcamento - total);
  const dentro = sobra >= 0;
  const bonusSobra = dentro ? Math.min(150, (sobra / Math.max(orcamento, 1)) * 300) : 0;
  const penalidade = dentro ? 0 : Math.min(500, (Math.abs(sobra) / Math.max(orcamento, 1)) * 800);
  const pontos = Math.max(0, Math.round(satisfacao * 8.5 + bonusSobra - penalidade));
  const veredito = !dentro
    ? 'A ceia estourou o orçamento — troque o item mais caro e tente de novo.'
    : satisfacao >= 88
      ? 'Ceia de festa grande: família feliz e bolso inteiro.'
      : satisfacao >= 80
        ? 'Ceia completa e honesta: ninguém sai da mesa reclamando.'
        : satisfacao >= 72
          ? 'Ceia enxuta: coube no bolso, mas a família sentiu falta de um capricho.'
          : 'Coube no bolso, mas a mesa ficou triste. Dá para trocar melhor.';
  return {
    total,
    porPessoa: convidados > 0 ? arredondar(total / convidados) : 0,
    satisfacao,
    dentroDoOrcamento: dentro,
    sobra,
    pontos,
    veredito,
  };
}

export interface Troca {
  categoria: Categoria;
  de: Item;
  para: Item;
  economiaPorPessoa: number;
  deltaSatisfacao: number;
  explicacao: string;
}

export function explicarTrocas(
  escolhas: Escolhas,
  convidados: number,
  eventos: EventoPreco[] = [],
): { trocas: Troca[]; totalOriginal: number; totalFinal: number; economia: number } {
  const trocas: Troca[] = [];
  for (const c of CATEGORIAS) {
    const original = itemPorId(LISTA_ORIGINAL[c.id]);
    const escolhido = itemPorId(escolhas[c.id]);
    if (original.id === escolhido.id) continue;
    const economiaPorPessoa = arredondar(precoAtual(original, eventos) - precoAtual(escolhido, eventos));
    const deltaSatisfacao = escolhido.satisfacao - original.satisfacao;
    const efeito = deltaSatisfacao > 0
      ? `e ainda agradou mais (+${deltaSatisfacao} de satisfação)`
      : deltaSatisfacao === 0
        ? 'sem perder nada de satisfação'
        : `com ${Math.abs(deltaSatisfacao)} pontos a menos de satisfação`;
    trocas.push({
      categoria: c.id,
      de: original,
      para: escolhido,
      economiaPorPessoa,
      deltaSatisfacao,
      explicacao: `${original.nome} → ${escolhido.nome}: ${formatarBRL(economiaPorPessoa * convidados)} de economia para ${convidados} convidados, ${efeito}. ${escolhido.nota}`,
    });
  }
  const totalOriginal = totalCeia(LISTA_ORIGINAL, convidados, eventos);
  const totalFinal = totalCeia(escolhas, convidados, eventos);
  return { trocas, totalOriginal, totalFinal, economia: arredondar(totalOriginal - totalFinal) };
}

export function sugerirTroca(
  escolhas: Escolhas,
  eventos: EventoPreco[] = [],
): { categoria: Categoria; para: Item; economiaPorPessoa: number } | null {
  let melhor: { categoria: Categoria; para: Item; economiaPorPessoa: number; nota: number } | null = null;
  for (const c of CATEGORIAS) {
    const atual = itemPorId(escolhas[c.id]);
    for (const candidato of itensDaCategoria(c.id)) {
      if (candidato.id === atual.id) continue;
      const economia = precoAtual(atual, eventos) - precoAtual(candidato, eventos);
      if (economia <= 0) continue;
      const perda = Math.max(0, atual.satisfacao - candidato.satisfacao);
      const nota = economia / (1 + perda);
      if (!melhor || nota > melhor.nota) {
        melhor = { categoria: c.id, para: candidato, economiaPorPessoa: arredondar(economia), nota };
      }
    }
  }
  return melhor
    ? { categoria: melhor.categoria, para: melhor.para, economiaPorPessoa: melhor.economiaPorPessoa }
    : null;
}

export function validarSetup(orcamento: number, convidados: number): string[] {
  const erros: string[] = [];
  if (!Number.isFinite(orcamento) || orcamento < 50) erros.push('Orçamento mínimo de R$ 50 para a ceia fazer sentido.');
  if (orcamento > 100000) erros.push('Orçamento acima de R$ 100.000 não é ceia, é banquete de casamento.');
  if (!Number.isInteger(convidados) || convidados < 2) erros.push('A ceia precisa de pelo menos 2 convidados.');
  if (convidados > 40) erros.push('No máximo 40 convidados por partida.');
  return erros;
}

export function orcamentoSugerido(convidados: number, nivel: 'apertado' | 'justo' | 'folga'): number {
  const porPessoa = nivel === 'apertado' ? 38 : nivel === 'justo' ? 52 : 75;
  return porPessoa * convidados;
}

export function formatarBRL(valor: number): string {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function formatarVariacao(variacao: number): string {
  const sinal = variacao > 0 ? '+' : '';
  return `${sinal}${variacao.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`;
}
