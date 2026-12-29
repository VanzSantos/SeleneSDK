import { Button } from "../../../components/Button/Button";
import { useState } from "react";
import { SideNav } from "../../../components/SideNav/SideNav";
import { Avatar } from "../../../components/Avatar/Avatar";
import { StackedText } from "../../../components/StackedText/StackedText";
import { UserCard } from "../../../components/UserCard/UserCard";
import { Icon, type IconName } from "../../../components/Icon/Icon";
import { Popover } from "../../../components/Popover/Popover";
import styles from "../Demo.module.css";
import { DemoCard } from "../DemoCard";

/** Só o ícone do logo (sem nome/URL) — vai no slot `headerCollapsed`, pro
    logo continuar visível mesmo com o trilho recolhido a 64px (o slot
    `header` normal não cabe reduzido, por isso o par de slots separado —
    contratos/side-nav.contract.json, anatomy). */
function WorkspaceLogoIcon() {
  return (
    <span
      style={{
        width: 32,
        height: 32,
        borderRadius: "var(--radius-xs)",
        background: "var(--action-primary)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <Icon name="sparkle" size="small" color="var(--action-primary-text)" decorative />
    </span>
  );
}

/** Composição de exemplo pro slot `header` — logo + nome/URL da loja + botão de
    expandir/recolher (mesma estética das referências anexadas pelo usuário:
    workspace switcher no topo). Só demonstração — SideNav não sabe nada disso,
    header é um slot 100% livre (contratos/side-nav.contract.json). */
function WorkspaceHeader() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "var(--space-xs)" }}>
      <WorkspaceLogoIcon />
      <StackedText primaryText="AuroraDS" secondaryText="exemplo.com" />
    </div>
  );
}

function MenuRow({ icon, label, tone = "default" }: { icon: IconName; label: string; tone?: "default" | "active" }) {
  const active = tone === "active";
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
        background: active ? "var(--surface-inverse)" : "none",
        color: active ? "var(--text-inverse)" : "var(--text-primary)",
        cursor: "pointer",
        textAlign: "left",
        font: "inherit",
      }}
    >
      <Icon name={icon} size="small" color={active ? "var(--text-inverse)" : "var(--icon-secondary)"} decorative />
      {label}
    </button>
  );
}

/** Composição de exemplo pro slot `footer` — UserCard (Avatar + nome + e-mail
    + caret) que abre um Popover com o menu de conta ao clicar, mesma
    estética das referências. UserCard já resolve sozinho o fundo (igual ao
    da página, não do SideNav ao redor) e a ausência de borda — o Popover
    por fora só decide o QUE abre (content), mesmo racional documentado em
    contratos/user-card.contract.json. */
function ProfileFooter() {
  return (
    <Popover
      placement="top-start"
      accessibleLabel="Menu da conta"
      content={
        <div style={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 220, padding: "var(--space-2xs)" }}>
          <MenuRow icon="user" label="Meu perfil" />
          <MenuRow icon="gear" label="Configurações da conta" tone="active" />
          <MenuRow icon="device-mobile" label="Gerenciar dispositivos" />
          <div style={{ borderTop: "1px solid var(--border-default)", margin: "var(--space-2xs) 0" }} />
          <MenuRow icon="arrow-right" label="Sair" />
        </div>
      }
    >
      <UserCard name="Tuhel Rana" secondaryText="tuhelrana@gmail.com" accessibleLabel="Menu da conta" />
    </Popover>
  );
}

