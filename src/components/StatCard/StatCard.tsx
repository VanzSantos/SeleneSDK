import { Card, type CardElevation } from "../Card/Card";
import { Icon, type IconName } from "../Icon/Icon";
import { Link } from "../Link/Link";
import styles from "./StatCard.module.css";

export type StatCardTrendDirection = "up" | "down" | "neutral";
export type StatCardTrendTone = "success" | "error" | "neutral";

export interface StatCardProps {
  label: string;
  value: string;
  icon?: IconName;
  trendDirection?: StatCardTrendDirection;
  trendValue?: string;
  trendTone?: StatCardTrendTone;
  /** "header" leva a variação para o topo, ao lado do rótulo. Com icon ela fica no rodapé. */
  trendPosition?: "footer" | "header";
  helperText?: string;
  /** Link no rodapé, à direita (ex.: "Ver mais"). Substitui a seta decorativa. */
  action?: { label: string; href: string; onPress?: () => void };
  /** false = sem divisória nem seta: o apoio fica solto abaixo do valor. */
  divider?: boolean;
  elevation?: CardElevation;
  /** true = borda do card fica vermelha (acao-destrutiva). Opt-in, não derivado automaticamente de trendTone — nem todo card com tendência de erro é "crítico" a ponto de precisar de borda. */
  critical?: boolean;
}

const DEFAULT_TONE: Record<StatCardTrendDirection, StatCardTrendTone> = {
  up: "success",
  down: "error",
  neutral: "neutral",
};

const TONE_COLOR_VAR: Record<StatCardTrendTone, string> = {
  success: "var(--texto-sucesso)",
  error: "var(--texto-erro)",
  neutral: "var(--texto-secundario)",
};

const ICON_CIRCLE_BG_VAR: Record<StatCardTrendTone, string> = {
  success: "var(--acao-primaria-transparente)",
  error: "var(--acao-destrutiva-transparente)",
  neutral: "var(--fundo-secundario)",
};

export function StatCard({
  label,
  value,
  icon,
  trendDirection,
  trendValue,
  trendTone,
  trendPosition = "footer",
  helperText,
  action,
  divider = true,
  elevation = "none",
  critical = false,
}: StatCardProps) {
  const tone = trendDirection ? (trendTone ?? DEFAULT_TONE[trendDirection]) : undefined;
  const toneColor = tone ? TONE_COLOR_VAR[tone] : "var(--icone-secundario)";
  const resolvedTone = tone ?? "neutral";
  const trend =
    trendDirection && trendValue ? (
      <span className={styles.trend} style={{ color: toneColor }}>
        {trendValue}
      </span>
    ) : null;
  const trendInHeader = trendPosition === "header" && !icon;
  const footerTrend = trendInHeader ? null : trend;
  const hasFooter = Boolean(footerTrend || helperText || action);

  return (
    <div className={critical ? styles.criticalWrapper : undefined}>
      <Card padding="medium" elevation={elevation}>
        <div className={hasFooter && divider ? `${styles.content} ${styles.withFooter}` : styles.content}>
          <div className={[styles.header, icon ? styles.headerWithIcon : "", trendInHeader ? styles.headerWithTrend : ""].filter(Boolean).join(" ")}>
            <span className={styles.label}>{label}</span>
            {trendInHeader && trend}
            {icon && (
              <span
                className={styles.iconCircle}
                style={{ background: ICON_CIRCLE_BG_VAR[resolvedTone] }}
              >
                <Icon name={icon} size="medium" color={toneColor} decorative />
              </span>
            )}
          </div>
          <div className={styles.valueRow}>
            <span className={styles.value}>{value}</span>
          </div>
          {/* AJUSTADO a pedido do usuário — sem seta/chevron no indicador de
              tendência (o sinal +/- de trendValue já comunica a direção
              sozinho); trendValue e helperText passaram pra MESMA linha
              (trendValue à esquerda, colorido pelo tone; helperText em
              seguida, cinza), no lugar da seta+% grudada no valor e do
              helperText solto embaixo. Seta decorativa à direita (sempre
              cinza, nunca colorida pelo tone — não é indicador de
              tendência, é só o mesmo affordance 'ver mais' das referências
              visuais anexadas pelo usuário) fecha a linha quando há
              trendValue ou helperText pra mostrar. */}
          {hasFooter ? (
            <div className={divider ? styles.footer : styles.plainFooter}>
              <span className={styles.footerText}>
                {footerTrend}
                {helperText && <span className={styles.helperText}>{helperText}</span>}
              </span>
              {action ? (
                <span className={styles.action}>
                  <Link href={action.href} label={action.label} rightIcon="arrow-right" onPress={action.onPress} />
                </span>
              ) : divider ? (
                <Icon name="arrow-right" size="small" color="var(--icone-secundario)" decorative />
              ) : null}
            </div>
          ) : null}
        </div>
      </Card>
    </div>
  );
}
