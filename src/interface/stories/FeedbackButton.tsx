import { Button } from "../../components/Button/Button";
import type { Theme } from "../theme/useTheme";

/** Lido no clique: o tema aplicado está no data-theme do <html>. */
const currentTheme = (): Theme => (document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light");

/** Formulário de feedback (Microsoft Forms). Os três códigos "r…" são os campos
    Componente, Tema e Link, tirados do "link pré-preenchido" do próprio formulário:
    se o formulário for recriado, os códigos mudam e é só refazer esse link. */
const FORM_URL = "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=9cL6jSZLl0WiSwpkytDxBNwkRdJP8GRJlKQuXfLec2hUM1FaTDlXRTJBMUhWMkxOMDhFNkNFMTBEVC4u";
const FIELD_COMPONENT = "r374cdd605d534955a07d141b2e75e6ac";
const FIELD_THEME = "r1fb50c4dba8a473bad878b7bd2428b28";
const FIELD_LINK = "rdff89cde43c44e2e8a421876061f8b99";

/** Só existe o tema Padrão por enquanto; quando o Sênior entrar, o nome vem daqui. */
const THEME_NAME = "Padrão";

export function feedbackUrl(componentTitle: string, storyId: string, theme: Theme): string {
  const pageUrl = `${window.location.origin}${window.location.pathname}#/${encodeURIComponent(storyId)}`;
  const params = new URLSearchParams({
    [FIELD_COMPONENT]: componentTitle,
    [FIELD_THEME]: `${THEME_NAME} ${theme === "dark" ? "escuro" : "claro"}`,
    [FIELD_LINK]: pageUrl,
  });
  // espaço como %20 (o "+" do URLSearchParams pode aparecer literal no formulário)
  return `${FORM_URL}&${params.toString().replace(/\+/g, "%20")}`;
}

/** Botão que abre o formulário numa aba nova já com componente, tema e link da página preenchidos. */
export function FeedbackButton({ title, storyId }: { title: string; storyId: string }) {
  return (
    <Button
      variant="neutral"
      fullWidth
      label="Dar feedback"
      leftIcon="chat-circle-text"
      rightIcon="arrow-square-out"
      onPress={() => window.open(feedbackUrl(title, storyId, currentTheme()), "_blank", "noopener,noreferrer")}
    />
  );
}
