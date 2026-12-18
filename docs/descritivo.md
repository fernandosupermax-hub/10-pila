# Descritivo do app de controle financeiro pessoal

## 1. Visão geral
App para controlar receitas e despesas, com categorias personalizáveis, caixinhas de investimento, metas por categoria, controle de parcelamentos e lançamento por voz. Foco: registrar rápido, no momento do gasto, e enxergar o saldo real.

## 2. Lançamento por voz
- O usuário fala, por exemplo: "anotar despesa de 35 reais restaurante".
- O app transcreve o áudio e identifica tipo (despesa ou receita), valor, descrição e categoria sugerida.
- Mostra uma confirmação rápida antes de salvar, com campos editáveis.
- Se faltar informação (forma de pagamento, por exemplo), pergunta ou usa a última forma usada.
- Aprende com o uso: "restaurante" sempre vai para a categoria Alimentação fora de casa.

## 3. Receitas
- Valor, data, fonte pagadora e recorrência (mensal, única).
- Tipos: salário, vale refeição, vale alimentação, renda extra, rendimentos, outros.
- Vale refeição e vale alimentação funcionam como carteiras próprias: o saldo só serve para alimentação e não entra como dinheiro livre.
- Resumo mensal: total de entradas por tipo e por fonte.

## 4. Despesas
- Campos: valor, data, categoria, descrição e forma de pagamento (débito, crédito, dinheiro, vale, Pix).
- Despesas fixas (aluguel, internet) e variáveis (restaurante, mercado), com repetição automática das fixas.
- Categorias sugeridas, que o usuário pode criar, editar e excluir: moradia, alimentação em casa, alimentação fora de casa, transporte, saúde, educação, lazer, assinaturas, compras, impostos e taxas, dívidas, outros.
- Subcategorias opcionais.

## 5. Carteiras e contas
- Carteira em dinheiro: o usuário informa quanto tem e cada gasto em dinheiro abate do saldo.
- Conta bancária (débito) e cartões de crédito, cada um com seu saldo ou fatura.
- Vale refeição e vale alimentação como carteiras separadas.
- Visão de "quanto tenho disponível" por carteira.

## 6. Cartão de crédito e parcelamentos
- Ao lançar uma compra parcelada (ex.: TV em 12 vezes), o app distribui as parcelas automaticamente nos meses seguintes.
- A fatura de cada mês mostra as parcelas daquele mês, com data de fechamento e vencimento.
- Tela de parcelamentos em andamento: parcelas pagas, quantas faltam, valor restante.
- Alerta de limite do cartão comprometido nos próximos meses.

## 7. Caixinhas de investimento
- O usuário cria quantas quiser (reserva de emergência, aposentadoria, viagem, negócio próprio) e pode excluir ou renomear.
- Cada caixinha tem nome, meta de valor (opcional), prazo (opcional) e saldo atual.
- Aportes e retiradas registrados com data.
- Gráfico de evolução e percentual da meta atingido.
- Aportes mensais automáticos opcionais, tratados como saída do orçamento.

## 8. Metas e alertas por categoria
- Meta máxima mensal por categoria (ex.: restaurante).
- Alertas ao atingir percentuais, por exemplo 50%, 80% e 100% da meta.
- Rateio por dias úteis: para categorias como restaurante, a meta é dividida pelos dias úteis do mês (segunda a sexta). O app mostra o limite por dia e quanto ainda pode gastar por dia até o fim do mês. Exemplo: meta de 600 reais com 20 dias úteis dá 30 reais por dia.
- Alertas de contas a pagar e vencimento de fatura.

## 9. Gráficos e relatórios
- Receitas versus despesas do mês.
- Despesas por categoria e comparação com o mês anterior.
- Evolução do saldo ao longo do ano.
- Gastos por forma de pagamento.
- Progresso das metas e das caixinhas.
- Resumo mensal e anual.
- Exportar os dados de despesas a qualquer momento.
- Relatório mensal em formato de DRE em PDF (exemplo em `relatorio-dre-dezembro-2026.pdf`).

## 10. Veículos (etapa 2)
- Cadastro do veículo: valor de aquisição, data, modelo e ano.
- Consulta mensal à tabela FIPE para acompanhar a depreciação, com gráfico da evolução do valor.
- Rateio mensal de despesas anuais como IPVA e seguro: o valor é dividido em doze e entra no custo mensal do veículo.
- Custo total mensal do veículo: financiamento, combustível, IPVA e seguro rateados, manutenção e depreciação.

### Abastecimento integrado
- Ao lançar uma despesa de combustível, o app pergunta valor, quilometragem atual e litros.
- O lançamento vai para a categoria de combustível e também para a aba do veículo.
- A partir do segundo abastecimento, calcula o consumo médio (km por litro) e o custo por quilômetro.
- Histórico de abastecimentos mostra a evolução do consumo. Também funciona por voz.

### Manutenção e revisões
- Itens como troca de óleo, revisão, pneus e correia, cada um com intervalo em quilômetros, em tempo, ou os dois (vale o que vencer primeiro).
- Exemplo: óleo a cada 10 mil km, com a última troca registrada e a quilometragem atual vinda dos abastecimentos.
- Imagem do veículo que vai ficando vermelha conforme o uso do intervalo: 5 mil km rodados é 50% vermelho, 7,5 mil km é 75% vermelho.
- Alertas quando passa de 80% e de 100% do intervalo.
- Registro de cada manutenção feita, com data, quilometragem, valor e oficina, lançado também como despesa.

### Contatos e documentos do veículo
- Telefone da concessionária, do consultor de seguros, da seguradora e do guincho.
- Número da apólice e validade do seguro.
- Tela de emergência para ligar com um toque em caso de pane ou acidente.
- Dados sensíveis: proteger o app com biometria ou senha.

## 11. Ideias para versões futuras
- Importação automática de extrato bancário (Open Finance), em modo só leitura.
- Leitura de nota fiscal por foto.
- Exportar relatórios em planilha.
- Proteção por biometria e backup na nuvem.

## 12. Plano para os primeiros usuários pagantes
1. Fazer o básico funcionar e usar por um mês inteiro.
2. Chamar de dez a vinte pessoas próximas para testar de graça e opinar.
3. Depois de duas semanas, ver quem continua lançando gastos por voz sem ser lembrado.
4. Lançar versão grátis com limites e assinatura pequena para o premium (caixinhas ilimitadas, exportação, metas).
5. Divulgar em grupos de finanças, redes sociais e por indicação.
6. Com o app girando, lançar o módulo de veículos, com propaganda como receita complementar.
