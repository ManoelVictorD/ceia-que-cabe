import { describe, expect, it } from 'vitest';
import {
  CATEGORIAS,
  avaliar,
  criarRng,
  explicarTrocas,
  gerarEventos,
  itensDaCategoria,
  orcamentoSugerido,
  precoAtual,
  satisfacaoMedia,
  sugerirTroca,
  totalCeia,
  validarSetup,
  type Escolhas,
} from '../src/lib/engine';
import { sanitizarRecordes } from '../src/lib/storage';

// Fuzz determinístico (seed fixa): entrada hostil/malformada nunca gera
// NaN, exceção inesperada ou resultado fora dos limites do domínio.
function rng(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1103515245 + 12345) % 2147483648;
    return s / 2147483648;
  };
}

function escolhasAleatorias(r: () => number): Escolhas {
  const escolhas = {} as Escolhas;
  for (const c of CATEGORIAS) {
    const itens = itensDaCategoria(c.id);
    escolhas[c.id] = itens[Math.floor(r() * itens.length)]!.id;
  }
  return escolhas;
}

describe('fuzz (seed fixa)', () => {
  it('fuzz 2000: avaliação sempre finita e coerente', () => {
    const r = rng(42);
    for (let i = 0; i < 2000; i += 1) {
      const escolhas = escolhasAleatorias(r);
      const convidados = 1 + Math.floor(r() * 60);
      const orcamento = (r() - 0.2) * 200000;
      const eventos = gerarEventos(Math.floor(r() * 1e9));
      const a = avaliar(escolhas, convidados, orcamento, eventos);
      for (const v of [a.total, a.porPessoa, a.satisfacao, a.sobra, a.pontos]) {
        expect(Number.isFinite(v)).toBe(true);
      }
      expect(a.total).toBeGreaterThanOrEqual(0);
      expect(a.satisfacao).toBeGreaterThanOrEqual(0);
      expect(a.satisfacao).toBeLessThanOrEqual(100);
      expect(a.pontos).toBeGreaterThanOrEqual(0);
      expect(a.dentroDoOrcamento).toBe(a.sobra >= 0);
      expect(typeof a.veredito).toBe('string');
      expect(a.veredito.length).toBeGreaterThan(0);
    }
  });

  it('fuzz 1000: total, satisfação, trocas e sugestão nunca NaN', () => {
    const r = rng(7);
    for (let i = 0; i < 1000; i += 1) {
      const escolhas = escolhasAleatorias(r);
      const convidados = 1 + Math.floor(r() * 40);
      const eventos = gerarEventos(Math.floor(r() * 1e9), Math.floor(r() * 6));
      expect(Number.isFinite(totalCeia(escolhas, convidados, eventos))).toBe(true);
      expect(totalCeia(escolhas, convidados, eventos)).toBeGreaterThanOrEqual(0);
      const sat = satisfacaoMedia(escolhas);
      expect(sat).toBeGreaterThanOrEqual(0);
      expect(sat).toBeLessThanOrEqual(100);
      const ex = explicarTrocas(escolhas, convidados, eventos);
      for (const v of [ex.totalOriginal, ex.totalFinal, ex.economia]) {
        expect(Number.isFinite(v)).toBe(true);
      }
      const sug = sugerirTroca(escolhas, eventos);
      if (sug !== null) {
        expect(Number.isFinite(sug.economiaPorPessoa)).toBe(true);
        expect(sug.economiaPorPessoa).toBeGreaterThan(0);
      }
      for (const c of CATEGORIAS) {
        for (const item of itensDaCategoria(c.id)) {
          const preco = precoAtual(item, eventos);
          expect(Number.isFinite(preco)).toBe(true);
          expect(preco).toBeGreaterThan(0);
        }
      }
    }
  });

  it('fuzz 2000: validarSetup e orçamento sugerido com entrada hostil', () => {
    const r = rng(99);
    const hostis = [Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY, -1, 0, 1e12];
    for (let i = 0; i < 2000; i += 1) {
      const orcamento = r() < 0.2 ? hostis[Math.floor(r() * hostis.length)]! : (r() - 0.5) * 300000;
      const convidados = r() < 0.2 ? hostis[Math.floor(r() * hostis.length)]! : (r() - 0.5) * 100;
      const erros = validarSetup(orcamento, convidados);
      expect(Array.isArray(erros)).toBe(true);
      for (const e of erros) expect(typeof e).toBe('string');
      // Setup válido só quando orçamento e convidados estão nos limites.
      const valido =
        Number.isFinite(orcamento) && orcamento >= 50 && orcamento <= 100000 &&
        Number.isInteger(convidados) && convidados >= 2 && convidados <= 40;
      expect(erros.length === 0).toBe(valido);
      const nivel = (['apertado', 'justo', 'folga'] as const)[Math.floor(r() * 3)]!;
      const sugerido = orcamentoSugerido(Math.max(0, Math.floor(r() * 40)), nivel);
      expect(Number.isFinite(sugerido)).toBe(true);
      expect(sugerido).toBeGreaterThanOrEqual(0);
    }
  });

  it('fuzz 1000: gerarEventos com seed/rodadas aleatórias é determinístico e limitado', () => {
    const r = rng(1234);
    for (let i = 0; i < 1000; i += 1) {
      const seed = Math.floor((r() - 0.5) * 2e9);
      const rodadas = Math.floor(r() * 10);
      const eventos = gerarEventos(seed, rodadas);
      expect(eventos).toEqual(gerarEventos(seed, rodadas));
      expect(eventos.length).toBeLessThanOrEqual(Math.max(0, rodadas));
      const ids = new Set(eventos.map((e) => e.itemId));
      expect(ids.size).toBe(eventos.length);
      for (const e of eventos) expect(Number.isFinite(e.variacao)).toBe(true);
      const sorteio = criarRng(seed);
      for (let j = 0; j < 10; j += 1) {
        const v = sorteio();
        expect(v).toBeGreaterThanOrEqual(0);
        expect(v).toBeLessThan(1);
      }
    }
  });

  it('fuzz 1000: sanitizarRecordes com lixo aleatório nunca quebra nem estoura limites', () => {
    const r = rng(555);
    const lixo = (): unknown => {
      const sorte = r();
      if (sorte < 0.15) return null;
      if (sorte < 0.3) return (r() - 0.5) * 1e12;
      if (sorte < 0.45) return 'x'.repeat(Math.floor(r() * 100));
      if (sorte < 0.6) return [lixo(), lixo()];
      return {
        pontos: (r() - 0.3) * 1e9,
        economia: (r() - 0.3) * 1e9,
        satisfacao: (r() - 0.3) * 1000,
        convidados: (r() - 0.3) * 500,
        data: r() < 0.5 ? '2026-12-16' : 'y'.repeat(Math.floor(r() * 100)),
      };
    };
    for (let i = 0; i < 1000; i += 1) {
      const bruto = r() < 0.3 ? lixo() : Array.from({ length: Math.floor(r() * 20) }, lixo);
      const recordes = sanitizarRecordes(bruto);
      expect(Array.isArray(recordes)).toBe(true);
      expect(recordes.length).toBeLessThanOrEqual(5);
      for (const rec of recordes) {
        expect(Number.isFinite(rec.pontos)).toBe(true);
        expect(rec.pontos).toBeGreaterThanOrEqual(0);
        expect(rec.pontos).toBeLessThanOrEqual(100000);
        expect(rec.economia).toBeGreaterThanOrEqual(0);
        expect(rec.economia).toBeLessThanOrEqual(1000000);
        expect(rec.satisfacao).toBeGreaterThanOrEqual(0);
        expect(rec.satisfacao).toBeLessThanOrEqual(100);
        expect(rec.convidados).toBeGreaterThanOrEqual(0);
        expect(rec.convidados).toBeLessThanOrEqual(40);
        expect(rec.data.length).toBeLessThanOrEqual(40);
      }
      for (let j = 1; j < recordes.length; j += 1) {
        expect(recordes[j - 1]!.pontos).toBeGreaterThanOrEqual(recordes[j]!.pontos);
      }
    }
  });
});
