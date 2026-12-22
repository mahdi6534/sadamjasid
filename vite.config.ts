import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "rewrite-page-routes",
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url === "/home") {
            req.url = "/home/";
          }
          if (req.url === "/gifts") {
            req.url = "/gifts/";
          }
          if (req.url === "/home-winter") {
            req.url = "/home-winter/";
          }
          if (req.url === "/winter") {
            req.url = "/winter/";
          }
          if (req.url === "/al-yasmin") {
            req.url = "/al-yasmin/";
          }
          if (req.url === "/Irqah") {
            req.url = "/Irqah/";
          }
          if (req.url === "/dhahrat-laban") {
            req.url = "/dhahrat-laban/";
          }
          if (req.url === "/ash-shifa") {
            req.url = "/ash-shifa/";
          }
          next();
        });
      },
    },
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, "index.html"),
        home: path.resolve(__dirname, "home/index.html"),
        gifts: path.resolve(__dirname, "gifts/index.html"),
        homeWinter: path.resolve(__dirname, "home-winter/index.html"),
        winter: path.resolve(__dirname, "winter/index.html"),
        alYasmin: path.resolve(__dirname, "al-yasmin/index.html"),
        Irqah: path.resolve(__dirname, "Irqah/index.html"),
        dhahratLaban: path.resolve(__dirname, "dhahrat-laban/index.html"),
        ashShifa: path.resolve(__dirname, "ash-shifa/index.html"),
      },
    },
  },
});

