# App de controle financeiro pessoal (Fernando Freitas)

Leia este arquivo no começo de toda sessão. Responda sempre em português do Brasil, em linguagem simples (o Fernando não é programador).

## Objetivo
App de controle financeiro pessoal para uso próprio do Fernando. Se funcionar bem, a ideia é testar com 10 a 20 pessoas, lançar versão grátis com assinatura premium pequena e, só depois, o módulo de veículos. O Fernando precisa que o app gere uma nova fonte de renda.

## Estado atual (17/12/2026)
- Protótipo web de um arquivo só: `app/index.html` (HTML, CSS e JavaScript puros, sem build, sem biblioteca externa).
- Os dados ficam no `localStorage` do navegador, chave `fin1`. Não há servidor, login nem sincronização.
- Layout de celular (padrão) e de computador (a partir de 900 px de largura, alternam sozinhos).
- Para testar: abrir `app/index.html` no navegador, ou servir a pasta `app` com um servidor local.

## Site próprio: versão principal (desde 18/12/2026)
- Endereço principal (desde 19/12/2026): https://dezpila.web.app (Firebase Hosting, site "dezpila" do projeto pila-cc93e, publicado pelo workflow .github/workflows/firebase.yml a cada push na main, com o segredo FIREBASE_SERVICE_ACCOUNT). O endereço antigo https://fernandosupermax-hub.github.io/10-pila/ (GitHub Pages, branch main, raiz) continua no ar. dezpila.web.app e github.io são bloqueados no proxy do ambiente: conferir o deploy pelos logs dos actions runs.
- Login e dados: Firebase (projeto pila-cc93e, plano Spark). Authentication com e-mail/senha; Firestore com regras em firestore.rules (cada usuário só acessa data/users/{uid}/...).
- O código do app continua sendo este app/index.html. Para publicar: copiar para o repositório e rodar `python3 build.py app/index.html` na raiz do repositório (gera index.html com site.js, config.js e fb.js), commit e push na main. Pages publica em 1 a 2 minutos.
- Cada mudança: testar em 390px e 1280px, atualizar docs/manual.md, publicar no site e mandar o mesmo link ao Fernando.
- A versão no Claude (abaixo) fica como antiga; atualizar só se o Fernando pedir.

## Versão online no Claude (desde 17/12/2026)
- Publicado como artifact do Claude: slug 67d760e4-69ad-4d4f-b88b-a27661243c1e, link https://claude.ai/artifact/Dpio8yLYAaNchg6seV5YUd. Capabilities: db, user, dictation.
- Dados: localStorage `fin1` como cópia rápida + nuvem privada em `data/users/<id>/estado` (tudo menos tx) e `.../estado/meses/<AAAA-MM>` ({tx:[...]}).
- Contas: `S.accts` [{id,n,ini,d}] (saldo = ini + lançamentos com data >= d); tx tem `a` (conta) e, se k=="tr" (transferência), `to`.
- O Fernando usa só a web: a cada mudança, republicar no mesmo slug e mandar o link.

- Aba Contas (nome desde 02/01/2027; antes era Projeção; no código segue `proj`, não renomear a chave) (18/12/2026): view `proj`, dados em `S.rec` [{id,k:'in'|'out',n,v,c,f:'AAAA-MM',m:meses ou 0}] e `S.ph` (3/6/12). Ideia pedida e ainda não feita: botão "Pagar"/"Recebi" em cada item previsto, que vira lançamento real e marca a previsão como paga.
- Emblemas (30/12/2026): `EMB` (desenhos próprios, nunca logos oficiais), `embOf(t)` reconhece pela descrição, `embRow()` é a fileira no lançamento novo, `cardArt(id)` desenha o cartão de crédito. Nada novo no estado salvo.
- Botão Atualizar (`reload`) ao lado da engrenagem de Ajustes.

- Cartões benefício (22/12/2026): `isBen(t)` = receita com categoria de vale/Benefício; `needType` obriga conta t:"ben". `benWrong()`/`benFix()` listam e corrigem os que estão em banco (`S.benOk` = ids que o usuário mandou deixar); `t.nc` = id do cartão em que o lançamento só aparece no extrato, sem mexer no saldo.
- Projetos > Realizar (28/12/2026): `BXT` "g" (Guardar, `S.boxes`) ou "r" (Realizar, `S.rz` [{id,n,e,cl,pl,d,dn,et:[{id,n}]}]). O gasto é um tx comum com `rz` (projeto), `re` (etapa; ausente = Geral) e `rt` (m/s/o); nunca duplicar o valor. Voz: `rzVoice` roda antes de boxParse e carVoice. Genérico de propósito (nada específico de obra) e enxuto: o Fernando não quer a aba amontoada. Ainda não feito: diário com fotos. Ele não quer marcar despesas antigas.
- Orçamentos (Fase 5, 20/12/2026): view `orc`, dados em `S.orc` [{id,n,d,obs,ex,it:[{id,n,q,u,obs}],fs:[{id,n,tel,p:{itemId:preço unit},fr,pz,obs,d}],win,tx (g do lançamento),bx}]. Vencedor = menor total (itens+frete) entre orçamentos completos, ou `win` escolhido. Lançamento via openForm com F.orc (o save grava o.tx). No celular entra pelo cartão orcCard da home.

