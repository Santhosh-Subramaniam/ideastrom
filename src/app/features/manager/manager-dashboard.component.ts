import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IdeaCardComponent, Idea } from '../../shared/components/idea-card.component';

@Component({
    selector: 'app-manager-dashboard',
    standalone: true,
    imports: [CommonModule, IdeaCardComponent],
    template: `
    <div>
      <h2 style="margin-bottom: 2rem;">Manager Dashboard</h2>
      
      <p style="margin-bottom: 1.5rem; color: var(--text-muted);">Ideas pending your review:</p>

      <div *ngIf="pendingIdeas.length === 0" class="card" style="text-align: center; color: var(--text-muted); padding: 3rem;">
        No pending ideas to review. Great job!
      </div>

      <div style="display: grid; gap: 1rem;">
        <app-idea-card 
          *ngFor="let idea of pendingIdeas" 
          [idea]="idea" 
          [showManagerActions]="true"
          (onApprove)="approve(idea.id)"
          (onDecline)="decline(idea.id)">
        </app-idea-card>
      </div>
    </div>
  `
})
export class ManagerDashboardComponent {
    pendingIdeas: Idea[] = [
        {
            id: 2,
            title: 'Coffee machine upgrade',
            description: 'The coffee machine on the 3rd floor is broken. We should get a new espresso machine.',
            author: 'Bob (Engineering)',
            likes: 4,
            status: 'pending',
            comments: []
        },
        {
            id: 3,
            title: 'Four day work week pilot',
            description: 'Let us try a 4-day work week over the summer to boost productivity and morale.',
            author: 'Charlie (HR)',
            likes: 45,
            status: 'pending',
            comments: ['Yes please!']
        }
    ];

    approve(id: number) {
        this.pendingIdeas = this.pendingIdeas.filter(i => i.id !== id);
        alert('Idea approved successfully.');
    }

    decline(id: number) {
        this.pendingIdeas = this.pendingIdeas.filter(i => i.id !== id);
        alert('Idea declined.');
    }
}
