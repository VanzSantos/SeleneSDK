import { useState } from "react";
import { Datatable, type DatatableColumn } from "../../../components/Datatable/Datatable";
import { Avatar } from "../../../components/Avatar/Avatar";
import { ProgressBar } from "../../../components/ProgressBar/ProgressBar";
import { Badge } from "../../../components/Badge/Badge";
import { Button } from "../../../components/Button/Button";
import { StackedText } from "../../../components/StackedText/StackedText";
import { QuantitySelector } from "../../../components/QuantitySelector/QuantitySelector";
import { ImageThumbnail } from "../../../components/ImageThumbnail/ImageThumbnail";
import { Modal } from "../../../components/Modal/Modal";
import styles from "../Demo.module.css";
import cells from "./DatatableDemo.module.css";
import { DemoCard } from "../DemoCard";

const PLACEHOLDER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect width="200" height="200" fill="#7d50cd"/><circle cx="100" cy="80" r="40" fill="#f4f0fa"/><rect x="40" y="130" width="120" height="50" rx="12" fill="#f4f0fa"/></svg>`
  );

const formatBRL = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

interface Pedido extends Record<string, unknown> {
  id: string;
  cliente: string;
  email: string;
  status: "pago" | "pendente" | "cancelado";
  valor: number;
}

const PEDIDOS_INICIAIS: Pedido[] = [
  { id: "1001", cliente: "Ana Souza", email: "ana@exemplo.com", status: "pago", valor: 240 },
  { id: "1002", cliente: "Bruno Lima", email: "bruno@exemplo.com", status: "pendente", valor: 89.9 },
  { id: "1003", cliente: "Camila Reis", email: "camila@exemplo.com", status: "cancelado", valor: 150 },
  { id: "1004", cliente: "Diego Alves", email: "diego@exemplo.com", status: "pago", valor: 320.5 },
  { id: "1005", cliente: "Érica Nunes", email: "erica@exemplo.com", status: "pago", valor: 75 },
  { id: "1006", cliente: "Felipe Costa", email: "felipe@exemplo.com", status: "pendente", valor: 410 },
  { id: "1007", cliente: "Gabriela Dias", email: "gabriela@exemplo.com", status: "pago", valor: 199 },
  { id: "1008", cliente: "Henrique Melo", email: "henrique@exemplo.com", status: "cancelado", valor: 60 },
  { id: "1009", cliente: "Isabela Pinto", email: "isabela@exemplo.com", status: "pago", valor: 512 },
  { id: "1010", cliente: "João Ramos", email: "joao@exemplo.com", status: "pendente", valor: 98 },
  { id: "1011", cliente: "Luíza Torres", email: "luiza@exemplo.com", status: "pago", valor: 275 },
  { id: "1012", cliente: "Marcos Vieira", email: "marcos@exemplo.com", status: "pago", valor: 143 },
];

const STATUS_LABEL: Record<Pedido["status"], string> = {
  pago: "Pago",
  pendente: "Pendente",
  cancelado: "Cancelado",
};

const STATUS_OPTIONS = [
  { value: "pago", label: "Pago" },
  { value: "pendente", label: "Pendente" },
  { value: "cancelado", label: "Cancelado" },
];

/* exemplos de célula: avatar com nome, status com ponto e barra de progresso */
const clienteCell = (row: Pedido) => (
  <span className={cells.person}>
    <Avatar name={row.cliente} size="small" tone="neutral" />
    <StackedText primaryText={row.cliente} secondaryText={row.email} />
  </span>
);

const statusCell = (status: Pedido["status"]) => (
  <span className={cells.status}>
    <span className={`${cells.dot} ${cells[status]}`} aria-hidden="true" />
    {STATUS_LABEL[status]}
  </span>
);

const ENTREGA: Record<Pedido["status"], number> = { pago: 100, pendente: 45, cancelado: 0 };

function SimpleExample({ variant }: { variant?: "bordered" | "plain" }) {
  const columns: DatatableColumn<Pedido>[] = [
    { key: "id", header: "Pedido" },
    {
      key: "cliente",
      header: "Cliente",
      render: (_value, row) => clienteCell(row),
    },
    {
      key: "status",
      header: "Status",
      render: (value) => statusCell(value as Pedido["status"]),
    },
    {
      key: "valor",
      header: "Valor",
      align: "right",
      render: (value) => formatBRL(value as number),
    },
  ];

  return (
    <Datatable
      columns={columns}
      data={PEDIDOS_INICIAIS.slice(0, 5)}
      rowKey="id"
      accessibleLabel={variant === "plain" ? "Lista de pedidos sem bordas" : "Lista simples de pedidos"}
      variant={variant}
      rowActions={(row) => [
        { label: "Ver", accessibleLabel: `Ver pedido ${row.id}`, icon: "eye", onPress: () => window.alert(`Ver pedido ${row.id}`) },
        { label: "Editar", accessibleLabel: `Editar pedido ${row.id}`, icon: "pencil-simple", onPress: () => window.alert(`Editar pedido ${row.id}`) },
      ]}
    />
  );
}

function CompleteExample() {
  const [pedidos, setPedidos] = useState<Pedido[]>(PEDIDOS_INICIAIS);
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
  const [sortColumnKey, setSortColumnKey] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [filterValues, setFilterValues] = useState<{ columnKey: string; value: string }[]>([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [loading, setLoading] = useState(false);
  const [disabledRowKeys, setDisabledRowKeys] = useState<string[]>([]);
  const [bulkConfirm, setBulkConfirm] = useState<"delete" | "enable" | "disable" | null>(null);

  const columns: DatatableColumn<Pedido>[] = [
    { key: "id", header: "Pedido", sortable: true, filterable: true, hideable: false },
    {
      key: "cliente",
      header: "Cliente",
      sortable: true,
      filterable: true,
      editable: true,
      editControl: { type: "text" },
      render: (_value, row) => clienteCell(row),
    },
    {
      key: "status",
      header: "Status",
      sortable: true,
      filterable: true,
      editable: true,
      editControl: { type: "select", options: STATUS_OPTIONS },
      render: (value) => statusCell(value as Pedido["status"]),
    },
    {
      key: "entrega",
      header: "Entrega",
      accessor: (row) => ENTREGA[row.status],
      render: (value, row) => (
        <span className={cells.progress}>
          <ProgressBar value={value as number} showValue accessibleLabel={`Entrega do pedido ${row.id}`} />
        </span>
      ),
    },
    {
      key: "valor",
      header: "Valor",
      align: "right",
      sortable: true,
      render: (value) => formatBRL(value as number),
    },
  ];

  function handleFilterChange(columnKey: string, value: string) {
    setFilterValues((current) => {
      const rest = current.filter((entry) => entry.columnKey !== columnKey);
      return value === "" ? rest : [...rest, { columnKey, value }];
    });
    setPage(1);
  }

  function handleRowSave(rowKey: string, values: Record<string, unknown>) {
    setPedidos((current) =>
      current.map((pedido) => (pedido.id === rowKey ? { ...pedido, ...values } : pedido))
    );
  }

  function simulateLoading() {
    setLoading(true);
    window.setTimeout(() => setLoading(false), 900);
  }

  return (
    <div className={styles.cards}>
      <Datatable
        title="Pedidos"
        toolbarActions={
          <Button variant="secondary" label="Simular carregamento" onPress={simulateLoading} />
        }
        allowDensityToggle
        columnVisibilityEnabled
        onExport={(format, rows) =>
          window.alert(`Exportar ${format.toUpperCase()} com ${rows.length} linha(s) — geração real fica a cargo do app consumidor.`)
        }
        bulkActions={() => (
          <div className={styles.row} style={{ gap: 4, flexWrap: "nowrap" }}>
            <Button
              variant="link"
              iconOnly
              accessibleLabel="Excluir selecionados"
              leftIcon="trash"
              onPress={() => setBulkConfirm("delete")}
            />
            <Button
              variant="link"
              iconOnly
              accessibleLabel="Ativar selecionados"
              leftIcon="eye"
              onPress={() => setBulkConfirm("enable")}
            />
            <Button
              variant="link"
              iconOnly
              accessibleLabel="Desativar selecionados"
              leftIcon="eye-slash"
              onPress={() => setBulkConfirm("disable")}
            />
          </div>
        )}
        columns={columns}
        data={pedidos}
        rowKey="id"
        accessibleLabel="Lista completa de pedidos"
        rowActions={(row, helpers) => [
          { label: "Editar", accessibleLabel: `Editar pedido ${row.id}`, icon: "pencil-simple", onPress: helpers.startEdit },
          {
            label: helpers.isDisabled ? "Ativar" : "Desativar",
            accessibleLabel: `${helpers.isDisabled ? "Ativar" : "Desativar"} pedido ${row.id}`,
            icon: helpers.isDisabled ? "eye-slash" : "eye",
            onPress: helpers.requestToggleDisabled,
          },
          {
            label: "Excluir",
            accessibleLabel: `Excluir pedido ${row.id}`,
            icon: "trash",
            destructive: true,
            onPress: () => {
              setSelectedRowKeys([row.id]);
              setBulkConfirm("delete");
            },
          },
        ]}
        selectable
        selectedRowKeys={selectedRowKeys}
        onSelectionChange={setSelectedRowKeys}
        sortColumnKey={sortColumnKey}
        sortDirection={sortDirection}
        onSortChange={(columnKey, direction) => {
          setSortColumnKey(columnKey);
          setSortDirection(direction);
        }}
        filterValues={filterValues}
        onFilterChange={handleFilterChange}
        paginationEnabled
        page={page}
        pageSize={pageSize}
        onPageChange={setPage}
        onPageSizeChange={setPageSize}
        onRowSave={handleRowSave}
        disabledRowKeys={disabledRowKeys}
        onDisabledRowKeysChange={setDisabledRowKeys}
        loading={loading}
        emptyStateTitle="Nenhum pedido encontrado."
        emptyStateDescription="Tente ajustar os filtros aplicados."
      />
      <p className={styles.itemLabel}>
        {selectedRowKeys.length} selecionado(s): {selectedRowKeys.join(", ") || "nenhum"}
      </p>
      <Modal
        open={bulkConfirm !== null}
        onClose={() => setBulkConfirm(null)}
        title={
          bulkConfirm === "delete"
            ? "Excluir selecionados?"
            : bulkConfirm === "enable"
              ? "Ativar selecionados?"
              : "Desativar selecionados?"
        }
        size="small"
      >
        <div className={`${styles.column} ${styles.stack}`} style={{ gap: 16 }}>
          <p>
            {bulkConfirm === "delete"
              ? `${selectedRowKeys.length} pedido(s) serão excluídos.`
              : bulkConfirm === "enable"
                ? `${selectedRowKeys.length} pedido(s) ficarão ativos.`
                : `${selectedRowKeys.length} pedido(s) ficarão desativados.`}
          </p>
          <div className={styles.row} style={{ justifyContent: "flex-end" }}>
            <Button variant="secondary" label="Cancelar" onPress={() => setBulkConfirm(null)} />
            <Button
              variant="primary"
              label={bulkConfirm === "delete" ? "Excluir pedidos" : bulkConfirm === "enable" ? "Ativar pedidos" : "Desativar pedidos"}
              onPress={() => {
                if (bulkConfirm === "delete") {
                  setPedidos((current) => current.filter((pedido) => !selectedRowKeys.includes(pedido.id)));
                } else if (bulkConfirm === "disable") {
                  setDisabledRowKeys((current) => Array.from(new Set([...current, ...selectedRowKeys])));
                } else if (bulkConfirm === "enable") {
                  setDisabledRowKeys((current) => current.filter((key) => !selectedRowKeys.includes(key)));
                }
                setSelectedRowKeys([]);
                setBulkConfirm(null);
              }}
            />
          </div>
        </div>
      </Modal>
    </div>
  );
}

interface Produto extends Record<string, unknown> {
  id: string;
  nome: string;
  sku: string;
  imagem: string;
  categorias: string[];
  cliente: string;
  clienteEmail: string;
  preco: number;
  estoque: number;
  prioridade: "alta" | "media" | "baixa";
}

const PRIORIDADE_VARIANT: Record<Produto["prioridade"], "error" | "warning" | "neutral"> = {
  alta: "error",
  media: "warning",
  baixa: "neutral",
};

const PRODUTOS_INICIAIS: Produto[] = [
  { id: "P01", nome: "Fone AuroraDS", sku: "FON-001", imagem: PLACEHOLDER, categorias: ["Eletrônicos", "Novo"], cliente: "Loja Centro", clienteEmail: "centro@loja.com", preco: 89.9, estoque: 12, prioridade: "alta" },
  { id: "P02", nome: "Mouse AuroraDS", sku: "MOU-014", imagem: PLACEHOLDER, categorias: ["Periféricos"], cliente: "Loja Praia", clienteEmail: "praia@loja.com", preco: 59.9, estoque: 4, prioridade: "media" },
  { id: "P03", nome: "Teclado Kardüm", sku: "TEC-022", imagem: PLACEHOLDER, categorias: ["Periféricos", "Gamer"], cliente: "Loja Centro", clienteEmail: "centro@loja.com", preco: 179.9, estoque: 0, prioridade: "alta" },
  { id: "P04", nome: "Adesivo Olhosvaldo", sku: "ADE-003", imagem: PLACEHOLDER, categorias: ["Periféricos", "Novo"], cliente: "Loja Online", clienteEmail: "online@loja.com", preco: 9.9, estoque: 230, prioridade: "baixa" },
];

function WideExample() {
  const [produtos, setProdutos] = useState<Produto[]>(PRODUTOS_INICIAIS);

  function updateEstoque(id: string, estoque: number) {
    setProdutos((current) => current.map((produto) => (produto.id === id ? { ...produto, estoque } : produto)));
  }

  function move(id: string, direction: -1 | 1) {
    setProdutos((current) => {
      const index = current.findIndex((produto) => produto.id === id);
      const targetIndex = index + direction;
      if (index < 0 || targetIndex < 0 || targetIndex >= current.length) return current;
      const next = [...current];
      [next[index], next[targetIndex]] = [next[targetIndex], next[index]];
      return next;
    });
  }

  const columns: DatatableColumn<Produto>[] = [
    { key: "id", header: "ID", width: "72px" },
    {
      key: "imagem",
      header: "Imagem",
      width: "72px",
      render: (_value, row) => <ImageThumbnail src={row.imagem} alt={row.nome} size="small" clickable />,
    },
    {
      key: "nome",
      header: "Produto",
      sortable: true,
      filterable: true,
      render: (_value, row) => <StackedText primaryText={row.nome} secondaryText={row.sku} />,
    },
    {
      key: "cliente",
      header: "Loja",
      sortable: true,
      render: (_value, row) => <StackedText primaryText={row.cliente} secondaryText={row.clienteEmail} />,
    },
    {
      key: "categorias",
      header: "Categorias",
      render: (value) => (
        <div className={styles.row} style={{ gap: 4, justifyContent: "flex-start" }}>
          {(value as string[]).map((categoria) => (
            <Badge key={categoria} variant="neutral" label={categoria} />
          ))}
        </div>
      ),
    },
    {
      key: "prioridade",
      header: "Prioridade",
      sortable: true,
      render: (value) => {
        const prioridade = value as Produto["prioridade"];
        return <Badge variant={PRIORIDADE_VARIANT[prioridade]} label={prioridade.toUpperCase()} />;
      },
    },
    {
      key: "preco",
      header: "Preço",
      align: "right",
      sortable: true,
      render: (value) => formatBRL(value as number),
    },
    {
      key: "estoque",
      header: "Estoque",
      align: "center",
      width: "140px",
      render: (value, row) => (
        <QuantitySelector
          value={value as number}
          min={0}
          max={999}
          accessibleLabel={`Estoque de ${row.nome}`}
          onChange={(next) => updateEstoque(row.id, next)}
        />
      ),
    },
  ];

  return (
    <div className={`${styles.column} ${styles.stack}`} style={{ maxWidth: "none" }}>
      <Datatable
        title="Produtos"
        columnVisibilityEnabled
        columns={columns}
        data={produtos}
        rowKey="id"
        accessibleLabel="Lista de produtos com muitas colunas"
        density="compact"
        rowActions={(row) => [
          { label: "Mover para cima", accessibleLabel: `Mover ${row.nome} para cima`, icon: "caret-up", onPress: () => move(row.id, -1) },
          { label: "Mover para baixo", accessibleLabel: `Mover ${row.nome} para baixo`, icon: "caret-down", onPress: () => move(row.id, 1) },
          { label: "Ver", accessibleLabel: `Ver ${row.nome}`, icon: "eye", onPress: () => window.alert(`Ver ${row.nome}`) },
          { label: "Editar", accessibleLabel: `Editar ${row.nome}`, icon: "pencil-simple", onPress: () => window.alert(`Editar ${row.nome}`) },
          { label: "Excluir", accessibleLabel: `Excluir ${row.nome}`, icon: "trash", destructive: true, onPress: () => window.alert(`Excluir ${row.nome}`) },
        ]}
      />
    </div>
  );
}

const SIMPLE_CODE = `<Datatable
  columns={columns}
  data={pedidos}
  rowKey="id"
  accessibleLabel="Lista simples de pedidos"
  rowActions={(row) => [
    { label: "Ver", icon: "eye", onPress: () => ver(row.id) },
    { label: "Editar", icon: "pencil-simple", onPress: () => editar(row.id) },
  ]}
