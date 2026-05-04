import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TarefaService } from '../../services/tarefa';
import { Tarefa } from '../../models/tarefa.model';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.html'
})

export class DashboardComponent implements OnInit {

  tarefas: Tarefa[] = [];

  total = 0;
  concluidas = 0;
  pendentes = 0;

  alta = 0;
  media = 0;
  baixa = 0;

  constructor(private tarefaService: TarefaService) {}

  ngOnInit(): void {
    this.tarefas = this.tarefaService.getAllTarefas();
    this.calcular();
  }

  calcular() {
    this.total = this.tarefas.length;

    this.concluidas = this.tarefas.filter(t => t.concluida).length;
    this.pendentes = this.tarefas.filter(t => !t.concluida).length;

    this.alta = this.tarefas.filter(t => t.prioridade === 'Alta').length;
    this.media = this.tarefas.filter(t => t.prioridade === 'Média').length;
    this.baixa = this.tarefas.filter(t => t.prioridade === 'Baixa').length;
  }
}
