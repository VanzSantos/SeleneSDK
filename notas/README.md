# Versões do SeleneSDK

Sai **uma versão por semana, na segunda-feira no fim do dia**. O site só é publicado quando a versão muda,
então o número no rodapé do menu corresponde ao que está no ar. Correção urgente vira um patch fora do calendário.

## Em cada PR

Crie um arquivo em `notas/pendentes/<assunto>.md`, em linguagem simples (quem lê não é só quem programa):

    tipo: novidade
    O botão "Dar feedback" agora aparece em todas as páginas de componente.

`tipo` é `novidade`, `correcao` ou `quebra` (algo que quem já usa precisa mudar). Cada linha vira um item.

### Perguntas antes de escrever a nota

1. Quem contribuiu com cada componente alterado?
2. A mudança teve origem em alguma área (CX, Engenharia, Design...) ou em um feedback do formulário?
3. Quem já usa o componente precisa fazer algum ajuste?
4. Pode esperar a segunda-feira ou é uma correção urgente?

Origem e contribuição vão entre parênteses, no fim da linha:

    Botão maior no formulário (sugestão do CX; contribuição de Fulano).

O site é público: um nome só entra na nota se a pessoa concordar. Sem resposta, a linha sai sem o parêntese.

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
