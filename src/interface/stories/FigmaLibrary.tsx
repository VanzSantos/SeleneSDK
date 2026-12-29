import { useState } from "react";
import { Accordion } from "../../components/Accordion/Accordion";
import { Badge } from "../../components/Badge/Badge";
import { Button } from "../../components/Button/Button";
import { Card } from "../../components/Card/Card";
import { AuroraMark } from "../nav/AuroraMark";
import styles from "./FigmaLibrary.module.css";

/* Simulação da entrada da biblioteca do Figma: ainda sem link, enquanto ela não está pronta.
   Quando estiver, o botão passa a abrir o arquivo.
   MANTER EM DIA: todo componente criado na biblioteca do Figma entra em CONTENTS. */
const CONTENTS: [string, string, boolean][] = [
  ["Tokens", "cores, espaços e raios, com os nomes do código", true],
  ["Button", "o primeiro componente montado", true],
  ["Ícones", "Phosphor e os ícones próprios", true],
  ["Base", "Spinner, HelperText, Tooltip, Divider, Card e StackedText", true],
  ["Apoio", "Popover, ProgressBar, Skeleton, Slider, Link, Badge e Avatar", true],
  ["Controles", "FieldLabel, Checkbox, Radio, Switch, SegmentedControl, QuantitySelector e Rating", true],
  ["Avisos e estrutura", "Alert, Toast, Modal, Drawer, Accordion, DataField, ProgressList, PasswordStrengthMeter, Stepper e Calendar", true],
  ["Campos", "TextField, Textarea, Select, ComboBox, Otp, RadioGroup, DatePicker e TimePicker", true],
  ["Navegação e ações", "Chip, Tabs, Breadcrumb, Pagination, CopyButton, EmptyState, ConfirmDialog, SideNav, AvatarGroup, ImageThumbnail e UserCard", true],
  ["Cartões e fluxos", "ActionCard, StatCard, SelectableCard, TicketCard, NotificationCard, Timeline, CallControlBar, Wizard e Tour", true],
  ["Telas e dados", "FilterBar, FileUpload, CommentComposer, History, KanbanBoard, NavBar, NotificationCenter e Datatable", true],
  ["Gráficos", "BarChart, LineChart, PieChart e ChartCard", true],
  ["DateTimePicker", "entra quando sair do rascunho", false],
];

export function FigmaLibrary() {
  const [openKeys, setOpenKeys] = useState<string[]>([]);
  return (
    <Card padding="medium">
      <div className={styles.cover} aria-hidden="true">
        <span className={styles.mark}><AuroraMark /></span>
        <span>AuroraDS</span>
      </div>
      <div className={styles.titleRow}>
        <strong>AuroraDS · Biblioteca Figma</strong>
        <Badge variant="neutral" label="Em construção" />
      </div>
      <Button variant="primary" label="Abrir no Figma" rightIcon="arrow-square-out" state="disabled" />
      <p className={styles.hint}>O link será liberado quando a biblioteca estiver pronta.</p>
      <div className={styles.contents}>
        <Accordion headingLevel={3} openKeys={openKeys} onChange={setOpenKeys} items={[{
          key: "conteudo",
          label: "O que já está disponível",
          content: (
          <ul className={styles.list}>
            {CONTENTS.map(([name, text, ready]) => (
              <li key={name}>
                <span><strong>{name}</strong>: {text}</span>
                <Badge variant={ready ? "success" : "neutral"} label={ready ? "Disponível" : "Em breve"} />
              </li>
            ))}
          </ul>
          ),
        }]} />
      </div>
    </Card>
  );
}
