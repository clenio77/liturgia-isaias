// Sistema de Logs Estruturado
// Melhora debugging e monitoramento

export enum LogLevel {
  DEBUG = 0,
  INFO = 1,
  WARN = 2,
  ERROR = 3
}

export interface LogEntry {
  timestamp: string;
  level: LogLevel;
  category: string;
  message: string;
  data?: any;
}

class Logger {
  private readonly level: LogLevel;
  private readonly isDevelopment: boolean;

  constructor(level: LogLevel = LogLevel.INFO) {
    this.level = level;
    this.isDevelopment = process.env.NODE_ENV === 'development';
  }

  private formatMessage(level: LogLevel, category: string, message: string, data?: any): string {
    const timestamp = new Date().toISOString();
    const levelStr = LogLevel[level];
    const dataStr = data ? ` | ${JSON.stringify(data)}` : '';
    
    return `[${timestamp}] ${levelStr} | ${category} | ${message}${dataStr}`;
  }

  private shouldLog(level: LogLevel): boolean {
    return level >= this.level;
  }

  debug(category: string, message: string, data?: any): void {
    if (this.shouldLog(LogLevel.DEBUG)) {
      console.log(this.formatMessage(LogLevel.DEBUG, category, message, data));
    }
  }

  info(category: string, message: string, data?: any): void {
    if (this.shouldLog(LogLevel.INFO)) {
      console.log(`📖 ${this.formatMessage(LogLevel.INFO, category, message, data)}`);
    }
  }

  warn(category: string, message: string, data?: any): void {
    if (this.shouldLog(LogLevel.WARN)) {
      console.warn(`⚠️ ${this.formatMessage(LogLevel.WARN, category, message, data)}`);
    }
  }

  error(category: string, message: string, error?: any): void {
    if (this.shouldLog(LogLevel.ERROR)) {
      console.error(`❌ ${this.formatMessage(LogLevel.ERROR, category, message, error)}`);
    }
  }

  // Log específico para APIs
  api(method: string, endpoint: string, status: number, duration: number): void {
    const emoji = status >= 400 ? '❌' : '✅';
    this.info('API', `${method} ${endpoint} | ${status} | ${duration}ms`);
  }

  // Log específico para cache
  cache(action: 'HIT' | 'MISS' | 'SET' | 'CLEAR', key: string): void {
    const emoji = action === 'HIT' ? '✅' : action === 'MISS' ? '❌' : action === 'SET' ? '💾' : '🗑️';
    this.debug('CACHE', `${action}: ${key}`);
  }

  // Log específico para database
  db(action: string, table: string, duration: number): void {
    this.debug('DATABASE', `${action} ${table} | ${duration}ms`);
  }
}

// Instância global do logger
export const logger = new Logger(
  process.env.NODE_ENV === 'development' ? LogLevel.DEBUG : LogLevel.INFO
);
