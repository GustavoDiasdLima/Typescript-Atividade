import { Component, inject, signal } from '@angular/core';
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
  selector: 'app-cadastro-planta',
  imports: [FormField],
  templateUrl: './cadastro-planta.html',
  styleUrl: './cadastro-planta.css',
})
export class CadastroPlanta {

  // Acessa o Service de plantas
  private plantaService = inject(PlantaService);

  // Dados iniciais do formulário
  modelo = signal<Omit<Planta, 'id'>>({
    nome: '',
    preco: 0,
    descricao: '',
    imagem: '',
    dataCompra: '',
    rara: false
  });

  // Cria o formulário utilizando Signal Forms
  formulario = form(this.modelo, (campo) => {
    required(campo.nome, {
      message: 'Informe o nome da planta.'
    });

    required(campo.descricao, {
      message: 'Informe uma descrição.'
    });

    required(campo.dataCompra, {
      message: 'Informe a data da compra.'
    });

    min(campo.preco, 0.01, {
      message: 'O preço deve ser maior que zero.'
    });
  });

  // Mensagem exibida após o cadastro
  mensagem = signal('');

  // Cadastrar planta
    cadastrar(event: Event): void {
    event.preventDefault();

    submit(this.formulario, async () => {
        this.plantaService.adicionar(this.modelo());

        this.mensagem.set('Planta cadastrada com sucesso!');

        this.modelo.set({
        nome: '',
        preco: 0,
        descricao: '',
        imagem: '',
        dataCompra: '',
        rara: false
        });
        });
    }  
  }
