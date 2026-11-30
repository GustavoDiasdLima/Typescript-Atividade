
import { Component, inject } from '@angular/core';

import { PlantaService } from '../../services/planta.service';
import { PlantaCard } from '../planta-card/planta-card';

@Component({
  selector: 'app-lista-plantas',
  imports: [PlantaCard],
  templateUrl: './lista-plantas.html',
  styleUrl: './lista-plantas.css',
})
export class ListaPlantas {

  // Acessa o Service
  private plantaService = inject(PlantaService);

  // Signal com a lista de plantas
  plantas = this.plantaService.plantas;

  excluirPlanta(id: number): void {

  const confirmar = confirm(
    'Tem certeza que deseja excluir esta planta?'
  );

  if (confirmar) {
    this.plantaService.excluir(id);
  }

  }
}