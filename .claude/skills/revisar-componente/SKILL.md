---
name: revisar-componente
description: Revisão de UI de um átomo do SDK do AuroraDS a partir de um work item do Azure, aproximando-o do arquivo legado do Figma. Use quando pedirem para revisar, atualizar ou aproximar um componente (Chip, Link, Avatar, Tooltip, Spinner…), ou para seguir a lista de work items de atualização de UI.
---

# Revisar componente (aproximação ao Figma legado)

Aproximar, não copiar: o resultado deve ser **harmônico com o SDK** e ter uma melhoria, não ser idêntico ao Figma legado. Referência já revisada: Button (PR #4); depois Checkbox, Radio, Switch, Badge e Chip.

## 0. Antes de tudo
1. `git checkout main && git pull`, depois `git checkout -b ajuste/<componente>-aurora`.
2. Um work item = uma branch = um PR. Nunca `git push` na `main`, nunca `--force`.
3. Subir o catálogo com `npm run dev:vite-only` (nunca `npm run dev`). Arquivo novo em `entries/` só aparece depois de reiniciar o Vite.

## 1. Entender
1. Ler o componente, o CSS, o contrato (`contratos/<id>.contract.json`), a demo, as Medidas e a entry (`src/interface/stories/entries/<id>.ts`).
2. Listar os consumidores: `grep -rln "components/<Nome>" src`.
3. Olhar o Figma legado (arquivo `hreLvBLptf1dtCzpP7N95u`): `get_metadata` para achar o frame, `get_screenshot` e `get_variable_defs` para cores. Se o Figma não responder, dizer e seguir com o que o work item descreve.

## 2. Decidir (tabela de diferenças)
Para cada ponto: o Figma legado faz X, o SDK faz Y, decisão = **adotado / adaptado / não adotado / mantido**, com o porquê. Regras:
- Só tokens semânticos, estruturais e de estilo de `tokens/tokens.css`. Nunca valor fixo, nunca primitivas.
- Token novo só se não der para derivar; se criar, vai com valor claro e escuro.
- Prop nova é opcional e não muda quem já usa o componente. Dizer no PR que é mudança de API.
- Contraste: texto ≥ 4,5:1 (3:1 se grande) nos dois temas; ícone e limite do controle ≥ 3:1. Medir em vez de supor e registrar o resultado, inclusive quando falha.
- Contraste ENTRE componentes: além do texto dentro do componente, medir o componente contra o fundo onde ele realmente aparece (cartões, painéis, SideNav, página) nos dois temas, olhando os consumidores (UserCard, TicketCard, AppShell…). Tom claro sobre fundo claro some; se o preenchimento não chega a 3:1, trocar para o tom sólido (verde escuro, letra clara); aro ou borda fina foi tentado no Avatar e não funcionou. Regra do Vanz: o contraste entre componentes é sempre respeitado, para identificação visual.
- Alvo de toque ≥ 24px (WCAG 2.5.8); respeitar `prefers-reduced-motion` em animação.
- Toda mudança de contrato leva uma entrada nova em `decisions` (AJUSTADO / ADOTADO / NÃO ADOTADO / STATUS).

## 3. Implementar
1. Componente + CSS Module, contrato (`props`, `states`, `tokensAllowed`, `decisions`), demo (cartões por variação), Medidas e a entry.
2. **Todo componente que receber ajuste passa de Rascunho para Validação**, mesmo quando a revisão só confirma que nada precisa mudar (registre `MANTIDO` em `decisions`). Vale para a entry e para o contrato, nunca só um dos dois, e inclui a decisão de STATUS (com a decisão de STATUS). "Pronto" é manual, depois dos testes em interfaces: nunca marcar.
3. Não commitar `manifest.json` nem regenerar `CHANGELOG.md`.

## 4. Verificar (e dizer o que não foi)
1. `npx tsc --noEmit -p .` e `npm run build`.
2. No navegador: página do componente em claro e escuro, estados (hover/pressed/foco quando der), Medidas, e as páginas dos consumidores.
3. Medir contraste dos pares novos nos dois temas: acrescentar o par em `scripts/check-contrast.mjs` (listas `TEXT`, `SHAPE` e `TRACK`) e rodar `npm run check:contrast`. O script mede os tokens; o contraste real contra o fundo do consumidor ainda se confere em tela.
4. Console sem erros novos.
5. No PR, separar **Verificado** de **Não verificado** com honestidade (leitor de tela, estados que não deu para provocar, consumidores só pelo build).

## 5. PR
1. Commit em português com `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`.
2. Corpo do PR: link do work item, tabela de diferenças e decisão, acessibilidade, mudança de API, tokens, consumidores, verificado / não verificado, "Screenshots: _A anexar._". Termina com `🤖 Generated with [Claude Code](https://claude.com/claude-code)`.
3. Depois de abrir: `get_status` (se não vier o PR, `bind_pr`) e ligar o Auto-fix (`set_monitor` auto_fix com a URL). Sem polling de CI.
4. **Mesclar só quando a Vanz disser "mescle"** (squash; admin autorizado). Nunca ligar auto-merge.

## 6. Quando parar e perguntar
- Decisão visual com mais de uma saída boa e custo alto de desfazer.
- Contrato ou token compartilhado que outros componentes consomem.
- Algo que o Figma mostra e contradiz o contrato.
Fora isso, decidir, registrar em `decisions` e seguir.
