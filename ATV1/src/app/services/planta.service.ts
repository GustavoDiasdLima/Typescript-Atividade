import { Injectable, signal } from '@angular/core';
import { Planta } from '../models/planta';

@Injectable({
  providedIn: 'root'
})
export class PlantaService {

  // Lista de plantas armazenada em um Signal
  plantas = signal<Planta[]>([]); //Cria um Signal que armazena a lista de plantas. começa vazia

  private proximoId = 1;   // Próximo ID disponível

  // Cadastrar as plantas
  adicionar(planta: Omit<Planta, 'id'>): void { // Omit = o service gera o id
    const novaPlanta: Planta = {
      id: this.proximoId++,
      ...planta
    };

    this.plantas.update(lista => [...lista, novaPlanta]); //atualiza o valor no signal
  }
  
  atualizar(plantaAtualizada: Planta): void { // Alterar planta
    this.plantas.update(lista =>
      lista.map(planta => // percorre a lista e substitui a planta que foi alterada.
        planta.id === plantaAtualizada.id
          ? plantaAtualizada
          : planta
      )
    );
  }

  // Buscar planta pelo ID
    buscarPorId(id: number): Planta | undefined {
        return this.plantas().find(planta => planta.id === id);
    }


  // Excluir planta
  excluir(id: number): void {
    this.plantas.update(lista =>
      lista.filter(planta => planta.id !== id) //cria uma nova lista sem a planta excluída.
    );
  }
}