/>`;

const COMPLETE_CODE = `<Datatable
  title="Pedidos"
  columns={columns}
  data={pedidos}
  rowKey="id"
  accessibleLabel="Lista completa de pedidos"
  selectable
  selectedRowKeys={selectedRowKeys}
  onSelectionChange={setSelectedRowKeys}
  sortColumnKey={sortColumnKey}
  sortDirection={sortDirection}
  onSortChange={handleSortChange}
  filterValues={filterValues}
  onFilterChange={handleFilterChange}
  page={page}
  pageSize={pageSize}
  onPageChange={setPage}
  onRowSave={handleRowSave}
  onExport={handleExport}
  rowActions={(row, helpers) => [
    { label: "Editar", icon: "pencil-simple", onPress: helpers.startEdit },
    { label: "Excluir", icon: "trash", destructive: true, onPress: () => excluir(row.id) },
  ]}
/>`;

const WIDE_CODE = `<Datatable
  title="Produtos"
  columns={columns}
  data={produtos}
  rowKey="id"
  accessibleLabel="Lista de produtos com muitas colunas"
  density="compact"
  rowActions={acoesDoProduto} // com pouco espaço viram o menu "…"
/>`;

const PLAIN_CODE = `<Datatable
  variant="plain"
  columns={columns}
  data={pedidos}
  rowKey="id"
  accessibleLabel="Lista de pedidos sem bordas"
  rowActions={acoesDoPedido}
