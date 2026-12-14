import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  test: {
    environment: "jsdom",
    env: {
      NEXT_PUBLIC_ZALO_CONSULT_PHONE: "0900000001",
      NEXT_PUBLIC_ZALO_SUPPORT_PHONE: "0900000002",
      NEXT_PUBLIC_SUPPORT_EMAIL: "support@example.com",
    },
    setupFiles: ["./src/test/setup.ts"],
    include: ["src/**/*.test.{ts,tsx}"],
  },
});
