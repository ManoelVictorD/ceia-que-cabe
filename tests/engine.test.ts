import { describe, expect, it } from 'vitest';
import {
  CATALOGO,
  CATEGORIAS,
  LISTA_ORIGINAL,
  avaliar,
  explicarTrocas,
  formatarBRL,
  formatarVariacao,
  gerarEventos,
  itemPorId,
  itensDaCategoria,
  orcamentoSugerido,
  precoAtual,
  satisfacaoMedia,
  sugerirTroca,
  totalCeia,
  validarSetup,
  type Escolhas,
} from '../src/lib/engine';

const economica: Escolhas = {
  proteina: 'pernil',
  acompanhamento: 'farofa-caseira',
  salada: 'salada-folhas',
  sobremesa: 'pave',
  bebida: 'espumante-nacional',
};

describe('catálogo e IPCA real', () => {
  it('tem 5 categorias e itens em todas', () => {
    expect(CATEGORIAS).toHaveLength(5);
    for (const c of CATEGORIAS) expect(itensDaCategoria(c.id).length).toBeGreaterThanOrEqual(4);
  });
  it('tomate carrega +43,36% oficial', () => {
    const tomate = itemPorId('salada-tomate');
    expect(tomate.ipca).toBe(43.36);
    expect(tomate.ipcaOficial).toBe(true);
  });
  it('carnes carregam +3,54% oficial', () => {
    for (const id of ['peru', 'chester', 'pernil', 'frango']) {
      expect(itemPorId(id).ipca).toBe(3.54);
      expect(itemPorId(id).ipcaOficial).toBe(true);
    }
  });
  it('cebola +18,40% está na farofa pronta', () => {
    expect(itemPorId('farofa-pronta').ipca).toBe(18.4);
  });
  it('ids são únicos', () => {
    expect(new Set(CATALOGO.map((i) => i.id)).size).toBe(CATALOGO.length);
  });
  it('satisfação entre 0 e 100 em todo o catálogo', () => {
    for (const i of CATALOGO) {
      expect(i.satisfacao).toBeGreaterThan(0);
      expect(i.satisfacao).toBeLessThanOrEqual(100);
    }
  });
  it('item desconhecido lança erro', () => {
    expect(() => itemPorId('caviar')).toThrow();
  });
});

describe('preços', () => {
  it('preço atual aplica o IPCA do item', () => {
    expect(precoAtual(itemPorId('salada-tomate'))).toBeCloseTo(12 * 1.4336, 2);
  });
  it('evento de alta sobe o preço', () => {
    const sem = precoAtual(itemPorId('peru'));
    const com = precoAtual(itemPorId('peru'), [{ rodada: 1, itemId: 'peru', variacao: 12, manchete: 'x' }]);
    expect(com).toBeGreaterThan(sem);
  });
  it('evento de promoção derruba o preço', () => {
    const sem = precoAtual(itemPorId('pernil'));
    const com = precoAtual(itemPorId('pernil'), [{ rodada: 1, itemId: 'pernil', variacao: -12, manchete: 'x' }]);
    expect(com).toBeLessThan(sem);
  });
  it('evento de outro item não afeta', () => {
    const sem = precoAtual(itemPorId('peru'));
    const com = precoAtual(itemPorId('peru'), [{ rodada: 1, itemId: 'pave', variacao: 50, manchete: 'x' }]);
    expect(com).toBe(sem);
  });
  it('total escala com convidados', () => {
    expect(totalCeia(economica, 16)).toBeCloseTo(totalCeia(economica, 8) * 2, 1);
  });
  it('lista original custa mais que a econômica', () => {
    expect(totalCeia(LISTA_ORIGINAL, 8)).toBeGreaterThan(totalCeia(economica, 8));
  });
});

