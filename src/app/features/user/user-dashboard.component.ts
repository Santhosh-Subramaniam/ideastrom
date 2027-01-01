import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IdeaCardComponent, Idea } from '../../shared/components/idea-card.component';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-user-dashboard',
    standalone: true,
    imports: [CommonModule, IdeaCardComponent, FormsModule],
    template: `
    <div>
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
        <h2>Idea Dashboard</h2>
        <button class="btn btn-primary" (click)="showForm = !showForm">
          {{ showForm ? 'Cancel' : '+ Submit New Idea' }}
        </button>
      </div>

      <div *ngIf="showForm" class="card" style="background: #F9FAFB; border: 1px dashed var(--border); margin-bottom: 2rem;">
        <h3 style="margin-bottom: 1rem;">Submit a New Idea</h3>
        <input type="text" class="input" placeholder="Idea Title" [(ngModel)]="newIdea.title" style="margin-bottom: 1rem;">
        <textarea class="input" rows="4" placeholder="Describe your idea in detail..." [(ngModel)]="newIdea.description" style="margin-bottom: 1rem; resize: vertical;"></textarea>
        <button class="btn btn-primary" (click)="submitIdea()" [disabled]="!newIdea.title || !newIdea.description">Submit Idea</button>
      </div>

      <div style="display: grid; gap: 1rem;">
        <app-idea-card 
          *ngFor="let idea of ideas" 
          [idea]="idea" 
          (onLike)="idea.likes = idea.likes + 1">
        </app-idea-card>
      </div>
    </div>
  `
})
export class UserDashboardComponent {
    showForm = false;
    newIdea = { title: '', description: '' };

    ideas: Idea[] = [
        {
            id: 1,
            title: 'Automate weekly status reports',
            description: 'We should create an internal tool that aggregates JIRA data and emails it to stakeholders.',
            author: 'Alice (Marketing)',
            likes: 12,
            status: 'approved',
            comments: ['Great idea!', 'I can help with the backend.']
        },
        {
            id: 2,
            title: 'Coffee machine upgrade',
            description: 'The coffee machine on the 3rd floor is broken. We should get a new espresso machine.',
            author: 'Bob (Engineering)',
            likes: 4,
            status: 'pending',
            comments: []
        }
    ];

    submitIdea() {
        this.ideas.unshift({
            id: Date.now(),
            title: this.newIdea.title,
            description: this.newIdea.description,
            author: 'Current User', // Normally drawn from Auth
            likes: 0,
            status: 'pending',
            comments: []
        });
        this.newIdea = { title: '', description: '' };
        this.showForm = false;
    }
}
