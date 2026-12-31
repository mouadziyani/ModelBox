import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Model } from '../../models/model';
import { Comparaison } from '../../services/comparaison';

@Component({
  selector: 'app-model-card',
  imports: [RouterLink],
  templateUrl: './model-card.html',
  styleUrl: './model-card.css',
})
export class ModelCard {
  compare = inject(Comparaison)
  model = input.required<Model>()
}
