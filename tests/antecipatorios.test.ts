// Testes antecipatórios (A109, 17/12/2026): metamórfico, golden e
// combinatorial sobre o motor da ceia.
import { describe, expect, it } from 'vitest';
import {
  LISTA_ORIGINAL, gerarEventos, itensDaCategoria, orcamentoSugerido,
  satisfacaoMedia, totalCeia, validarSetup,
} from '../src/lib/engine';

describe('antecipatórios — metamórfico', () => {
  it('dobrar convidados nunca barateia o total da mesma lista', () => {
    for (const n of [2, 4, 8, 16]) {
      expect(totalCeia(LISTA_ORIGINAL, n * 2)).toBeGreaterThanOrEqual(totalCeia(LISTA_ORIGINAL, n));
    }
  });
  it('orçamento sugerido cresce com convidados e com o nível', () => {
    expect(orcamentoSugerido(16, 'justo')).toBeGreaterThan(orcamentoSugerido(8, 'justo'));
    expect(orcamentoSugerido(8, 'folga')).toBeGreaterThan(orcamentoSugerido(8, 'apertado'));
  });
  it('mesma semente gera os mesmos eventos de preço (determinismo)', () => {
    expect(gerarEventos(20261216)).toEqual(gerarEventos(20261216));
  });
});

describe('antecipatórios — golden + combinatorial', () => {
  it('golden: setup inválido é recusado com motivo', () => {
    expect(validarSetup(0, 8)[0]).toContain('Orçamento mínimo');
    expect(validarSetup(500, 1)[0]).toContain('pelo menos 2 convidados');
    expect(validarSetup(500, 8)).toEqual([]);
  });
  it('combinatorial: toda categoria tem opção e satisfação fica em 0–100', () => {
    for (const categoria of Object.keys(LISTA_ORIGINAL) as Array<keyof typeof LISTA_ORIGINAL>) {
      expect(itensDaCategoria(categoria).length).toBeGreaterThan(1);
    }
    const s = satisfacaoMedia(LISTA_ORIGINAL);
    expect(s).toBeGreaterThanOrEqual(0);
    expect(s).toBeLessThanOrEqual(100);
  });
});
