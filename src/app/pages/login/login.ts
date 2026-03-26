import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CajeroService } from '../../services/cajero';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',  
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './login.html',  
})
export class Login {

  numeroCuenta="";
  pin="";

  constructor(private service:CajeroService,
              private router:Router){}

  login(){

    const data={
      numeroCuenta:this.numeroCuenta,
      pin:this.pin
    }

    this.service.login(data).subscribe((resp:any)=>{
      localStorage.setItem("cuenta", resp.numeroCuenta);
      this.router.navigate(["/menu"]);
    })

  }

}
