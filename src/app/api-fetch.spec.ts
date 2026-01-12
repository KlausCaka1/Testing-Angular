import { TestBed } from '@angular/core/testing';

import { ApiFetch } from './api-fetch';

describe('ApiFetch', () => {
  let service: ApiFetch;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ApiFetch);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
