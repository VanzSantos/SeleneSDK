import versions from "../../../notas/versoes.json";
import { SectionCard } from "./SectionCard";
import detail from "./StoryDetail.module.css";
import styles from "./AboutPage.module.css";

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

/** "Notas de versão": gerada de notas/versoes.json (npm run release), mais recente primeiro. */
export function ReleaseNotesPage() {
  return (
    <div className={detail.layout}>
      <div className={detail.content}>
        <div className={detail.pageHeader}>
          <header className={detail.header}>
            <h1 className={detail.title}>Notas de versão</h1>
          </header>
          <p className={detail.description}>O que mudou em cada versão do Selene. Sai uma por semana, na segunda-feira no fim do dia.</p>
        </div>

        {(versions as Version[]).map((version) => (
          <SectionCard
            key={version.versao}
            id={`v${version.versao}`}
            title={`v${version.versao} · ${version.data.split("-").reverse().join("/")}`}
          >
            <div className={styles.stack}>
              {GROUPS.map(([key, title]) =>
                version[key].length ? (
                  <div key={key} className={styles.block}>
                    <h3 className={styles.h3}>{title}</h3>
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
      </div>
    </div>
  );
}
