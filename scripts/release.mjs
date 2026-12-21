#!/usr/bin/env node
// Fecha uma versão: junta notas/pendentes/*.md em notas/versoes.json e sobe o número (SemVer).
// Uso: npm run release. Regras em notas/README.md.
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pending = join(root, "notas", "pendentes");
const history = join(root, "notas", "versoes.json");
const KINDS = { novidade: "novidades", correcao: "correcoes", quebra: "quebras" };

const files = existsSync(pending) ? readdirSync(pending).filter((f) => f.endsWith(".md")).sort() : [];
if (files.length === 0) {
  console.log("Nenhuma nota pendente: não há versão para publicar.");
  process.exit(0);
}

const notes = { novidades: [], correcoes: [], quebras: [] };
for (const file of files) {
  const [first, ...rest] = readFileSync(join(pending, file), "utf8").trim().split("\n");
  const kind = KINDS[first.replace(/^tipo:\s*/, "").trim()];
  const lines = rest.map((line) => line.replace(/^[-*]\s*/, "").trim()).filter(Boolean);
  if (!kind || lines.length === 0) throw new Error(`${file}: a 1ª linha deve ser "tipo: novidade|correcao|quebra", seguida do texto.`);
  notes[kind].push(...lines);
}

const current = JSON.parse(readFileSync(join(root, "package.json"), "utf8")).version;
let [major, minor, patch] = current.split(".").map(Number);
if (notes.quebras.length && major > 0) [major, minor, patch] = [major + 1, 0, 0];
else if (notes.quebras.length || notes.novidades.length) [minor, patch] = [minor + 1, 0];
else patch += 1;
const version = `${major}.${minor}.${patch}`;

execFileSync("npm", ["version", version, "--no-git-tag-version"], { cwd: root, stdio: "ignore" });
const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" }).format(new Date());
const versions = JSON.parse(readFileSync(history, "utf8"));
writeFileSync(history, JSON.stringify([{ versao: version, data: today, ...notes }, ...versions], null, 2) + "\n");
for (const file of files) rmSync(join(pending, file));
console.log(`Versão ${current} → ${version}`);
