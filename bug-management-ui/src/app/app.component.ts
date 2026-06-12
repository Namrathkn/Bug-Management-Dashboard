import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary mb-4 shadow">
      <div class="container">
        <a class="navbar-brand fw-bold" href="#">
          <i class="bi bi-bug-fill me-2"></i>BugTracker
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav">
            <li class="nav-item">
              <a class="nav-link" routerLink="/dashboard" routerLinkActive="active">Dashboard</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" routerLink="/bugs" routerLinkActive="active">Bugs</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <div class="container pb-5">
      <router-outlet></router-outlet>
    </div>

    <footer class="bg-light py-4 border-top mt-auto">
      <div class="container text-center text-muted">
        &copy; 2026 Bug Management Dashboard. All rights reserved.
      </div>
    </footer>
  `,
  styles: [`
    .nav-link.active {
      font-weight: bold;
      border-bottom: 2px solid white;
    }
  `]
})
export class AppComponent {}
