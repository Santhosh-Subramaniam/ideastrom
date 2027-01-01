import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login.component';
import { UserDashboardComponent } from './features/user/user-dashboard.component';
import { ManagerDashboardComponent } from './features/manager/manager-dashboard.component';
import { AdminDashboardComponent } from './features/admin/admin-dashboard.component';
import { authGuard, roleGuard } from './core/guards/auth.guard';

export const routes: Routes = [
    { path: '', redirectTo: '/login', pathMatch: 'full' },
    { path: 'login', component: LoginComponent },
    {
        path: 'user',
        component: UserDashboardComponent,
        canActivate: [authGuard, roleGuard(['user', 'manager', 'admin'])]
    },
    {
        path: 'manager',
        component: ManagerDashboardComponent,
        canActivate: [authGuard, roleGuard(['manager', 'admin'])]
    },
    {
        path: 'admin',
        component: AdminDashboardComponent,
        canActivate: [authGuard, roleGuard(['admin'])]
    },
    { path: '**', redirectTo: '/login' }
];