/>`;

export function DatatableDemo() {
  return (
    <div className={styles.cards}>
      <DemoCard title="Simples" code={SIMPLE_CODE} description="Poucas colunas: as ações aparecem como ícones. Sem sort, filtro, seleção ou paginação.">
        <div style={{ width: "100%" }}>
          <SimpleExample />
        </div>
      </DemoCard>
      <DemoCard title="Sem bordas" code={PLAIN_CODE} description="Sem borda externa e sem o cinza do cabeçalho, para tabelas dentro de um card ou painel.">
        <div style={{ width: "100%" }}>
          <SimpleExample variant="plain" />
        </div>
      </DemoCard>
      <DemoCard title="Completo" code={COMPLETE_CODE} description="Toolbar (título, densidade, colunas, exportação), filtro oculto (clique no título da coluna), sort separado, seleção, paginação, edição de linha (Cliente/Status viram inputs, salvar pede confirmação), habilitar/desabilitar, excluir, loading e vazio. Células com avatar, status com ponto e barra de progresso. As ações viram o menu “…” quando a tabela fica apertada.">
        <div style={{ width: "100%" }}>
          <CompleteExample />
        </div>
      </DemoCard>
      <DemoCard title="Muitas colunas" code={WIDE_CODE} description="Com muitas colunas, as ações vão para o menu “…”, numa coluna fixa. Imagem clicável, badges e quantidade via QuantitySelector.">
        <div style={{ width: "100%" }}>
          <WideExample />
        </div>
      </DemoCard>
    </div>
  );
}
