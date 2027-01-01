import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService, Role } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    if (authService.isLoggedIn()) {
        return true;
    }

    return router.parseUrl('/login');
};

export const roleGuard = (allowedRoles: Role[]): CanActivateFn => {
    return (route, state) => {
        const authService = inject(AuthService);
        const router = inject(Router);

        const user = authService.currentUserValue;

        if (user && allowedRoles.includes(user.role)) {
            return true;
        }

        // Redirect to appropriate dashboard or login
        if (user) {
            if (user.role === 'admin') return router.parseUrl('/admin');
            if (user.role === 'manager') return router.parseUrl('/manager');
            return router.parseUrl('/user');
        }

        return router.parseUrl('/login');
    };
};
