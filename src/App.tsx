import { useEffect, useMemo, useState } from 'react';
import {
  CATEGORIAS,
  IPCA_ALIMENTACAO,
  IPCA_FONTE,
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
  sugerirTroca,
  validarSetup,
  type Categoria,
  type Escolhas,
} from './lib/engine';
import { carregarRecordes, limparRecordes, salvarRecorde, type Recorde } from './lib/storage';

const ABAS = ['Jogar', 'Preços do IPCA', 'Recordes', 'Regras e fontes'] as const;
type Aba = (typeof ABAS)[number];
type Nivel = 'apertado' | 'justo' | 'folga';

export default function App() {
  const [aba, setAba] = useState<Aba>('Jogar');

  // Título único por aba (WCAG 2.4.2): quem navega por leitor de tela
  // ou volta pela aba do navegador sabe em que parte do jogo está.
  useEffect(() => {
    const titulos: Record<Aba, string> = {
      Jogar: 'Jogar: Ceia Que Cabe',
      'Preços do IPCA': 'Preços do IPCA: Ceia Que Cabe',
      Recordes: 'Recordes da família: Ceia Que Cabe',
      'Regras e fontes': 'Regras e fontes: Ceia Que Cabe',
    };
    document.title = titulos[aba];
  }, [aba]);
  const [convidados, setConvidados] = useState(8);
  const [nivel, setNivel] = useState<Nivel>('justo');
  const [orcamento, setOrcamento] = useState(orcamentoSugerido(8, 'justo'));
  const [escolhas, setEscolhas] = useState<Escolhas>({ ...LISTA_ORIGINAL });
  const [seed, setSeed] = useState(20261216);
  const [rodada, setRodada] = useState(0);
  const [finalizado, setFinalizado] = useState(false);
  const [recordes, setRecordes] = useState<Recorde[]>(() => carregarRecordes());
  const [aviso, setAviso] = useState('');

  const eventos = useMemo(() => gerarEventos(seed, 3), [seed]);
  const eventosAtivos = eventos.slice(0, rodada);
  const avaliacao = avaliar(escolhas, convidados, orcamento, eventosAtivos);
  const comparacao = explicarTrocas(escolhas, convidados, eventosAtivos);
  const sugestao = sugerirTroca(escolhas, eventosAtivos);
  const erros = validarSetup(orcamento, convidados);
  const usoOrcamento = orcamento > 0 ? Math.min(100, (avaliacao.total / orcamento) * 100) : 100;

  function mudarConvidados(n: number) {
    const valor = Math.max(2, Math.min(40, Number.isFinite(n) ? n : 2));
    setConvidados(valor);
    setOrcamento(orcamentoSugerido(valor, nivel));
  }

  function mudarNivel(novo: Nivel) {
    setNivel(novo);
    setOrcamento(orcamentoSugerido(convidados, novo));
  }

  function escolher(categoria: Categoria, id: string) {
    setEscolhas((atual) => ({ ...atual, [categoria]: id }));
    setFinalizado(false);
  }

  function irAoMercado() {
    if (rodada >= eventos.length) return;
    const evento = eventos[rodada];
    setRodada(rodada + 1);
    setFinalizado(false);
    setAviso(`Rodada ${evento.rodada} no mercado: ${evento.manchete}`);
  }

  function novaPartida() {
    setSeed((s) => s + 7919);
    setRodada(0);
    setEscolhas({ ...LISTA_ORIGINAL });
    setFinalizado(false);
    setAviso('Nova partida: a lista de sempre voltou para o carrinho. Boa troca!');
  }

  function finalizar() {
    if (erros.length > 0) {
      setAviso(erros[0]);
      return;
    }
    setFinalizado(true);
    const lista = salvarRecorde({
      pontos: avaliacao.pontos,
      economia: comparacao.economia,
      satisfacao: avaliacao.satisfacao,
      convidados,
      data: new Date().toLocaleDateString('pt-BR'),
    });
    setRecordes(lista);
    setAviso(`Ceia fechada com ${avaliacao.pontos} pontos. ${avaliacao.veredito}`);
  }

  return (
    <div className="min-h-screen">
      <a className="skip-link" href="#conteudo">Pular para o jogo</a>
      <header className="hero">
        <div className="hero-luzes" aria-hidden="true" />
        <p className="hero-selo">Jogo de dezembro · preços reais do IPCA</p>
        <h1>Ceia Que Cabe</h1>
        <p className="hero-sub">
          Monte a ceia da família sem estourar o orçamento. O tomate subiu{' '}
          <strong>+43,36%</strong> em novembro, as carnes <strong>+3,54%</strong> e a cebola{' '}
          <strong>+18,40%</strong>, troque o item certo e mantenha a festa de pé.
        </p>
        <p className="hero-fonte">Fonte dos preços: {IPCA_FONTE}. Alimentação no mês: +1,70%.</p>
      </header>

      <nav className="abas" role="tablist" aria-label="Seções do jogo">
        {ABAS.map((nome) => (
          <button
            key={nome}
            role="tab"
            aria-selected={aba === nome}
            className={aba === nome ? 'aba ativa' : 'aba'}
            onClick={() => setAba(nome)}
          >
            {nome}
          </button>
        ))}
      </nav>

      <main id="conteudo" className="conteudo">
        <p className="sr-only" role="status" aria-live="polite">{aviso}</p>

        {aba === 'Jogar' && (
          <>
            <section className="painel setup" aria-labelledby="setup-titulo">
              <h2 id="setup-titulo">1 · A mesa e o bolso</h2>
              <div className="setup-grade">
                <label>
                  Convidados
                  <input
                    type="number" min={2} max={40} value={convidados}
                    onChange={(e) => mudarConvidados(Number(e.target.value))}
                  />
                </label>
                <fieldset>
                  <legend>Orçamento</legend>
                  <div className="niveis">
                    {(['apertado', 'justo', 'folga'] as Nivel[]).map((n) => (
                      <button
                        key={n} type="button" aria-pressed={nivel === n}
                        className={nivel === n ? 'nivel ativo' : 'nivel'}
                        onClick={() => mudarNivel(n)}
                      >
                        {n === 'apertado' ? 'Apertado' : n === 'justo' ? 'Justo' : 'Com folga'}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <label>
                  Orçamento total (R$)
                  <input
                    type="number" min={50} step={10} value={orcamento}
                    onChange={(e) => setOrcamento(Number(e.target.value))}
                  />
                </label>
              </div>
              {erros.length > 0 && <p className="erro" role="alert">{erros[0]}</p>}
            </section>

            <section className="medidores" aria-label="Resumo da ceia">
              <div className="medidor">
                <span>Total da ceia</span>
                <strong className={avaliacao.dentroDoOrcamento ? 'ok' : 'estourou'}>
                  {formatarBRL(avaliacao.total)}
                </strong>
                <div className="barra" role="progressbar" aria-label="Uso do orçamento"
                  aria-valuenow={Math.round(usoOrcamento)} aria-valuemin={0} aria-valuemax={100}>
                  <div className={avaliacao.dentroDoOrcamento ? 'barra-fill' : 'barra-fill estourou'}
                    style={{ width: `${usoOrcamento}%` }} />
                </div>
                <small>
                  {avaliacao.dentroDoOrcamento
                    ? `Sobram ${formatarBRL(avaliacao.sobra)} de ${formatarBRL(orcamento)}`
                    : `Estourou ${formatarBRL(Math.abs(avaliacao.sobra))} além de ${formatarBRL(orcamento)}`}
                  {' · '}{formatarBRL(avaliacao.porPessoa)} por pessoa
                </small>
              </div>
              <div className="medidor">
                <span>Satisfação da família</span>
                <strong>{avaliacao.satisfacao.toLocaleString('pt-BR')}/100</strong>
                <div className="barra" role="progressbar" aria-label="Satisfação da família"
                  aria-valuenow={Math.round(avaliacao.satisfacao)} aria-valuemin={0} aria-valuemax={100}>
                  <div className="barra-fill satisfacao" style={{ width: `${avaliacao.satisfacao}%` }} />
                </div>
                <small>Lista de sempre: {formatarBRL(comparacao.totalOriginal)} · economia até aqui: {formatarBRL(comparacao.economia)}</small>
              </div>
              <div className="medidor pontos">
                <span>Pontos</span>
                <strong>{avaliacao.pontos}</strong>
                <small>Satisfação manda; sobra ajuda; estourar derruba.</small>
              </div>
            </section>

            <section className="painel" aria-labelledby="cardapio-titulo">
              <h2 id="cardapio-titulo">2 · Monte o cardápio (um item por categoria)</h2>
              {CATEGORIAS.map((categoria) => (
                <fieldset key={categoria.id} className="categoria">
                  <legend>{categoria.icone} {categoria.rotulo}</legend>
                  <div className="itens">
                    {itensDaCategoria(categoria.id).map((item) => {
                      const preco = precoAtual(item, eventosAtivos);
                      const selecionado = escolhas[categoria.id] === item.id;
                      const eventoItem = eventosAtivos.find((e) => e.itemId === item.id);
                      return (
                        <button
                          key={item.id} type="button" aria-pressed={selecionado}
                          className={selecionado ? 'item selecionado' : 'item'}
                          onClick={() => escolher(categoria.id, item.id)}
                        >
                          <span className="item-nome">{item.nome}</span>
                          <span className="item-preco">{formatarBRL(preco)}<small>/pessoa</small></span>
                          <span className="item-meta">
                            Satisfação {item.satisfacao} · IPCA {formatarVariacao(item.ipca)}
                            {item.ipcaOficial ? ' (oficial)' : ''}
                          </span>
                          {eventoItem && (
                            <span className={eventoItem.variacao > 0 ? 'item-evento subiu' : 'item-evento caiu'}>
                              Mercado: {formatarVariacao(eventoItem.variacao)}
                            </span>
                          )}
                          <span className="item-nota">{item.nota}</span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              ))}
            </section>

            <section className="painel mercado" aria-labelledby="mercado-titulo">
              <h2 id="mercado-titulo">3 · O mercado mexe no preço</h2>
              <p>
                São 3 rodadas de mercado: a cada ida, um item sobe ou entra em promoção,
                como na prateleira em dezembro. Ajuste as trocas depois de cada rodada.
              </p>
              {eventosAtivos.map((evento) => (
                <p key={evento.rodada} className={evento.variacao > 0 ? 'evento subiu' : 'evento caiu'}>
                  <strong>Rodada {evento.rodada}:</strong> {evento.manchete}{' '}
                  ({itemPorId(evento.itemId).nome}: {formatarVariacao(evento.variacao)})
                </p>
              ))}
              <div className="acoes">
                <button type="button" className="botao" onClick={irAoMercado} disabled={rodada >= eventos.length}>
                  {rodada >= eventos.length ? 'Mercado encerrado' : `Ir ao mercado (rodada ${rodada + 1} de 3)`}
                </button>
                {sugestao && (
                  <button
                    type="button" className="botao secundario"
                    onClick={() => escolher(sugestao.categoria, sugestao.para.id)}
                  >
                    Dica: trocar para {sugestao.para.nome} (economia de {formatarBRL(sugestao.economiaPorPessoa)}/pessoa)
                  </button>
                )}
              </div>
            </section>

            <section className="painel fechamento" aria-labelledby="fechamento-titulo">
              <h2 id="fechamento-titulo">4 · Feche a ceia</h2>
              <div className="acoes">
                <button type="button" className="botao destaque" onClick={finalizar}>
                  Fechar a ceia e ver o resultado
                </button>
                <button type="button" className="botao secundario" onClick={novaPartida}>
                  Nova partida
                </button>
              </div>
              {finalizado && (
                <div className="resultado" aria-live="polite">
                  <h3>{avaliacao.veredito}</h3>
                  <p>
                    <strong>{avaliacao.pontos} pontos</strong> · total {formatarBRL(avaliacao.total)} para{' '}
                    {convidados} convidados · satisfação {avaliacao.satisfacao.toLocaleString('pt-BR')}/100.
                  </p>
                  <p>
                    A lista de sempre custaria {formatarBRL(comparacao.totalOriginal)}.
                    Você economizou <strong>{formatarBRL(comparacao.economia)}</strong>.
                  </p>
                  {comparacao.trocas.length === 0 ? (
                    <p>Nenhuma troca: você manteve a lista de sempre inteira.</p>
                  ) : (
                    <>
                      <h4>Por que cada troca valeu a pena</h4>
                      <ul>
                        {comparacao.trocas.map((troca) => (
                          <li key={troca.categoria}>{troca.explicacao}</li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              )}
            </section>
          </>
        )}

        {aba === 'Preços do IPCA' && (
          <section className="painel">
            <h2>O que o IPCA de novembro/2026 fez com a ceia</h2>
            <p>
              Alimentação e bebidas subiram <strong>+{IPCA_ALIMENTACAO.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}%</strong>{' '}
              no mês ({IPCA_FONTE}). Dentro da ceia, três itens explicam o susto:
            </p>
            <div className="ipca-grade">
              <article className="ipca-card destaque">
                <span>Tomate</span><strong>+43,36%</strong>
                <p>A salada de tomate virou item de luxo. Folhas com manga entregam o frescor sem o tomate.</p>
              </article>
              <article className="ipca-card">
                <span>Cebola</span><strong>+18,40%</strong>
                <p>Mora na farofa pronta e no vinagrete. Farofa caseira usa menos e agrada mais.</p>
              </article>
              <article className="ipca-card">
                <span>Carnes</span><strong>+3,54%</strong>
                <p>Peru, ave natalina, pernil e frango subiram juntos, o corte escolhido é que decide a conta.</p>
              </article>
            </div>
            <p>
              No jogo, cada item carrega a variação do seu grupo: os marcados como “oficial”
              usam o número publicado do item; os demais usam a variação da alimentação
              (+1,70%) ou estimativa do grupo, sempre identificada na carta. Os preços em
              reais são referência do jogo por convidado, não cotação de mercado.
            </p>
          </section>
        )}

        {aba === 'Recordes' && (
          <section className="painel">
            <h2>Recordes neste aparelho</h2>
            {recordes.length === 0 ? (
              <p>Nenhuma ceia fechada ainda. Feche a primeira e o recorde aparece aqui.</p>
            ) : (
              <ol className="recordes">
                {recordes.map((r, i) => (
                  <li key={`${r.pontos}-${i}`}>
                    <strong>{r.pontos} pontos</strong> · economia de {formatarBRL(r.economia)} ·
                    satisfação {r.satisfacao.toLocaleString('pt-BR')}/100 · {r.convidados} convidados · {r.data}
                  </li>
                ))}
              </ol>
            )}
            <button
              type="button" className="botao secundario"
              onClick={() => { limparRecordes(); setRecordes([]); }}
            >
              Apagar recordes
            </button>
          </section>
        )}

        {aba === 'Regras e fontes' && (
          <section className="painel">
            <h2>Regras e fontes</h2>
            <ul className="regras">
              <li>Escolha convidados e orçamento, depois um item por categoria: prato principal, acompanhamento, salada, sobremesa e bebida.</li>
              <li>Você começa com a lista de sempre (peru, farofa pronta, salada de tomate, panetone famoso e espumante importado), ela costuma estourar o orçamento justo.</li>
              <li>Faça as 3 rodadas de mercado: preços sobem e promoções aparecem no meio da compra. Troque depois de cada rodada.</li>
              <li>Pontos: satisfação da família manda, sobra de orçamento ajuda, estourar derruba. O fim explica cada troca e a economia contra a lista original.</li>
              <li>Preços relativos com IPCA real de novembro/2026 ({IPCA_FONTE}): alimentação +1,70%, tomate +43,36%, carnes +3,54%, cebola +18,40%.</li>
              <li>Os valores em reais são referência do jogo por convidado para treinar a troca, confira o preço da sua cidade antes de comprar.</li>
              <li>Tudo roda no seu aparelho: sem conta, sem rede, recordes só no navegador. Navegue por teclado (Tab e Enter), cada carta é um botão.</li>
            </ul>
          </section>
        )}
      </main>

      <footer className="rodape">
        <p>Ceia Que Cabe, jogo gratuito e local. Preços relativos: {IPCA_FONTE}.</p>
      </footer>
    </div>
  );
}
