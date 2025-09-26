import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { firstValueFrom } from 'rxjs';
import { PeticionService } from '../../service/peticiones';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-empleado',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './empleado.html',
//  styleUrl: './empleado.component.css'
})
export class EmpleadoComponent implements OnInit {
  constructor(private peticionService: PeticionService, private router: Router, private toastr: ToastrService) {}

  ngOnInit(): void {
    this.refresh();
  }

  data = {
    id: 0,
    nombre: "",
    puesto: "",
    salario: undefined,
    fecha_contratacion: ""
  };

  list: any = [];

  cleanData() {
    this.data = {
      id: 0,
      nombre: "",
      puesto: "",
      salario: undefined,
      fecha_contratacion: ""
    };
  }

  // Insertar empleado
  onSubmit() {
    firstValueFrom(this.peticionService.postData('empleado/create', this.data))
      .then((response: any) => {
        console.log(response);
        this.toastr.success('Empleado agregado correctamente', 'Éxito');
        this.cleanData();
        this.refresh();
      })
      .catch(error => {
        this.toastr.warning(error.error.result, 'Error');
      });
  }

  // Obtener empleados
  refresh() {
    firstValueFrom(this.peticionService.getData('empleado/get'))
      .then((response: any) => {
        console.log(response.data);
        this.list = response.data;
      })
      .catch(error => {
        console.log(error.error);
        this.toastr.warning(error.error.result, 'Error');
      });
  }

  // Cargar datos para editar
  editar(id: number) {
    const buscar = this.list.find((empleado: any) => empleado.id === id);
    if (buscar) {
      this.data = { ...buscar }; // Copiar los datos del empleado seleccionado
    }
  }

  // Modificar empleado (Usar PUT en lugar de POST)
  modificar() {
    firstValueFrom(this.peticionService.putData(`empleado/update/${this.data.id}`, this.data))
      .then((response: any) => {
        console.log(response);
        this.toastr.success('Empleado actualizado correctamente', 'Éxito');
        this.cleanData();
        this.refresh();
      })
      .catch(error => {
        this.toastr.warning(error.error.result, 'Error');
      });
  }
  

  // Eliminar empleado (Usar DELETE en lugar de POST)
  eliminar(id: number) {
    if (!id) {
      this.toastr.warning("ID no válido", "Error");
      return;
    }
  
    firstValueFrom(this.peticionService.deleteData(`empleado/delete/${id}`))
      .then((response: any) => {
        console.log(response);
        this.toastr.success(response.message, "Eliminado");
        this.cleanData();
        this.refresh();
      })
      .catch(error => {
        this.toastr.warning(error.error.message, "Error");
      });
  }
  }