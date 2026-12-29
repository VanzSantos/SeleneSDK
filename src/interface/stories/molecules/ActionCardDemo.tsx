import { ActionCard } from "../../../components/ActionCard/ActionCard";
import styles from "../Demo.module.css";
import { ContactsIllustration, ReportIllustration, SignatureIllustration } from "./ActionCardIllustrations";
import { DemoCard } from "../DemoCard";

export function ActionCardDemo() {
  return (
    <div className={styles.cards}>
      <DemoCard title="Grade de ações administrativas">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))", gap: 12, width: "100%", maxWidth: 560 }}>
          <ActionCard
            icon="user"
            title="Contatos de suporte"
            description="Realize as parametrizações de responsáveis regionais e contatos que o corretor poderá visualizar."
            primaryLabel="Gerenciar contatos"
            onPrimaryAction={() => {}}
          />
          <ActionCard
            icon="check-circle"
            title="Verificar todas as assinaturas"
            description="Realize uma busca e verifique todas as assinaturas em propostas realizadas e/ou disponíveis na plataforma."
            status={{ label: "Situação atual", active: true }}
            primaryLabel="Verificar assinaturas"
            onPrimaryAction={() => {}}
            onInfo={() => {}}
            onSettings={() => {}}
          />
          <ActionCard
            icon="trash"
            iconTone="destructive"
            title="Cancelar contratos em lote"
            description="Realize o cancelamento em lote dos contratos em situação 'Aguardando assinatura na CLICKSIGN'."
            primaryLabel="Cancelar contratos"
            primaryVariant="neutral"
            onPrimaryAction={() => {}}
            onInfo={() => {}}
            onSettings={() => {}}
          />
          <ActionCard
            icon="x-circle"
            iconTone="destructive"
            title="Suspender vendas"
            description="Ao suspender as vendas nenhuma nova proposta poderá ser realizada por corretores através da plataforma."
            status={{ label: "Vendas ativas", active: true }}
            primaryLabel="Suspender temporariamente"
            primaryVariant="neutral"
            onPrimaryAction={() => {}}
          />
        </div>
      </DemoCard>

      <DemoCard title="Com ilustração" description="Desenho à direita, sem ícones.">
        <div style={{ display: "grid", gap: 12, width: "100%", maxWidth: 560 }}>
          <ActionCard
            illustration={<ContactsIllustration />}
            title="Contatos de suporte"
            description="Cadastre quem responde por cada região."
            primaryLabel="Gerenciar contatos"
            onPrimaryAction={() => {}}
          />
          <ActionCard
            illustration={<SignatureIllustration />}
            title="Assinaturas"
            description="Verifique as assinaturas das propostas."
            primaryLabel="Verificar assinaturas"
            onPrimaryAction={() => {}}
          />
          <ActionCard
            illustration={<ReportIllustration />}
            title="Novo relatório"
            description="Reúna os indicadores em uma única visão."
            primaryLabel="Criar relatório"
            onPrimaryAction={() => {}}
          />
        </div>
      </DemoCard>

      <DemoCard title="Com ação secundária em texto" description="Link, padrão.">
        <div style={{ maxWidth: 340 }}>
          <ActionCard
            icon="star"
            title="Título"
            description="Descritivo rápido sobre a ação disponível neste cartão."
            status={{ label: "Situação atual", active: true }}
            primaryLabel="Ação principal"
            onPrimaryAction={() => {}}
            secondaryLabel="Ação secundária"
            onSecondaryAction={() => {}}
          />
        </div>
      </DemoCard>

      <DemoCard title="Com dois botões no rodapé" description="Secundário secondary.">
        <div style={{ maxWidth: 340 }}>
          <ActionCard
            icon="trash"
            iconTone="destructive"
            title="Excluir conta"
            description="Esta ação remove permanentemente todos os dados associados a esta conta."
            primaryLabel="Excluir conta"
            primaryVariant="destructive"
            onPrimaryAction={() => {}}
            secondaryLabel="Cancelar"
            onSecondaryAction={() => {}}
            secondaryVariant="secondary"
          />
        </div>
      </DemoCard>
    </div>
  );
}
