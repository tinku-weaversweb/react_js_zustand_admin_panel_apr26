const isDev = import.meta.env.MODE === 'development';

export const logger = {
  info: (message: string, ...args: any[]) => {
    if (isDev) {
      console.info(`[INFO]: ${message}`, ...args);
    } else {
      // Mock production logging
    }
  },
  warn: (message: string, ...args: any[]) => {
    if (isDev) {
      console.warn(`[WARN]: ${message}`, ...args);
    } else {
      // Mock production logging
    }
  },
  error: (message: string, error?: any, ...args: any[]) => {
    if (isDev) {
      console.error(`[ERROR]: ${message}`, error, ...args);
    } else {
      // Send to Bugsnag/Sentry
    }
  },
};
