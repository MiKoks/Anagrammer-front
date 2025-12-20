import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [react()],
    server: {
      proxy: env.VITE_API_BASE_URL
        ? undefined // no proxy if API URL is defined
        : {
            "/api": {
              target: "http://localhost:8000",
              changeOrigin: true,
            },
          },
    },
  };
});


