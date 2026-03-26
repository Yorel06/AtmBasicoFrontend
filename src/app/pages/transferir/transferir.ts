import { Component } from '@angular/core';
import { CajeroService } from '../../services/cajero';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-transferir',  
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './transferir.html'
})
export class Transferir {

  cuentaDestino="";
  monto:number=0;

  constructor(private service:CajeroService){}

  transferir(){

    const data={
      cuentaOrigen:localStorage.getItem("cuenta"),
      cuentaDestino:this.cuentaDestino,
      monto:this.monto
    }  

    this.service.transferir(data).subscribe({
      next: ()=>{
      alert("Transferencia realizada");
      this.monto=0;
      this.cuentaDestino="";
      },
      error: (err) =>{
        alert("Error: " + err.error?.error);
      }
    });

  }

}
