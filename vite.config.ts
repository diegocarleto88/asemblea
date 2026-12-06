import fs from "node:fs";
import path from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

const galleryFolders = [
  "posse_pastores",
  "palestra_mulheres",
  "batismo_aguas",
  "criancas_chaipe",
  "criancas_sede",
  "culto_domingo",
  "cultos_chaipe",
  "culto_indios",
  "culto_oracao",
  "escola_dominical",
  "reuniao_jovens",
  "culto_russos",
];

function galleryPlugin(): Plugin {
  const virtualId = "virtual:gallery-files";
  const resolvedId = `\0${virtualId}`;
  const media = /\.(jpe?g|png|webp|mp4)$/i;
  const readGallery = () =>
    Object.fromEntries(
      galleryFolders.map((folder) => {
        const dir = path.resolve("public", folder);
        const names = fs.existsSync(dir) ? fs.readdirSync(dir).filter((name) => media.test(name)).sort((a, b) => a.localeCompare(b)) : [];
        return [folder, names];
      }),
    );
  return {
    name: "gallery-files",
    resolveId(source) {
      if (source === virtualId) return resolvedId;
    },
    load(id) {
      if (id !== resolvedId) return;
      return `export default ${JSON.stringify(readGallery())}`;
    },
    configureServer(server) {
      const refresh = (file: string) => {
        const normalized = file.replace(/\\/g, "/");
        if (!galleryFolders.some((folder) => normalized.includes(`/public/${folder}/`)) || !media.test(file)) return;
        const mod = server.moduleGraph.getModuleById(resolvedId);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: "full-reload" });
      };
      server.watcher.add(path.resolve("public"));
      server.watcher.on("add", refresh);
      server.watcher.on("unlink", refresh);
    },
  };
}

export default defineConfig({
  plugins: [react(), galleryPlugin()],
  base: "/",
  server: {
    port: 5173,
    host: true,
  },
});