export function SideNavDemo() {
  const [rota, setRota] = useState("/pedidos");
  const [openKeys, setOpenKeys] = useState<string[]>(["documentos"]);
  const [collapsed, setCollapsed] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  const flatItems = [
    { key: "inicio", label: "Início", href: "/", icon: "house" as const },
    { key: "pedidos", label: "Pedidos", href: "/pedidos", icon: "shopping-cart" as const },
    { key: "relatorios", label: "Relatórios", href: "/relatorios", icon: "receipt" as const },
  ].map((item) => ({ ...item, active: item.href === rota }));

  const treeItems = [
    { key: "inicio", label: "Início", href: "/", icon: "house" as const, active: "/" === rota },
    {
      key: "documentos",
      label: "Documentos",
      icon: "shopping-cart" as const,
      children: [
        { key: "contratos", label: "Contratos", href: "/documentos/contratos", active: "/documentos/contratos" === rota },
        {
          key: "relatorios",
          label: "Relatórios",
          children: [
            { key: "financeiro", label: "Financeiro", href: "/documentos/relatorios/financeiro", active: "/documentos/relatorios/financeiro" === rota },
            {
              key: "juridico",
              label: "Jurídico",
              children: [
                { key: "recibos", label: "Recibos", href: "/documentos/relatorios/juridico/recibos" },
                { key: "notas-fiscais", label: "Notas fiscais", href: "/documentos/relatorios/juridico/notas-fiscais" },
              ],
            },
          ],
        },
      ],
    },
    { key: "sobre", label: "Sobre", href: "/sobre", icon: "info" as const, active: "/sobre" === rota },
  ];

  return (
    <div className={styles.cards}>
      <DemoCard title="Um nível só" description="flat. com Icon por item.">
        <div style={{ height: 280, border: "1px solid var(--border-default)", borderRadius: "var(--radius-xs)", overflow: "hidden", display: "flex", position: "relative", width: "100%", transform: "translateZ(0)" }}>
          <SideNav
            items={flatItems}
            header={<strong style={{ fontSize: 16 }}>AuroraDS</strong>}
            footer={<Avatar name="Ana Souza" size="small" />}
          />
          <div className={styles.pageArea} style={{ flex: 1, padding: 16 }}>
            <Button variant="secondary" label="Simular rota: /" onPress={() => setRota("/")} />{" "}
            <Button variant="secondary" label="Simular rota: /pedidos" onPress={() => setRota("/pedidos")} />
          </div>
        </div>
      </DemoCard>

      <DemoCard title="Multi-nível" description="Até 4. árvore expansível indentada; header/footer compostos com Avatar+StackedText+Popover, estética inspirada nas referências (workspace no topo, cartão de perfil com menu no rodapé).">
        <div style={{ height: 480, border: "1px solid var(--border-default)", borderRadius: "var(--radius-xs)", overflow: "hidden", display: "flex", position: "relative", width: "100%", transform: "translateZ(0)" }}>
          <SideNav
            items={treeItems}
            openKeys={openKeys}
            onOpenKeysChange={setOpenKeys}
            header={<WorkspaceHeader />}
            footer={<ProfileFooter />}
            width="large"
          />
          <div className={styles.pageArea} style={{ flex: 1, padding: 16 }}>
            Conteúdo da página ao lado.
          </div>
        </div>
      </DemoCard>

      <DemoCard title="Recolhido" description="collapsed. trilho só de ícones; passe o mouse por cima pra ver o painel completo (mesmo header/footer compostos acima) abrir sobre o conteúdo, sem empurrar o layout.">
        <div style={{ height: 480, border: "1px solid var(--border-default)", borderRadius: "var(--radius-xs)", overflow: "hidden", display: "flex", position: "relative", width: "100%", transform: "translateZ(0)" }}>
          <SideNav
            items={treeItems}
            openKeys={openKeys}
            onOpenKeysChange={setOpenKeys}
            collapsed={collapsed}
            onCollapsedChange={setCollapsed}
            header={<WorkspaceHeader />}
            headerCollapsed={<WorkspaceLogoIcon />}
            footer={<ProfileFooter />}
            footerCollapsed={<Avatar name="Tuhel Rana" size="small" />}
            width="large"
          />
          <div className={styles.pageArea} style={{ flex: 1, padding: 16 }}>
            Conteúdo da página ao lado.
          </div>
        </div>
      </DemoCard>

      <DemoCard title={"width=\"small\""} description="200px, mesma escala small/medium/large do Drawer.">
        <div style={{ height: 280, border: "1px solid var(--border-default)", borderRadius: "var(--radius-xs)", overflow: "hidden", display: "flex", position: "relative", width: "100%", transform: "translateZ(0)" }}>
          <SideNav
            items={flatItems}
            width="small"
            header={<strong style={{ fontSize: 16 }}>AuroraDS</strong>}
            footer={<Avatar name="Ana Souza" size="small" />}
          />
          <div className={styles.pageArea} style={{ flex: 1, padding: 16 }}>
            Conteúdo da página ao lado.
          </div>
        </div>
      </DemoCard>

      <DemoCard title="mobileOpen/onMobileOpenChange" description="Modo controlado: o hambúrguer embutido some, o consumidor desenha o próprio gatilho (botão abaixo) e controla o mesmo Drawer por fora.">
        <div className={styles.pageArea} style={{ padding: 16, display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-start" }}>
          <Button variant="secondary" label="Abrir navegação (gatilho próprio do consumidor)" onPress={() => setMobileOpen(true)} />
          <SideNav items={flatItems} mobileOpen={mobileOpen} onMobileOpenChange={setMobileOpen} header={<strong style={{ fontSize: 16 }}>AuroraDS</strong>} />
        </div>
      </DemoCard>
    </div>
  );
}
