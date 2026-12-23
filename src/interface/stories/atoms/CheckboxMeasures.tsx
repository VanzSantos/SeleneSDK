import { Checkbox } from "../../../components/Checkbox/Checkbox";
import { Block, Measures, MeasuresTable, Row, Specimen, heightMarks, round, typeValue, type Ctx, type Mark, type TableRow } from "../measures/kit";

/* Seção "Medidas" do Checkbox: cotas medidas do DOM real; a tabela lê os tokens do :root. */

/** Linha clicável (o <label>), caixa visual e texto do rótulo. */
function parts(ctx: Ctx) {
  const row = ctx.q("label");
  const box = row?.querySelector("span[aria-hidden]");
  const text = row ? [...row.children].filter((el) => el.tagName === "SPAN").pop() : null;
  if (!row || !box || !text || text === box) return null;
  return { row: ctx.box(row), box: ctx.box(box), text: ctx.box(text) };
}

function anatomy(ctx: Ctx): Mark[] | null {
  const p = parts(ctx);
  if (!p) return null;
  const gap = p.text.x - (p.box.x + p.box.w);
  return [
    ...heightMarks(p.row.h),
    { kind: "outline", box: p.box },
    { kind: "tag", x: p.box.x + p.box.w / 2, y: p.box.y - 14, text: `${round(p.box.w)}×${round(p.box.h)}` },
    { kind: "fill", box: { x: p.box.x + p.box.w, y: p.box.y, w: gap, h: p.box.h } },
    { kind: "tag", x: p.box.x + p.box.w + gap / 2, y: p.row.y + p.row.h + 14, text: String(round(gap)) },
  ];
}

function target(ctx: Ctx): Mark[] | null {
  const p = parts(ctx);
  if (!p) return null;
  return [
    { kind: "target", box: p.row },
    { kind: "tag", x: p.row.x + p.row.w / 2, y: p.row.y + p.row.h + 14, text: `${round(p.row.w)} × ${round(p.row.h)}` },
  ];
}

const ROWS: TableRow[] = [
  { measure: "Caixa", tokens: ["icon-size-md"], value: (t) => `${t("icon-size-md")} × ${t("icon-size-md")}`, usage: "Decorativa (aria-hidden); o estado real vive no input." },
  { measure: "Borda da caixa", tokens: ["border-width"], value: (t) => `2 × ${t("border-width")}`, usage: "Cor border-field (border-error no erro)." },
  { measure: "Raio dos cantos", tokens: ["radius-2xs"], value: (t) => t("radius-2xs"), usage: "Caixa desmarcada e marcada." },
  { measure: "Espaço entre caixa e rótulo", tokens: ["space-xs"], value: (t) => t("space-xs"), usage: "O subtexto alinha na mesma coluna do rótulo." },
  { measure: "Respiro interno da linha", tokens: ["space-xs"], value: (t) => t("space-xs"), usage: "Nos quatro lados; zero com hideLabel." },
  { measure: "Raio da linha", tokens: ["radius-xs"], value: (t) => t("radius-xs"), usage: "Fundo de hover, pressionado e foco." },
  { measure: "Altura mínima da linha (alvo de toque)", tokens: ["button-height"], value: (t) => t("button-height"), usage: "Caixa, rótulo e subtexto são clicáveis." },
  { measure: "Largura sem rótulo visível", tokens: ["button-height"], value: (t) => t("button-height"), usage: "hideLabel; caixa centralizada." },
  { measure: "Botão de ajuda", tokens: ["icon-size-xl"], value: (t) => `${t("icon-size-xl")} × ${t("icon-size-xl")}`, usage: "Só com helpText." },
  { measure: "Ícone de marcado e indeterminado", tokens: ["icon-size-sm"], value: (t) => `${t("icon-size-sm")} × ${t("icon-size-sm")}`, usage: "Check ou traço dentro da caixa." },
  { measure: "Anel de foco: espessura", tokens: ["focus-width"], value: (t) => t("focus-width"), usage: "Anel sólido em volta da linha, cor border-focus." },
  { measure: "Rótulo: tipografia", tokens: ["body-md"], value: (t) => typeValue(t, "body-md"), usage: "Fonte, tamanho / entrelinha / peso." },
  { measure: "Rótulo marcado", tokens: ["body-md-strong"], value: (t) => typeValue(t, "body-md-strong"), usage: "Negrito, cor action-link-text." },
];

export function CheckboxMeasures() {
  return (
    <Measures>
      <Block id="checkbox-medidas-anatomia" title="Anatomia e espaçamentos" lead="Medidas em px tiradas do próprio componente. A área colorida mostra o espaço entre a caixa e o rótulo; o tracejado marca a caixa.">
        <Row>
          <Specimen caption="Desmarcado" measure={anatomy}><Checkbox label="Aceito os termos" checked={false} /></Specimen>
          <Specimen caption="Marcado" measure={anatomy}><Checkbox label="Aceito os termos" checked /></Specimen>
          <Specimen caption="Indeterminado" measure={anatomy}><Checkbox label="Selecionar tudo" checked={false} indeterminate /></Specimen>
        </Row>
      </Block>

      <Block id="checkbox-medidas-toque" title="Área de toque" lead="A área tracejada é a região clicável: a linha inteira, caixa e rótulo, com 44 px de altura.">
        <Row>
          <Specimen caption="Com rótulo" rule="Altura de 44 px; a largura segue o texto." measure={target}><Checkbox label="Lembrar-me" checked={false} /></Specimen>
          <Specimen caption="Rótulo oculto (hideLabel)" rule="Quadrado de 44 × 44 px; o texto continua no DOM para o leitor de tela." measure={target}><Checkbox label="Selecionar linha 1002" hideLabel checked={false} /></Specimen>
          <Specimen caption="Rótulo longo" rule="A área cresce junto com o texto." measure={target}><Checkbox label="Li e aceito os termos de uso e a política de privacidade" checked={false} /></Specimen>
        </Row>
      </Block>

      <Block id="checkbox-medidas-tabela" title="Medidas e tokens">
        <MeasuresTable caption="Medidas do Checkbox e os tokens de onde vêm" rows={ROWS} />
      </Block>
    </Measures>
  );
}
