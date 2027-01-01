import { Component, computed, inject, signal } from '@angular/core';
import { FilterBar } from '../../components/filter-bar/filter-bar';
import { ModelList } from '../../components/model-list/model-list';
import { ModelApi } from '../../services/model-api';
import { Model } from '../../models/model';

@Component({
  selector: 'app-catalogue',
  imports: [FilterBar, ModelList],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.css',
})
export class Catalogue {
  private readonly api = inject(ModelApi);

  models = signal<Model[]>([])

  search = signal('')
  provider = signal('');

  error = signal(false);

  constructor() {
    this.api.getModels().subscribe({
      next: (data) => this.models.set(data),
      error: () => this.error.set(true),
    });
  }

  filter = computed(() => {
    const text = this.search().trim().toLowerCase();
    return this.models().filter(m => {
      return (this.provider() === '' || m.provider === this.provider()) &&
        (m.name.toLowerCase().includes(text) || m.provider.toLowerCase().includes(text))
    })
  })
}