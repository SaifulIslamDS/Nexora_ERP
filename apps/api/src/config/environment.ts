type RawEnvironment = Record<string, unknown>;

const supportedNodeEnvironments = new Set(["development", "test", "production"]);

export function validateEnvironment(config: RawEnvironment) {
  const nodeEnvironment = String(config.NODE_ENV ?? "development");
  const apiPort = Number(config.API_PORT ?? 4000);
  const corsOrigins = String(config.CORS_ORIGINS ?? "http://localhost:3000");

  if (!supportedNodeEnvironments.has(nodeEnvironment)) {
    throw new Error(
      `NODE_ENV must be development, test, or production; received ${nodeEnvironment}.`,
    );
  }

  if (!Number.isInteger(apiPort) || apiPort < 1 || apiPort > 65535) {
    throw new Error("API_PORT must be an integer between 1 and 65535.");
  }

  if (nodeEnvironment === "production") {
    const authSecret = String(config.AUTH_SECRET ?? "");
    const databaseUrl = String(config.DATABASE_URL ?? "");

    if (authSecret.length < 32) {
      throw new Error("AUTH_SECRET must contain at least 32 characters in production.");
    }

    if (!databaseUrl.startsWith("postgresql://") && !databaseUrl.startsWith("postgres://")) {
      throw new Error("DATABASE_URL must be a PostgreSQL connection URL in production.");
    }
  }

  return {
    ...config,
    API_PORT: apiPort,
    CORS_ORIGINS: corsOrigins,
    NODE_ENV: nodeEnvironment,
  };
}
