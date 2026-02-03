/**
 * Server configuration from environment.
 */

export const config = {
  port: Number(process.env.PORT) || 3001,
  nodeEnv: process.env.NODE_ENV || "development",
} as const;
