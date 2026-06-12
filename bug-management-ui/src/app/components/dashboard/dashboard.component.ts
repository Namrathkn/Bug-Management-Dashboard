import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BugService } from '../../services/bug.service';
import { DashboardStats } from '../../models/bug.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="row g-4 mb-4">
      <div class="col-12 col-md-4">
        <div class="card bg-primary text-white h-100">
          <div class="card-body d-flex align-items-center">
            <div class="flex-shrink-0">
              <i class="bi bi-bug display-4"></i>
            </div>
            <div class="flex-grow-1 ms-3">
              <h5 class="card-title text-uppercase opacity-75">Total Bugs</h5>
              <h2 class="display-6 fw-bold">{{ stats?.totalBugs || 0 }}</h2>
            </div>
          </div>
        </div>
      </div>
      <div class="col-12 col-md-4">
        <div class="card bg-warning text-dark h-100">
          <div class="card-body d-flex align-items-center">
            <div class="flex-shrink-0">
              <i class="bi bi-exclamation-circle display-4"></i>
            </div>
            <div class="flex-grow-1 ms-3">
              <h5 class="card-title text-uppercase opacity-75">Open Bugs</h5>
              <h2 class="display-6 fw-bold">{{ stats?.openCount || 0 }}</h2>
            </div>
          </div>
        </div>
      </div>
      <div class="col-12 col-md-4">
        <div class="card bg-info text-dark h-100">
          <div class="card-body d-flex align-items-center">
            <div class="flex-shrink-0">
              <i class="bi bi-gear display-4"></i>
            </div>
            <div class="flex-grow-1 ms-3">
              <h5 class="card-title text-uppercase opacity-75">In Progress</h5>
              <h2 class="display-6 fw-bold">{{ stats?.workInProgressCount || 0 }}</h2>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="row g-4">
      <div class="col-12 col-md-4">
        <div class="card bg-secondary text-white h-100">
          <div class="card-body d-flex align-items-center">
            <div class="flex-shrink-0">
              <i class="bi bi-pause-circle display-4"></i>
            </div>
            <div class="flex-grow-1 ms-3">
              <h5 class="card-title text-uppercase opacity-75">On Hold</h5>
              <h2 class="display-6 fw-bold">{{ stats?.holdCount || 0 }}</h2>
            </div>
          </div>
        </div>
      </div>
      <div class="col-12 col-md-4">
        <div class="card bg-success text-white h-100">
          <div class="card-body d-flex align-items-center">
            <div class="flex-shrink-0">
              <i class="bi bi-check-circle display-4"></i>
            </div>
            <div class="flex-grow-1 ms-3">
              <h5 class="card-title text-uppercase opacity-75">Closed</h5>
              <h2 class="display-6 fw-bold">{{ stats?.closedCount || 0 }}</h2>
            </div>
          </div>
        </div>
      </div>
      <div class="col-12 col-md-4">
        <div class="card bg-danger text-white h-100">
          <div class="card-body d-flex align-items-center">
            <div class="flex-shrink-0">
              <i class="bi bi-x-circle display-4"></i>
            </div>
            <div class="flex-grow-1 ms-3">
              <h5 class="card-title text-uppercase opacity-75">Rejected</h5>
              <h2 class="display-6 fw-bold">{{ stats?.rejectedCount || 0 }}</h2>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="mt-5 text-center">
      <a routerLink="/bugs" class="btn btn-primary btn-lg shadow-sm">
        <i class="bi bi-list-ul me-2"></i>View All Bugs
      </a>
      <a routerLink="/bugs/add" class="btn btn-success btn-lg shadow-sm ms-3">
        <i class="bi bi-plus-circle me-2"></i>Report New Bug
      </a>
    </div>
  `
})
export class DashboardComponent implements OnInit {
  stats?: DashboardStats;

  constructor(private bugService: BugService) {}

  ngOnInit(): void {
    this.bugService.getDashboardStats().subscribe({
      next: (data) => this.stats = data,
      error: (err) => console.error('Error fetching stats', err)
    });
  }
}
