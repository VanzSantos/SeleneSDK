import { UserCard } from "../../../components/UserCard/UserCard";
import { Popover } from "../../../components/Popover/Popover";
import { Icon, type IconName } from "../../../components/Icon/Icon";
import styles from "../Demo.module.css";
import { DemoCard } from "../DemoCard";

function MenuRow({ icon, label }: { icon: IconName; label: string }) {
  return (
    <button
      type="button"
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-xs)",
        width: "100%",
        padding: "var(--space-sm)",
        border: "none",
        borderRadius: "var(--radius-xs)",
        background: "none",
        color: "var(--text-primary)",
        cursor: "pointer",
        textAlign: "left",
        font: "inherit",
      }}
    >
      <Icon name={icon} size="small" color="var(--icon-secondary)" decorative />
      {label}
    </button>
  );
}

export function UserCardDemo() {
  return (
    <div className={styles.cards}>
      <DemoCard title="Sozinho" description="Sem Popover — não abre nada, só demonstração visual.">
        <UserCard name="Tuhel Rana" secondaryText="tuhelrana@gmail.com" />
      </DemoCard>

      <DemoCard title="Uso real" description="Como gatilho de um Popover com menu de conta (mesmo padrão usado no rodapé do SideNav).">
        <Popover
          placement="top-start"
          accessibleLabel="Menu da conta"
          content={
            <div style={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 220, padding: "var(--space-2xs)" }}>
              <MenuRow icon="user" label="Meu perfil" />
              <MenuRow icon="gear" label="Configurações da conta" />
              <div style={{ borderTop: "1px solid var(--border-default)", margin: "var(--space-2xs) 0" }} />
              <MenuRow icon="arrow-right" label="Sair" />
            </div>
          }
        >
          <UserCard name="Ana Souza" secondaryText="ana.souza@exemplo.com" accessibleLabel="Menu da conta" />
        </Popover>
      </DemoCard>
    </div>
  );
}
