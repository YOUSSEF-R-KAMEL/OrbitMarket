import { HttpInterceptorFn } from '@angular/common/http';

export const apiInterceptor: HttpInterceptorFn = (req, next) => {
  const baseUrl = 'https://localhost:7147/api/';
  const apiReq = req.url.startsWith('http')
    ? req
    : req.clone({
        url: `${baseUrl}${req.url}`
      });
  return next(apiReq);
};
