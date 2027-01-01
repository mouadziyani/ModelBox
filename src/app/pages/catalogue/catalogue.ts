import { Component, computed, inject, signal } from '@angular/core';
import { FilterBar } from '../../components/filter-bar/filter-bar';
import { ModelList } from '../../components/model-list/model-list';
import { ModelApi } from '../../services/model-api';
import { Model } from '../../models/model';
import { Provider } from '../../models/provider';
import { Comparaison } from '../../services/comparaison';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { ContextePipe } from '../../pipes/contexte-pipe';

@Component({
  selector: 'app-catalogue',
  imports: [FilterBar, ModelList , RouterLink , CurrencyPipe , ContextePipe],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.css',
})
export class Catalogue {
  private readonly api = inject(ModelApi);

  models = signal<Model[]>([])

  search = signal('')
  provider = signal('');
  providers = signal<Provider[]>([]);
  compare = inject(Comparaison)

  error = signal(false);

  constructor() {
    this.api.getModels().subscribe({
      next: (data) => this.models.set(data),
      error: () => this.error.set(true),
    });

    this.api.getProviders().subscribe({
      next: (data)=> this.providers.set(data),
      error: () => this.error.set(true),
    })
  }

  filter = computed(() => {
    const text = this.search().trim().toLowerCase();
    return this.models().filter(m => {
      return (this.provider() === '' || m.provider === this.provider()) &&
        (m.name.toLowerCase().includes(text) || m.provider.toLowerCase().includes(text))
    })
  })
}