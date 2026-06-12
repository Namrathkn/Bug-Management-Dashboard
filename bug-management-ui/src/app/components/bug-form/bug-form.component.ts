import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { BugService } from '../../services/bug.service';
import { BugStatus } from '../../models/bug.model';

@Component({
  selector: 'app-bug-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="row justify-content-center">
      <div class="col-12 col-md-8 col-lg-6">
        <div class="card shadow">
          <div class="card-header bg-white py-3 border-bottom-0">
            <h3 class="card-title fw-bold text-primary mb-0">
              {{ isEditMode ? 'Edit Bug' : 'New Bug' }}
            </h3>
          </div>
          <div class="card-body p-4">
            <form [formGroup]="bugForm" (ngSubmit)="onSubmit()">
              <div class="mb-3">
                <label class="form-label fw-semibold">Title</label>
                <input type="text" formControlName="title" class="form-control" 
                       [ngClass]="{'is-invalid': f['title'].touched && f['title'].errors}"
                       placeholder="Enter bug title">
                <div class="invalid-feedback" *ngIf="f['title'].errors?.['required']">Title is required</div>
                <div class="invalid-feedback" *ngIf="f['title'].errors?.['maxlength']">Max length is 200 characters</div>
              </div>

              <div class="mb-3">
                <label class="form-label fw-semibold">Description</label>
                <textarea formControlName="description" class="form-control" rows="5"
                          [ngClass]="{'is-invalid': f['description'].touched && f['description'].errors}"
                          placeholder="Describe the issue..."></textarea>
                <div class="invalid-feedback">Description is required</div>
              </div>

              <div class="mb-4">
                <label class="form-label fw-semibold">Status</label>
                <select formControlName="status" class="form-select">
                  <option *ngFor="let s of statuses" [value]="s">{{ s }}</option>
                </select>
              </div>

              <div class="d-grid gap-2 d-md-flex justify-content-md-end">
                <a routerLink="/bugs" class="btn btn-light px-4">Cancel</a>
                <button type="submit" class="btn btn-primary px-4" [disabled]="bugForm.invalid || loading">
                  <span *ngIf="loading" class="spinner-border spinner-border-sm me-1"></span>
                  {{ isEditMode ? 'Update Bug' : 'Create Bug' }}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  `
})
export class BugFormComponent implements OnInit {
  bugForm: FormGroup;
  isEditMode = false;
  bugId?: number;
  loading = false;
  statuses = Object.values(BugStatus);

  constructor(
    private fb: FormBuilder,
    private bugService: BugService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.bugForm = this.fb.group({
      title: ['', [Validators.required, Validators.maxLength(200)]],
      description: ['', Validators.required],
      status: [BugStatus.Open, Validators.required]
    });
  }

  get f() { return this.bugForm.controls; }

  ngOnInit(): void {
    this.bugId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.bugId) {
      this.isEditMode = true;
      this.bugService.getBug(this.bugId).subscribe({
        next: (bug) => this.bugForm.patchValue(bug),
        error: (err) => alert('Error loading bug data')
      });
    }
  }

  onSubmit(): void {
    if (this.bugForm.invalid) return;

    this.loading = true;
    const bugData = this.bugForm.value;

    if (this.isEditMode) {
      this.bugService.updateBug(this.bugId!, bugData).subscribe({
        next: () => this.router.navigate(['/bugs']),
        error: (err) => { this.loading = false; alert('Error updating bug'); }
      });
    } else {
      this.bugService.createBug(bugData).subscribe({
        next: () => this.router.navigate(['/bugs']),
        error: (err) => { this.loading = false; alert('Error creating bug'); }
      });
    }
  }
}
