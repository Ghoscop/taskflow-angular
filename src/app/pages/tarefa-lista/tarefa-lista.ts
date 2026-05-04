import { Component, OnInit } from '@angular/core';
import { TarefaService } from '../../services/tarefa';
import { Tarefa } from '../../models/tarefa.model';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterModule],
  selector: 'app-tarefa-lista',
  templateUrl: './tarefa-lista.html',
})
export class TarefaLista {

  tarefas: Tarefa[] = [];

  constructor(private tarefaService: TarefaService) {}

  ngOnInit() {
    this.tarefas = this.tarefaService.getAllTarefas();
  }

  removeTarefa(id: number) {
    this.tarefaService.deleteTarefa(id);
    this.tarefas = this.tarefaService.getAllTarefas();
  }

  toggleTarefa(id: number) {
    this.tarefaService.toggleTarefa(id);
  }
}
