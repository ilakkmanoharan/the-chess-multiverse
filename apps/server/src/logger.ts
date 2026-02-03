/**
 * Simple console logger.
 */

const prefix = "[chess-multiverse]";

export const logger = {
  info(...args: unknown[]): void {
    console.log(prefix, ...args);
  },
  warn(...args: unknown[]): void {
    console.warn(prefix, ...args);
  },
  error(...args: unknown[]): void {
    console.error(prefix, ...args);
  },
  debug(...args: unknown[]): void {
    if (process.env.NODE_ENV === "development") {
      console.debug(prefix, ...args);
    }
  },
};
