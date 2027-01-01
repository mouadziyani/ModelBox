import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Model } from '../../models/model';
import { Comparaison } from '../../services/comparaison';
import { CurrencyPipe } from '@angular/common';
import { ContextePipe } from '../../pipes/contexte-pipe';

@Component({
  selector: 'app-model-card',
  imports: [RouterLink , CurrencyPipe , ContextePipe],
  templateUrl: './model-card.html',
  styleUrl: './model-card.css',
})
export class ModelCard {
  compare = inject(Comparaison)
  model = input.required<Model>()
}
