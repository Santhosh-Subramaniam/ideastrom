import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService, Role } from '../../core/services/auth.service';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
    <div style="max-width: 400px; margin: 4rem auto;">
      <div class="card" style="text-align: center;">
        <h2 style="margin-bottom: 0.5rem; color: var(--primary);">Welcome Back</h2>
        <p style="color: var(--text-muted); margin-bottom: 2rem;">Sign in to Ideastrom</p>
        
        <form (ngSubmit)="onSubmit()" #loginForm="ngForm">
          <div style="margin-bottom: 1rem; text-align: left;">
            <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Username</label>
            <input type="text" class="input" [(ngModel)]="username" name="username" required placeholder="Enter any username">
          </div>
          
          <div style="margin-bottom: 1.5rem; text-align: left;">
            <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Role</label>
            <select class="input" [(ngModel)]="role" name="role" required>
              <option value="user">User</option>
              <option value="manager">Manager</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          
          <button type="submit" class="btn btn-primary" style="width: 100%; padding: 0.75rem;" [disabled]="!loginForm.form.valid">
            Sign In
          </button>
        </form>
      </div>
    </div>
  `
})
export class LoginComponent {
    auth = inject(AuthService);

    username = '';
    role: Role = 'user';

    onSubmit() {
        if (this.username && this.role) {
            this.auth.login(this.username, this.role);
        }
    }
}
