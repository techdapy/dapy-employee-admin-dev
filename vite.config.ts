import { defineConfig } from "vite";
import path from "path";
import react from "@vitejs/plugin-react";

const alias = [
  {
    find: "react-admin",
    replacement: path.resolve(__dirname, "./node_modules/react-admin/src"),
  },
  {
    find: "ra-core",
    replacement: path.resolve(__dirname, "./node_modules/ra-core/src"),
  },
  {
    find: "ra-ui-materialui",
    replacement: path.resolve(__dirname, "./node_modules/ra-ui-materialui/src"),
  },
  {
    find: "ra-i18n-polyglot",
    replacement: path.resolve(__dirname, "./node_modules/ra-i18n-polyglot/src"),
  },
  {
    find: "ra-language-english",
    replacement: path.resolve(
      __dirname,
      "./node_modules/ra-language-english/src",
    ),
  },
  {
    find: "ra-data-json-server",
    replacement: path.resolve(
      __dirname,
      "./node_modules/ra-data-json-server/src",
    ),
  },
  {
    find: "ra-data-simple-rest",
    replacement: path.resolve(
      __dirname,
      "./node_modules/ra-data-simple-rest/src",
    ),
  },
  {
    find: "ra-data-fakerest",
    replacement: path.resolve(__dirname, "./node_modules/ra-data-fakerest/src"),
  },
  // add any other react-admin packages you have
];

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  server: {
    host: "0.0.0.0",
    port: 5173,
    // Możesz zachować allowedHosts dla środowiska deweloperskiego
    allowedHosts: ["dev.app.dapy.io"],
  },
  resolve: { 
    alias: {
      '@mui/x-charts/ChartsXAxis': '/node_modules/@mui/x-charts/ChartsXAxis/index.js',
      '@mui/x-charts/ChartsYAxis': '/node_modules/@mui/x-charts/ChartsYAxis/index.js',
    },
  },
  base: "/admin/", // Zmiana base na /admin/
  // Explicitly define the entry point
  build: {
    sourcemap: mode === "development",
    outDir: "dist",
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, "index.html"),
      },
    },
  },
  optimizeDeps: {
    include: ["react", "react-dom", "react-admin"],
  },
}));
