import { Component, OnInit } from '@angular/core';
import { CajeroService } from '../../services/cajero';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-movimientos',  
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './movimientos.html'  
})
export class Movimientos implements OnInit {

  movimientos:any[]=[];

  constructor(private service:CajeroService){}

  ngOnInit() {

    const cuenta=localStorage.getItem("cuenta");

    this.service.movimientos(cuenta!)
    .subscribe((data:any)=>{

      this.movimientos=data;

    })
    
  }

}
