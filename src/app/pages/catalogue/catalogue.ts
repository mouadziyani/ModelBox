import { Component } from '@angular/core';
import { FilterBar } from '../../components/filter-bar/filter-bar';
import { ModelList } from '../../components/model-list/model-list';
import { ModelCard } from '../../components/model-card/model-card';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-catalogue',
  imports: [FilterBar , ModelList ,ModelCard,RouterLink],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.css',
})
export class Catalogue {}