const colors = {
  reset: "\x1b[0m",
  blue: "\x1b[34m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  red: "\x1b[31m",
  gray: "\x1b[90m",
};

export const logger = {
  info: (msg: string) => console.log(`${colors.blue}[GameNest]${colors.reset} ${msg}`),
  success: (msg: string) => console.log(`${colors.green}[GameNest]${colors.reset} ${msg}`),
  warn: (msg: string) => console.warn(`${colors.yellow}[GameNest]${colors.reset} ${msg}`),
  error: (msg: string) => console.error(`${colors.red}[GameNest]${colors.reset} ${msg}`),
  debug: (msg: string) => console.log(`${colors.gray}[GameNest]${colors.reset} ${msg}`),
};
