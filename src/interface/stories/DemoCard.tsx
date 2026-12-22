import { Children, Fragment, isValidElement, useId, type ReactNode, type ReactElement } from "react";
import { SectionCard } from "./SectionCard";
import { CopyButton } from "../../components/CopyButton/CopyButton";
import styles from "./DemoCard.module.css";

interface DemoCardProps {
  title: string;
  /** Texto de apoio curto, abaixo do título. */
  description?: string;
  /** Código mostrado abaixo. Sem ele, é gerado a partir dos elementos renderizados. */
  code?: string;
  children: ReactNode;
}

/** Nome do componente React (ou null para elementos do DOM). */
function nameOf(type: unknown): string | null {
  if (typeof type === "string") return null;
  const t = type as { displayName?: string; name?: string; render?: { name?: string }; type?: unknown };
  return t.displayName || t.name || t.render?.name || (t.type ? nameOf(t.type) : null) || "Componente";
}

/** Nome usado no lugar de uma função: onChange vira handleChange. */
const handlerName = (key: string) => (/^on[A-Z]/.test(key) ? `handle${key.slice(2)}` : key || "handler");

const indent = (text: string) => text.replace(/\n/g, "\n  ");

/** Valor em JS legível: funções viram nomes, elementos viram JSX, datas viram new Date(). */
function literal(value: unknown, key = ""): string {
  if (typeof value === "string") return JSON.stringify(value);
  if (typeof value === "function") return handlerName(key);
  if (value === null || typeof value !== "object") return String(value);
  if (value instanceof Date) return `new Date(${value.getFullYear()}, ${value.getMonth()}, ${value.getDate()})`;
  if (value instanceof Set) return `new Set(${literal([...value])})`;
  if (isValidElement(value)) return elementValue(value, key);
  const isList = Array.isArray(value);
  const parts = isList
    ? (value as unknown[]).map((item) => literal(item, key))
    : Object.entries(value as Record<string, unknown>)
        .filter(([, v]) => v !== undefined)
        .map(([k, v]) => `${/^[A-Za-z_$][\w$]*$/.test(k) ? k : JSON.stringify(k)}: ${literal(v, k)}`);
  if (parts.length === 0) return isList ? "[]" : "{}";
  const flat = isList ? `[${parts.join(", ")}]` : `{ ${parts.join(", ")} }`;
  if (flat.length <= 60 && !flat.includes("\n")) return flat;
  const body = parts.map((part) => `  ${indent(part)}`).join(",\n");
  return isList ? `[\n${body}\n]` : `{\n${body}\n}`;
}

/** Elemento passado em uma prop (ou dentro de um objeto). */
function elementValue(value: ReactElement, key: string): string {
  const nodes = contentOf(value, 0);
  if (nodes.length === 0) return key || "conteudo";
  if (nodes.length === 1 && nodes[0].startsWith("<")) return nodes[0];
  if (nodes.length === 1) return `<>${nodes[0]}</>`;
  return `<>\n${nodes.map((node) => `  ${indent(node)}`).join("\n")}\n</>`;
}

function formatProp(key: string, value: unknown): string | null {
  if (key === "key" || key === "ref" || key === "children" || key === "className" || key === "style" || value === undefined) return null;
  if (value === true) return key;
  if (typeof value === "string") return `${key}=${JSON.stringify(value)}`;
  return `${key}={${literal(value, key)}}`;
}

/** Há algum componente do SDK dentro deste nó? */
function hasComponent(node: ReactNode): boolean {
  return Children.toArray(node).some((child) => {
    if (!isValidElement(child)) return false;
    const el = child as ReactElement<{ children?: ReactNode }>;
    if (typeof el.type === "string" || el.type === Fragment) return hasComponent(el.props.children);
    return true;
  });
}

/** Elementos do DOM que fazem parte do exemplo quando estão dentro de um componente. */
const KEPT_TAGS = new Set(["button", "a", "strong", "em"]);

