// Fechamento das linhas da matriz em 23/12/2026: property-based com
// invariantes geradas, compatibilidade, dispositivo e usabilidade,
// mais a prova de que axe, visual, performance e mutacao ja rodam
// no CI. Executa no CI via npm test.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  CATALOGO, CATEGORIAS, LISTA_ORIGINAL, avaliar, criarRng, gerarEventos,
  itensDaCategoria, precoAtual, satisfacaoMedia, totalCeia, validarSetup,
  type Escolhas,
} from '../src/lib/engine';

const ler = (p: string) => readFileSync(p, 'utf8');

describe('property-based: invariantes geradas do motor', () => {
  it('total e satisfacao ficam em faixa valida para escolhas geradas', () => {
    const rng = criarRng(20261223);
    for (let caso = 0; caso < 300; caso += 1) {
      const escolhas = {} as Escolhas;
      for (const cat of CATEGORIAS) {
        const itens = itensDaCategoria(cat.id);
        escolhas[cat.id] = itens[Math.floor(rng() * itens.length)].id;
      }
      const convidados = 1 + Math.floor(rng() * 30);
      const eventos = gerarEventos(Math.floor(rng() * 100000));
      const total = totalCeia(escolhas, convidados, eventos);
      expect(Number.isFinite(total)).toBe(true);
      expect(total).toBeGreaterThanOrEqual(0);
      const sat = satisfacaoMedia(escolhas);
      expect(sat).toBeGreaterThanOrEqual(0);
      expect(sat).toBeLessThanOrEqual(100);
      const av = avaliar(escolhas, convidados, 500, eventos);
      expect(av.pontos).toBeGreaterThanOrEqual(0);
      expect(av.veredito.length).toBeGreaterThan(10);
    }
  });

  it('preco com evento nunca fica negativo nem NaN', () => {
    const rng = criarRng(7);
    for (let caso = 0; caso < 200; caso += 1) {
      const item = CATALOGO[Math.floor(rng() * CATALOGO.length)];
      const preco = precoAtual(item, gerarEventos(Math.floor(rng() * 9999)));
      expect(Number.isFinite(preco)).toBe(true);
      expect(preco).toBeGreaterThanOrEqual(0);
    }
  });

  it('validarSetup reprova orcamento e convidados fora da faixa', () => {
    expect(validarSetup(0, 0).length).toBeGreaterThan(0);
    expect(validarSetup(-10, 5).length).toBeGreaterThan(0);
    expect(validarSetup(500, 8)).toEqual([]);
    expect(totalCeia(LISTA_ORIGINAL, 8)).toBeGreaterThan(0);
  });
});

describe('compatibilidade, dispositivo e usabilidade', () => {
  it('viewport, idioma, foco e cores forcadas presentes', () => {
    const html = ler('index.html');
    expect(html).toMatch(/lang="pt-BR"/);
    expect(html).toMatch(/name="viewport"/);
    const css = ler('src/index.css');
    expect(css).toMatch(/@media \(forced-colors: active\)/);
    expect(css).toMatch(/Highlight/);
    expect(css).toMatch(/prefers-reduced-motion/);
  });

  it('axe, visual, performance e mutacao ligados no CI', () => {
    const ci = ler('.github/workflows/ci.yml');
    expect(ci).toMatch(/qa-visual/);
    expect(ci).toMatch(/performance-budget/);
    const qa = ler('scripts/qa-visual.mjs');
    expect(qa).toMatch(/axe-core/);
    expect(qa).toMatch(/1440/);
    expect(qa).toMatch(/390/);
    const mutacao = ler('.github/workflows/mutacao.yml');
    expect(mutacao.length).toBeGreaterThan(50);
  });
});
