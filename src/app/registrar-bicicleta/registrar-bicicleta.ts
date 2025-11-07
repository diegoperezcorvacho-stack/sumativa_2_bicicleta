import { Component, inject } from '@angular/core';
import { BicicletaService, BicicletaModel } from '../../servicios/bicicleta.service';
import { FormControl, ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';


@Component({
  selector: 'app-registrar-bicicleta',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterModule],
  templateUrl: './registrar-bicicleta.html',
  styleUrl: './registrar-bicicleta.css'
})
export class RegistrarBicicleta {

private bicicletaService = inject(BicicletaService);

mensaje = '';

bicicletaForm = new FormGroup({
  rut: new FormControl<string>(''),
  marca: new FormControl<string>('', Validators.required),
  modelo: new FormControl<string>('', Validators.required),
  color: new FormControl<string>(''),
  estacionamiento: new FormControl<string>('',Validators.required)
});
registrarBicicleta()  {
  if (this.bicicletaForm.invalid) {
    this.mensaje = '❌ Por favor completa los campos obligatorios';
    return;
  }
  const bicicleta: BicicletaModel = {
    rut: this.bicicletaForm.get('rut')!.value || '',
    marca: this.bicicletaForm.get('marca')!.value || '',
    modelo: this.bicicletaForm.get('modelo')!.value || '',
    color: this.bicicletaForm.get('color')!.value || '',
    estacionamiento: this.bicicletaForm.get('estacionamineto')!.value || '',
  };
}
}
