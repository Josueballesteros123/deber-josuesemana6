import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AutenticacionService } from '../autenticacion.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  template: `
    <div style="padding: 20px; font-family: Arial;">
      <h2>Dashboard Principal</h2>
      <p>Bienvenido, estimado <strong>{{ user }}</strong>.</p>
      <p>Esta ruta esta protegida por un AuthGuard.</p>
      <button (click)="salir()">Cerrar sesión</button>
    </div>
  `
})
export class DashboardComponent {
  user = localStorage.getItem('sesion_usuario');

  constructor(private auth: AutenticacionService, private router: Router) {}

  salir() {
    this.auth.cerrarSesion();
    this.router.navigate(['/login']);
  }
}