describe('eventos de mercado', () => {
  it('gera 3 rodadas', () => {
    expect(gerarEventos(42)).toHaveLength(3);
  });
  it('mesmo seed, mesmos eventos', () => {
    expect(gerarEventos(7)).toEqual(gerarEventos(7));
  });
  it('seeds diferentes tendem a diferir', () => {
    expect(gerarEventos(1)).not.toEqual(gerarEventos(999));
  });
  it('não repete item entre rodadas', () => {
    const ids = gerarEventos(123).map((e) => e.itemId);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it('rodadas numeradas de 1 a 3', () => {
    expect(gerarEventos(5).map((e) => e.rodada)).toEqual([1, 2, 3]);
  });
  it('todo evento aponta para item do catálogo', () => {
    for (const e of gerarEventos(2026)) expect(() => itemPorId(e.itemId)).not.toThrow();
  });
});

describe('avaliação', () => {
  it('econômica cabe no orçamento justo de 8', () => {
    const a = avaliar(economica, 8, orcamentoSugerido(8, 'justo'));
    expect(a.dentroDoOrcamento).toBe(true);
    expect(a.sobra).toBeGreaterThan(0);
  });
  it('lista original estoura o orçamento justo', () => {
    const a = avaliar(LISTA_ORIGINAL, 8, orcamentoSugerido(8, 'justo'));
    expect(a.dentroDoOrcamento).toBe(false);
  });
  it('estourar derruba os pontos', () => {
    const dentro = avaliar(economica, 8, 10000);
    const fora = avaliar(economica, 8, 100);
    expect(fora.pontos).toBeLessThan(dentro.pontos);
  });
  it('pontos nunca negativos', () => {
    expect(avaliar(LISTA_ORIGINAL, 40, 50).pontos).toBeGreaterThanOrEqual(0);
  });
  it('por pessoa é total dividido', () => {
    const a = avaliar(economica, 8, 10000);
    expect(a.porPessoa).toBeCloseTo(a.total / 8, 1);
  });
  it('satisfação média da econômica é alta', () => {
    expect(satisfacaoMedia(economica)).toBeGreaterThanOrEqual(85);
  });
  it('veredito de estouro orienta a troca', () => {
    expect(avaliar(LISTA_ORIGINAL, 8, 100).veredito).toContain('estourou');
  });
});

describe('trocas explicadas', () => {
  it('explica cada categoria trocada', () => {
    const r = explicarTrocas(economica, 8);
    expect(r.trocas).toHaveLength(5);
    for (const t of r.trocas) expect(t.explicacao).toContain('economia');
  });
  it('sem troca, sem explicação e economia zero', () => {
    const r = explicarTrocas({ ...LISTA_ORIGINAL }, 8);
    expect(r.trocas).toHaveLength(0);
    expect(r.economia).toBe(0);
  });
  it('economia é original menos final', () => {
    const r = explicarTrocas(economica, 8);
    expect(r.economia).toBeCloseTo(r.totalOriginal - r.totalFinal, 2);
    expect(r.economia).toBeGreaterThan(100);
  });
  it('pavê agrada mais que panetone famoso', () => {
    const r = explicarTrocas(economica, 8);
    const sobremesa = r.trocas.find((t) => t.categoria === 'sobremesa');
    expect(sobremesa?.deltaSatisfacao).toBeGreaterThan(0);
  });
  it('sugestão de troca economiza de verdade', () => {
    const s = sugerirTroca({ ...LISTA_ORIGINAL });
    expect(s).not.toBeNull();
    expect(s!.economiaPorPessoa).toBeGreaterThan(0);
  });
  it('sem troca possível quando já é o mais barato', () => {
    const barata: Escolhas = {
      proteina: 'lentilha', acompanhamento: 'arroz-cenoura', salada: 'cenoura-beterraba',
      sobremesa: 'gelatina', bebida: 'refrigerante',
    };
    expect(sugerirTroca(barata)).toBeNull();
  });
});

describe('setup e formatação', () => {
  it('setup válido não tem erro', () => {
    expect(validarSetup(416, 8)).toEqual([]);
  });
  it('orçamento baixo é rejeitado', () => {
    expect(validarSetup(10, 8).length).toBeGreaterThan(0);
  });
  it('convidados fora da faixa são rejeitados', () => {
    expect(validarSetup(416, 1).length).toBeGreaterThan(0);
    expect(validarSetup(416, 41).length).toBeGreaterThan(0);
    expect(validarSetup(416, 8.5).length).toBeGreaterThan(0);
  });
  it('orçamento sugerido cresce com o nível', () => {
    expect(orcamentoSugerido(8, 'apertado')).toBeLessThan(orcamentoSugerido(8, 'justo'));
    expect(orcamentoSugerido(8, 'justo')).toBeLessThan(orcamentoSugerido(8, 'folga'));
  });
  it('formata BRL em pt-BR', () => {
    expect(formatarBRL(1234.5)).toContain('1.234,50');
  });
  it('formata variação com sinal e vírgula', () => {
    expect(formatarVariacao(43.36)).toBe('+43,36%');
    expect(formatarVariacao(-12)).toBe('-12,00%');
  });
});
