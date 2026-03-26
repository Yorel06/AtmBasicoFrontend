import { Component } from '@angular/core';
import { CajeroService } from '../../services/cajero';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-depositar',  
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './depositar.html'  
})
export class Depositar {

  monto: number=0;

  constructor(private service:CajeroService){}

  depositar(){

    const data={
      numeroCuenta:localStorage.getItem("cuenta"),
      monto:this.monto
    }

    this.service.depositar(data).subscribe({
      next: ()=>{
      alert("Deposito realizado correctamente");
      this.monto=0;
      },
      error: (err) =>{
        alert("Error: " + err.error?.error);
      }
    });

  }

}
