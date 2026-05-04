import { Component } from '@angular/core';
import {TarefaService} from '../../services/tarefa';
import {Tarefa, CATEGORIAS, PRIORIDADES} from '../../models/tarefa.model';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  imports: [FormsModule, RouterModule],
  selector: 'app-tarefa-form',
  templateUrl: './tarefa-form.html'
})

export class TarefaForm {

  categorias = CATEGORIAS;
  prioridades = PRIORIDADES;

  tarefa: Tarefa = {
    id: 0,
    titulo: '',
    descricao: '',
    categoria: '',
    prioridade: '',
    concluida: false,
    dataCriacao: new Date()
  };

  constructor(private tarefaService: TarefaService) {}

  salvarTarefa() {
    if (this.tarefa.titulo.length < 3) {
      alert('Título deve ter pelo menos 3 caracteres')
      return;
    }

    this.tarefaService.addTarefa(this.tarefa);

    alert('Tarefa salva!');

    this.tarefa = {
      id: 0,
      titulo: '',
      descricao: '',
      categoria: '',
      prioridade: '',
      concluida: false,
      dataCriacao: new Date()
    };
  }
}