- Premium (28/12/2026): `planos/{uid}` {ate:'AAAA-MM-DD' ou '', org:hot|cur|cor, d}, só o dono grava (firestore.rules); `SITE.plano` = plano de quem entrou (undefined = não sei, deixa usar). `PREM` em app/index.html tem `on:false` (bloqueio DESLIGADO até o Fernando decidir) e `its` (telas Premium). Aprovado em 29/12/2026: R$ 9,90/mês ou R$ 89/ano por Pix manual. `config/venda` {pix,nome,zap,doc,end,d} (`SITE.venda`) é preenchido por ele no painel; nunca pôr chave Pix, CPF ou WhatsApp no código (repo público). View `ass` = Assinar Premium; só o dono vê enquanto `on:false`. `premLock` só bloqueia com chave cadastrada; `premK` cuida da voz. Modo teste por conta: `org` com prefixo "t_" (ex.: "t_pix") liga tudo só naquela conta (`premOn()`, `premTst`, `premOrg`). "Ver como usuário" do dono: `VU` ""/"free"/"prem", só na memória; nas telas usar sempre `isDono()` e `myPlan()`, nunca SITE.dono/SITE.plano direto. Para LIGAR (só com a ordem dele): conferir a chave, avisar os usuários antes, trocar em termos() do site.js a frase "Hoje tudo está liberado", pôr `on:true` e ele toca na cortesia no mesmo dia. As regras não publicam sozinhas: o Fernando cola no console.

- Ligar e desligar partes do app (30/12/2026): `S.off` = {car:1} quando desligado (ausente = ligado). `MODS` lista o que aparece no quadro "O que tu quer ver no app" de Ajustes; `offMod(k)` diz se está desligado. Só esconde: nunca apagar dados. Com o carro desligado, voz e texto usam `plainParse`; financiamento e seguro seguem na aba Contas. Próximos candidatos: Projetos e cartões benefício. Todo lugar novo que mostrar o carro deve conferir `offMod("car")`.

- Saque (31/12/2026): tx `k:"tr"` com `sq:1`, `a` = banco e sem `to`; `cashBal()` soma na carteira. Tela: Transferência > "Saque em dinheiro" ou destino "Carteira em dinheiro" (`F.sq`; selects com `data-tr`); voz/texto: `SQRX` em `parse`.

- Financiamento do carro (01/01/2027): só referência, a pedido do Fernando; nunca gera conta, projeção ou despesa. `finPays(c)` acha os pagamentos reais (despesa fixa ligada em `c.fin.rec`: id, 0 = nenhuma, ausente = reconhece por nome e valor com `finFit`; ou despesa avulsa) e `finStat` soma as parcelas vencidas até `c.fin.pgt` + esses pagamentos + `adj`. Chaves antigas `fin<carro>|<mês>` em `S.pg` só aparecem se já tiverem pagamento.

## Etapas do projeto
1. Etapa 1 (em andamento): básico financeiro.
2. Etapa 2: módulo de veículos (pode virar um segundo app). Ver `docs/descritivo.md`, seção Veículos.
   Já começou (17/12/2026): aba Meu carro com abastecimento (valor, litros, km do painel), consumo médio, custo por km, km rodados no mês e histórico. Dados em `S.cars` ([{id,n,emp,fuel:[{id,d,km,l,v,tx}]}], `S.carSel` = carro aberto; o antigo `S.car` é migrado sozinho; tx null = pago pela empresa); cada abastecimento cria uma despesa na categoria Combustível ligada pelo `tx`. Próximos passos: manutenção com o carro ficando vermelho, FIPE, IPVA/seguro rateados, contatos.
   Fase 4 (20/12/2026, conceito aprovado pelo Fernando): heroCar usa carSvg(c,p,lab,"line") sobre a foto suavizada (.chbg com blur 7px); p = crit(c) (vencimento mais perto entre seguro, óleo e revisão), vermelho da traseira para a frente; entrada de 2,4 s uma vez (CARLV), sem animação repetida; corpo (c.body) e cor (c.cl, CCOL) escolhidos no cadastro com prévia #cfpv; quadros chm tocáveis desde 23/12/2026 a pedido do Fernando (act.carM grava CARM; sem escolha, mostra crit(c); pagamentos em verde). O texto abaixo sobre a foto recortada é o histórico anterior.
   Reconstruído em 18/12/2026 (visual garagem): foto de fundo img/garagem.jpg (enviada pelo Fernando; também em app/img), o carro da própria foto vira o gráfico: img/garagem-base.jpg (carro prata) + img/garagem-carro.webp (recorte vermelho do carro, posição 17.5% 33.553% 63.125% 45.395%) com clip-path da traseira para a frente; verde via hue-rotate para pagamentos; quadros carMeters (seguro, fin, óleo, rev, pneus, IPVA) escolhem o que o carro mostra (CARM). Desenhos SVG (CARP/carSvg) ficaram no código mas sem uso, porque o Fernando achou feios. Campos novos opcionais no carro: mk, mod, ano, pl, fu, tq, body, cl, ph (foto jpeg base64 reduzida); no abastecimento: ft, po, full; gastos em c.exp [{id,g,t,n,d,v,tx,i}] com tx em "Despesas do carro"/"Manutenção do carro"; seguro em c.info (ini, pre, parc, np, fr, cob). Custo do mês: carCost(). Seguro no custo é estimado e não vira lançamento.

