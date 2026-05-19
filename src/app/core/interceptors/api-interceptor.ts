import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const apiInterceptor: HttpInterceptorFn = (req, next) => {
  // Añadir headers globales
  const modified = req.clone({
    setHeaders: { 'Content-Type': 'application/json' }
  });

  return next(modified).pipe(
    catchError(err => {
      console.error('API Error:', err);
      return throwError(() => err);
    })
  );
};