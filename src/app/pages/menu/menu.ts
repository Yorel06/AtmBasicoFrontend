import { Component, OnInit } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { CajeroService } from '../../services/cajero';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu implements OnInit {
  
  saldo: number = 0;

  constructor(
    private router: Router,
    private service: CajeroService
  ) {}

  ngOnInit() {
    this.cargarSaldo();
  }

  cargarSaldo(){
    const cuenta = localStorage.getItem("cuenta");

    this.service.saldo(cuenta!).subscribe({
      next: (resp:any) => {
        this.saldo = resp;
      },
      error: () => {
        alert("Error al obtener saldo");
      }
    });
  }

  logout(){
    localStorage.removeItem("cuenta");
    this.router.navigate(["/"]);
  }

}
