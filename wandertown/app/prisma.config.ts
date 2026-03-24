import { existsSync } from "node:fs"
import { resolve } from "node:path"
import { config } from "dotenv"
import { defineConfig } from "prisma/config"

// Later files override earlier ones (root `.env.local` wins over `app/.env`).
const envPaths = [
  resolve(process.cwd(), ".env"),
  resolve(process.cwd(), "..", ".env"),
  resolve(process.cwd(), ".env.local"),
  resolve(process.cwd(), "..", ".env.local"),
]
for (const path of envPaths) {
  if (existsSync(path)) config({ path, override: true })
}

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: process.env["DATABASE_URL"],
  },
})
