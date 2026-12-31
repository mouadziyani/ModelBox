import { Component, inject, signal } from '@angular/core';
import { FilterBar } from '../../components/filter-bar/filter-bar';
import { ModelList } from '../../components/model-list/model-list';
import { ModelApi } from '../../services/model-api';
import { Model } from '../../models/model';

@Component({
  selector: 'app-catalogue',
  imports: [FilterBar , ModelList],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.css',
})
export class Catalogue {
  private readonly api = inject(ModelApi);

  models = signal<Model[]>([])

  constructor(){
    this.api.getModels().subscribe((data)=>this.models.set(data));
  }
}