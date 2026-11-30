import react from "@vitejs/plugin-react";
import { defineConfig, type PluginOption } from "vite-plus";

// @vitejs/plugin-react resolves its own `vite` peer, so its plugin types come
// from a second copy of Vite. Cast them to Vite+'s PluginOption identity.
const reactPlugin = react() as unknown as PluginOption;

export default defineConfig({
  plugins: [reactPlugin],
  server: {
    host: "0.0.0.0",
    port: 3000,
    strictPort: true,
  },
  build: {
    outDir: "dist",
  },
});
