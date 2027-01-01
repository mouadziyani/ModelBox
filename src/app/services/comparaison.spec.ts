import { TestBed } from '@angular/core/testing';

import { Comparaison } from './comparaison';

describe('Comparaison', () => {
  let service: Comparaison;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Comparaison);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
