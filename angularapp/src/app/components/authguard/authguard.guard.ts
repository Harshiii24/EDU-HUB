import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

export const authguardGuard: CanActivateFn = (route, state) => {
  
 
  const authService = inject(AuthService);
  const router = inject(Router);
 
  if (!authService.isAuthenticated()) {
    router.navigate(['/login']);
    return false;
  }
 
  const allowedRoles = route.data?.['roles'] as string[] | undefined;
  const userRole = authService.getRole();
 
  if (allowedRoles && (!userRole || !allowedRoles.includes(userRole))) {
    router.navigate(['/error']);
    return false;
  }
 
  return true;

};
