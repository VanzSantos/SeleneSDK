import { Badge, type BadgeVariant } from "../../components/Badge/Badge";
import type { Status } from "./pageStatus";

/** Pronto é o estado esperado, então não ganha tag. */
const BADGE: Record<Status, [string, BadgeVariant] | null> = {
  draft: ["Rascunho", "neutral"],
  validation: ["Validação", "white"],
  stable: null,
  deprecated: ["Obsoleto", "dark"],
};

export function StatusBadge({ status }: { status: Status }) {
  const badge = BADGE[status];
  return badge && <Badge variant={badge[1]} label={badge[0]} />;
}
