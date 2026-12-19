import nextCoreWebVitals from "eslint-config-next/core-web-vitals"
import nextTypescript from "eslint-config-next/typescript"
import unusedImports from "eslint-plugin-unused-imports"

const config = [
  ...nextCoreWebVitals,
  ...nextTypescript,
  {
    ignores: [".next/**", "node_modules/**", "playwright-report/**", "test-results/**"],
  },
  {
    plugins: { "unused-imports": unusedImports },
    rules: {
      // unused-imports reports unused imports and variables (and can remove
      // the imports on --fix), so the TypeScript rule is switched off.
      "@typescript-eslint/no-unused-vars": "off",
      "unused-imports/no-unused-imports": "error",
      "unused-imports/no-unused-vars": [
        "error",
        {
          vars: "all",
          varsIgnorePattern: "^_",
          args: "after-used",
          argsIgnorePattern: "^_",
        },
      ],
    },
  },
  {
    // CommonJS config files and node:test suites.
    files: ["**/*.cjs", "*.config.js", "next-i18next.config.js"],
    rules: { "@typescript-eslint/no-require-imports": "off" },
  },
]

export default config
