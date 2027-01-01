import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Idea {
    id: number;
    title: string;
    description: string;
    author: string;
    likes: number;
    status: 'pending' | 'approved' | 'declined';
    comments: string[];
}

@Component({
    selector: 'app-idea-card',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="card" style="position: relative;">
      <span class="status-badge" [ngClass]="idea.status">{{ idea.status | titlecase }}</span>
      
      <h3 style="margin-bottom: 0.5rem; max-width: 80%;">{{ idea.title }}</h3>
      <p style="color: var(--text-muted); font-size: 0.875rem; margin-bottom: 1rem;">Submitted by <strong>{{ idea.author }}</strong></p>
      
      <p style="margin-bottom: 1.5rem;">{{ idea.description }}</p>
      
      <div style="display: flex; gap: 1rem; align-items: center; border-top: 1px solid var(--border); padding-top: 1rem;">
        <button class="btn" style="background: transparent; color: var(--text-muted); border: 1px solid var(--border);" (click)="onLike.emit()">
          👍 {{ idea.likes }} Likes
        </button>
        <span style="color: var(--text-muted); font-size: 0.875rem;">
          💬 {{ idea.comments.length }} Comments
        </span>
        
        <div style="margin-left: auto;" *ngIf="showManagerActions">
          <button class="btn btn-secondary" style="margin-right: 0.5rem;" (click)="onApprove.emit()">Approve</button>
          <button class="btn btn-danger" (click)="onDecline.emit()">Decline</button>
        </div>
      </div>
    </div>
  `,
    styles: [`
    .status-badge {
      position: absolute;
      top: 1.5rem;
      right: 1.5rem;
      padding: 0.25rem 0.5rem;
      border-radius: 999px;
      font-size: 0.75rem;
      font-weight: bold;
    }
    .pending { background: #FEF3C7; color: #D97706; }
    .approved { background: #D1FAE5; color: #059669; }
    .declined { background: #FEE2E2; color: #DC2626; }
  `]
})
export class IdeaCardComponent {
    @Input() idea!: Idea;
    @Input() showManagerActions = false;

    @Output() onLike = new EventEmitter<void>();
    @Output() onApprove = new EventEmitter<void>();
    @Output() onDecline = new EventEmitter<void>();
}
