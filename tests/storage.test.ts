import { describe, expect, it } from 'vitest';
import { carregarRecordes, limparRecordes, salvarRecorde, sanitizarRecordes } from '../src/lib/storage';

function fakeStorage(): Storage {
  const mapa = new Map<string, string>();
  return {
    getItem: (k: string) => mapa.get(k) ?? null,
    setItem: (k: string, v: string) => { mapa.set(k, v); },
    removeItem: (k: string) => { mapa.delete(k); },
    clear: () => mapa.clear(),
    key: () => null,
    length: 0,
  } as Storage;
}

describe('recordes locais', () => {
  it('começa vazio', () => {
    expect(carregarRecordes(fakeStorage())).toEqual([]);
  });
  it('salva e ordena por pontos', () => {
    const s = fakeStorage();
    salvarRecorde({ pontos: 500, economia: 100, satisfacao: 80, convidados: 8, data: '16/12/2026' }, s);
    const lista = salvarRecorde({ pontos: 900, economia: 200, satisfacao: 90, convidados: 8, data: '16/12/2026' }, s);
    expect(lista[0].pontos).toBe(900);
    expect(carregarRecordes(s)).toHaveLength(2);
  });
  it('mantém no máximo 5', () => {
    const s = fakeStorage();
    for (let i = 0; i < 8; i++) {
      salvarRecorde({ pontos: i * 100, economia: 0, satisfacao: 80, convidados: 8, data: '' }, s);
    }
    expect(carregarRecordes(s)).toHaveLength(5);
  });
  it('dado corrompido volta vazio', () => {
    const s = fakeStorage();
    s.setItem('ceia-que-cabe:recordes:v1', '{quebrado');
    expect(carregarRecordes(s)).toEqual([]);
  });
  it('sanitiza valores absurdos', () => {
    const lista = sanitizarRecordes([{ pontos: -5, economia: 'x', satisfacao: 9999, convidados: 999, data: 42 }]);
    expect(lista[0].pontos).toBe(0);
    expect(lista[0].satisfacao).toBe(100);
    expect(lista[0].convidados).toBe(40);
    expect(lista[0].data).toBe('');
  });
  it('recusa texto gigante antes do parse (regressão auditoria 16/12)', () => {
    const s = fakeStorage();
    const gigante = JSON.stringify(Array.from({ length: 5000 }, () => (
      { pontos: 1, economia: 0, satisfacao: 1, convidados: 2, data: '' }
    )));
    expect(gigante.length).toBeGreaterThan(65536);
    s.setItem('ceia-que-cabe:recordes:v1', gigante);
    expect(carregarRecordes(s)).toEqual([]);
  });
  it('limpa recordes', () => {
    const s = fakeStorage();
    salvarRecorde({ pontos: 1, economia: 0, satisfacao: 1, convidados: 2, data: '' }, s);
    limparRecordes(s);
    expect(carregarRecordes(s)).toEqual([]);
  });
});
