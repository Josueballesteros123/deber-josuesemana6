import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AutenticacionService {
  private endpoint = 'http://localhost:5001/api/sistema/autenticar';

  constructor(private http: HttpClient) { }

  ingresar(usuario: string, clave: string) {
    return this.http.post<any>(this.endpoint, { usuario, clave }).pipe(
      map(res => {
        if (res.valido) {
          localStorage.setItem('sesion_usuario', res.usuario);
        }
        return res;
      })
    );
  }

  estaAutenticado(): boolean {
    return localStorage.getItem('sesion_usuario') !== null;
  }

  cerrarSesion() {
    localStorage.removeItem('sesion_usuario');
  }
}