import { computed, Injectable, signal } from '@angular/core';
import { Model } from '../models/model';

@Injectable({
  providedIn: 'root',
})
export class Comparaison {
  selection = signal<Model[]>([]);
  count = computed(() => this.selection().length);
  isFull = computed(() => this.count() >= 3);

  isSelected(id: string): boolean {
    return this.selection().some((m) => m.id === id);
  }
  
  toggle(model: Model) {
    if (this.isSelected(model.id)) {
      this.selection.update((list) => list.filter((m) => m.id !== model.id));
    } else if (!this.isFull()) {
      this.selection.update((list) => [...list, model]);
    }
  }
}
