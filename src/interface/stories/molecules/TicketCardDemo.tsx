import { useState } from "react";
import { TicketCard } from "../../../components/TicketCard/TicketCard";
import styles from "../Demo.module.css";
import { DemoCard } from "../DemoCard";

export function TicketCardDemo() {
  const [enabled, setEnabled] = useState(true);
  const [log, setLog] = useState<string[]>([]);

  function registrar(acao: string) {
    setLog((current) => [acao, ...current].slice(0, 5));
  }

  return (
    <div className={styles.cards}>
      <DemoCard title="Com ações de mover no menu" description="Cima/baixo na coluna e coluna anterior/seguinte. Abra o '...': as ações de mover vêm depois das demais. Cada item só aparece se o callback for dado; aqui o de cima fica desabilitado (canMoveUp=false).">
        <div style={{ width: 280 }}>
          <TicketCard
            title="Protocolo #33561425"
            priority="urgente"
            deadlineLabel="Vence hoje"
            assignee={{ name: "Pedro Alves" }}
            onEdit={() => registrar("Editar")}
            onMoveUp={() => registrar("Mover para cima")}
            onMoveDown={() => registrar("Mover para baixo")}
            onMovePrevColumn={() => registrar("Coluna anterior")}
            onMoveNextColumn={() => registrar("Próxima coluna")}
            canMoveUp={false}
          />
        </div>
      </DemoCard>

      <DemoCard title="Todas as prioridades, com prazo, metadado, responsável e menu de ações" description="···.">
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <div style={{ width: 260 }}>
            <TicketCard
              title="Protocolo #33561420"
              priority="atrasado"
              deadlineLabel="Atrasado há 3 dias"
              metadata={[
                { label: "Solicitante", value: "João Silva" },
                { label: "Tipo", value: "Cadastro de prestador" },
              ]}
              assignee={{ name: "Maria Souza" }}
              enabled={enabled}
              onDuplicate={() => registrar("Duplicar")}
              onToggleEnabled={() => {
                setEnabled((v) => !v);
                registrar(enabled ? "Desabilitar" : "Habilitar");
              }}
              onEdit={() => registrar("Editar")}
              onViewDetails={() => registrar("Ver detalhes")}
              onDelete={() => registrar("Apagar")}
            />
          </div>
          <div style={{ width: 260 }}>
            <TicketCard
              title="Protocolo #33561421"
              priority="urgente"
              deadlineLabel="Vence hoje"
              metadata={[{ label: "Solicitante", value: "Ana Lima" }]}
              assignee={{ name: "Pedro Alves" }}
            />
          </div>
          <div style={{ width: 260 }}>
            <TicketCard
              title="Protocolo #33561422"
              priority="atencao"
              deadlineLabel="2 dias"
              metadata={[{ label: "Tipo", value: "Reajuste de contrato" }]}
            />
          </div>
          <div style={{ width: 260 }}>
            <TicketCard title="Protocolo #33561423" priority="no-prazo" deadlineLabel="5 dias" />
          </div>
        </div>
        {log.length > 0 && (
          <div style={{ marginTop: 8, fontSize: 13, color: "var(--texto-secundario)" }}>
            Últimas ações: {log.join(", ")}
          </div>
        )}
      </DemoCard>

      <DemoCard title="Mínimo" description="Só título e prioridade (sem menu, nenhum callback fornecido).">
        <div style={{ width: 260 }}>
          <TicketCard title="Protocolo #33561430" priority="no-prazo" />
        </div>
      </DemoCard>
    </div>
  );
}
