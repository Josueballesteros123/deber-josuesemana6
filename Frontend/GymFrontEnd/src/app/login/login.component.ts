import { Component } from '@angular/core';
import { AutenticacionService } from '../autenticacion.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div style="font-family: Arial; padding: 30px; border: 1px solid #ccc; width: 300px; margin: 50px auto;">
      <h3 style="text-align:center;">Acceso al Sistema</h3>
      <div style="margin-bottom: 15px;">
        <label>Usuario:</label><br>
        <input [(ngModel)]="usr" style="width:100%; padding: 8px;">
      </div>
      <div style="margin-bottom: 15px;">
        <label>Clave:</label><br>
        <input [(ngModel)]="pwd" type="password" style="width:100%; padding: 8px;">
      </div>
      <button (click)="entrar()" style="width:100%; padding: 10px; background: blue; color: white; border: none;">INGRESAR</button>
    </div>
  `
})
export class LoginComponent {
  usr = '';
  pwd = '';

  constructor(private auth: AutenticacionService, private router: Router) {}

  entrar() {
    this.auth.ingresar(this.usr, this.pwd).subscribe({
      next: () => {
        this.router.navigate(['/dashboard']);
      },
      error: () => {
        alert('Usuario o clave incorrecta');
      }
    });
  }
}