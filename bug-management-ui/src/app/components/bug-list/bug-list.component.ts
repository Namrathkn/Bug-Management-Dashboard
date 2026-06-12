import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BugService } from '../../services/bug.service';
import { Bug, BugStatus } from '../../models/bug.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-bug-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2 class="fw-bold text-primary mb-0">Bug List</h2>
      <a routerLink="/bugs/add" class="btn btn-success">
        <i class="bi bi-plus-circle me-2"></i>New Bug
      </a>
    </div>

    <div class="card shadow-sm">
      <div class="card-body p-0">
        <div class="table-responsive">
          <table class="table table-hover mb-0">
            <thead class="bg-light">
              <tr>
                <th class="px-4 py-3">Title</th>
                <th class="px-4 py-3">Status</th>
                <th class="px-4 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let bug of bugs" class="align-middle">
                <td class="px-4 py-3">
                  <div class="fw-bold">{{ bug.title }}</div>
                  <small class="text-muted">{{ bug.description | slice:0:50 }}{{ bug.description.length > 50 ? '...' : '' }}</small>
                </td>
                <td class="px-4 py-3">
                  <span [ngClass]="getStatusClass(bug.status)" class="badge status-badge rounded-pill">
                    {{ bug.status }}
                  </span>
                </td>
                <td class="px-4 py-3 text-center">
                  <div class="btn-group shadow-sm">
                    <a [routerLink]="['/bugs/edit', bug.id]" class="btn btn-outline-primary btn-sm">
                      <i class="bi bi-pencil"></i>
                    </a>
                    <button (click)="deleteBug(bug.id!)" class="btn btn-outline-danger btn-sm">
                      <i class="bi bi-trash"></i>
                    </button>
                  </div>
                </td>
              </tr>
              <tr *ngIf="bugs.length === 0">
                <td colspan="4" class="text-center py-5 text-muted">
                    <i class="bi bi-inbox display-4 mb-3 d-block"></i>
                    No bugs found.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `
})
export class BugListComponent implements OnInit {
  bugs: Bug[] = [];

  constructor(private bugService: BugService) {}

  ngOnInit(): void {
    this.loadBugs();
  }

  loadBugs(): void {
    this.bugService.getBugs().subscribe({
      next: (data) => this.bugs = data,
      error: (err) => console.error('Error loading bugs', err)
    });
  }

  deleteBug(id: number): void {
    if (confirm('Are you sure you want to delete this bug?')) {
      this.bugService.deleteBug(id).subscribe({
        next: () => this.loadBugs(),
        error: (err) => alert('Error deleting bug')
      });
    }
  }

  getStatusClass(status: BugStatus): string {
    switch (status) {
      case BugStatus.Open: return 'bg-warning text-dark';
      case BugStatus.WorkInProgress: return 'bg-info text-dark';
      case BugStatus.Hold: return 'bg-secondary text-white';
      case BugStatus.Closed: return 'bg-success text-white';
      case BugStatus.Rejected: return 'bg-danger text-white';
      default: return 'bg-light text-dark';
    }
  }
}
