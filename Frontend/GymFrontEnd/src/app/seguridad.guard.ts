import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AutenticacionService } from './autenticacion.service';

export const seguridadGuard: CanActivateFn = (route, state) => {
  const authSrv = inject(AutenticacionService);
  const router = inject(Router);

  if (authSrv.estaAutenticado()) {
    return true;
  }

  router.navigate(['/login']);
  return false;
};