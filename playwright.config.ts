import {defineConfig} from "@playwright/test";

const baseURL = "http://127.0.0.1:4174/Portfolio/";
export default defineConfig({
  testDir:"tests",
  outputDir:"build/test-results",
  workers:1,
  reporter:[["list"],["html",{open:"never",outputFolder:"build/test-report"}]],
  use:{
    baseURL, serviceWorkers:"block",
    channel:process.env.CHROME_CHANNEL || undefined,
    launchOptions:{args:["--disable-webgl"]},
  },
  webServer:{command:"node scripts/preview.mjs",env:{PREVIEW_PORT:"4174",PREVIEW_HOST:"127.0.0.1"},url:baseURL},
});
