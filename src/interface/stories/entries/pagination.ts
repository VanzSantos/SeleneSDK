import type { StoryMeta } from "../types";
import { PaginationDemo } from "../molecules/PaginationDemo";

const story: StoryMeta = {
  id: "pagination",
  order: 310,
  title: "Pagination",
  group: "Moléculas",
  status: "validation",
  category: "action",
  contractFile: "contratos/pagination.contract.json",
  dependencies: ["Button", "Icon"],
  tokensSummary: ["semantic.text-secondary/primario", "semantic.border-default", "structural.radius-xs"],
  description: "Navegação entre páginas de uma lista/coleção qualquer (a Datatable usa este componente no rodapé) — resumo, seletor opcional de itens por página, anterior/próxima.",
  code: `<Pagination page={page} onPageChange={setPage} totalItems={237} pageSize={10} onPageSizeChange={setPageSize} />`,
  previewAsCards: true,
  Demo: PaginationDemo,
};

export default story;
