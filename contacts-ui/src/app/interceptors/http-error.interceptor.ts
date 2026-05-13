import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { MessageService } from 'primeng/api';
import { catchError, throwError } from 'rxjs';
import { ApiError } from '../models/api-error.model';
import { ProblemDetails, ValidationProblemDetails } from '../models/error-response.model';

export const httpErrorInterceptor: HttpInterceptorFn = (req, next) => {
  const messageService = inject(MessageService);

  return next(req).pipe(
    catchError((error: unknown) => {
      if (error instanceof HttpErrorResponse) {
        const body = error.error;
        const validationError = body as ValidationProblemDetails;

        if (validationError.errors) {
          const messages = Object.values(validationError.errors).flat();
          if (messages.length) {
            return throwError(() => new ApiError(messages));
          }
        }

        const problemDetailsError = body as ProblemDetails;

        if (problemDetailsError.detail) {
          return throwError(() => new ApiError([body.detail]));
        }
      }

      return throwError(() => new ApiError(['An unexpected error occurred.']));
    }),
  );
};
