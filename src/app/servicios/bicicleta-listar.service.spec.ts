import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';

import { BicicletaService } from './bicicleta-listar.service';

describe('BicicletaService', () => {
  let service: BicicletaService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule]
    });
    service = TestBed.inject(BicicletaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});