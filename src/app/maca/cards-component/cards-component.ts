import { Component, inject, signal, OnInit } from '@angular/core';
import { ProdutoService } from '../../core/services/produto.service';
@Component({
  selector: 'app-cards-component',
  standalone: true,
  templateUrl: './cards-component.html',
  styleUrl: './cards-component.css',
})
export class CardsComponent implements OnInit {
  private produtoService = inject(ProdutoService);
  
    produtos = signal<any[]>([]);
  
    ngOnInit(): void {
      this.carregarProdutos();
    }
  
    carregarProdutos() {
      this.produtoService.getAll().subscribe({
        next: (res) => {
          this.produtos.set(res.data);
        },
        error: (err) => {
          console.error(err);
        }
      });
    }
  }




