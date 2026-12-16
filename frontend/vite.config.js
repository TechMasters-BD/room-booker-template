import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// In development, Vite forwards /api to the FastAPI server, so the browser
// talks to one origin and no CORS setup is needed.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: { "/api": process.env.API_URL || "http://localhost:8000" },
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test-setup.js"],
  },
});
