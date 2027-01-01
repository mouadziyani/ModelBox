import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'contexte',
})
export class ContextePipe implements PipeTransform {
  transform(value: number): string {
    return Math.round(value / 1000) + 'K tokens';
  }
}
