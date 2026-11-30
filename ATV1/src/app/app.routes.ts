
import { Routes } from '@angular/router';

import { ListaPlantas } from './components/lista-plantas/lista-plantas';
import { CadastroPlanta } from './pages/cadastro-planta/cadastro-planta';
import { EditarPlanta } from './pages/editar-planta/editar-planta';

export const routes: Routes = [
  {
    path: '',
    component: ListaPlantas
  },
  {
    path: 'cadastro',
    component: CadastroPlanta
  },
  {
    path: 'editar/:id',
    component: EditarPlanta
  },
  {
    path: '**',
    redirectTo: ''
  }
];