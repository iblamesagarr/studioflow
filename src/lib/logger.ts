export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

interface LogPayload {
  level: LogLevel;
  message: string;
  timestamp: string;
  requestId?: string;
  tenantId?: string;
  context?: Record<string, any>;
  error?: {
    name: string;
    message: string;
    stack?: string;
  };
}

class StructuredLogger {
  private format(level: LogLevel, message: string, context?: Record<string, any>, error?: Error): LogPayload {
    return {
      level,
      message,
      timestamp: new Date().toISOString(),
      ...(context?.requestId && { requestId: context.requestId }),
      ...(context?.tenantId && { tenantId: context.tenantId }),
      ...(context && { context }),
      ...(error && {
        error: {
          name: error.name,
          message: error.message,
          stack: process.env.NODE_ENV === 'development' ? error.stack : undefined,
        },
      }),
    };
  }

  info(message: string, context?: Record<string, any>) {
    console.log(JSON.stringify(this.format('info', message, context)));
  }

  warn(message: string, context?: Record<string, any>) {
    console.warn(JSON.stringify(this.format('warn', message, context)));
  }

  error(message: string, error?: Error | unknown, context?: Record<string, any>) {
    const errObj = error instanceof Error ? error : error ? new Error(String(error)) : undefined;
    console.error(JSON.stringify(this.format('error', message, context, errObj)));
  }

  debug(message: string, context?: Record<string, any>) {
    if (process.env.NODE_ENV === 'development' || process.env.LOG_LEVEL === 'debug') {
      console.debug(JSON.stringify(this.format('debug', message, context)));
    }
  }
}

export const logger = new StructuredLogger();
