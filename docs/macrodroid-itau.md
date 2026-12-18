# Lançar compras do Itaú no 10 Pila pelo MacroDroid (Android)

O MacroDroid lê a notificação do Itaú e abre o 10 Pila com o lançamento já preenchido. Você só confere e toca em **Salvar lançamento**. Nada é lançado sem você confirmar, e o app não precisa da senha do banco.

## 1. Instalar
1. Na Play Store, instale o **MacroDroid** (é grátis).
2. Abra o app e aceite as permissões que ele pedir. A mais importante é o **acesso às notificações**.

## 2. Criar a macro
1. Toque em **Adicionar macro**.
2. Dê o nome: **10 Pila Itaú**.

**Gatilho (quando acontece):**
3. Toque no **+** de Gatilhos, escolha **Notificação** e depois **Notificação recebida**.
4. Escolha o aplicativo **Itaú**.
5. No filtro de texto, escolha **Contém** e escreva: `Compra aprovada`

**Ação (o que fazer):**
6. Toque no **+** de Ações e procure **Abrir site** (ou "Abrir website").
7. No endereço, escreva exatamente isto:
   `https://fernandosupermax-hub.github.io/10-pila/#banco=itau&n=`
8. Logo depois do `n=`, sem espaço, toque no botão de **texto mágico** (os três pontinhos ou o botão "..."). Escolha **Texto da notificação**.
9. Se quiser abrir no app instalado, escolha o navegador **Chrome**.

10. Salve a macro (botão de confirmar no canto).

## 3. Testar
- Na próxima compra no cartão Itaú, quando a notificação chegar, o 10 Pila abre com valor, loja, categoria e data preenchidos.
- Confira a forma de pagamento (o app marca Crédito, porque a notificação não diz) e toque em **Salvar lançamento**.
- Se aparecer "já existe um lançamento com esse valor nesta data", veja se não é repetido.

## Se não abrir
- Veja se o MacroDroid tem permissão de notificações e se não está com a economia de bateria travando o app (em Configurações do Android, Bateria, deixe o MacroDroid "sem restrição").
- No Itaú, as notificações de compra precisam estar ligadas.
