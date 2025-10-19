import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    globals: true, // JEST API
    environment: "jsdom", // node.js default, käytetään jsdom "provides browser API"
  },
});
