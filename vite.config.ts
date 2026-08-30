import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

// DEPLOY_TARGET=github 时用子路径（GitHub Pages），否则用根路径（Cloudflare）
export default defineConfig({
  base: process.env.DEPLOY_TARGET === "github" ? "/simple-wedding/" : "/",
  plugins: [react(), tailwindcss()],
})
