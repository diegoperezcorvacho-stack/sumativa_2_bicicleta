import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


export interface BicicletaModel {
  id?: string
  rut?: string
  marca?: string
  modelo?: string
  color?: string
  estacionamiento?: string
}

@Injectable({
  providedIn: 'root'
})
export class BicicletaService {
  private apiUrl = 'https://backend-registroformulario.onrender.com/api-backend-prueba/bicicleta/listar'
  private http = inject(HttpClient);
  
  getBicicleta(): Observable<BicicletaModel[]> {
    return this.http.get<BicicletaModel[]>(`${this.apiUrl}/registrar`);
  }

  eliminarBicicleta(rut: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/eliminar/${rut}`);
  }

  buscarPorRut(rut: string): Observable<BicicletaModel> { 
    return this.http.get<BicicletaModel>(`${this.apiUrl}/buscar/${rut}`);
  }
  

}
