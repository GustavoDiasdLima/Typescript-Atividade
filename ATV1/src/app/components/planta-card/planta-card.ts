
import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CardModule } from '@openng/optimus-ui/card';
import { ButtonModule } from '@openng/optimus-ui/button';

import { Planta } from '../../models/planta';

@Component({
  selector: 'app-planta-card',
  imports: [CardModule, ButtonModule, RouterLink],
  templateUrl: './planta-card.html',
  styleUrl: './planta-card.css',
})
export class PlantaCard {

  planta = input.required<Planta>();

  excluir = output<number>();

  emitirExclusao(): void {
    this.excluir.emit(this.planta().id);
  }
}