/** Conteúdo dentro de um componente: componentes e texto; div, span e p de layout são desfeitos. */
function contentOf(node: ReactNode, depth: number): string[] {
  const pad = "  ".repeat(depth);
  const out: string[] = [];
  let text = "";
  const flush = () => {
    if (text.trim()) out.push(`${pad}${text.trim()}`);
    text = "";
  };
  const visit = (child: ReactNode) => {
    if (Array.isArray(child)) return child.forEach(visit);
    if (typeof child === "string" || typeof child === "number") {
      text += child;
      return;
    }
    if (!isValidElement(child)) return;
    const el = child as ReactElement<{ children?: ReactNode }>;
    if (el.type === Fragment) return visit(el.props.children);
    if (typeof el.type === "string") {
      if (KEPT_TAGS.has(el.type) && !hasComponent(el.props.children)) {
        const inner = contentOf(el.props.children, 0).join(" ");
        if (!inner) return;
        const open = el.type === "button" ? 'button type="button"' : el.type;
        const tag = `<${el.type === "a" ? 'a href="#"' : open}>${inner}</${el.type}>`;
        // negrito no meio da frase continua na frase
        if (el.type === "strong" || el.type === "em") text += tag;
        else {
          flush();
          out.push(`${pad}${tag}`);
        }
        return;
      }
      flush();
      visit(el.props.children);
      flush();
      return;
    }
    flush();
    out.push(componentJsx(el as ReactElement<Record<string, unknown>>, depth));
  };
  visit(node);
  flush();
  return out;
}

function componentJsx(el: ReactElement<Record<string, unknown>>, depth: number): string {
  const pad = "  ".repeat(depth);
  const name = nameOf(el.type);
  const props = Object.entries(el.props)
    .map(([k, v]) => formatProp(k, v))
    .filter((p): p is string => p !== null)
    .map((p) => p.replace(/\n/g, `\n${pad}  `));
  const inline = `<${name}${props.length ? " " + props.join(" ") : ""}`;
  const kids = el.props.children as ReactNode;
  const lines = contentOf(kids, depth + 1);
  const hasKids = kids !== undefined && kids !== null && kids !== false;
  const body = lines.length ? lines.join("\n") : hasKids ? `${pad}  {/* conteúdo */}` : "";
  const broken = inline.length > 72 && props.length > 0 && (props.length > 1 || inline.includes("\n"));
  const open = broken ? `<${name}\n${props.map((p) => `${pad}  ${p}`).join("\n")}\n${pad}` : inline;
  return body ? `${pad}${open}>\n${body}\n${pad}</${name}>` : `${pad}${open}${broken ? "" : " "}/>`;
}

/** Serializa os elementos de um exemplo em JSX. Elementos do DOM em volta dos componentes são só
    layout da demonstração e ficam de fora; ficam os componentes do SDK com as props realmente usadas. */
function toJsx(node: ReactNode): string {
  const out: string[] = [];
  Children.forEach(node, (child) => {
    if (!isValidElement(child)) return;
    const el = child as ReactElement<Record<string, unknown>>;
    if (el.type === Fragment || typeof el.type === "string") {
      const inner = toJsx(el.props.children as ReactNode);
      if (inner) out.push(inner);
      return;
    }
    out.push(componentJsx(el, 0));
  });
  return out.join("\n");
}

export function DemoCard({ title, description, code, children }: DemoCardProps) {
  const id = `demo-${useId().replace(/:/g, "")}`;
  const source = (code ?? toJsx(children)).trim();
  return (
    <SectionCard id={id} title={title} headingLevel={3}>
      {description && <p className={styles.description}>{description}</p>}
      <div className={styles.stage}>{children}</div>
      {source && (
        <div className={styles.codeBlock}>
          <pre className={styles.code}>
            <code>{source}</code>
          </pre>
          <div className={styles.copy}>
            <CopyButton value={source} accessibleLabel={`Copiar código: ${title}`} />
          </div>
        </div>
      )}
    </SectionCard>
  );
}
