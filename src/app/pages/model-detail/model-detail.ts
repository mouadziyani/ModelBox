import { Component, inject, signal } from '@angular/core';
import { ModelApi } from '../../services/model-api';
import { ActivatedRoute } from '@angular/router';
import { Model } from '../../models/model';
import { Comparaison } from '../../services/comparaison';

@Component({
  selector: 'app-model-detail',
  imports: [],
  templateUrl: './model-detail.html',
  styleUrl: './model-detail.css',
})
export class ModelDetail {
  private readonly api = inject(ModelApi);
  private readonly route = inject(ActivatedRoute);

  model = signal<Model | null>(null);

  constructor(){
    const id = this.route.snapshot.paramMap.get('id')!;
    this.api.getModel(id).subscribe((data)=>this.model.set(data))
  }

  compare = inject(Comparaison)
}
