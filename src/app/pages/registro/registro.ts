import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './registro.html'
})
export class Registro {

  nombres = "";
  dni = "";
  telefono = "";

  private api = "http://localhost:8080/api/clientes";

  constructor(private http: HttpClient){}

  registrar(){

    const data = {
      nombres: this.nombres,
      dni: this.dni,
      telefono: this.telefono
    };

    this.http.post(this.api, data).subscribe({
      next: () => {
        alert("Cliente registrado");
        this.nombres="";
        this.dni="";
        this.telefono="";
      },
      error: (err) => {
        alert("Error: " + err.error?.error);
      }
    });

  }

}