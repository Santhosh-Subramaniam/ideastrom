import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-admin-dashboard',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div>
      <h2 style="margin-bottom: 2rem;">Admin Dashboard</h2>
      
      <div class="card">
        <h3 style="margin-bottom: 1rem;">User Management</h3>
        <p style="margin-bottom: 1.5rem; color: var(--text-muted);">Manage roles within the organization.</p>
        
        <table style="width: 100%; border-collapse: collapse; text-align: left;">
          <thead>
            <tr style="border-bottom: 2px solid var(--border);">
              <th style="padding: 1rem 0.5rem; font-weight: 600;">Username</th>
              <th style="padding: 1rem 0.5rem; font-weight: 600;">Role</th>
              <th style="padding: 1rem 0.5rem; font-weight: 600;">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr style="border-bottom: 1px solid var(--border);">
              <td style="padding: 1rem 0.5rem;">Alice</td>
              <td style="padding: 1rem 0.5rem;"><span class="badge">User</span></td>
              <td style="padding: 1rem 0.5rem;"><button class="btn btn-secondary btn-sm">Promote to Manager</button></td>
            </tr>
            <tr style="border-bottom: 1px solid var(--border);">
              <td style="padding: 1rem 0.5rem;">Manager Dave</td>
              <td style="padding: 1rem 0.5rem;"><span class="badge">Manager</span></td>
              <td style="padding: 1rem 0.5rem;"><button class="btn btn-danger btn-sm">Revoke Action</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
    styles: [`
    .badge {
      background: var(--background);
      padding: 0.25rem 0.5rem;
      border-radius: 4px;
      font-size: 0.75rem;
      font-weight: bold;
      text-transform: uppercase;
    }
    .btn-sm {
      padding: 0.25rem 0.5rem;
      font-size: 0.75rem;
    }
  `]
})
export class AdminDashboardComponent {
}
