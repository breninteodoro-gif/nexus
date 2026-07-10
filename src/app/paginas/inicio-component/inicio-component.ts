import { Component } from '@angular/core';
import { CardsComponent } from '../../maca/cards-component/cards-component';
import { ProdutosPaginaComponent } from "../../mamao/produtos-pagina-component/produtos-pagina-component";

@Component({
  selector: 'app-inicio-component',
  standalone: true,
  imports: [CardsComponent, ProdutosPaginaComponent],
  templateUrl: './inicio-component.html',
  styleUrl: './inicio-component.css',
})
export class InicioComponent {}