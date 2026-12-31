import { TestBed } from '@angular/core/testing';

import { ModelApi } from './model-api';

describe('ModelApi', () => {
  let service: ModelApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ModelApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
