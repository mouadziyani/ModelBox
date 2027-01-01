import { Component, input, output, signal } from '@angular/core';
import { Provider } from '../../models/provider';

@Component({
  selector: 'app-filter-bar',
  imports: [],
  templateUrl: './filter-bar.html',
  styleUrl: './filter-bar.css',
})
export class FilterBar {
  providers = input.required<Provider[]>();
  searchChange = output<string>();
  providerChange = output<string>();
}
