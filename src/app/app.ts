import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import { NotFound } from './components/not-found/not-found';
import { Catalogue } from './pages/catalogue/catalogue';
import { Comparateur } from './pages/comparateur/comparateur';
import { ModelApi } from './services/model-api';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Catalogue, Comparateur, NotFound],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('modelbox');
  private readonly api = inject(ModelApi);

  constructor() {
    this.api.getModels().subscribe((models) => console.log('Modèles :', models));
  }
}