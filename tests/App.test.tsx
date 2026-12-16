import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from '../src/App';

describe('Ceia Que Cabe (interface)', () => {
  it('abre com título, IPCA real e cardápio', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /Ceia Que Cabe/ })).toBeInTheDocument();
    expect(screen.getAllByText(/\+43,36%/).length).toBeGreaterThan(0);
    expect(screen.getByRole('button', { name: /Peru assado tradicional/ })).toBeInTheDocument();
  });

  it('trocar o prato principal muda a seleção', async () => {
    const user = userEvent.setup();
    render(<App />);
    const pernil = screen.getByRole('button', { name: /Pernil suíno com ervas/ });
    await user.click(pernil);
    expect(pernil).toHaveAttribute('aria-pressed', 'true');
  });

  it('rodada de mercado mostra a manchete do evento', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: /Ir ao mercado \(rodada 1 de 3\)/ }));
    expect(screen.getByText(/Rodada 1:/)).toBeInTheDocument();
  });

  it('fechar a ceia mostra resultado e economia', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: /Pernil suíno com ervas/ }));
    await user.click(screen.getByRole('button', { name: /Fechar a ceia e ver o resultado/ }));
    expect(screen.getAllByText(/pontos/).length).toBeGreaterThan(0);
    expect(screen.getByText(/Você economizou/)).toBeInTheDocument();
    expect(screen.getByText(/Por que cada troca valeu a pena/)).toBeInTheDocument();
  });

  it('aba de preços explica o IPCA', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('tab', { name: 'Preços do IPCA' }));
    expect(screen.getByText(/O que o IPCA de novembro\/2026 fez com a ceia/)).toBeInTheDocument();
    expect(screen.getAllByText('+18,40%').length).toBeGreaterThan(0);
  });

  it('aba de regras cita a fonte', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('tab', { name: 'Regras e fontes' }));
    expect(screen.getAllByText(/IBGE, IPCA de novembro\/2026/).length).toBeGreaterThan(0);
  });
});
