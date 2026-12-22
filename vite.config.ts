import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { version } from "./package.json";
import { buildManifest } from "./scripts/prototable-manifest.mjs";

/** Serve o manifesto do ProtoTable sob demanda em dev — roda `git log` a cada
    request, então reflete o estado real do repositório sem precisar reiniciar
    o servidor. Fora do dev server (build/preview), o ProtoTablePage cai pro
    JSON estático gerado por `npm run build` (script "prebuild", ver
    package.json) — mesma lógica de scripts/prototable-manifest.mjs nos dois
    casos, sem duplicar. */
function prototableManifestPlugin(): Plugin {
  return {
    name: "prototable-manifest",
    configureServer(server) {
      server.middlewares.use("/__prototable-manifest", (_req, res) => {
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(buildManifest()));
      });
    },
  };
}

export default defineConfig({
  // Publicado em https://vanzsantos.github.io/SeleneSDK/ (GitHub Pages serve numa subpasta).
  base: "/SeleneSDK/",
  plugins: [react(), prototableManifestPlugin()],
  define: { __SDK_VERSION__: JSON.stringify(version) },
  // Os códigos de exemplo são gerados a partir do nome de cada componente: sem isto, o build
  // publicado encurta os nomes (<ie name="info"> em vez de <Icon>).
  esbuild: { keepNames: true },
  // Os gráficos (Nivo) são carregados sob demanda (import dinâmico). Sem listar aqui, o Vite só os
  // descobre ao abrir o primeiro gráfico, re-otimiza as dependências no meio da sessão e pode
  // acabar com duas cópias do React ("Invalid hook call"). Listados, entram na primeira otimização.
  optimizeDeps: { include: ["@nivo/bar", "@nivo/line", "@nivo/pie"] },
  resolve: { dedupe: ["react", "react-dom"] },
});
