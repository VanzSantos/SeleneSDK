import type { StoryMeta } from "../types";
import { OtpDemo } from "../atoms/OtpDemo";

const story: StoryMeta = {
  id: "otp",
  order: 190,
  title: "Otp",
  group: "Átomos",
  status: "validation",
  category: "data-entry",
  contractFile: "contratos/otp.contract.json",
  dependencies: ["FieldLabel", "HelperText"],
  tokensSummary: ["semantic.border-default/erro/inativo", "structural.radius-xs", "type-style.body-lg-strong"],
  description: "Um campo por dígito pra código de verificação (2FA, SMS, e-mail) — foco avança sozinho, cola o código inteiro de uma vez, Backspace volta pra caixa anterior.",
  code: `<Otp label="Código de verificação" value={codigo} onChange={setCodigo} onComplete={() => verificar(codigo)} />`,
  previewAsCards: true,
  Demo: OtpDemo,
};

export default story;
