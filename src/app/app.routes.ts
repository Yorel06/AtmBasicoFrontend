import { Routes } from '@angular/router';

import { Login } from './pages/login/login';
import { Menu } from './pages/menu/menu';
import { Depositar } from './pages/depositar/depositar';
import { Retirar } from './pages/retirar/retirar';
import { Transferir } from './pages/transferir/transferir';
import { Movimientos } from './pages/movimientos/movimientos';
import { Registro } from './pages/registro/registro';

export const routes: Routes=[

    {path:"", component: Login},
    {path:"registro", component: Registro},
    {path:"menu", component: Menu},
    {path:"depositar", component: Depositar},
    {path:"retirar", component: Retirar},
    {path:"transferir", component: Transferir},
    {path:"movimientos", component: Movimientos},

];