## O que a etapa 1 já faz
Receitas e despesas com categorias criadas e excluídas pelo usuário; lançamento por texto e por voz (frase como "despesa 35 restaurante"); forma de pagamento (débito, crédito, dinheiro, vale refeição/alimentação, Pix); parcelamento no crédito (divide em parcelas mensais); carteira em dinheiro; saldo de vale refeição; caixinhas de investimento (criar, aportar, retirar, excluir); metas por categoria com alerta de percentual e limite por dia útil restante; gráficos simples; resumo do mês e planilha para copiar; edição de lançamentos; exclusão de lançamentos com confirmação (inclui excluir todas as parcelas); apagar todos os lançamentos; sino de alertas de meta.

## Decisões já tomadas
- Visual (18/12/2026): tema "Noite Gaúcha", escuro e fixo. Fundo #0A1512, cartões #10201A (borda #1C362A), acento lima #B8F04D (texto escuro #0A1512 nos botões principais), texto #EAF4EE / #8FB3A0, receitas lima, despesas #FF8A7A (barras #FF6B5E), erros sempre em vermelho. Fonte Inter, números tabulares, rótulos de seção em caixa alta. Botões principais com no mínimo 52px de altura. No computador: painel com barra de botões embaixo.
- Visual de referência: tela inicial com saldo, receitas, despesas, meta do restaurante, carteiras, últimos lançamentos e microfone redondo no centro da barra de baixo.
- A meta de categorias como restaurante é dividida por dias úteis (segunda a sexta), porque o Fernando almoça fora nesses dias.
- Vale refeição/alimentação é uma carteira própria, não dinheiro livre.
- Parcelas usam a data da compra. Limite conhecido: não considera o dia de fechamento do cartão (melhoria sugerida: cadastrar o dia de fechamento de cada cartão).
- Exportação por enquanto é copiar e colar (o ambiente anterior não permitia baixar arquivos). Em um ambiente normal, dá para criar download de CSV e um relatório em PDF no formato de DRE. Exemplo do formato, com dados fictícios: `docs/relatorio-dre-dezembro-2026.pdf` (receitas, despesas essenciais, variáveis, dívidas, sem categoria, resultado, aportes nas caixinhas, indicadores e detalhamento de todas as despesas por categoria).

## Pendências e ideias, em ordem de prioridade sugerida
1. Dia de fechamento do cartão de crédito.
2. Botão para gerar o relatório do mês em formato de DRE (PDF), como o exemplo.
3. Exportar lançamentos em CSV com download.
4. Colunas extras na versão de computador (cartão usado, parcelas restantes).
5. Publicar online para testar com outras pessoas (perguntar ao Fernando antes de escolher o serviço).
6. Depois: login e sincronização na nuvem, assinatura paga e módulo de veículos (tabela FIPE, abastecimento com km e litros, consumo médio, manutenção com o carro ficando vermelho, contatos de emergência).

## Regras de trabalho
- Toda mudança ou funcionalidade nova deve ser registrada em `docs/manual.md` (seção correspondente e linha no Histórico de mudanças). Esse é um pedido permanente do Fernando.
- Teste no navegador, em tamanho de celular (cerca de 390 px) e de computador (cerca de 1280 px), antes de dizer que ficou pronto. Não diga que testou o que não testou (por exemplo, a voz depende do navegador).
- Ao terminar, explique em poucas frases simples o que mudou e como o Fernando testa.
- Não apague dados do usuário nem mude a chave `fin1` do `localStorage` sem avisar, para não perder os lançamentos dele.
- Textos do app em português do Brasil, frases curtas, sem jargão.
- Se algo importante for ambíguo, pergunte ao Fernando antes de construir.
