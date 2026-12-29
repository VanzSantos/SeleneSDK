import { useState } from "react";
import { Button } from "../../components/Button/Button";
import styles from "./ThemeDemo.module.css";

const isDark = () => document.documentElement.getAttribute("data-theme") === "dark";

/** Botão de tema dentro do cartão do tour (a página fica bloqueada durante o tour). Aciona o mesmo
    botão do rodapé do menu, para o tema continuar com um só dono. */
export function ThemeDemo() {
  const [dark, setDark] = useState(isDark);
  function toggle() {
    document.querySelector<HTMLButtonElement>('button[aria-label^="Ativar modo"]')?.click();
    // o tema é aplicado depois do clique, na próxima atualização da tela
    requestAnimationFrame(() => requestAnimationFrame(() => setDark(isDark())));
  }
  return (
    <div className={`${styles.scene} ${dark ? styles.night : ""}`}>
      <Landscape />
      <div className={styles.action}>
        <Button variant="secondary" iconOnly leftIcon={dark ? "sun" : "moon"}
          accessibleLabel={dark ? "Testar modo claro" : "Testar modo escuro"} onPress={toggle} />
      </div>
    </div>
  );
}

/** Paisagem que acompanha o tema: de dia há sol e nuvens; à noite o sol desce, a lua sobe e
    aparecem as estrelas. Decorativa, fora do leitor de tela. */
function Landscape() {
  return (
    <svg className={styles.landscape} viewBox="0 0 352 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <rect className={styles.sky} width="352" height="150" />
      <g className={styles.stars}>
        {[[30, 22], [72, 48], [118, 16], [168, 40], [214, 20], [252, 52], [330, 18], [312, 60], [142, 62]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="1.6" />
        ))}
      </g>
      <g className={styles.sun}>
        <circle cx="78" cy="44" r="30" opacity="0.3" />
        <circle cx="78" cy="44" r="20" />
      </g>
      <g className={styles.moon}>
        <path d="M284 22 a20 20 0 1 0 18 29 a16 16 0 0 1 -18 -29 z" />
      </g>
      <g className={styles.clouds}>
        <path d="M188 40 a11 11 0 0 1 21 -5 a14 14 0 0 1 26 3 a9 9 0 0 1 3 18 h-48 a8 8 0 0 1 -2 -16 z" />
        <path d="M112 62 a7 7 0 0 1 13 -3 a9 9 0 0 1 17 2 a6 6 0 0 1 2 11 h-31 a5 5 0 0 1 -1 -10 z" />
      </g>
      {/* os morros ficam na frente: o sol se põe atrás deles */}
      <path className={styles.farHill} d="M0 108 Q70 72 150 104 T352 90 V150 H0 Z" />
      <path className={styles.nearHill} d="M0 130 Q96 98 190 128 T352 118 V150 H0 Z" />
    </svg>
  );
}
