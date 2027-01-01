import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Comparaison } from '../../services/comparaison';

@Component({
  selector: 'app-comparateur',
  imports: [RouterLink],
  templateUrl: './comparateur.html',
  styleUrl: './comparateur.css',
})
export class Comparateur {
  compare = inject(Comparaison);
}