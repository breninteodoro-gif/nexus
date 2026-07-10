import { Component } from '@angular/core';
import { CardsComponent } from '../../maca/cards-component/cards-component';


@Component({
  selector: 'app-inicio-component',
  standalone: true,
  imports: [CardsComponent],
  templateUrl: './inicio-component.html',
  styleUrl: './inicio-component.css',
})
export class InicioComponent {}