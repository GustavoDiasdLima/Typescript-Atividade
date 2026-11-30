
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';


import {
  form,
  FormField,
  required,
  min,
  submit
} from '@angular/forms/signals';

import { PlantaService } from '../../services/planta.service';
import { Planta } from '../../models/planta';

@Component({
  selector: 'app-editar-planta',
  imports: [FormField, RouterLink],
  templateUrl: './editar-planta.html',
  styleUrl: './editar-planta.css',
})
export class EditarPlanta {

  private plantaService = inject(PlantaService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  // Recupera o ID enviado pela rota
  private id = Number(this.route.snapshot.paramMap.get('id'));

  // Modelo inicial do formulário
  modelo = signal<Omit<Planta, 'id'>>({
    nome: '',
    preco: 0,
    descricao: '',
    imagem: '',
    dataCompra: '',
    rara: false
  });

  // Configura o Signal Forms
  formulario = form(this.modelo, (campo) => {
    required(campo.nome);
    required(campo.descricao);
    required(campo.dataCompra);
    min(campo.preco, 0.01);
  });

  mensagem = signal('');

  constructor() {
    // Busca a planta selecionada
    const planta = this.plantaService.buscarPorId(this.id);

    if (!planta) {
      this.router.navigate(['/']);
      return;
    }

    // Preenche o formulário com os dados existentes
    this.modelo.set({
      nome: planta.nome,
      preco: planta.preco,
      descricao: planta.descricao,
      imagem: planta.imagem,
      dataCompra: planta.dataCompra,
      rara: planta.rara
    });
  }

  // Salva as alterações
  atualizar(event: Event): void {
    event.preventDefault();

    submit(this.formulario, async () => {

      const plantaAtualizada: Planta = {
        id: this.id,
        ...this.modelo()
      };

      this.plantaService.atualizar(plantaAtualizada);

      this.mensagem.set('Planta atualizada com sucesso!');

      await this.router.navigate(['/']);
    });
  }
}