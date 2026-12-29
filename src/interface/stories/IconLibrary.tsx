import { useEffect, useState } from "react";
import { Badge } from "../../components/Badge/Badge";
import { Card } from "../../components/Card/Card";
import { EmptyState } from "../../components/EmptyState/EmptyState";
import { CUSTOM_ICON_NAMES, Icon, ICON_NAMES } from "../../components/Icon/Icon";
import { SegmentedControl } from "../../components/SegmentedControl/SegmentedControl";
import { TextField } from "../../components/TextField/TextField";
import type { IconWeight } from "../../components/Icon/Icon";
import type { IconDef } from "./phosphorDefs";
import { MEDSENIOR_ICON } from "./medseniorIcon";
import styles from "./IconLibrary.module.css";
import { pageStatus } from "./pageStatus";
import { PageHeader } from "./PageHeader";
import { PageActions } from "./PageActions";
import { OnThisPage, scrollToSection } from "./OnThisPage";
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

export function IconLibrary({ initialSection }: { initialSection?: string }) {
  const [icons, setIcons] = useState<[string, IconDef][]>();
  const [weight, setWeight] = useState("regular");
  const [query, setQuery] = useState("");

  useEffect(() => {
    void import("./phosphorDefs").then((module) => setIcons(module.PHOSPHOR));
  }, []);

  /* as categorias só existem depois que o catálogo carrega */
  useEffect(() => {
    if (icons && initialSection) scrollToSection(initialSection, "auto");
  }, [icons, initialSection]);

  const term = query.trim().toLowerCase().replace(/\s+/g, "-");
  /* os nossos que estão no SDK vêm primeiro; os da cópia local completam, sem repetir nome */
  const custom = [
    ...CUSTOM_ICON_NAMES.map((name) => ({ name, drawing: undefined, inSdk: true, local: false })),
    { name: MEDSENIOR_ICON[0], drawing: MEDSENIOR_ICON[1].get(weight), inSdk: false, local: false },
    ...LOCAL.filter(([name]) => !registered.has(name) && name !== MEDSENIOR_ICON[0]).map(([name, def]) => ({ name, drawing: def.get(weight), inSdk: false, local: true })),
  ];
  const phosphor = (icons ?? []).map(([id, def]) => {
    const name = SDK_ALIAS[id] ?? id;
    return { id, name, drawing: def.get(weight), inSdk: registered.has(name), local: false };
  });
  const shownCustom = custom.filter((icon) => icon.name.includes(term));
  const shownPhosphor = phosphor.filter((icon) => icon.name.includes(term) || icon.id.includes(term));
  const shown = shownCustom.length + shownPhosphor.length;
  const sections = [
    { id: "personalizados", title: "Personalizados", description: "Desenhados por nós. Não existem na biblioteca do Phosphor.", items: shownCustom },
    { id: "phosphor", title: "Phosphor", description: "Vêm da biblioteca Phosphor, sem alteração no desenho.", items: shownPhosphor },
  ].filter((section) => section.items.length > 0);

  return (
    <div className={detail.layout}>
    <div>
      <PageHeader id="__icon-library__" title="Ícones" status={pageStatus("__icon-library__")}
        extra={<span className={styles.count} role="status">
          {icons ? `${shown} de ${custom.length + phosphor.length} · ${ICON_NAMES.length} no SDK` : "Carregando…"}
        </span>}>
        Os nossos ícones e o catálogo completo do Phosphor. Os marcados com <strong>SDK</strong> já
        funcionam no átomo <code>Icon</code>; os demais entram no registro quando um componente precisar (ver{" "}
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

      {icons && shown === 0 && (
        <Card padding="medium">
          <EmptyState icon="magnifying-glass" title="Nenhum ícone encontrado" description="Tente outro termo em inglês." />
        </Card>
      )}
      {icons && sections.map((section) => (
        <section key={section.id} className={styles.section}>
          <h2 id={section.id} className={styles.title}>{section.title}</h2>
          <p className={styles.description}>{section.description}</p>
          <Card padding="medium">
            <ul className={styles.grid}>
              {section.items.map(({ name, drawing, inSdk, local }) => (
                <li key={name} className={styles.item}>
                  {drawing ? (
                    <svg className={styles.icon} viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                      {drawing}
                    </svg>
                  ) : (
                    <Icon name={name as (typeof CUSTOM_ICON_NAMES)[number]} size="large" color="var(--text-primary)" weight={weight as IconWeight} />
                  )}
                  <code className={styles.name}>{name}</code>
                  {inSdk && <Badge variant="success" label="SDK" />}
                  {local && <Badge variant="neutral" label="Local" />}
                </li>
              ))}
            </ul>
          </Card>
        </section>
      ))}
    </div>
    <aside className={detail.toc}>
      <PageActions id="__icon-library__" title="Ícones" status={pageStatus("__icon-library__")} />
      <OnThisPage storyId="__icon-library__" items={sections.map(({ id, title }) => ({ id, label: title }))} />
    </aside>
    </div>
  );
}
