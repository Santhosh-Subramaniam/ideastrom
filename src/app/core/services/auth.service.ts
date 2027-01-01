import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Router } from '@angular/router';

export type Role = 'user' | 'manager' | 'admin' | null;

export interface User {
    id: string;
    username: string;
    role: Role;
}

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private currentUserSubject = new BehaviorSubject<User | null>(null);
    public currentUser$ = this.currentUserSubject.asObservable();

    constructor(private router: Router) {
        const storedUser = localStorage.getItem('ideastrom_user');
        if (storedUser) {
            this.currentUserSubject.next(JSON.parse(storedUser));
        }
    }

    get currentUserValue(): User | null {
        return this.currentUserSubject.value;
    }

    isLoggedIn(): boolean {
        return !!this.currentUserValue;
    }

    hasRole(role: Role): boolean {
        return this.currentUserValue?.role === role;
    }

    login(username: string, role: Role) {
        // Mock login for now, this would normally call ASP.NET Core API and get a JWT
        const user: User = { id: Math.random().toString(36).substr(2, 9), username, role };
        localStorage.setItem('ideastrom_user', JSON.stringify(user));
        this.currentUserSubject.next(user);

        // Redirect based on role
        if (role === 'admin') this.router.navigate(['/admin']);
        else if (role === 'manager') this.router.navigate(['/manager']);
        else this.router.navigate(['/user']);
    }

    logout() {
        localStorage.removeItem('ideastrom_user');
        this.currentUserSubject.next(null);
        this.router.navigate(['/login']);
    }
}
