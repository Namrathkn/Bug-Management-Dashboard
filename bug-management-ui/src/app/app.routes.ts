import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { BugListComponent } from './components/bug-list/bug-list.component';
import { BugFormComponent } from './components/bug-form/bug-form.component';

export const routes: Routes = [
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    { path: 'dashboard', component: DashboardComponent },
    { path: 'bugs', component: BugListComponent },
    { path: 'bugs/add', component: BugFormComponent },
    { path: 'bugs/edit/:id', component: BugFormComponent },
    { path: '**', redirectTo: 'dashboard' }
];
