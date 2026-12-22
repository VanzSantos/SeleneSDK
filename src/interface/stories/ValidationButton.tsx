import { Button } from "../../components/Button/Button";
import versions from "../../../notas/versoes.json";

/** Formulário de aprovação (Microsoft Forms), restrito no próprio Forms aos aprovadores de CX e
    Engenharia. Os códigos "r…" são os campos Componente e Versão, tirados do "link pré-preenchido":
    se o formulário for recriado, é só refazer esse link. Ajustes vão pelo "Dar feedback". */
const FORM_URL = "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=9cL6jSZLl0WiSwpkytDxBNwkRdJP8GRJlKQuXfLec2hUMTRGM1AxUzhSUEo3ME0wQ1I1WkY1NVo4NC4u";
const FIELD_COMPONENT = "re26471effd2b41b2b3c6f76feec78b1a";
const FIELD_VERSION = "r0b3cb0e99c214f4e9dd950bba3cd845b";

export function validationUrl(componentTitle: string): string {
  const params = `${FIELD_COMPONENT}=${encodeURIComponent(componentTitle)}&${FIELD_VERSION}=${encodeURIComponent(versions[0].versao)}`;
  return `${FORM_URL}&${params}`;
}

/** Só aparece em componentes em Validação. */
export function ValidationButton({ title }: { title: string }) {
  return (
    <Button
      variant="secondary"
      fullWidth
      label="Validar componente"
      leftIcon="check-circle"
      rightIcon="arrow-square-out"
      onPress={() => window.open(validationUrl(title), "_blank", "noopener,noreferrer")}
    />
  );
}
