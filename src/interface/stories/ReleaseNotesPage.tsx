import { useEffect } from "react";
import versions from "../../../notas/versoes.json";
import { OnThisPage, scrollToSection, type TocItem } from "./OnThisPage";
import { SectionCard } from "./SectionCard";
import detail from "./StoryDetail.module.css";
import styles from "./AboutPage.module.css";
import { pageStatus } from "./pageStatus";
import { PageHeader } from "./PageHeader";
import { PageActions } from "./PageActions";

interface Version {
  versao: string;
  data: string;
  novidades: string[];
  correcoes: string[];
  quebras: string[];
}

const GROUPS = [
  ["quebras", "Atenção: exige ajuste de quem já usa"],
  ["novidades", "Novidades"],
  ["correcoes", "Correções"],
] as const;

const PAGE_ID = "__versoes__";
const MONTHS = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];

/** Ano → mês → versões, sempre do mais recente para o mais antigo. */
function groupByYearAndMonth(list: Version[]) {
  const sorted = [...list].sort((a, b) => b.data.localeCompare(a.data) || b.versao.localeCompare(a.versao, undefined, { numeric: true }));
  const years: { year: string; months: { month: string; versions: Version[] }[] }[] = [];
  for (const version of sorted) {
    const [year, month] = version.data.split("-");
    let group = years.find((item) => item.year === year);
    if (!group) years.push((group = { year, months: [] }));
    let bucket = group.months.find((item) => item.month === month);
    if (!bucket) group.months.push((bucket = { month, versions: [] }));
    bucket.versions.push(version);
  }
  return years;
}

const YEARS = groupByYearAndMonth(versions as Version[]);
const shortDate = (date: string) => date.split("-").reverse().slice(0, 2).join("/");
const longDate = (date: string) => date.split("-").reverse().join("/");

const TOC: TocItem[] = YEARS.flatMap(({ year, months }) => [
  { id: `ano-${year}`, label: year, collapsible: true },
  ...months.flatMap(({ month, versions: list }) => [
    { id: `mes-${year}-${month}`, label: MONTHS[Number(month) - 1], level: 2 as const, collapsible: true },
    ...list.map((version) => ({ id: `v${version.versao}`, label: `v${version.versao} · ${shortDate(version.data)}`, level: 3 as const })),
  ]),
]);

/** Começam abertos só o ano e o mês da nota mais recente, mais os de um link direto para uma versão antiga. */
function openGroups(section?: string): string[] {
  const all = YEARS.flatMap(({ year, months }) => months.map(({ month, versions: list }) => ({ year, month, list })));
  const linked = all.find(({ year, month, list }) => section === `mes-${year}-${month}` || list.some((version) => section === `v${version.versao}`));
  return [all[0], linked].flatMap((group) => (group ? [`ano-${group.year}`, `mes-${group.year}-${group.month}`] : []));
}

/** "Notas de versão": gerada de notas/versoes.json (npm run release), agrupada por ano e mês, mais recente primeiro. */
export function ReleaseNotesPage({ initialSection }: { initialSection?: string }) {
  // link direto "#/__versoes__/v0.1.0" rola até a versão
  useEffect(() => {
    if (initialSection) scrollToSection(initialSection, "auto");
  }, [initialSection]);

  return (
    <div className={detail.layout}>
      <div className={detail.content}>
        <PageHeader id="__versoes__" title="Notas de versão" status={pageStatus("__versoes__")}>
          O que mudou em cada versão do AuroraDS. Sai uma por semana, na segunda-feira no fim do dia.
        </PageHeader>

        {YEARS.map(({ year, months }) => (
          <div key={year} id={`ano-${year}`} className={detail.content}>
            {months.map(({ month, versions: list }) => (
              <section key={month} id={`mes-${year}-${month}`} className={detail.previewGroup} aria-labelledby={`mes-${year}-${month}-titulo`}>
                <h2 id={`mes-${year}-${month}-titulo`} className={detail.previewTitle}>
                  {MONTHS[Number(month) - 1]} de {year}
                </h2>
                {list.map((version) => (
                  <SectionCard key={version.versao} id={`v${version.versao}`} title={`v${version.versao} · ${longDate(version.data)}`} headingLevel={3}>
                    <div className={styles.stack}>
                      {GROUPS.map(([key, title]) =>
                        version[key].length ? (
                          <div key={key} className={styles.block}>
                            <h4 className={styles.h3}>{title}</h4>
                            <ul className={styles.list}>
                              {version[key].map((note) => (
                                <li key={note}>{note}</li>
                              ))}
                            </ul>
                          </div>
                        ) : null
                      )}
                    </div>
                  </SectionCard>
                ))}
              </section>
            ))}
          </div>
        ))}
      </div>
      <aside className={`${detail.toc} ${detail.tocExpanded}`}>
        <PageActions id="__versoes__" title="Notas de versão" status={pageStatus("__versoes__")} />
        <OnThisPage storyId={PAGE_ID} items={TOC} keepActiveVisible defaultOpen={openGroups(initialSection)} />
      </aside>
    </div>
  );
}
