import { Component, inject, OnInit } from '@angular/core';
import { BicicletaService, BicicletaModel } from '../../servicios/bicicleta-listar.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-listar-bicicleta',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './listar-bicicleta.html',
  styleUrl: './listar-bicicleta.css'
})
export class ListarBicicleta implements OnInit {
  private bicicletaService = inject(BicicletaService);

  bicicletas: BicicletaModel[] = [];
  mensaje = '';
  rutBuscar = '';

  ngOnInit(): void {
    this.cargarBicicletas();
  }

  cargarBicicletas(): void {
    this.bicicletaService.getBicicleta().subscribe({
      next: (res) => {
        this.bicicletas = res || [];
        this.mensaje = '';
      },
      error: () => {
        this.mensaje = '❌ Error al cargar bicicletas';
        this.bicicletas = [];
      }
    });
  }

  eliminarBicicleta(rut?: string): void {
    if (!rut) return;
    if (!confirm('¿Seguro que quieres eliminar la bicicleta con RUT ' + rut + '?')) return;
    this.bicicletaService.eliminarBicicleta(rut).subscribe({
      next: () => {
        this.mensaje = '✅ Bicicleta eliminada';
        this.cargarBicicletas();
      },
      error: () => {
        this.mensaje = '❌ Error al eliminar';
      }
    });
  }

  buscarPorRut(): void {
    const rut = (this.rutBuscar || '').trim();
    if (!rut) {
      this.cargarBicicletas();
      return;
    }
    this.bicicletaService.buscarPorRut(rut).subscribe({
      next: (b) => {
        this.bicicletas = b ? [b] : [];
        this.mensaje = this.bicicletas.length ? '' : '⚠️ No se encontraron resultados';
      },
      error: () => {
        this.mensaje = '❌ Error en la búsqueda';
        this.bicicletas = [];
      }
    });
  }
}