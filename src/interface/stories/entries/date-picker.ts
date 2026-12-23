import type { StoryMeta } from "../types";
import { DatePickerDemo } from "../molecules/DatePickerDemo";

const story: StoryMeta = {
  id: "date-picker",
  order: 270,
  title: "DatePicker",
  group: "Moléculas",
  status: "validation",
  category: "data-entry",
  contractFile: "contratos/date-picker.contract.json",
  dependencies: ["Calendar", "FieldLabel", "HelperText", "Icon"],
  tokensSummary: ["semantic.border-default/erro/inativo", "structural.radius-xs", "type-style.body-md"],
  description: "Campo de texto que abre o Calendar num popover ancorado — data única ou intervalo (dois campos independentes, Início/Fim). Ícone de calendário à esquerda do trigger (showIcon=false esconde). hideLabel omite o FieldLabel visível sem perder o nome acessível (vira aria-label).",
  code: `<DatePicker label="Data de entrega" value={data} onChange={setData} />
<DatePicker label="Período" range value={intervalo} onChange={setIntervalo} />`,
  previewAsCards: true,
  Demo: DatePickerDemo,
};

export default story;
