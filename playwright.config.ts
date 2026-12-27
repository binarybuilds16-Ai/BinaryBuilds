import { defineConfig } from "@playwright/test";
export default defineConfig({
  use: {
    baseURL: "http://127.0.0.1:4173",
    launchOptions: {
      args: ["--enable-unsafe-swiftshader"],
      executablePath: process.env.CHROMIUM_PATH,
    },
    reducedMotion: "reduce",
    colorScheme: "dark",
  },
  webServer: {
    command: "npm run preview -- --host 127.0.0.1 --strictPort",
    url: "http://127.0.0.1:4173",
  },
  reporter: "list",
});
