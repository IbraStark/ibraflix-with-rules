import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '@env/environment';

export const tmdbApiInterceptor: HttpInterceptorFn = (req, next) => {
  if (req.url.includes('api.themoviedb.org')) {
    const clonedReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${environment.tmdbAccessToken}`,
      },
    });
    return next(clonedReq);
  }
  return next(req);
};
