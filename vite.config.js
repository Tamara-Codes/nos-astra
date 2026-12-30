import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { homeFallback } from "./src/home-content.js";
import { writeResourcePages } from "./src/resources-pages.js";

// The no-JavaScript fallback goes into index.html itself, in dev and in the build.
const homeFallbackPlugin = {
  name: "home-fallback",
  transformIndexHtml: (html) => html.replace("<!--home-fallback-->", () => homeFallback()),
};

export default defineConfig({
  plugins: [react(), homeFallbackPlugin],
  build: {
    // Vite only builds index.html by default, so privacy.html has to be named
    // explicitly or it never reaches dist/ and the footer link 404s in production.
    rollupOptions: {
      input: {
        index: "index.html",
        privacy: "privacy.html",
        // Standalone demo page for Bauteka outreach (nosastra.co/bauteka), linked from cold emails.
        bauteka: "bauteka/index.html",
        ...writeResourcePages(),
      },
    },
  },
});
