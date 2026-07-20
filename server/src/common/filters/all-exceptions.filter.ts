import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import type { Request, Response } from 'express';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Erro interno do servidor';
    let details: string[] | undefined;

    if (exception instanceof HttpException) {
      statusCode = exception.getStatus();
      const payload = exception.getResponse();

      if (typeof payload === 'string') {
        message = payload;
      } else if (payload && typeof payload === 'object') {
        const maybeMessage = (payload as { message?: unknown }).message;

        if (Array.isArray(maybeMessage)) {
          details = maybeMessage.filter(
            (item): item is string => typeof item === 'string',
          );
          message = details[0] ?? message;
        } else if (typeof maybeMessage === 'string') {
          message = maybeMessage;
        }
      }
    }

    if (statusCode >= HttpStatus.INTERNAL_SERVER_ERROR) {
      message = 'Erro interno do servidor';
      details = undefined;
    }

    const stack = exception instanceof Error ? exception.stack : undefined;
    this.logger.error(
      `HTTP ${statusCode} ${request.method} ${request.url} - ${message}`,
      stack,
    );

    response.status(statusCode).json({
      statusCode,
      message,
      details,
      path: request.url,
      timestamp: new Date().toISOString(),
    });
  }
}
