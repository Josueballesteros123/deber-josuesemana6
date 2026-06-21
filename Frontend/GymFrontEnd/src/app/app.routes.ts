import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { seguridadGuard } from './seguridad.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [seguridadGuard] },
  { path: '', redirectTo: '/login', pathMatch: 'full' }
];