import { Component, inject, OnInit, signal } from '@angular/core';
import { Router , RouterLink } from "@angular/router";
import { ArtigoService } from '../../../core/services/artigo.service';
import { ProdutoService } from '../../../core/services/produto.service';


@Component({
  selector: 'app-dashboard.component',
  imports: [RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent implements OnInit{
  router = inject(Router);
  produtoService = inject(ProdutoService)

  produtos = signal<any[]>([])
  isLoading = signal (false)
  isDeleting = signal (false)

  ngOnInit(): void {
  
    this.loadArtigos()
  }

  loadArtigos() {
    this.produtoService.getAll().subscribe({
      next: (res) => {
        console.log(res)
        this.produtos.set(res.data)
        this.isLoading.set(false)
      }
    })
  }

  deletarProduto(id: any) {
    this.isDeleting.set(true)
    this.produtoService.deletar(id).subscribe({
      next: () => {
        alert("Item deletado com sucesso. ✅ id: " + id);
        this.isDeleting.set(false)
        this.loadArtigos()
      },
      error: (err) => {
        alert(err.error.error);
        this.isDeleting.set(false)
      }
    })
  }

  atualizarProduto(id: any): void {
    this.router.navigate(['/admin/cadastro-produto', id]);
  }
}

