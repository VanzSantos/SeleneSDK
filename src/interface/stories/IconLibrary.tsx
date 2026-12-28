import { useEffect, useState } from "react";
import { Badge } from "../../components/Badge/Badge";
import { Card } from "../../components/Card/Card";
import { EmptyState } from "../../components/EmptyState/EmptyState";
import { ICON_NAMES } from "../../components/Icon/Icon";
import { SegmentedControl } from "../../components/SegmentedControl/SegmentedControl";
import { TextField } from "../../components/TextField/TextField";
import type { IconDef } from "./phosphorDefs";
import styles from "./IconLibrary.module.css";
import { pageStatus } from "./pageStatus";
import { PageHeader } from "./PageHeader";
import { PageActions } from "./PageActions";
import detail from "./StoryDetail.module.css";

/* Ícones que existem só em uma cópia local do projeto; no site publicado a lista é vazia. */
const LOCAL = Object.values(
  import.meta.glob<[string, IconDef][]>("../marca-local/icones.tsx", { eager: true, import: "ICONES_LOCAIS" })
).flat();

/* No SDK, "calendar" é o CalendarBlank; o Calendar original ganha outro nome para não repetir. */
const SDK_ALIAS: Record<string, string> = { "calendar-blank": "calendar", calendar: "calendar-phosphor" };
const registered = new Set<string>(ICON_NAMES);
/* Do traço mais fino ao mais grosso; são os pesos de linha do Phosphor. */
const WEIGHTS = [
  { value: "thin", label: "Muito fina" },
  { value: "light", label: "Fina" },
  { value: "regular", label: "Regular" },
  { value: "bold", label: "Grossa" },
];

export function IconLibrary() {
  const [icons, setIcons] = useState<[string, IconDef][]>();
  const [weight, setWeight] = useState("regular");
  const [query, setQuery] = useState("");

  useEffect(() => {
    void import("./phosphorDefs").then((module) => setIcons(module.PHOSPHOR));
  }, []);

  const term = query.trim().toLowerCase().replace(/\s+/g, "-");
  const shown = (icons ? [...LOCAL, ...icons] : [])
    .map(([phosphor, def]) => {
      const name = SDK_ALIAS[phosphor] ?? phosphor;
      return { phosphor, name, drawing: def.get(weight), inSdk: registered.has(name), local: LOCAL.some(([id]) => id === phosphor) };
    })
    .filter((icon) => icon.name.includes(term) || icon.phosphor.includes(term));

  return (
    <div className={detail.layout}>
    <div>
      <PageHeader id="__icon-library__" title="Ícones (Phosphor)" status={pageStatus("__icon-library__")}
        extra={<span className={styles.count} role="status">
          {icons ? `${shown.length} de ${icons.length + LOCAL.length} · ${ICON_NAMES.length} no SDK` : "Carregando…"}
        </span>}>
        Catálogo completo do Phosphor. Os marcados com <strong>SDK</strong> já funcionam no átomo{" "}
        <code>Icon</code>; os demais entram no registro quando um componente precisar (ver{" "}
        <code>contratos/icon.contract.json</code>). Os nomes são em inglês.
      </PageHeader>

      <div className={styles.toolbar}>
        <div className={styles.search}>
          <TextField
            accessibleLabel="Buscar ícone"
            placeholder="Buscar ícone, ex.: calendar"
            leftIcon="magnifying-glass"
            value={query}
            onChange={setQuery}
          />
        </div>
        <SegmentedControl accessibleLabel="Espessura dos ícones" items={WEIGHTS} value={weight} onChange={setWeight} />
      </div>

      <Card padding="medium">
        {icons && shown.length === 0 ? (
          <EmptyState icon="magnifying-glass" title="Nenhum ícone encontrado" description="Tente outro termo em inglês." />
        ) : (
          <ul className={styles.grid}>
            {shown.map(({ phosphor, name, drawing, inSdk, local }) => (
              <li key={phosphor} className={styles.item}>
                <svg className={styles.icon} viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                  {drawing}
                </svg>
                <code className={styles.name}>{name}</code>
                {inSdk && <Badge variant="success" label="SDK" />}
                {local && <Badge variant="neutral" label="Local" />}
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
    <aside className={detail.toc}>
      <PageActions id="__icon-library__" title="Ícones (Phosphor)" status={pageStatus("__icon-library__")} />
    </aside>
    </div>
  );
}
