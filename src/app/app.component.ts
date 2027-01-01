import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { AuthService } from './core/services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CommonModule],
  template: `
    <header class="nav-header">
      <div style="display: flex; align-items: center; gap: 2rem;">
        <h1 style="color: var(--primary); font-weight: 700; font-size: 1.5rem; letter-spacing: -0.5px;">✨ Ideastrom</h1>
        
        <nav *ngIf="auth.currentUser$ | async as user" style="display: flex; gap: 1rem;">
          <a *ngIf="user.role === 'admin'" routerLink="/admin" routerLinkActive="active">Admin</a>
          <a *ngIf="user.role === 'manager'" routerLink="/manager" routerLinkActive="active">Manager</a>
          <a *ngIf="user.role === 'user'" routerLink="/user" routerLinkActive="active">Dashboard</a>
        </nav>
      </div>

      <div *ngIf="auth.currentUser$ | async as user; else loggedOut">
        <span style="margin-right: 1rem; color: var(--text-muted); font-size: 0.875rem;">
          Hello, <strong>{{user.username}}</strong> 
          <span style="background: var(--background); padding: 2px 6px; border-radius: 4px; margin-left: 4px; font-size: 0.75rem; text-transform: uppercase; font-weight: bold;">
            {{user.role}}
          </span>
        </span>
        <button class="btn btn-danger" (click)="logout()">Logout</button>
      </div>
      
      <ng-template #loggedOut>
        <div style="display: flex; gap: 1rem;">
            <a routerLink="/login" class="btn btn-primary">Login</a>
        </div>
      </ng-template>
    </header>

    <main class="main-content">
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`
    a.active {
      font-weight: 600;
      color: var(--primary);
    }
    nav a {
      color: var(--text-muted);
    }
  `]
})
export class AppComponent {
  auth = inject(AuthService);

  logout() {
    this.auth.logout();
  }
}
//hrllpo