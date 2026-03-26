import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class CajeroService {

  private api = "http://localhost:8080/api/cajero";

  constructor(private http:HttpClient){}

  login(data:any){
    return this.http.post(this.api + "/login", data);
  }

  saldo(numeroCuenta:string){
    return this.http.get(this.api + "/saldo/" + numeroCuenta);
  }

  depositar(data:any){
    return this.http.post(this.api + "/depositar", data);
  }

  retirar(data:any){
    return this.http.post(this.api + "/retirar", data);
  }

  transferir(data:any){
    return this.http.post(this.api + "/transferir", data);
  }

  movimientos(numeroCuenta:string){
    return this.http.get(this.api + "/movimientos/" + numeroCuenta);
  }

  registro(data:any){
    return this.http.post(this.api + "/registro", data);
  }
  
}
