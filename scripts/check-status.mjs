#!/usr/bin/env node
// Critério de uso dos componentes (só "Pronto" vai para produto):
// 1. Obsoleto precisa apontar uma alternativa Pronta ("replacement" no contrato).
// 2. Componente Pronto não pode depender de componente que não seja Pronto.
// 3. O status do catálogo (entries) é o mesmo do contrato.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (...parts) => readFileSync(join(root, ...parts), "utf8");
const errors = [];

const contracts = new Map(
  readdirSync(join(root, "contratos"))
    .filter((f) => f.endsWith(".contract.json"))
    .map((f) => [`contratos/${f}`, JSON.parse(read("contratos", f))])
);
const byName = new Map([...contracts.values()].map((c) => [c.name.replace(/\s/g, ""), c]));

for (const contract of contracts.values()) {
  const name = contract.name.replace(/\s/g, "");
  if (contract.status === "deprecated" && byName.get(contract.replacement)?.status !== "stable") {
    errors.push(`${name} está Obsoleto e precisa de "replacement" apontando um componente Pronto.`);
  }
  const folder = join(root, "src", "components", name);
  if (contract.status !== "stable" || !existsSync(folder)) continue;
  for (const file of readdirSync(folder).filter((f) => f.endsWith(".tsx"))) {
    for (const [, dependency] of read("src", "components", name, file).matchAll(/from "\.\.\/([A-Za-z]+)\//g)) {
      const status = byName.get(dependency)?.status;
      if (status && status !== "stable") errors.push(`${name} está Pronto, mas depende de ${dependency} (${status}).`);
    }
  }
}

const entries = join(root, "src", "interface", "stories", "entries");
for (const file of readdirSync(entries).filter((f) => f.endsWith(".ts"))) {
  const source = read("src", "interface", "stories", "entries", file);
  const contract = contracts.get(source.match(/contractFile:\s*"([^"]+)"/)?.[1]);
  const status = source.match(/status:\s*"([^"]+)"/)?.[1];
  if (contract && status !== contract.status) errors.push(`${file}: status "${status}", mas o contrato diz "${contract.status}".`);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("Status dos componentes: tudo certo.");
