import { Component } from '@angular/core';
import { CajeroService } from '../../services/cajero';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-retirar',  
  standalone:true,
  imports: [FormsModule, RouterModule],
  templateUrl: './retirar.html'  
})
export class Retirar {

  monto:number=0;

  constructor(private service:CajeroService){}

  retirar(){

    const data={
      numeroCuenta:localStorage.getItem("cuenta"),
      monto:this.monto
    }  

    this.service.retirar(data).subscribe({
      next: ()=>{
      alert("Retiro realizado");
      this.monto=0;      
      },
      error: (err) =>{
        alert("Error: " + err.error?.error);
      }
    });


  }

}
