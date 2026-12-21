# Versões do SeleneSDK

Sai **uma versão por semana, na segunda-feira no fim do dia**. O site só é publicado quando a versão muda,
então o número no rodapé do menu corresponde ao que está no ar. Correção urgente vira um patch fora do calendário.

## Em cada PR

Crie um arquivo em `notas/pendentes/<assunto>.md`, em linguagem simples (quem lê não é só quem programa):

    tipo: novidade
    O botão "Dar feedback" agora aparece em todas as páginas de componente.

`tipo` é `novidade`, `correcao` ou `quebra` (algo que quem já usa precisa mudar). Cada linha vira um item.

## No dia da versão

    npm run release

Junta as notas pendentes em `notas/versoes.json`, sobe o número no `package.json` e apaga as pendentes.
Abra um PR com o resultado; ao mesclar, o GitHub cria a tag `vX.Y.Z` e publica o site.

## Como o número sobe (SemVer)

| Notas pendentes | Antes do 1.0.0 | A partir do 1.0.0 |
|---|---|---|
| alguma `quebra` | número do meio | maior |
| alguma `novidade` | número do meio | menor (do meio) |
| só `correcao` | patch | patch |
