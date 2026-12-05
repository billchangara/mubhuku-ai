import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/caimex-api": {
        target: "https://api.caimex.ai",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/caimex-api/, ""),
        secure: true,
      },
    },
  },
});
