import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProdutosPaginaComponent } from './produtos-pagina-component';

describe('ProdutosPaginaComponent', () => {
  let component: ProdutosPaginaComponent;
  let fixture: ComponentFixture<ProdutosPaginaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProdutosPaginaComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ProdutosPaginaComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
