// ESP-14 (ISTQB 4.2.3, 2026-12-25): tabela de decisão de validarSetup.
// Condições: orçamento abaixo de R$ 50, orçamento acima de R$ 100000,
// convidados abaixo de 2 ou não inteiros, convidados acima de 40.
// Cobertura medida: 8/8 colunas viáveis executadas abaixo.
import { describe, expect, it } from 'vitest';
import { validarSetup } from '../src/lib/engine';

describe('tabela de decisão de validarSetup (ESP-14)', () => {
  const colunas: Array<{
    nome: string;
    orcamento: number;
    convidados: number;
    erros: number;
  }> = [
    { nome: 'tudo dentro da faixa', orcamento: 600, convidados: 8, erros: 0 },
    { nome: 'orçamento abaixo do mínimo', orcamento: 49, convidados: 8, erros: 1 },
    { nome: 'orçamento acima do teto', orcamento: 100001, convidados: 8, erros: 1 },
    { nome: 'convidados abaixo do mínimo', orcamento: 600, convidados: 1, erros: 1 },
    { nome: 'convidados acima do teto', orcamento: 600, convidados: 41, erros: 1 },
    { nome: 'convidados não inteiros', orcamento: 600, convidados: 8.5, erros: 1 },
    { nome: 'orçamento e convidados fora juntos', orcamento: 10, convidados: 50, erros: 2 },
    { nome: 'orçamento não finito', orcamento: Number.NaN, convidados: 8, erros: 1 },
  ];

  for (const coluna of colunas) {
    it(coluna.nome, () => {
      expect(validarSetup(coluna.orcamento, coluna.convidados)).toHaveLength(coluna.erros);
    });
  }

  it('as fronteiras exatas passam', () => {
    expect(validarSetup(50, 2)).toEqual([]);
    expect(validarSetup(100000, 40)).toEqual([]);
  });
});
