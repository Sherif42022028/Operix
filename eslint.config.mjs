import { defineConfig, globalIgnores } from "eslint/config";
import nextPlugin from "eslint-config-next";

export default defineConfig([
  nextPlugin,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "ai_service/**",
    "database/**",
    "tests/**",
  ]),
]);
