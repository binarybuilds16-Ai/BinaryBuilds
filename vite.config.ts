import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { nav, more } from "./src/data/site";
import { products } from "./src/data/products";
export default defineConfig(({ mode }) => {
  const site = loadEnv(mode, process.cwd()).VITE_SITE_URL;
  const origin = site ? new URL(site).origin : undefined;
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: "site-index",
        generateBundle() {
          this.emitFile({
            type: "asset",
            fileName: "robots.txt",
            source:
              "User-agent: *\nAllow: /\n" +
              (origin ? "Sitemap: " + origin + "/sitemap.xml\n" : ""),
          });
          if (!origin) return;
          const paths = [
            ...[...nav, ...more].map(([path]) => path),
            ...products.map((p) => "/products/" + p.slug),
          ];
          this.emitFile({
            type: "asset",
            fileName: "sitemap.xml",
            source:
              '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
              paths
                .map((path) => "<url><loc>" + origin + path + "</loc></url>")
                .join("\n") +
              "</urlset>",
          });
        },
      },
    ],
  };
});
