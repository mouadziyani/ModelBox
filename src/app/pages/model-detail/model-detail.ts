import { Component, inject, signal } from '@angular/core';
import { ModelApi } from '../../services/model-api';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Model } from '../../models/model';
import { Comparaison } from '../../services/comparaison';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { ContextePipe } from '../../pipes/contexte-pipe';

@Component({
  selector: 'app-model-detail',
  imports: [RouterLink, CurrencyPipe, DatePipe, ContextePipe],
  templateUrl: './model-detail.html',
  styleUrl: './model-detail.css',
})
export class ModelDetail {
  private readonly api = inject(ModelApi);
  private readonly route = inject(ActivatedRoute);

  model = signal<Model | null>(null);
  error = signal(false);

  constructor() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.api.getModel(id).subscribe({
      next: (data) => this.model.set(data),
      error: () => this.error.set(true),

    }
    )
  }

  compare = inject(Comparaison)
}
