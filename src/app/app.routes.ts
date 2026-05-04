import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard';
import { TarefaLista } from './pages/tarefa-lista/tarefa-lista';
import { TarefaForm } from './pages/tarefa-form/tarefa-form';

export const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'tarefas', component: TarefaLista },
  { path: 'nova', component: TarefaForm }
];
