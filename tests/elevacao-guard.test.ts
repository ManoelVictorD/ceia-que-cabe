// Elevação onda 11 (16/12/2026): guarda anti-innerHTML dinâmico,
// anti-monolito de UI em src (>800 linhas) e frescor de dados (A87/A88/A89).
// Pausa de design 10:26: nenhum arquivo de interface alterado nesta onda.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const RAIZ = process.cwd();
const SRC = join(RAIZ, "src");

function arquivos(dir: string): string[] {
  const out: string[] = [];
  for (const nome of readdirSync(dir)) {
    const caminho = join(dir, nome);
    if (statSync(caminho).isDirectory()) out.push(...arquivos(caminho));
    else if (/\.(js|mjs|ts|tsx|jsx|html)$/.test(nome) && !/\.test\./.test(nome)) out.push(caminho);
  }
  return out;
}

describe("elevação — innerHTML seguro e monolito de UI", () => {
  it("nenhum innerHTML/outerHTML/document.write/dangerouslySetInnerHTML em src", () => {
    for (const arquivo of arquivos(SRC)) {
      const codigo = readFileSync(arquivo, "utf8")
        .replace(/\/\*[\s\S]*?\*\//g, "")
        .replace(/^\s*\/\/.*$/gm, "");
      expect(codigo, arquivo).not.toMatch(/\.(innerHTML|outerHTML)\s*\+?=/);
      expect(codigo, arquivo).not.toMatch(/document\.write\s*\(/);
      expect(codigo, arquivo).not.toContain("dangerouslySetInnerHTML");
    }
  });

  it("nenhum arquivo de código em src acima de 800 linhas", () => {
    for (const arquivo of arquivos(SRC)) {
      const linhas = readFileSync(arquivo, "utf8").split("\n").length;
      expect(linhas, arquivo).toBeLessThanOrEqual(800);
    }
  });
});

describe("elevação — frescor de dados", () => {
  it("IPCA embarcado tem fonte datada dentro do teto de 180 dias", async () => {
    const { IPCA_FONTE } = await import("../src/lib/engine");
    const m = IPCA_FONTE.match(/(\d{2})\/(\d{2})\/(\d{4})/);
    expect(m).not.toBeNull();
    const data = Date.parse(`${m![3]}-${m![2]}-${m![1]}T00:00:00Z`);
    const idadeDias = (Date.now() - data) / 86400000;
    expect(idadeDias).toBeGreaterThanOrEqual(0);
    expect(idadeDias).toBeLessThanOrEqual(180);
  });
});


describe("elevação — arredondamento em centavos (mutante sobrevivente onda 11)", () => {
  it("arredondar preserva o centavo exato", async () => {
    const { arredondar } = await import("../src/lib/engine");
    expect(arredondar(10.99)).toBe(10.99);
    expect(arredondar(0.01)).toBe(0.01);
    expect(arredondar(123.45)).toBe(123.45);
  });
});
