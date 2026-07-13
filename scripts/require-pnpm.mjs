const userAgent = process.env.npm_config_user_agent ?? "";

if (!userAgent.startsWith("pnpm/")) {
  console.error("Nexora ERP requires pnpm. Run: corepack prepare pnpm@11.12.0 --activate");
  process.exit(1);
}
