import { accounts } from "./server/accounts.mjs";
import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// https://vite.dev/config/
export default defineConfig({
  server: {
    fs: {
      deny: [
        ".env",
        ".env.*",
        "*.{crt,pem}",
        "**/.git/**",
        "**/.private/**",
        "**/*.sqlite*",
      ],
    },
  },
  plugins: [
    {
      name: "customer-accounts",
      configureServer(server) {
        const payment = loadEnv(server.config.mode, server.config.envDir, ["RAZORPAY_", "ADMIN_", "SP_API_", "MCF_", "RESEND_", "ORDER_", "SITE_", "SUPPORT_"]);
        server.middlewares.use((req, res, next) => accounts(req, res, next, payment));
      },
      configurePreviewServer(server) {
        const payment = loadEnv(server.config.mode, server.config.envDir, ["RAZORPAY_", "ADMIN_", "SP_API_", "MCF_", "RESEND_", "ORDER_", "SITE_", "SUPPORT_"]);
        server.middlewares.use((req, res, next) => accounts(req, res, next, payment));
      },
    },
    react(),
    tailwindcss(),
    viteSingleFile(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
