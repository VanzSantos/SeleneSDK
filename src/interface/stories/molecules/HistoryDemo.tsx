import { useState } from "react";
import { History, type HistoryEvent } from "../../../components/History/History";
import styles from "../Demo.module.css";
import { DemoCard } from "../DemoCard";

const EVENTS: HistoryEvent[] = [
  {
    id: "e1",
    title: "Cadastro atualizado",
    description: "Dados de contato do beneficiário foram alterados.",
    date: "Hoje, 15 de dezembro",
    time: "14:32",
    datetime: "2026-12-15T14:32",
    actor: { name: "Maria Souza", handle: "@maria.souza" },
    tone: "info",
    icon: "pencil-simple",
    type: "Cadastro",
    changes: [
      { field: "Telefone", from: "(11) 98888-0000", to: "(11) 97777-1111" },
      { field: "E-mail", to: "maria@exemplo.com" },
      { field: "Apelido", from: "Mari" },
    ],
  },
  {
    id: "e2",
    title: "Senha redefinida",
    description: "Redefinição solicitada pelo próprio usuário.",
    date: "Hoje, 15 de dezembro",
    time: "09:10",
    actor: { name: "Pedro Alves", handle: "@pedro.alves" },
    tone: "warning",
    icon: "warning-circle",
    type: "Segurança",
  },
  {
    id: "e3",
    title: "Solicitação aprovada",
    description: "Reajuste de contrato aprovado pela gerência.",
    date: "Ontem, 14 de dezembro",
    time: "17:45",
    actor: { name: "Ana Lima", handle: "@ana.lima" },
    tone: "success",
    type: "Cadastro",
    changes: [{ field: "Status", from: "Em análise", to: "Aprovada" }],
  },
  {
    id: "e4",
    title: "Tentativa de acesso bloqueada",
    description: "Três tentativas de login com senha incorreta.",
    date: "Ontem, 14 de dezembro",
    time: "08:02",
    tone: "error",
    icon: "x-circle",
    type: "Segurança",
  },
  {
    id: "e5",
    title: "Usuário criado",
    date: "12 de dezembro",
    time: "11:20",
    actor: { name: "Ana Lima", handle: "@ana.lima" },
    tone: "neutral",
    icon: "user",
    type: "Usuário",
  },
];

const LONG_EVENTS: HistoryEvent[] = [
  {
    ...EVENTS[0],
    description:
      "Dados de contato do beneficiário foram alterados depois de uma solicitação feita pela central de atendimento, com conferência de documento e confirmação por e-mail antes da gravação no cadastro.",
  },
];

export function HistoryDemo() {
  const [count, setCount] = useState(3);
  return (
    <div className={styles.cards}>
      <DemoCard title="Simples" description="Linhas compactas agrupadas por dia: para o rodapé de uma tela ou um Drawer.">
        <div style={{ maxWidth: 520 }}>
          <History accessibleLabel="Histórico do cadastro" events={EVENTS} />
        </div>
      </DemoCard>

      <DemoCard title="Detalhada" description="Cartões com autor, alterações campo a campo (antes → depois) e filtro por tipo.">
        <div style={{ maxWidth: 640 }}>
          <History variant="detailed" accessibleLabel="Histórico detalhado do cadastro" events={EVENTS} />
        </div>
      </DemoCard>

      <DemoCard title="Com 'Ver mais'" description="Descrição longa ou mais de duas alterações ficam resumidas.">
        <div style={{ maxWidth: 640 }}>
          <History variant="detailed" accessibleLabel="Histórico com conteúdo longo" events={LONG_EVENTS} />
        </div>
      </DemoCard>

      <DemoCard title={"variant=\"accordion\""} description="O título abre e fecha a descrição e as alterações.">
        <div style={{ maxWidth: 640 }}>
          <History variant="accordion" accessibleLabel="Histórico em accordion" events={EVENTS} />
        </div>
      </DemoCard>

      <DemoCard title="Com 'Carregar mais'" description="O componente só dispara onLoadMore; buscar mais eventos é de quem usa.">
        <div style={{ maxWidth: 520 }}>
          <History
            accessibleLabel="Histórico paginado"
            events={EVENTS.slice(0, count)}
            onLoadMore={count < EVENTS.length ? () => setCount((c) => Math.min(c + 2, EVENTS.length)) : undefined}
          />
        </div>
      </DemoCard>

      <DemoCard title="Vazio">
        <div style={{ maxWidth: 520 }}>
          <History events={[]} />
        </div>
      </DemoCard>
    </div>
  );
}
